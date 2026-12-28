"""python3 -B scripts/e2e/host-rehearsal.py BUILD_DIR SCREEN_DIR"""
from datetime import datetime, timezone
from pathlib import Path
import json
import shutil
import sys
import time
from playwright.sync_api import sync_playwright, expect
from local_game import local_game


def stamp(seconds=0):
    return datetime.fromtimestamp(time.time() + seconds, timezone.utc).isoformat()


def run(browser, origin, pin, api, out):
    errors = []
    rounds = [dict(id=str(i), mechanic=k, title_lines=[title], settings={}, rules=[], timer_seconds=30,
                   questions=[dict(id=f'q{i}', position=0, question_text='Слово', media={}, service={},
                                   answer=dict(mode='crossword_word', word='РИМ'))])
              for i, (k, title) in enumerate([('four_pics', 'Три попытки'), ('race', 'Гонка'),
                                               ('melody', 'Музыка')] + [('standard', 'Тест')] * 6)]
    for r in rounds[3:]:
        r['questions'][0]['answer'] = dict(mode='choice', correct_choice='А', choices=[
            dict(key='А', text='Рим'), dict(key='Б', text='Париж')])
    rounds[2]['settings'] = dict(themes=[dict(name='Кино', tracks=[
        dict(audio=origin + '/quiz-party/intro.mp3', correct='Рим')])])
    api('pack/p', dict(id='p', name='Репетиция', theme='classic', rounds=rounds, settings=dict(play_mode='phones')))
    teams = [api('teams', dict(name=n, game_id='test')) for n in
             ['Очень длинное название команды', 'Север', 'Запад', 'Юг', 'Восток']]

    def move(i, **bag):
        api('session', dict(game_id='test', pack_id='p', phase='question', round_number=i,
                            question_index=0, timer_started_at=None, reveal=False, melody=bag), 'PATCH')

    def page(role, w, team=None):
        p = browser.new_page(viewport=dict(width=w, height=720 if not role else 695),
                             has_touch=True, is_mobile=bool(role), service_workers='block')
        p.set_default_timeout(45000)
        p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        p.on('pageerror', lambda e: errors.append(str(e)))
        if team:
            p.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
        else:
            p.add_init_script(f'localStorage.setItem("qp-local-pin","{pin}")')
        p.goto(origin + '/quiz-party/#/' + role, wait_until='commit')
        return p

    def shot(tag):
        a.evaluate('document.fonts.ready.then(()=>true)')
        assert a.evaluate('document.documentElement.scrollWidth <= innerWidth')
        a.screenshot(path=out / f'{tag}.jpg', quality=68, timeout=30000)
        print(tag, flush=True)

    move(0)
    a = page('admin', 320)
    a.set_viewport_size(dict(width=320, height=568))
    expect(a.get_by_text('ожидание таймера', exact=False)).to_be_visible(timeout=45000)
    shot('waiting')
    move(0, rv=dict(qid='q0', phase=1, phaseSec=30, startedAt=stamp()))
    a.get_by_text('осталось', exact=False).first.wait_for()
    assert 'осталось 0 сек' not in a.locator('body').inner_text()
    shot('countdown')
    phones = [page('player', w, t) for w, t in zip([320, 360, 375, 393, 430], teams)]
    move(0, rv=dict(qid='q0', phase=1, phaseSec=120, startedAt=stamp()))
    for i, phone in enumerate(phones):
        phone.get_by_placeholder('Слово').fill('РИМ' if i < 3 else 'ПАРИЖ')
        phone.locator('.pl-send').tap()
        phone.locator('.qp-checks[data-state=saved]').wait_for()
    first = phones[0]
    first.get_by_placeholder('Слово').fill('ПРАВКА')
    expect(first.locator('.qp-checks[data-state=saved]')).to_have_count(0)
    first.reload()
    expect(first.get_by_placeholder('Слово')).to_have_value('РИМ', timeout=15000)
    first.locator('.qp-checks[data-state=saved]').wait_for()
    rows = api('answers')
    assert len(rows) == len(set(r['team_id'] for r in rows)) == 5
    for row in rows:
        api('answers/' + row['id'], dict(is_correct=row['answer_text'] == 'РИМ'), 'PATCH')
    move(0, rv=dict(qid='q0', phase='review'))
    for i, phone in enumerate(phones):
        phone.get_by_text('Верно' if i < 3 else 'Неверно', exact=True).wait_for()
        phone.close()
    print('Five grades and reload OK', flush=True)
    move(0, rv=dict(qid='q0', phase=1, phaseSec=30, startedAt=stamp(-35)))
    a.get_by_text('осталось 0 сек', exact=False).wait_for()
    a.get_by_label('Команды', exact=True).first.tap()
    a.get_by_text('Таблица результатов', exact=False).first.tap()
    table = a.locator('.adm-score-wrap')
    table.wait_for()
    for w, height in [(320, 568), (393, 695)]:
        a.set_viewport_size(dict(width=w, height=height))
        for end in [0, 1]:
            table.evaluate('(e,end)=>{e.scrollLeft=end*e.scrollWidth}', end)
            a.wait_for_timeout(300)
            assert table.evaluate("""e=>{
                const b=e.getBoundingClientRect(), cells=[...e.querySelectorAll('tr > :last-child')]
                return cells.length===6 && cells.every(c=>{
                    const r=c.getBoundingClientRect()
                    return r.right<=b.right+1 && r.left>=b.left && r.width>=40
                })
            }""")
            if not end:
                shot(f'totals-{w}')
    for _ in range(2):
        a.locator('.adm-ov-close:visible').last.tap()

    move(1, race=dict(game='test', round=1, stage='betting'))
    start = a.locator('.remote-slot').get_by_text('Начать забег')
    start.wait_for()
    expect(start).to_be_disabled()
    api('answers', [dict(team_id=t['id'], game_id='test', question_ref='q-race-1',
                         round_number=1, answer_text=str(i + 1)) for i, t in enumerate(teams)])
    a.get_by_text('5 / 5', exact=False).first.wait_for()
    expect(start).to_be_enabled()
    shot('start')
    start.tap()
    a.get_by_text('ПОДГОТОВКА ГОНКИ', exact=False).first.wait_for()
    assert api('session')['melody']['race']['stage'] == 'preparing'
    move(2, stage='snippet', key='0-0', order=[teams[0]['id']])
    accept = a.get_by_text('ПРИНИМАЕМ ОТВЕТ', exact=False)
    accept.wait_for()

    # Между нажатием и первой записью проектор опережает пульт.
    def ahead(route):
        if route.request.method in ('POST', 'PATCH', 'PUT'):
            move(2, stage='answering', key='0-0', order=[teams[0]['id']], deadline=stamp(90))
            a.unroute('**/api/**', ahead)
        route.fallback()

    a.route('**/api/**', ahead)
    accept.tap()
    a.get_by_text('Сверьте этап на экране', exact=False).first.wait_for(timeout=15000)
    assert 'НЕТ СВЯЗИ' not in a.locator('body').inner_text().upper()
    assert api('session')['melody']['stage'] == 'answering'
    shot('stale')
    # Реальный отказ записи должен отличаться от смены этапа.
    a.get_by_text('ждём ответ', exact=False).first.wait_for()
    move(2, stage='snippet', key='0-0', order=[teams[0]['id']])
    accept.wait_for()

    def offline(route):
        if route.request.method in ('POST', 'PATCH', 'PUT'):
            route.abort('internetdisconnected')
        else:
            route.fallback()

    a.route('**/api/**', offline)
    accept.tap()
    a.get_by_text('Нет связи', exact=False).first.wait_for(timeout=20000)
    assert api('session')['melody']['stage'] == 'snippet'
    a.unroute('**/api/**', offline)
    shot('offline')
    assert not errors, errors
    print('Host checks OK', flush=True)
    move(2, stage='listen', key='0-0')
    phones = [page('player', w, t) for w, t in zip([320, 360, 375, 393, 430], teams)]
    for p in phones:
        p.locator('.mel-wait').wait_for()
    move(2, stage='bidding', key='0-0', bidOpensAt=stamp(3), deadline=stamp(65))
    projector = page('', 1280)
    for i, p in enumerate(phones):
        p.locator('.mel-keys button').nth(i).tap()
    expect(a.get_by_text('ставка принята', exact=False)).to_have_count(5, timeout=35000)
    assert len({r['team_id'] for r in api('answers') if r['round_number'] == 2}) == 5
    projector.get_by_text('ставка принята', exact=False).first.wait_for()
    shot('bids')
    assert not errors, errors
    print('Five teams OK', flush=True)
    for i in range(3, 9):
        move(i)
        for j, p in enumerate(phones):
            p.locator('.pl-opt').nth(int(j >= 3)).tap(timeout=15000)
            p.locator('.qp-checks[data-state=saved]').first.wait_for(timeout=15000)
        rows = [r for r in api('answers') if r['round_number'] == i]
        assert len(rows) == len(set(r['team_id'] for r in rows)) == 5, rows
        for row in rows:
            api('answers/' + row['id'], dict(is_correct=row['answer_text'] == 'А'), 'PATCH')
        api('session', dict(phase='scoreboard'), 'PATCH')
        for p in phones:
            p.get_by_text('ПОДВОДИМ ИТОГИ…').wait_for(timeout=15000)
        expect(projector.locator('.sb-name')).to_have_count(5, timeout=15000)
        assert sorted(projector.locator('.sb-name').all_text_contents()) == sorted(t['name'] for t in teams)
        print('Scoreboard OK', i+1, projector.locator('.sb-row .total').all_text_contents(), flush=True)
    api('session', dict(phase='finale'), 'PATCH')
    for p in phones:
        p.get_by_text('ИГРА ЗАВЕРШЕНА').wait_for(timeout=15000)
    assert not errors, errors
    print('Finale OK', flush=True)


with local_game(sys.argv[1]) as game, sync_playwright() as pw:
    output = Path(sys.argv[2])
    output.mkdir(exist_ok=True, parents=True)
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    run(browser, *game, output)
    browser.close()
