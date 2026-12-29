"""python3 -B scripts/e2e/projector-awake.py dist

Real local projector and game session. Emulate only the browser's power
decisions and visibility events. This does not test the OS power policy.
"""
from datetime import datetime, timezone
import json
import shutil
import sys

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


POWER = """
(() => {
  const state = window.wakeProbe = {
    requests: 0, releases: 0, held: 0, deny: false, visible: true,
    show(on) {
      this.visible = on
      document.dispatchEvent(new Event('visibilitychange'))
    },
    cycle() {
      this.show(false)
      this.show(true)
    }
  }
  Object.defineProperties(document, {
    visibilityState: {get: () => state.visible ? 'visible' : 'hidden'},
    hidden: {get: () => !state.visible}
  })
  Object.defineProperty(navigator, 'wakeLock', {value: {
    async request(kind) {
      state.requests++
      if (kind !== 'screen' || document.hidden || state.deny)
        throw new DOMException('Denied', 'NotAllowedError')
      state.held++
      const lock = new EventTarget()
      lock.released = false
      lock.release = async () => {
        if (lock.released) return
        lock.released = true
        state.held--
        state.releases++
        lock.dispatchEvent(new Event('release'))
      }
      state.revoke = lock.release
      return lock
    }
  }})
})()
"""


def check(browser, mode, origin, pin, api):
    q = dict(id='q', position=0, question_text='Назовите город', media={}, service={},
             answer=dict(mode='free_text', correct='Париж'))
    rnd = dict(id='r', title_lines=['Города'], mechanic='standard', questions=[q],
               settings={}, rules=[], timer_seconds=120)
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=[rnd], settings=dict(play_mode=mode)))
    api('session', dict(game_id='test', pack_id='p', phase='lobby', round_number=0,
                        question_index=0, timer_started_at=None, reveal=False), 'PATCH')
    api('teams', dict(name='Север', game_id='test'))
    width = 1280 if mode == 'paper' else 1920
    page = browser.new_page(viewport=dict(width=width, height=width * 9 // 16), service_workers='block')
    page.set_default_timeout(20000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    page.add_init_script(f'localStorage.setItem("qp-local-pin", {json.dumps(str(pin))})')
    page.add_init_script(POWER)

    def verify(requests, releases, held):
        page.wait_for_function(
            f'wakeProbe.requests === {requests} && wakeProbe.releases === {releases} && wakeProbe.held === {held}')
        assert not errors, errors

    def patch(**changes):
        rev = api('session')['state_rev']
        api(f'session?ifStateRev={rev}', changes, 'PATCH')
        page.evaluate("window.dispatchEvent(new Event('qp-session-refresh'))")

    page.goto(origin + '/quiz-party/#/', wait_until='commit')
    page.locator('.lobby-team').first.wait_for()
    verify(1, 0, 1)
    title = page.title()
    retry = page.get_by_role('button', name='Повторить', exact=True)
    page.evaluate('wakeProbe.deny = true; wakeProbe.cycle()')
    verify(2, 1, 0)
    expect(retry).to_be_visible()
    page.wait_for_function("document.title.startsWith('⚠')")
    assert retry.evaluate("""button => {
      const box = button.closest('[role="status"]').getBoundingClientRect()
      return box.top >= 0 && box.bottom <= innerHeight && box.left >= 0 && box.right <= innerWidth &&
        [...document.querySelectorAll('.lobby-team, .lobby-qr-corner')].every(node => {
          const b = node.getBoundingClientRect()
          return b.top >= box.bottom || b.bottom <= box.top || b.right <= box.left || b.left >= box.right
        })
    }""")
    page.evaluate('wakeProbe.deny = false')
    retry.click()
    verify(3, 1, 1)
    expect(retry).to_have_count(0)
    expect(page).to_have_title(title)

    now = datetime.now(timezone.utc).isoformat(timespec='milliseconds')
    patch(phase='question', timer_started_at=now)
    expect(page.locator('body')).to_contain_text('Назовите город', timeout=20000)
    patch(paused_at=datetime.now(timezone.utc).isoformat(timespec='milliseconds'))
    page.locator('.game-pause-screen').wait_for()
    verify(3, 1, 1)
    page.evaluate("window.dispatchEvent(new Event('pagehide'))")
    verify(3, 2, 0)
    page.evaluate("window.dispatchEvent(new Event('pageshow'))")
    verify(4, 2, 1)
    patch(paused_at=None)
    expect(page.locator('body')).to_contain_text('Назовите город', timeout=20000)
    verify(4, 2, 1)

    # OS revokes the active lock. One automatic retry, no prompt over the question.
    page.evaluate('wakeProbe.revoke()')
    page.wait_for_function("document.title.startsWith('⚠')")
    expect(retry).to_have_count(0)
    verify(5, 3, 1)
    expect(page).to_have_title(title)
    patch(phase='finale', timer_started_at=None,
          melody=dict(fin=dict(game='test', scenario='bar', epoch=1, auto=False)))
    verify(5, 4, 0)
    page.evaluate('wakeProbe.cycle()')
    verify(5, 4, 0)

    patch(phase='lobby', game_id='another', melody={})
    verify(6, 4, 1)
    page.evaluate("location.hash = '#/admin'")
    page.locator('.adm-root').first.wait_for()
    verify(6, 5, 0)
    page.evaluate('wakeProbe.cycle()')
    verify(6, 5, 0)
    print(mode, width, 'projector wake lock, denial, pause, recovery, finale and exit OK', flush=True)
    page.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
        for mode in ('phones', 'paper'):
            with local_game(sys.argv[1]) as game:
                check(browser, mode, *game)
        browser.close()
