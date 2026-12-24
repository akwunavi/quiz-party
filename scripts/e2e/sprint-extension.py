"""Ответ из очереди после двух продлений спринта. Изолированная локальная игра."""
from datetime import datetime, timezone, timedelta
import json
import shutil
import sys
from playwright.sync_api import sync_playwright, expect
from local_game import local_game


with local_game(sys.argv[1]) as (origin, pin, api), sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    team = api('teams', dict(name='Альфа', game_id='test'))
    question = dict(id='q', position=0, question_text='Город', media={}, service={},
                    answer=dict(mode='free_text', correct='Париж'))
    rnd = dict(id='r', mechanic='sprint', title_lines=['Города'], settings={}, rules=[],
               timer_seconds=120, questions=[question])
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=[rnd], settings=dict(play_mode='phones')))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0, question_index=0,
                        timer_started_at=datetime.now(timezone.utc).isoformat(timespec='milliseconds'), reveal=False), 'PATCH')

    def screen(role, key, value):
        page = browser.new_page(viewport=dict(width=390, height=844), has_touch=True, service_workers='block')
        page.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin + '/') else route.abort())
        page.add_init_script(f'localStorage.setItem("{key}", {json.dumps(value)})')
        page.goto(origin+'/quiz-party/#/'+role, wait_until='commit')
        return page

    admin = screen('admin', 'qp-local-pin', str(pin))
    phone = screen('player', 'qp-team', json.dumps(team))
    phone.get_by_placeholder('Ответ', exact=True).fill('Рим')
    admin.locator('[aria-label="Время"]').tap()
    plus = admin.get_by_text('+5 с', exact=True)
    expect(plus).to_be_visible(timeout=15000)
    start = datetime.now(timezone.utc) - timedelta(seconds=102)
    end = int(start.timestamp()*1000) + 120000
    api('session', dict(timer_started_at=start.isoformat(timespec='milliseconds')), 'PATCH')
    phone.wait_for_function("parseInt(document.querySelector('[role=timer]')?.innerText.split(' ')[1]) <= 18")
    phone.context.set_offline(True)
    phone.locator('.pl-send').tap()
    phone.wait_for_function("localStorage.getItem('qp-answer-queue')!==null")
    for i in [1, 2]:
        expect(plus).to_be_enabled(timeout=10000)
        plus.tap()
        for _ in range(60):
            session = api('session')
            actual = datetime.fromisoformat(session['timer_started_at']).timestamp()
            if abs(actual - start.timestamp() - i*5) < .01:
                break
            admin.wait_for_timeout(100)
        else:
            raise AssertionError('Таймер не продлён')
    delay = end - api('server-now')['now'] + 500
    admin.wait_for_timeout(max(0, delay))
    assert not api('answers')
    phone.context.set_offline(False)
    expect(phone.locator('.pl-receipt[data-confirmed=true]')).to_contain_text('Рим', timeout=12000)
    saved, = api('answers')
    ms = datetime.fromisoformat(saved['accepted_at']).timestamp()*1000 - end
    print('accepted ms after original deadline', ms)
    assert 0 < ms < 10000 and saved['answer_text'] == 'Рим'
    browser.close()
