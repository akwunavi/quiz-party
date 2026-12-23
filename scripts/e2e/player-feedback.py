"""python -B scripts/e2e/player-feedback.py <сборка Vite> [каталог снимков].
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
                   question_index=0, reveal=False, melody={})
    data = {
        'game_sessions': [session],
        'teams': [team],
        'packs': dict(id='p', name='Игра', theme='classic', settings=dict(play_mode='phones')),
        'pack_rounds': [dict(id='r', title_lines=['Раунд'], position=0, mechanic='standard',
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
        if table == 'team_feedback':
            assert r.request.post_data_json['p_ticket'] == 'fixture'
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
    page.add_init_script("localStorage.setItem('qp-ticket-test-team', 'fixture')")
    page.goto('https://game.invalid/quiz-party/#/player?room=room', wait_until='commit')
    toggle = page.locator('.pl-fb-toggle')
    marks = page.locator('.pl-fb-dot')
    comment = page.locator('textarea')
    send = page.locator('.pl-fb-comment button')
    toggle.wait_for(timeout=90000)
    # Успешная запись HTTP без строки не подтверждает доставку.
    page.get_by_placeholder('Ответ', exact=True).fill('Рим')
    page.locator('.pl-send').tap()
    receipt = page.locator('.pl-receipt')
    expect(receipt).to_contain_text('Ответ не подтверждён', timeout=15000)
    expect(receipt).to_contain_text('Сообщите ведущему', timeout=20000)
    shot('unconfirmed')
    data['answers'] = [dict(team_id='team', question_ref='q-q1', answer_text='Париж')]
    expect(receipt).to_contain_text('Последний ответ на сервереПариж', timeout=15000)
    data['answers'][0]['answer_text'] = 'Рим'
    expect(receipt).to_contain_text('Ответ доставленРим', timeout=15000)
    toggle.tap()
    marks.nth(7).tap()
    rating = request()
    expect(toggle).to_contain_text('Сохраняем')
    comment.fill('Первый')
    send.tap()
    first = request()
    expect(send).to_have_text('Сохраняем…')
    shot('saving')
    for r in (first, rating):
        r.fulfill(status=403, json={'message': 'test'}, headers=headers)
    retry = page.get_by_text('Повторить отправку оценки')
    expect(retry).to_be_visible()
    expect(send).to_have_text('Повторить')
    expect(comment).to_have_value('Первый')
    shot('failed')
    retry.tap()
    old = request()
    assert old.request.post_data_json['p_rating'] == 8
    toggle.tap()
    marks.nth(4).tap()
    old.fulfill(json=True, headers=headers)
    new = request()
    assert new.request.post_data_json['p_rating'] == 5
    expect(toggle).to_contain_text('Сохраняем оценку 5')
    new.fulfill(json=True, headers=headers)
    expect(toggle).to_contain_text('Ваша оценка: 5')
    send.tap()
    old = request()
    comment.fill('Второй')
    old.fulfill(json=True, headers=headers)
    page.wait_for_timeout(500)
    expect(send).to_have_text('Отправить')
    comment.blur()
    updated = request()
    assert updated.request.post_data_json['p_note'] == 'Второй'
    updated.fulfill(json=True, headers=headers)
    expect(send).to_have_text('Сохранено')
    shot('saved')
    comment.fill('')
    comment.blur()
    deletion = request()
    assert deletion.request.post_data_json['p_note'] == ''
    deletion.fulfill(json=False, headers=headers)
    expect(send).to_have_text('Повторить')
    send.tap()
    request().fulfill(json=True, headers=headers)
    expect(send).to_have_text('Удалено')
    assert not held and not errors, (held, errors)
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
