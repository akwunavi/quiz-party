"""python3 -B scripts/e2e/remote-recovery.py dist"""
from datetime import datetime, timezone, timedelta
import json
import shutil
import sys

from playwright.sync_api import sync_playwright, expect
from local_game import local_game


def button(page, name):
    return page.get_by_role('button', name=name, exact=True)


def hold_write(page, name):
    page.evaluate("""() => {
        const send = window.fetch
        window.race = {}
        window.fetch = async (...args) => {
            if (args[1]?.method !== 'PATCH' || !String(args[0]).includes('/api/session?ifStateRev='))
                return send(...args)
            // Если за время ожидания второго пульта истёк таймаут транспорта,
            // наблюдаем ответ штатного повтора, не создавая нового запроса.
            if (!race.release) await new Promise(resolve => race.release = resolve)
            const result = await send(...args)
            window.fetch = send
            race.status = result.status
            return result
        }
    }""")
    button(page, name).tap()
    page.wait_for_function('!!race.release', timeout=7000)


def race(a, b, name):
    # Обе вкладки уже прочитали комнату. Пропускаем записи только после обоих нажатий.
    for page in [a, b]:
        hold_write(page, name)
    for page in [a, b]:
        page.evaluate('race.release()')
    for page in [a, b]:
        page.wait_for_function('!!race.status', timeout=7000)
    codes = sorted(page.evaluate('race.status') for page in [a, b])
    print(name, codes)
    assert codes == [200, 412]


