"""python -B scripts/e2e/reveal-delivery.py <сборка Vite> [каталог снимков].
Весь HTTP перехватывается Playwright. Проверяется облачный UI, без реальной БД.
"""
import json
from pathlib import Path
import shutil
import sys
from time import monotonic, time
from datetime import datetime, timezone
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
    data['pack_rounds'].append(dict(id='music', title_lines=['Музыка'], position=1,
                                    mechanic='melody', settings={}, rules=[], timer_seconds=30))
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
        if table == 'answers':
            raise AssertionError('Прямой доступ к ответам с телефона')
        if table in ('team_submit','team_sheet','team_presence'):
            payload = r.request.post_data_json
            assert (payload['g'], payload['t'], payload['k']) == ('test','team','fixture')
            if table == 'team_sheet':
                return r.fulfill(json={'rows': data.get('answers', []), 'counts': None}, headers=headers)
            if table == 'team_presence':
                return r.fulfill(status=204, headers=headers)
            held.append(r)
            return
        return r.fulfill(json=data.get(table, []), headers=headers)

    def submission(route):
        row = route.request.post_data_json
        assert 'expiresAt' not in row
        return dict(game_id=row['g'],team_id=row['t'],round_number=row['r'],
                    question_ref=row['ref'],answer_text=row['reply'],stake=row['points'],updated_at=datetime.now(timezone.utc).isoformat())

    def request(method='POST'):
        end = monotonic() + 15
        while not held and monotonic() < end:
            page.wait_for_timeout(100)
        assert len(held) == 1, (held, errors, page.locator('body').inner_text()[:250])
        r = held.pop()
        assert r.request.method == method
        print(method, submission(r)['question_ref'], flush=True)
        return r

    def shot(name):
        assert not errors, errors
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if out:
            page.screenshot(path=out / (name + '.png'))

    page.add_init_script('''window.pulses = []
        Object.defineProperty(navigator, "vibrate", {configurable: true, value: pattern => {
          window.pulses.push(pattern); return true
        }})''')
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', route)
    page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
    page.add_init_script("localStorage.setItem('qp-ticket-test-team', 'fixture')")
    page.goto('https://game.invalid/quiz-party/#/player?room=room', wait_until='commit')
    field = page.get_by_placeholder('Слово')
    field.fill('Рим', timeout=60000)
    page.reload(wait_until='commit')
    expect(field).to_have_value('Рим', timeout=20000)
    assert not held
    page.locator('.pl-send').tap()
    first = request()
    first.fulfill(body='null', headers=headers)
    page.wait_for_function("localStorage.getItem('qp-answer-queue') === null")
    status = page.locator('.pl-sent')
    page.wait_for_timeout(500)
    expect(status).to_contain_text('не подтверждён', timeout=20000)
    expect(page.locator('.pl-send')).to_have_text('Повторить отправку')
    print('RPC without row', status.inner_text())
    assert 'не подтвержд' in status.inner_text().lower()
    shot('unconfirmed')
    page.locator('.pl-send').tap()
    again = request()
    assert submission(again)['answer_text'] == 'Рим'
    again.fulfill(body='null', headers=headers)
    expect(status).to_contain_text('не подтверждён', timeout=20000)
    field.fill('Париж')
    page.locator('.pl-send').tap()
    retry = request()
    row = submission(retry)
    data['answers'] = [dict(row, id='a', stake=2)]
    session['melody']['rv']['phase'] = 2
    retry.fulfill(json=data['answers'][0], headers=headers)
    expect(status).to_have_text('Отправлено: Париж', timeout=20000)
    field.fill('Исправление')
    page.reload(wait_until='commit')
    expect(field).to_have_value('Исправление', timeout=15000)
    expect(status).to_have_text('Отправлено: Париж', timeout=15000)
    expect(page.locator('.pl-draft')).to_be_visible()
    assert not held
    shot('reveal-edit')
    session['melody']['rv']['phase'] = 3
    expect(status).to_contain_text('Ответ принят в фазе 2: Париж', timeout=20000)
    shot('locked')
    session['melody']['rv']['phase'] = 'review'
    expect(status).to_have_text('Ваш ответ: Париж', timeout=20000)
    shot('review')
    # Устаревший снимок фазы остаётся на телефоне даже после нуля.
    def stamp(t):
        return datetime.fromtimestamp(t, timezone.utc).isoformat()

    data['answers'] = []
    session['question_index'] = 1
    data['player_pack_questions'].append(dict(data['player_pack_questions'][0], id='q2', position=1))
    session['melody']['rv'] = dict(qid='q2', phase=2)
    page.reload(wait_until='commit')
    expect(field).to_have_value('', timeout=30000)
    field.fill('Черновик', timeout=30000)
    session['melody']['rv'].update(startedAt=stamp(time()), phaseSec=8)
    expect(page.get_by_role('timer')).to_have_text('Осталось 5 с', timeout=9000)
    page.wait_for_function('window.pulses.length === 1')
    shot('warning')
    page.get_by_role('button', name='Вибрация за пять секунд').tap()
    expect(page.locator('.pl-send')).to_be_disabled(timeout=9000)
    assert not held
    session['melody']['rv'].update(phase=3, startedAt=stamp(time()), phaseSec=8)
    expect(page.locator('.pl-send')).to_be_enabled()
    expect(field).to_have_value('Черновик')
    expect(page.get_by_role('timer')).to_have_text('Осталось 4 с', timeout=9000)
    assert page.evaluate('window.pulses') == [[80, 80, 80]]
    page.locator('.pl-send').tap()
    late = request()
    row = submission(late)
    assert row['stake'] == 3 and 'expiresAt' not in row
    expect(page.locator('.pl-send')).to_have_text('Приём закрыт', timeout=9000)
    data['answers'] = [dict(row, id='a2')]
    late.fulfill(json=data['answers'][0], headers=headers)
    expect(status).to_contain_text('Отправлено: Черновик', timeout=10000)
    # Safari без Vibration API. Получение фазы раньше старта, закрытие без обновления.
    page.evaluate('Object.defineProperty(navigator, "vibrate", {value: undefined})')
    start = time() + 3
    session.update(round_number=1, question_index=0, melody=dict(
        key='0-0', stage='bidding', bidOpensAt=stamp(start), deadline=stamp(start + 6)))
    expect(page.locator('.mel-wait')).to_contain_text('ПРИГОТОВЬТЕСЬ', timeout=6000)
    keys = page.locator('.mel-keys button')
    expect(keys).to_have_count(0)
    expect(keys).to_have_count(5, timeout=6000)
    assert time() >= start
    expect(page.get_by_role('timer')).to_have_text('Осталось 5 с')
    expect(page.get_by_role('button', name='Вибрация за пять секунд')).to_have_count(0)
    shot('bidding')
    assert page.evaluate('window.pulses.length') == 1
    keys.first.tap()
    post = request()
    bid = submission(post)
    assert bid['question_ref'] == 'q-mel-0-0-bid' and 'expiresAt' not in bid
    data['answers'] = [dict(bid, id='b1')]
    post.fulfill(json=data['answers'][0], headers=headers)
    expect(status).to_contain_text('Ставка принята')
    expect(keys).to_have_count(0, timeout=9000)
    expect(page.locator('.mel-wait')).to_contain_text('СТАВКИ ЗАКРЫТЫ')
    marks = page.evaluate('''performance.getEntriesByType('mark')
        .filter(m => m.name.startsWith('qp.')).map(m => [m.name, m.detail])''')
    for key in ['qp.bid.phase', 'qp.bid.open', 'qp.bid.tap', 'qp.bid.readback', 'qp.bid.closed',
                'qp.reveal.tap', 'qp.reveal.closed']:
        assert any(m[0] == key for m in marks), (key, marks)
    assert all(m[1]['sinceStartMs'] >= 0 for m in marks if m[0] == 'qp.bid.open')
    assert 'Черновик' not in str(marks)
    session['melody'] = dict(key='0-0', stage='answering', turn=0, order=['team'])
    track = page.get_by_placeholder('Ответ', exact=True)
    track.fill('Трек', timeout=15000)
    page.reload(wait_until='commit')
    expect(track).to_have_value('Трек', timeout=20000)
    send = page.locator('.pl-send')
    send.tap()
    reply = request()
    row = dict(submission(reply), id='track')
    assert row['question_ref'] == 'q-mel-0-0' and row['answer_text'] == 'Трек'
    data['answers'].append(row)
    reply.fulfill(json=row, headers=headers)
    expect(status).to_contain_text('Отправлено: Трек')
    track.fill('Исправление')
    page.reload(wait_until='commit')
    expect(track).to_have_value('Исправление', timeout=15000)
    expect(status).to_contain_text('Отправлено: Трек', timeout=8000)
    expect(send).to_have_text('Изменить ответ')
    expect(page.locator('.pl-draft')).to_be_visible()
    assert not held
    track.fill('Трек')
    expect(send).to_be_disabled()
    page.reload(wait_until='commit')
    expect(track).to_have_value('Трек', timeout=15000)
    expect(send).to_be_disabled()
    expect(page.locator('.pl-draft')).to_have_count(0)
    shot('track-restored')
    session['melody']['key'] = '0-1'
    expect(track).to_have_value('', timeout=10000)
    expect(status).to_have_count(0)
    # При автоматической проверке восстановленный ответ блокирует вторую попытку.
    data['pack_rounds'][1]['settings']['autoJudge'] = True
    session['melody'].update(key='0-0', stage='snippet')
    page.reload(wait_until='commit')
    expect(track).to_have_value('Трек', timeout=15000)
    expect(track).to_be_disabled()
    expect(send).to_have_count(0)
    expect(status).to_contain_text('Ответ принят: Трек')
    assert not errors and not held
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
