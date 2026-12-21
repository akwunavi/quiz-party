"""python -B scripts/e2e/reveal-delivery.py <сборка Vite> [каталог снимков].
Весь HTTP перехватывается Playwright. Проверяется облачный UI, без реальной БД.
"""
import json
from pathlib import Path
import shutil
import sys
from time import monotonic
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


def check(page, build, out):
    team = dict(id='team', game_id='test', name='Три сосны')
    session = dict(id='room', game_id='test', pack_id='p', phase='question', round_number=0,
                   question_index=0, reveal=False, melody=dict(rv=dict(qid='q1', phase=1)))
    data = {
        'game_sessions': [session],
        'teams': [team],
        'packs': dict(id='p', name='Игра', theme='classic', settings=dict(play_mode='phones')),
        'pack_rounds': [dict(id='r', title_lines=['Раунд'], position=0, mechanic='four_pics',
                             settings={}, rules=[], timer_seconds=30)],
        'player_pack_questions': [dict(id='q1', position=0, round_id='r', question_text='Столица?',
                                      answer=dict(mode='free_text'), media={}, service={})],
    }
    held, errors = [], []
    headers = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*',
               'Access-Control-Allow-Methods': 'GET, POST, DELETE, PATCH, OPTIONS',
               'Access-Control-Expose-Headers': 'Content-Range'}

    def route(r):
        url = urlparse(r.request.url)
        if url.hostname == 'game.invalid':
            path = (build / (url.path.removeprefix('/quiz-party/') or 'index.html')).resolve()
            if path.is_relative_to(build) and path.is_file():
                return r.fulfill(path=path)
            return r.abort()
        if not url.path.startswith('/rest/v1/'):
            return r.abort()
        if r.request.method == 'OPTIONS':
            return r.fulfill(status=204, headers=headers)
        table = url.path.split('/')[-1]
        if table == 'answers' and r.request.method == 'POST':
            held.append(r)
            return
        return r.fulfill(json=data.get(table, []), headers=headers)

    def request(method='POST'):
        end = monotonic() + 15
        while not held and monotonic() < end:
            page.wait_for_timeout(100)
        assert len(held) == 1, (held, errors, page.locator('body').inner_text()[:250])
        r = held.pop()
        assert r.request.method == method
        print(method, r.request.post_data_json, flush=True)
        return r

    def shot(name):
        assert not errors, errors
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if out:
            page.screenshot(path=out / (name + '.png'))

    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', route)
    page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
    page.goto('https://game.invalid/quiz-party/#/player?room=room', wait_until='commit')
    field = page.get_by_placeholder('Слово')
    field.fill('Рим', timeout=60000)
    page.locator('.pl-send').tap()
    first = request()
    first.fulfill(status=201, headers=headers)
    page.wait_for_function("localStorage.getItem('qp-answer-queue') === '[]'")
    status = page.locator('.pl-sent')
    page.wait_for_timeout(500)
    expect(status).to_contain_text('не подтверждён', timeout=20000)
    expect(page.locator('.pl-send')).to_have_text('Повторить отправку')
    print('201 without row', status.inner_text())
    assert 'не подтвержд' in status.inner_text().lower()
    shot('unconfirmed')
    page.locator('.pl-send').tap()
    again = request()
    assert again.request.post_data_json[0]['answer_text'] == 'Рим'
    again.fulfill(status=201, headers=headers)
    expect(status).to_contain_text('не подтверждён', timeout=20000)
    field.fill('Париж')
    page.locator('.pl-send').tap()
    retry = request()
    row = retry.request.post_data_json[0]
    data['answers'] = [dict(row, id='a', stake=2)]
    session['melody']['rv']['phase'] = 2
    retry.fulfill(status=201, headers=headers)
    expect(status).to_have_text('Отправлено: Париж', timeout=20000)
    session['melody']['rv']['phase'] = 3
    expect(status).to_contain_text('Ответ принят в фазе 2: Париж', timeout=20000)
    shot('locked')
    session['melody']['rv']['phase'] = 'review'
    expect(status).to_have_text('Ваш ответ: Париж', timeout=20000)
    shot('review')
    print('OK')


if __name__ == '__main__':
    directory = Path(sys.argv[2]) if len(sys.argv) > 2 else None
    if directory:
        directory.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        page = browser.new_page(viewport=dict(width=393, height=852), has_touch=True, service_workers='block')
        check(page, Path(sys.argv[1]).resolve(), directory)
        browser.close()
