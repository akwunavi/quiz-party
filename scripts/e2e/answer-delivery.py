"""python -B scripts/e2e/answer-delivery.py <Vite build>. Отказ только для первого ответа."""
import json
from pathlib import Path
import shutil
import sys
from playwright.sync_api import sync_playwright
from local_game import local_game


def check(browser, origin, pin, api):
    team = api('teams', dict(name='Три сосны', game_id='test'))
    questions = [dict(id=str(i), position=i, question_text=f'Город {i}', answer=dict(mode='free_text'),
                      media={}, service={}) for i in range(2)]
    rnd = dict(id='r', title_lines=['Города'], mechanic='standard', questions=questions,
               settings={}, rules=[], timer_seconds=120)
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=[rnd], settings=dict(play_mode='phones')))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=1, reveal=False), 'PATCH')
    page = browser.new_page(viewport=dict(width=393, height=852), has_touch=True, service_workers='block')
    blocked = True
    errors, requests = [], []

    def route(r):
        if not r.request.url.startswith(origin + '/'):
            return r.abort()
        if r.request.method == 'POST' and '/api/answers' in r.request.url:
            key = r.request.post_data_json[0]['question_ref']
            requests.append(key)
            if blocked and key == 'q-0':
                return r.fulfill(status=403, json={'error': 'test'})
        r.continue_()

    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', route)
    page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
    page.goto(origin + '/quiz-party/#/player', wait_until='commit')
    for i, value in enumerate(['Рим', 'Париж']):
        card = page.locator('.pl-card').nth(i)
        card.get_by_placeholder('Ответ', exact=True).fill(value, timeout=60000)
        card.locator('.pl-send').tap()
        page.wait_for_timeout(600)
    pending = "JSON.parse(localStorage.getItem('qp-answer-queue') || '[]')"
    page.wait_for_timeout(4200)
    saved = lambda: sorted(a['answer_text'] for a in api('answers'))
    print('POST', requests, 'saved', saved(), 'pending', page.evaluate(pending + '.length'), errors)
    assert saved() == ['Париж'] and page.evaluate(pending + '.length') == 1
    blocked = False
    page.wait_for_function(pending + '.length === 0', timeout=20000)
    assert saved() == ['Париж', 'Рим'] and not errors
    print('recovered', saved(), requests)
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    with local_game(Path(sys.argv[1])) as game:
        check(browser, *game)
    browser.close()
