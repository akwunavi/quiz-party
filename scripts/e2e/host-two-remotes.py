"""Race two real controls on a disposable LAN. Delay just the first title write."""
import json
import re
import shutil
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from local_game import local_game

MODES = ['jeopardy', 'spy', 'sprint', 'melody_duel', 'maze', 'race', 'standard']
DELAY = """() => {
  const request = window.fetch.bind(window)
  window.raceLog = {status: [], delayed: false}
  window.fetch = async (...args) => {
    const [url, init] = args
    if (!String(url).includes('/api/session') || init?.method !== 'PATCH'
        || JSON.parse(init.body).phase !== 'round_intro') return request(...args)
    if (!raceLog.delayed) {
      raceLog.delayed = true
      await new Promise(resolve => { window.releaseTitle = resolve })
    }
    const result = await request(...args)
    raceLog.status.push(result.status)
    return result
  }
}"""


def run(browser, origin, pin, api, out):
    errors = []
    rounds = [dict(id=mode, mechanic=mode, title_lines=[mode], settings={}, rules=[], timer_seconds=90,
                   answers_reveal='after_round', questions=[dict(id='q' + mode, position=0,
                   question_text='Ответ', answer=dict(mode='free_text', correct='Да'), media={}, service={})])
              for mode in MODES]
    api('pack/p', dict(id='p', name='Проверка', theme='classic', rounds=rounds, settings=dict(play_mode='phones')))

    def remote(width):
        page = browser.new_page(viewport=dict(width=width, height=800), has_touch=True, is_mobile=True,
                                service_workers='block')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        page.add_init_script(f'localStorage.setItem("qp-local-pin",{json.dumps(str(pin))})')
        page.goto(origin + '/quiz-party/#/admin', wait_until='commit')
        return page

    def wait_screen(page, current):
        expect(page.locator('.remote-head')).to_have_attribute(
            'data-state-rev', str(current['state_rev']), timeout=15000)

    def title(page, mode):
        caption = r'^К правилам$' if mode == 'spy' else r'^←\s*назад$'
        return page.locator('.adm-footer').get_by_role('button', name=re.compile(caption, re.I)).first

    for idx, mode in enumerate(MODES):
        api('session', dict(game_id='test', pack_id='p', phase='question', round_number=idx,
                            question_index=0, timer_started_at=None, reveal=False, melody={}), 'PATCH')
        if not idx:
            first, second = remote(320), remote(393)
            first.evaluate(DELAY)
        before = api('session')
        for phone in (first, second):
            wait_screen(phone, before)
            expect(title(phone, mode)).to_be_visible(timeout=12000)
            assert phone.evaluate('document.documentElement.scrollWidth <= innerWidth')
        first.screenshot(path=out / (mode + '.png'))
        first.evaluate('raceLog.delayed = false; raceLog.status = []')
        title(first, mode).tap()
        first.wait_for_function('raceLog.delayed', timeout=5000)
        second.get_by_role('button', name='Пауза', exact=True).tap()
        resume = second.get_by_role('button', name='Продолжить игру')
        expect(resume).to_be_visible(timeout=10000)
        paused = api('session')
        assert paused['paused_at'] and paused['phase'] == 'question'
        first.evaluate('window.releaseTitle()')
        first.wait_for_function('raceLog.status.length > 0')
        assert first.evaluate('raceLog.status') == [412]
        assert api('session')['state_rev'] == paused['state_rev']
        resume.tap()
        expect(second.locator('.remote-head')).to_be_visible(timeout=15000)
        restored = api('session')
        assert restored['phase'] == 'question' and restored['paused_at'] is None
        wait_screen(first, restored)
        title(first, mode).tap()
        first.wait_for_function('raceLog.status.length === 2')
        assert first.evaluate('raceLog.status') == [412, 200]
        updated = api('session')
        assert updated['phase'] == 'round_intro' and updated['round_number'] == idx
        assert updated['state_rev'] == restored['state_rev'] + 1
        wait_screen(second, updated)
        assert not errors, errors
        print(mode, 'stale rejected, current accepted, both remotes synchronized', flush=True)


with local_game(sys.argv[1]) as game, sync_playwright() as pw:
    dest = Path(sys.argv[2])
    dest.mkdir(exist_ok=True, parents=True)
    instance = pw.chromium.launch(executable_path=shutil.which('chromium'))
    try:
        run(instance, *game, dest)
    finally:
        instance.close()
