"""python3 -B scripts/e2e/paired-bids.py BUILD_DIR [--pause]

Two Chromium processes against an isolated local room. Delay only delivery of
the room state to B. DOM mutation times are not physical screen paint times.
"""
from datetime import datetime, timezone
import json
import shutil
import sys
import time

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def stamp(ms):
    return datetime.fromtimestamp(ms / 1000, timezone.utc).isoformat()


def player(browser, origin, api, width, name, errors):
    team = api('teams', dict(name=name, game_id='test'))
    page = browser.new_page(viewport=dict(width=width, height=800), has_touch=True,
                            is_mobile=True, service_workers='block')
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
    page.goto(origin + '/quiz-party/#/player', wait_until='commit')
    page.locator('.mel-wait').wait_for(timeout=45000)
    page.evaluate("""() => {
      const fetch = window.fetch
      window.fetch = async (...args) => {
        const response = await fetch(...args)
        if (response.url.includes('/api/session') && response.status === 200) {
          const state = await response.clone().json()
          if (state?.melody?.stage === 'bidding' && !state.paused_at) {
            const key = state.melody.key
            if (window.trial?.key === key) {
              // Buffer first. This simulates late delivery to the UI, not a TCP
              // timeout or repeated abort of the original response body.
              const buffered = new Response(await response.arrayBuffer(), {
                headers: response.headers, status: response.status
              })
              await new Promise(resolve => setTimeout(resolve, window.trial.delay))
              window.trial.received ??= Date.now()
              return buffered
            }
          }
        }
        return response
      }
      new MutationObserver(() => {
        const t = window.trial
        if (!t) return
        const buttons = document.querySelectorAll('.mel-keys button')
        if (buttons.length === 5 && buttons[0].getClientRects().length) t.opened ??= Date.now()
        if (t.opened && !buttons.length) t.closed ??= Date.now()
      }).observe(document.body, {subtree:true, childList:true})
    }""")
    return page, team['id']


def run(browsers, origin, _, api, pause):
    api('pack/p', dict(id='p', name='Test', theme='classic', settings=dict(play_mode='phones'),
                       rounds=[dict(id='r', title_lines=['Музыка'], mechanic='melody',
                                    settings={}, rules=[], timer_seconds=30, questions=[])]))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, reveal=False, melody=dict(stage='listen', key='0-0')), 'PATCH')
    errors = []
    a, aid = player(browsers[0], origin, api, 393, 'Альфа', errors)
    b, bid = player(browsers[1], origin, api, 360, 'Бета', errors)
    assert aid != bid
    for i, delay in enumerate([0, 900, 3200] + ([0] if pause else [])):
        key = f'0-{i}'
        if i:
            api('session', dict(melody=dict(stage='listen', key=key)), 'PATCH')
            for page in [a, b]:
                expect(page.locator('.mel-wait')).to_contain_text('СЛУШАЕМ', timeout=15000)
        for page, lag in [(a, 0), (b, delay)]:
            page.evaluate('t => {window.trial = t}', dict(key=key, delay=lag))
        start = round(time.time()*1000) + 2500
        end = start + 10000
        api('session', dict(melody=dict(stage='bidding', key=key, bidOpensAt=stamp(start),
                                         deadline=stamp(end))), 'PATCH')
        for page in [a, b]:
            try:
                page.wait_for_function('window.trial.opened > 0', timeout=14000)
            except Exception:
                print(page.evaluate('window.trial'), page.locator('body').inner_text(), errors)
                raise
            expect(page.locator('.mel-keys button')).to_have_count(5)
        stats = [page.evaluate('window.trial') for page in [a, b]]
        opened = [t['opened'] - start for t in stats]
        print('delay', delay, 'received', [t['received'] - start for t in stats],
              'opened', opened, 'gap', abs(opened[0]-opened[1]), flush=True)
        assert min(opened) >= -100, opened
        if delay == 3200:
            assert stats[1]['received'] >= start and opened[1] >= 0
        if i < 3:
            for page in [a, b]:
                page.wait_for_function('window.trial.closed > 0', timeout=15000)
            closed = [page.evaluate('window.trial.closed') - end for page in [a, b]]
            print('closed', closed, flush=True)
            assert all(-100 <= dt < 1000 for dt in closed), closed
            continue
        a.locator('.mel-keys button').nth(1).tap()
        expect(a.locator('.pl-sent')).to_contain_text('Ставка принята')
        api('session?ifStateRev=' + str(api('session')['state_rev']), dict(paused_at=stamp(round(time.time()*1000))), 'PATCH')
        timers = [page.get_by_role('timer') for page in (a, b)]
        for page in (a, b):
            expect(page.get_by_text('Таймер на паузе')).to_be_visible(timeout=5000)
        b.wait_for_timeout(400)
        frozen = [timer.inner_text() for timer in timers]
        b.wait_for_timeout(10500)
        assert time.time()*1000 > end
        assert frozen[0] == frozen[1] and frozen == [timer.inner_text() for timer in timers], frozen
        b.locator('.mel-keys button').nth(2).tap()
        expect(b.locator('.pl-sent')).to_contain_text('Ставка принята')
        rows = api('answers')
        assert len(rows) == 2
        assert {r['team_id']: r['answer_text'] for r in rows} == {aid: '8', bid: '6'}
        print('pause', frozen, 'saved', [r['answer_text'] for r in rows], flush=True)
    assert not errors, errors


if __name__ == '__main__':
    with local_game(sys.argv[1]) as game, sync_playwright() as pw:
        browsers = [pw.chromium.launch(executable_path=shutil.which('chromium')) for _ in range(2)]
        try:
            run(browsers, *game, '--pause' in sys.argv)
        finally:
            for browser in browsers:
                browser.close()
