"""python -B scripts/e2e/melody-window.py <сборка Vite>. Только локальная игра."""
import json
import shutil
import sys
from datetime import datetime, timezone
from time import time

from playwright.sync_api import sync_playwright
from local_game import local_game


def stamp(t):
    return datetime.fromtimestamp(t, timezone.utc).isoformat()


def run(browser, origin, api):
    api('pack/p', dict(id='p', name='Test', theme='classic', settings=dict(play_mode='phones'),
                       rounds=[dict(id='r', title_lines=['Музыка'], mechanic='melody',
                                    settings={}, rules=[], timer_seconds=30, questions=[])]))
    api('session', dict(game_id='g', pack_id='p', phase='question', round_number=0,
                        question_index=0, reveal=False, melody=dict(stage='listen', key='0-0')), 'PATCH')
    pages = []
    errors = []
    for width, delay in [(320, 0), (360, 200), (375, 450), (393, 650), (430, 900)]:
        team = api('teams', dict(name=f'Команда {width}', game_id='g'))
        page = browser.new_page(viewport=dict(width=width, height=800), has_touch=True, service_workers='block')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
        page.goto(origin + '/quiz-party/#/player', wait_until='commit')
        page.locator('.mel-wait').wait_for()
        page.evaluate("""delay => {
          const fetch = window.fetch
          window.fetch = async (...args) => {
            const response = await fetch(...args)
            if (response.url.includes('/api/session') && response.status === 200)
              await new Promise(resolve => setTimeout(resolve, delay))
            return response
          }
          new MutationObserver(() => {
            if (document.querySelector('.mel-keys button')) window.opened ??= Date.now()
            else if (window.opened) window.closedAt ??= Date.now()
          }).observe(document.body, {subtree: true, childList: true})
        }""", delay)
        pages.append(page)

    start = time() + 2.5
    api('session', dict(melody=dict(stage='bidding', key='0-0', bidOpensAt=stamp(start),
                                     deadline=stamp(start + 6))), 'PATCH')
    opened = []
    for page in pages:
        page.wait_for_function('window.opened > 0', timeout=10000)
        assert page.locator('.mel-keys button').count() == 5
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        opened.append(page.evaluate('window.opened') - int(start * 1000))
    print('Открытие относительно старта, мс', opened, flush=True)
    for page in pages:
        page.wait_for_function('window.closedAt > 0', timeout=10000)
        assert not page.locator('.mel-keys button').count()
    assert not errors, errors
    assert min(opened) >= -100 and max(opened) < 500, opened


if __name__ == '__main__':
    with local_game(sys.argv[1]) as (origin, _, api), sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        run(browser, origin, api)
        browser.close()
