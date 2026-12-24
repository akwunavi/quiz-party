"""python3 -B scripts/e2e/reveal-recovery.py dist"""
from datetime import datetime, timezone, timedelta
import json
import shutil
import sys
from playwright.sync_api import sync_playwright, expect
from local_game import local_game


def check(browser, origin, pin, api):
    teams = [api('teams', dict(name=f'Команда {i}', game_id='test')) for i in range(5)]
    q = dict(id='q1', position=0, question_text='', media={}, service={},
             answer=dict(mode='crossword_word', word='МОРКОВЬ'))
    rnd = dict(id='r', title_lines=['3 попытки'], mechanic='four_pics', questions=[q],
               settings=dict(p1Sec=30,p2Sec=60,p3Sec=30), rules=[], timer_seconds=30)
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=[rnd], settings=dict(play_mode='phones')))

    def phase(n, left=30):
        duration = max(30, left)
        start = (datetime.now(timezone.utc)+timedelta(seconds=left-duration)).isoformat(timespec='milliseconds')
        rv = dict(qid='q1', phase=n, startedAt=start, phaseSec=duration) if n != 'review' else dict(qid='q1', phase=n)
        api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                            question_index=0, reveal=False, melody=dict(rv=rv)), 'PATCH')

    phase(1, 120)
    host = browser.new_page(viewport=dict(width=1280,height=720), service_workers='block')
    errors = []
    host.on('pageerror', lambda e: errors.append(str(e)))
    host.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    host.add_init_script(f'if (location.origin === "{origin}") localStorage.setItem("qp-local-pin", "{pin}")')
    host.goto(origin+'/quiz-party/#/', wait_until='commit')
    timer = host.locator('.rv-screen .timer-num')
    expect(timer).to_be_visible(timeout=30000)
    phase(1, 4)
    expect(timer).to_have_text('2', timeout=7000)
    host.context.set_offline(True)
    host.wait_for_timeout(6500)
    assert api('session')['melody']['rv']['phase'] == 1
    host.context.set_offline(False)
    for _ in range(40):
        second = api('session')['melody']['rv']
        if second['phase'] == 2:
            break
        host.wait_for_timeout(200)
    print('reconnect', second, errors)
    assert second['phase'] == 2 and second['phaseSec'] == 60
    host.goto('about:blank')
    # Телефон отправляет на последней секунде. До сервера ответ доходит на второй подсказке.
    phase(1, 120)
    player = browser.new_page(viewport=dict(width=390, height=800), has_touch=True, service_workers='block')
    player.on('pageerror', lambda e: errors.append(str(e)))
    player.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(teams[1])}))')
    player.goto(origin+'/quiz-party/#/player', wait_until='commit')
    player.get_by_placeholder('Слово').fill('Морковь', timeout=20000)
    phase(1, 5)
    expect(player.get_by_role('timer')).to_have_text('Осталось 2 с', timeout=8000)
    player.context.set_offline(True)
    player.wait_for_function("""() => {
        if (document.querySelector('[role=timer]')?.textContent !== 'Осталось 1 с') return false
        const send = document.querySelector('.pl-send')
        if (!send || send.disabled) return false
        send.click()
        return true
    }""", timeout=4000)
    player.wait_for_function("!!localStorage.getItem('qp-answer-queue')", timeout=3000)
    assert not api('answers')
    player.wait_for_timeout(4100)
    phase(2, 60)
    player.context.set_offline(False)
    expect(player.locator('.pl-sent')).to_have_text('Отправлено: Морковь', timeout=20000)
    received, = api('answers')
    assert received['stake'] == 2 and received['answer_text'] == 'Морковь'
    phase(3)
    expect(player.locator('.pl-sent')).to_contain_text('Ответ принят в фазе 2: Морковь', timeout=10000)
    print('delivery', player.locator('.pl-sent').inner_text())
    player.close()

    # Перезагрузка во время разбора. Первый запрос бланков блокируем до появления разбора.
    for i, t in enumerate(teams):
        if i == 1:
            continue
        api('answers', [dict(team_id=t['id'], game_id='test', round_number=0, question_ref='q-q1',
                             answer_text='Репа' if i == 3 else 'Морковь', stake=[1,2,3,2,1][i])])
    rows = api('answers')
    api('answers/'+rows[4]['id'], dict(is_correct=False), 'PATCH')
    phase('review')
    held = []

    def delay(r):
        if r.request.method == 'GET':
            held.append(r)
        else:
            r.continue_()

    host.route('**/api/answers*', delay)
    host.goto(origin+'/quiz-party/#/', wait_until='commit')
    expect(host.locator('.rv-review-main')).to_be_visible(timeout=30000)
    host.wait_for_timeout(400)
    assert held
    host.unroute('**/api/answers*', delay)
    for r in held:
        r.continue_()
    for _ in range(45):
        rows = api('answers')
        if all(r.get('is_correct') is not None for r in rows):
            break
        host.wait_for_timeout(200)
    rows.sort(key=lambda r: [t['id'] for t in teams].index(r['team_id']))
    marks = [(r['stake'], r.get('is_correct')) for r in rows]
    print('review', marks, errors)
    assert marks == [(1,True),(2,True),(3,True),(2,False),(1,False)] and not errors


with sync_playwright() as pw, local_game(sys.argv[1]) as args:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    check(browser, *args)
    browser.close()
