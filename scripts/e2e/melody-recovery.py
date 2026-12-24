"""python3 -B scripts/e2e/melody-recovery.py dist"""
from datetime import datetime, timedelta, timezone
import re
import shutil
import sys
import time
from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def stamp(seconds=0):
    return (datetime.now(timezone.utc)+timedelta(seconds=seconds)).isoformat(timespec='milliseconds')


def check(browser, origin, pin, api):
    teams = [api('teams', dict(name=f'Команда {i}', game_id='test'))['id'] for i in range(5)]
    rnd = dict(id='r', title_lines=['Кино'], mechanic='melody', rules=[], questions=[], timer_seconds=30,
               settings=dict(themes=[dict(name='Кино', tracks=[dict(correct='Фильм', audio='')])]))
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=[rnd], settings=dict(play_mode='phones')))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0, question_index=0,
                        melody=dict(key='0-0', stage='bidding', bidOpensAt=stamp(-8), deadline=stamp(2))), 'PATCH')

    def answer(i, text, suffix='', skew=0):
        api('answers', [dict(team_id=teams[i], game_id='test', round_number=0, updated_at=stamp(skew),
                             question_ref='q-mel-0-0'+suffix, answer_text=text)])

    # У первой ставки 4 с часы клиента спешат. Делаем приём на сервере различимым даже с точностью до мс.
    for i, sec in enumerate([8, 4, 10, 4, 6]):
        time.sleep(.015)
        answer(i, str(sec), '-bid', 10 if i == 1 else 0)
    errors = []

    def screen(path, width):
        page = browser.new_page(viewport=dict(width=width, height=800), has_touch=True, service_workers='block')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        page.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
        page.goto(origin + '/quiz-party/#/' + path, wait_until='commit')
        return page

    host = screen('?nav=1', 1280)
    admin = screen('admin', 393)

    def wait(stage, attempts=100):
        for _ in range(attempts):
            m = api('session')['melody']
            if m['stage'] == stage:
                return m
            host.wait_for_timeout(200)
        raise AssertionError((stage, m, errors))

    m = wait('bids')
    order = [teams.index(t) for t in m['order']]
    print('order', order)
    assert order == [1, 3, 4, 0, 2]
    first, second = order[:2]
    api('session', dict(melody={**m, 'stage':'snippet', 'snippetSec':4, 'deadline':stamp(5)}), 'PATCH')
    expect(host.get_by_text(re.compile('Принимаем ответ', re.I)).first).to_be_visible(timeout=8000)
    host.context.set_offline(True)
    host.wait_for_timeout(6000)
    assert api('session')['melody']['stage'] == 'snippet'
    host.context.set_offline(False)
    print('online', errors)
    m = wait('answering', 35)
    assert m['order'] == [teams[i] for i in order]
    host.reload(wait_until='commit')
    expect(host.locator('.mel-big')).to_contain_text(f'Команда {first}', timeout=17000)
    restored = api('session')['melody']
    assert restored['deadline'] == m['deadline'] and restored['order'] == m['order'] and restored['turn'] == 0
    print('reload preserves active team and deadline')
    answer(first, 'Ошибка')
    accept = admin.get_by_role('button', name='✓ ВЕРНО', exact=True)
    expect(accept).to_be_enabled(timeout=15000)
    admin.get_by_role('button', name='✗ ПЕРЕДАТЬ ХОД', exact=True).evaluate('b => { b.click(); b.click() }')
    assert wait('passed')['turn'] == 1
    answer(second, 'Фильм!')
    expect(admin.get_by_text(f'ХОД ПЕРЕДАН · Команда {second}', exact=True)).to_be_visible(timeout=12000)
    expect(admin.locator('.adm-correct b').filter(has_text='Фильм!').first).to_be_visible(timeout=12000)
    expect(accept).to_be_enabled()
    accept.evaluate('b => { b.click(); b.click() }')
    m = wait('reveal', 40)
    host.wait_for_timeout(1500)
    rows = [r for r in api('answers') if r['question_ref']=='q-mel-0-0']
    print('points', m.get('wonPts'), [(teams.index(r['team_id']),r['stake'],r['is_correct']) for r in rows], errors)
    assert len(rows) == 2
    assert m['wonTeam'] == teams[second] and m['wonPts'] == .5
    assert {r['team_id']:(r['stake'],r['is_correct']) for r in rows} == {teams[first]:(0,False),teams[second]:(.5,True)}
    assert not errors, errors


with sync_playwright() as pw, local_game(sys.argv[1]) as args:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    check(browser, *args)
    browser.close()
