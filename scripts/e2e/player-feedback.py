"""python -B scripts/e2e/player-feedback.py <сборка Vite> [каталог снимков].
Весь HTTP перехватывается Playwright. Проверяется облачный UI, без реальной БД.
"""
from pathlib import Path
import shutil
import sys
from time import monotonic
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


def check(page, build, out, theme):
    team = dict(id='team', game_id='test', name='Три сосны')
    session = dict(id='room', game_id='test', pack_id='p', phase='question', round_number=0,
                   question_index=0, reveal=False, melody={})
    data = {
        'game_sessions': [session],
        'teams': [team],
        'packs': dict(id='p', name='Игра', theme=theme, settings=dict(play_mode='phones')),
        'pack_rounds': [dict(id='r', title_lines=['Раунд'], position=0, mechanic='standard',
                             settings={}, rules=[], timer_seconds=30)],
        'player_pack_questions': [dict(id='q1', position=0, round_id='r', question_text='Столица?',
                                      answer=dict(mode='free_text'), media={}, service={})],
    }
    held, errors, claims, reads = [], [], [], []
    revoked = False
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
        if table == 'claim_transfer':
            args = r.request.post_data_json
            assert args['g'] == 'test' and args['code'] == '123456abcdef'
            claims.append(args['k'])
            if len(claims) == 1:
                return r.fulfill(status=503, json={'message': 'retry'}, headers=headers)
            assert claims[0] == claims[1]
            return r.fulfill(json=team, headers=headers)
        if table == 'answers':
            raise AssertionError('Прямой доступ к ответам с телефона')
        if table in ('team_submit','team_sheet','team_presence'):
            payload = r.request.post_data_json
            assert (payload['g'], payload['t'], payload['k']) == ('test','team',claims[0])
            if table == 'team_sheet':
                reads.extend(row['answer_text'] for row in data.get('answers', []))
                return r.fulfill(json={'rows': data.get('answers', []), 'counts': None}, headers=headers)
            if table == 'team_presence':
                if revoked:
                    return r.fulfill(status=403, json={'code':'QT403','message':'revoked'}, headers=headers)
                return r.fulfill(status=204, headers=headers)
            return r.fulfill(body='null', headers=headers)
        if table == 'team_feedback':
            assert r.request.post_data_json['p_ticket'] == claims[0]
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
        print(method, 'feedback', flush=True)
        return r

    def shot(name):
        assert not errors, errors
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if out:
            page.screenshot(path=out / (name + '.png'))

    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', route)
    page.goto('https://game.invalid/quiz-party/#/player?room=room', wait_until='commit')
    transfer = page.get_by_role('button', name='Сменить телефон')
    expect(transfer).to_be_visible(timeout=60000)
    assert transfer.evaluate("""b => {
        const s = getComputedStyle(b)
        return s.fontSize === '14px' && s.backgroundColor === 'rgba(0, 0, 0, 0)'
            && b.getBoundingClientRect().height >= 44 && s.textDecorationLine === 'underline'
    }""")
    shot('registration')
    transfer.tap()
    page.get_by_role('button', name='Назад').tap()
    expect(page.get_by_role('button', name='Играть!')).to_be_visible()
    transfer.tap()
    page.get_by_label('Код от ведущего').fill('1234 56AB CDEF')
    connect = page.get_by_role('button', name='Подключиться')
    connect.tap()
    expect(connect).to_be_enabled()
    connect.tap()
    toggle = page.locator('.pl-fb-toggle')
    marks = page.locator('.pl-fb-dot')
    comment = page.locator('textarea')
    send = page.locator('.pl-fb-comment button')
    toggle.wait_for(timeout=90000)
    # Успешная запись HTTP без строки не подтверждает доставку.
    page.get_by_placeholder('Ответ', exact=True).fill('Рим')
    page.locator('.pl-send').tap()
    receipt = page.locator('.pl-card .qp-checks')
    expect(receipt).to_have_attribute('data-state', 'error', timeout=15000)
    expect(receipt).to_have_accessible_name('Нет подтверждения. Повторите отправку или сообщите ведущему')
    shot('unconfirmed')
    data['answers'] = [dict(team_id='team', game_id='test', round_number=0,
                            question_ref='q-q1', answer_text='Париж')]
    # Дождаться чтения именно несовпадающей строки, а не предыдущей ошибки.
    end = monotonic() + 15
    while 'Париж' not in reads and monotonic() < end:
        page.wait_for_timeout(100)
    assert 'Париж' in reads
    expect(receipt).to_have_attribute('data-state', 'error')
    data['answers'][0]['answer_text'] = 'Рим'
    expect(receipt).to_have_attribute('data-state', 'saved', timeout=15000)
    expect(receipt.locator('svg path')).to_have_count(2)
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
    revoked = True
    expect(page.get_by_text('Этот телефон отключён',exact=False)).to_be_visible(timeout=16000)
    assert page.evaluate("localStorage.getItem('qp-team')") is None
    shot('disconnected')
    print('OK')


if __name__ == '__main__':
    directory = Path(sys.argv[2]) if len(sys.argv) > 2 else None
    if directory:
        directory.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        page = browser.new_page(viewport=dict(width=393, height=852), has_touch=True, service_workers='block')
        check(page, Path(sys.argv[1]).resolve(), directory, sys.argv[3] if len(sys.argv) > 3 else 'classic')
        browser.close()