def check(browser, origin, pin, api):
    teams = [api('teams', dict(name=f'Команда {i}', game_id='test')) for i in range(5)]
    questions = [dict(id=f'q{i}', position=i, question_text=f'Город {i}', media={}, service={},
                      answer=dict(mode='free_text', correct='Париж')) for i in range(3)]
    rounds = [dict(id=f'r{i}', position=i, mechanic=kind, title_lines=['Города'], settings={}, rules=[],
                   timer_seconds=120, questions=questions[:1] if i == 0 else questions[1:])
              for i, kind in enumerate(['sprint', 'standard'])]
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=rounds, settings=dict(play_mode='phones')))

    def start(index):
        api('session', dict(game_id='test', pack_id='p', phase='question', round_number=index,
                            question_index=0, timer_started_at=datetime.now(timezone.utc).isoformat(timespec='milliseconds'),
                            reveal=False), 'PATCH')

    start(0)
    errors = []

    def screen(role, width, team=None, existing=None):
        ctx = existing or browser.new_context(viewport=dict(width=width, height=800), has_touch=True, service_workers='block')
        if not existing:
            ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append(str(e)))
        if not existing:
            key, value = ('qp-team', json.dumps(team)) if team else ('qp-local-pin', str(pin))
            page.add_init_script(f'localStorage.setItem("{key}", {json.dumps(value)})')
        page.goto(origin + '/quiz-party/#/' + role, wait_until='commit')
        return page

    a = screen('admin', 360)
    host = screen('', 1280)
    phones = [screen('player', w, t) for w, t in zip([360, 375, 393, 412, 430], teams)]
    for phone in phones:
        expect(phone.get_by_role('timer')).to_be_visible(timeout=30000)
    expect(button(a, 'Пауза')).to_be_enabled(timeout=20000)
    before = api('session')
    first = phones[0].get_by_role('timer').inner_text()
    ctx = a.context
    a.close()
    expected = {}
    for phone, team in zip(phones, teams):
        expected[team['id']] = team['name']
        phone.get_by_placeholder('Ответ', exact=True).fill(team['name'])
        phone.locator('.pl-send').tap()
    for phone in phones:
        expect(phone.locator('.pl-receipt[data-confirmed=true]')).to_be_visible(timeout=12000)
    a = screen('admin', 360, existing=ctx)
    expect(button(a, 'Пауза')).to_be_enabled(timeout=25000)
    a.reload(wait_until='commit')
    expect(button(a, 'Пауза')).to_be_enabled(timeout=25000)
    assert first != phones[0].get_by_role('timer').inner_text()
    assert api('session') == before
    print('close, reopen, reload OK', first, phones[0].get_by_role('timer').inner_text())
    b = screen('admin', 393)
    expect(button(b, 'Пауза')).to_be_enabled(timeout=25000)
    race(a, b, 'Пауза')
    for page in [a, b, host]:
        expect(page.locator('.game-pause-screen')).to_be_visible(timeout=8000)
    for phone in phones:
        expect(phone.get_by_text('Таймер на паузе')).to_be_visible(timeout=8000)
    paused = api('session')
    assert paused['state_rev'] == before['state_rev'] + 1 and paused['paused_at']
    race(a, b, 'Продолжить игру')
    for page in [a, b, host]:
        expect(page.locator('.game-pause-screen')).to_have_count(0, timeout=8000)
    for phone in phones:
        expect(phone.get_by_text('Таймер на паузе')).to_have_count(0, timeout=8000)
    after = api('session')
    assert after['state_rev'] == paused['state_rev'] + 1 and not after['paused_at']
    delta = after['pause_ms'] - before['pause_ms']
    assert datetime.fromisoformat(after['timer_started_at'].replace('Z','+00:00')) - datetime.fromisoformat(before['timer_started_at'].replace('Z','+00:00')) == timedelta(milliseconds=delta)
    print('single shift', delta)
    # Закрываем вкладку после записи на сервере, до получения подтверждения.
    a.evaluate("""() => {
        const send = window.fetch
        window.fetch = async (...args) => {
            const response = await send(...args)
            if (args[1]?.method === 'PATCH' && String(args[0]).includes('/api/session?ifStateRev=') &&
                Object.hasOwn(JSON.parse(args[1].body), 'paused_at')) {
                window.committed = response.status
                return new Promise(() => {})
            }
            return response
        }
    }""")
    button(a, 'Пауза').tap()
    a.wait_for_function('window.committed === 200', timeout=7000)
    a.close()
    expect(button(b, 'Продолжить игру')).to_be_enabled(timeout=10000)
    saved = api('session')
    a = screen('admin', 360, existing=ctx)
    expect(button(a, 'Продолжить игру')).to_be_enabled(timeout=25000)
    assert api('session') == saved and saved['paused_at']
    button(b, 'Продолжить игру').tap()
    expect(button(a, 'Пауза')).to_be_enabled(timeout=10000)
    assert api('session')['question_index'] == 0
    print('closed before receipt, resumed on second remote OK')
    # Устаревший возврат к заставке не должен закрыть уже начатый другой раунд.
    hold_write(a, '← НАЗАД')
    start(1)
    a.evaluate('race.release()')
    a.wait_for_function('race.status === 412', timeout=5000)
    print('stale back rejected')
    for page in [a, b]:
        expect(button(page, 'Дальше')).to_be_enabled(timeout=10000)
    # Задерживаем переход между чтением и записью. За это время другой
    # ведущий успевает поставить паузу и снять её на том же вопросе.
    hold_write(b, 'Дальше')
    cur = api('session')
    api(f"session?ifStateRev={cur['state_rev']}", dict(paused_at=datetime.now(timezone.utc).isoformat()), 'PATCH')
    a.wait_for_timeout(80)
    api(f"session?ifStateRev={cur['state_rev']+1}", dict(paused_at=None), 'PATCH')
    resumed = api('session')
    assert resumed['pause_ms'] > cur['pause_ms']
    b.evaluate('race.release()')
    b.wait_for_function('race.status === 412', timeout=5000)
    # Опрос идёт каждые 2000 мс. Активная кнопка сама по себе не означает,
    # что оба экрана уже отрисовали состояние после короткой паузы.
    for page in [a, b]:
        expect(page.locator('.remote-head')).to_have_attribute(
            'data-state-rev', str(resumed['state_rev']), timeout=7000)
    result = api('session')
    print('question index after delayed command', result['question_index'])
    assert result['question_index'] == 0 and result['timer_started_at'] == resumed['timer_started_at']
    for page in [a, b]:
        expect(button(page, 'Дальше')).to_be_enabled(timeout=10000)
    race(a, b, 'Дальше')
    expect(host.get_by_text('Город 2', exact=False).first).to_be_visible(timeout=12000)
    state = api('session')
    assert state['phase'] == 'question' and state['question_index'] == 1 and state['round_number'] == 1
    assert {r['team_id']: r['answer_text'] for r in api('answers')} == expected
    assert not errors, errors
    print('second question, five answers OK')


with sync_playwright() as pw, local_game(sys.argv[1]) as args:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    check(browser, *args)
    browser.close()
