"""python -B scripts/e2e/melody-exit.py <local build>"""
import shutil
import sys
from playwright.sync_api import sync_playwright
from local_game import local_game


def check(browser, mode, slide, origin, pin, api):
    timing = dict(game='test', rounds={'0': dict(bidSec=17)})
    rnd = dict(id='r', title_lines=['Кино'], mechanic='melody', rules=[], questions=[], timer_seconds=30,
               settings=dict(themes=[dict(name='Кино', tracks=[dict(correct='Фильм', audio='')])]))
    info = [dict(id='s', title='Спасибо', body='', images=[], show_at='finale')] if slide else []
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=[rnd],
                       settings=dict(play_mode=mode, info_slides=info)))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0, question_index=0,
                        melody=dict(played=['0-0'], stage='idle', remoteTiming=timing)), 'PATCH')
    page = browser.new_page(viewport=dict(width=1280, height=720), service_workers='block')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    page.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    try:
        page.goto(origin + '/quiz-party/#/?nav=1', wait_until='commit')
        button = page.locator('.host-actions button').filter(has_text='Завершить раунд').first
        button.evaluate('el => { el.click(); el.click() }', timeout=45000)
        expected = 'info' if slide else 'counting' if mode == 'paper' else 'finale'
        for _ in range(75):
            page.wait_for_timeout(200)
            if api('session')['phase'] == expected:
                break
        page.wait_for_timeout(1200)
        state = api('session')
        print(mode, slide, state['phase'], state.get('melody'), errors)
        assert state['phase'] == expected and not errors
        assert state['melody']['remoteTiming'] == timing and not state['melody'].get('played')
    finally:
        page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for mode, slide in [('paper', False), ('phones', False), ('paper', True)]:
        with local_game(sys.argv[1]) as game:
            check(browser, mode, slide, *game)
    browser.close()
