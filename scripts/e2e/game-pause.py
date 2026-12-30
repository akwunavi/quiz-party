"""python3 -B scripts/e2e/game-pause.py BUILD_DIR SCREEN_DIR [--five] [--reconnect]"""
import json
from pathlib import Path
import shutil
import sys
from time import monotonic
from datetime import datetime, timezone, timedelta

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, mode, origin, pin, api):
    reconnect = mode == 'phones' and '--reconnect' in sys.argv
    names = ['Альфа', 'Бета', 'Гамма', 'Дельта', 'Омега'][:5 if reconnect or '--five' in sys.argv else 1]
    teams = [api('teams', dict(name=name, game_id='test')) for name in names]
    question = dict(id='q', position=0, question_text='Назовите город', media={}, service={},
                    answer=dict(mode='free_text', correct='Париж'))
    rnd = dict(id='r', mechanic='sprint' if mode=='phones' else 'standard', title_lines=['Города'], settings={}, rules=[],
               timer_seconds=120, questions=[question])
    # Оставляем время для сверки очереди при сетевом откате опроса до 10 с.
    # Меняем только интервал до разбора в тестовом пакете, не срок приёма.
    if reconnect:
        rnd['settings']['afterTimerSec'] = 20
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=[rnd], settings=dict(play_mode=mode)))
    # Как у Date.toISOString в пульте, точность до миллисекунд.
    start = datetime.now(timezone.utc).isoformat(timespec='milliseconds')
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, timer_started_at=start, reveal=False), 'PATCH')
    errors = []

    def screen(role, width, height, team=None):
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True, service_workers='block')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        if role == 'player':
            page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
        else:
            page.add_init_script(f'localStorage.setItem("qp-local-pin", {json.dumps(str(pin))})')
        page.goto(origin + '/quiz-party/#/' + role, wait_until='commit')
        return page

    admin = screen('admin', 360, 740)
    host = screen('', 1280, 720)
    pages = [admin, host]
    if mode == 'phones':
        players = []
        for team, width in zip(teams, [393, 360, 375, 412, 430]):
            phone = screen('player', width, 852, team)
            expect(phone.get_by_placeholder('Ответ', exact=True)).to_be_visible(timeout=30000)
            players.append(phone)
        pages.extend(players)
    pause = admin.get_by_role('button', name='Пауза', exact=True)
    expect(pause).to_be_visible(timeout=20000)
    for width, height in [(320, 568), (393, 852), (740, 360), (360, 740)]:
        admin.set_viewport_size(dict(width=width, height=height))
        admin.wait_for_timeout(200)
        buttons = admin.locator('.remote-tools button')
        expect(buttons).to_have_count(5)
        assert buttons.evaluate_all("""buttons => buttons.every((b, i) => {
            const box = b.getBoundingClientRect()
            const hit = document.elementFromPoint(box.left + box.width/2, box.top + box.height/2)
            return b.scrollWidth <= b.clientWidth+1 && box.width >= 44 && box.height >= 44 &&
                box.left >= 0 && box.right <= innerWidth+1 && box.top >= 0 && box.bottom <= innerHeight+1 &&
                (!i || buttons[i-1].getBoundingClientRect().right <= box.left) && b.contains(hit)
        })"""), (mode, width, height)
        admin.screenshot(path=out / f'{mode}-dock-{width}.png')
    # Wait until initial projector navigation has finished stopping old media.
    if mode == 'paper':
        expect(host.locator('body')).to_contain_text('Назовите город', timeout=20000)
    host.evaluate('''async () => {
        const canvas = document.createElement('canvas')
        const video = document.createElement('video')
        video.muted = true
        video.id = 'pause-test'
        video.srcObject = canvas.captureStream(10)
        document.body.appendChild(video)
        canvas.getContext('2d').fillRect(0,0,10,10)
        await video.play()
    }''')
    assert not host.locator('#pause-test').evaluate('(el) => el.paused')
    if mode == 'phones':
        player = players[0]
        answer = player.get_by_placeholder('Ответ', exact=True)
        answer.fill('Париж')
        start = (datetime.now(timezone.utc) - timedelta(seconds=102 if reconnect else 112)).isoformat(timespec='milliseconds')
        api('session', dict(timer_started_at=start), 'PATCH')
        admin.wait_for_timeout(3000)
    # Сервер применяет первую запись, но пульт не получает подтверждение.
    # Повторный PATCH с прежней версией должен получить конфликт без второго сдвига.
    # В бумажном режиме теряем и ответ на повтор, остаётся контрольное чтение.
    drops = 2 if mode == 'paper' else 1
    injection = """drops => {
      const request = window.fetch
      window.loss = {writes: [], errors: 0, drops}
      new MutationObserver(records => {
        for (const record of records) for (const node of record.addedNodes) {
          if (node.nodeType === 1 && (node.matches('.game-pause-error') || node.querySelector('.game-pause-error')))
            loss.errors++
        }
      }).observe(document.body, {subtree:true, childList:true})
      window.fetch = async (...args) => {
        const [path, init] = args
        const response = await request(...args)
        if (String(path).includes('/api/session?ifStateRev=') && init.method === 'PATCH' &&
            Object.hasOwn(JSON.parse(init.body), 'paused_at')) {
          loss.writes.push(response.status)
          if (loss.drops > 0) {
            loss.drops--
            throw new TypeError('network failure after commit')
          }
        }
        return response
      }
    }"""
    before = api('session')
    admin.evaluate(injection, drops)
    pause.tap()
    for page in (admin, host):
        expect(page.get_by_role('heading', name='Пауза')).to_be_visible(timeout=8000)
    host.wait_for_function("document.querySelector('#pause-test').paused")
    paused = api('session')
    assert paused['state_rev'] == before['state_rev'] + 1 and paused['paused_at']
    admin.wait_for_function('loss.writes.length >= 2')
    pause_result = admin.evaluate('loss')
    print('pause after lost receipt', pause_result)
    assert pause_result['writes'] == [200, 412]
    if mode == 'phones':
        for phone in players:
            expect(phone.get_by_text('Таймер на паузе')).to_be_visible(timeout=7000)
        player.wait_for_timeout(350)
        frozen = player.get_by_role('timer').inner_text()
        player.wait_for_timeout(16000 if reconnect else 5600)
        for phone in players:
            expect(phone.get_by_role('timer')).to_have_text(frozen)
        print('frozen', len(players), frozen)
        assert (datetime.now(timezone.utc)-datetime.fromisoformat(start)).total_seconds() > 120
        expect(answer).to_have_value('Париж')
        player.screenshot(path=out / 'player-paused.png')
        for index, phone in enumerate(players):
            if index:
                phone.get_by_placeholder('Ответ', exact=True).fill(names[index])
            phone.locator('.pl-send').tap()
        expected = {team['id']: names[i] if i else 'Париж' for i, team in enumerate(teams)}
        for _ in range(30):
            rows = api('answers')
            if len(rows) == len(expected) and {r['team_id']: r['answer_text'] for r in rows} == expected:
                break
            player.wait_for_timeout(100)
        else:
            raise AssertionError('answer not saved during pause')
    if reconnect:
        draft, queued = players[-2:]
        for phone, text in [(draft, 'Лион'), (queued, 'Рим')]:
            expect(phone.locator('.pl-card .qp-checks[data-state=saved]')).to_be_visible()
            phone.context.set_offline(True)
            phone.get_by_placeholder('Ответ', exact=True).fill(text)
        queued.locator('.pl-send').tap()
        queued.wait_for_function("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').length === 1", timeout=5000)
    admin.reload(wait_until='commit')
    expect(admin.get_by_role('button', name='Продолжить игру')).to_be_visible(timeout=20000)
    if mode == 'phones':
        player.reload(wait_until='commit')
        expect(player.get_by_text('Таймер на паузе')).to_be_visible(timeout=15000)
        expect(answer).to_have_value('Париж', timeout=15000)
    host.reload(wait_until='commit')
    expect(host.locator('.game-pause-screen')).to_be_visible(timeout=10000)
    for width in [1280, 1920]:
        host.set_viewport_size(dict(width=width, height=width*9//16))
        host.screenshot(path=out / (mode + str(width) + '.png'))
    admin.screenshot(path=out / (mode + '-paused.png'))
    resume = admin.get_by_role('button', name='Продолжить игру')
    admin.context.set_offline(True)
    resume.tap()
    expect(admin.locator('.game-pause-error')).to_be_visible(timeout=20000)
    assert api('session')['paused_at'] is not None
    expect(resume).to_be_enabled()
    for width, height in [(568, 320), (320, 568), (360, 740)]:
        admin.set_viewport_size(dict(width=width, height=height))
        assert resume.evaluate("""button => {
            const box = button.getBoundingClientRect()
            return box.left >= 0 && box.right <= innerWidth && box.top >= 0 && box.bottom <= innerHeight &&
                button.contains(document.elementFromPoint(box.left + box.width/2, box.top + box.height/2))
        }"""), (mode, width, height)
        admin.screenshot(path=out / f'{mode}-offline-{width}.png')
    admin.context.set_offline(False)
    admin.evaluate(injection, drops)
    resume.tap()
    if reconnect:
        expect(host.locator('.game-pause-screen')).to_have_count(0, timeout=8000)
        # Устройство уже видит сеть, но первая сверка сессии ещё не проходит.
        # Оставляем прежние восемь секунд и проверяем фактическую доставку ниже.
        queued.evaluate("""() => {
          const request = window.fetch
          const t = performance.now()
          const events = window.rejoin = []
          const log = event => events.push([Math.round(performance.now()-t), event])
          // У изолированного Chromium доступ к локальному серверу может
          // вернуться без online. Ломаем первое успешное чтение сессии.
          let drop = true
          window.addEventListener('online', () => log('online ' + document.visibilityState), {once: true})
          window.fetch = async (...args) => {
            const path = new URL(String(args[0]), location.href).pathname
            if (path !== '/api/session' && path !== '/api/answers') return request(...args)
            try {
              const res = await request(...args)
              if (drop && path === '/api/session' && res.ok) {
                log('drop')
                drop = false
                // Сетевую ошибку локальный транспорт сразу повторяет сам.
                // Здесь ошибку должен получить сам цикл опроса сессии.
                return new Response('{"error":"first poll after reconnect"}', {
                  status: 503, headers: {'Content-Type': 'application/json'}
                })
              }
              log(path + ' ' + res.status)
              return res
            } catch (e) { log(path + ' failed'); throw e }
          }
        }""")
        for phone in [queued, draft]:
            expect(phone.get_by_text('Таймер на паузе')).to_be_visible()
            phone.context.set_offline(False)
        try:
            queued.wait_for_function("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').length === 0", timeout=8000)
        finally:
            rejoin = queued.evaluate("window.rejoin")
            print('reconnect poll ms', rejoin)
        assert [event for _, event in rejoin].count('drop') == 1, rejoin
        expect(queued.locator('.pl-card .qp-checks[data-state=saved]')).to_be_visible()
        expect(queued.get_by_placeholder('Ответ', exact=True)).to_have_value('Рим')
        expected[teams[-1]['id']] = 'Рим'
        expect(draft.get_by_placeholder('Ответ', exact=True)).to_have_value('Лион')
        expect(draft.locator('.pl-draft')).to_be_visible()
        # Подтверждение относится к прошлому ответу. У неотправленного «Лиона» галочек быть не должно.
        expect(draft.locator('.pl-card .qp-checks[data-state=saved]')).to_be_hidden()
        draft.screenshot(path=out / 'player-draft.png')
        assert {r['team_id']: r['answer_text'] for r in api('answers')} == expected
    for page in pages:
        expect(page.locator('.game-pause-screen')).to_have_count(0, timeout=8000)
    if mode == 'phones':
        for phone in players:
            expect(phone.get_by_text('Таймер на паузе')).to_have_count(0, timeout=8000)
        if reconnect:
            seconds = [int(phone.get_by_role('timer').inner_text().split()[1]) for phone in players]
            print('rejoined timers', seconds)
            assert min(seconds) > 0 and max(seconds) - min(seconds) <= 1, seconds
            # Ещё одна команда нажала «Отправить» вовремя, но вернулась уже после закрытия.
            late = players[2]
            trace = []
            begin = monotonic()

            def record(request, result):
                route = request.url.split('?', 1)[0].split('/')[-1]
                if route in ('session', 'server-now', 'answers'):
                    trace.append((round(monotonic() - begin, 2), request.method, route, result))

            late.on('response', lambda r: record(r.request, r.status))
            late.on('requestfailed', lambda r: record(r, 'failed'))
            late.evaluate("""() => {
                window.networkEvents = []
                for (const event of ['online','offline','qp-clock-sync','visibilitychange'])
                    window.addEventListener(event, () => window.networkEvents.push(event))
            }""")
            late.context.set_offline(True)
            late.get_by_placeholder('Ответ', exact=True).fill('Берлин')
            late.locator('.pl-send').tap()
            late.wait_for_function("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').length === 1", timeout=5000)
            expect(player.get_by_text('время вышло', exact=False).first).to_be_visible(timeout=22000)
            # Сообщение другого телефона может опережать часы сервера.
            # Возвращаем сеть только после фактического закрытия на сервере.
            end = datetime.fromisoformat(api('session')['timer_started_at'].replace('Z', '+00:00')) + timedelta(seconds=rnd['timer_seconds'])
            deadline = round(end.timestamp()*1000)
            for _ in range(40):
                now = api('server-now')['now']
                if now >= deadline:
                    break
                late.wait_for_timeout(50)
            assert now >= deadline
            pending, = late.evaluate("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]')")
            assert pending['answer_text'] == 'Берлин'
            print('late reconnect ms', now - deadline, 'queue deadline delta', pending.get('expiresAt', 0) - deadline)
            late.context.set_offline(False)
            connected = monotonic()
            try:
                late.wait_for_function("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').length === 0",
                                       timeout=12000, polling=100)
            finally:
                print('reconnect', round(connected - begin, 2), 'checked', round(monotonic() - connected, 2),
                      'requests', trace, 'browser', late.evaluate("""() => ({
                        events: window.networkEvents, online: navigator.onLine, visible: document.visibilityState,
                        queue: JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').map(x => ({
                            verifyOnly: !!x.verifyOnly, expired: x.expiresAt <= Date.now()
                        }))
                      })"""))
                assert {r['team_id']: r['answer_text'] for r in api('answers')} == expected
                print('server retained five accepted answers')
            actual = {r['team_id']: r['answer_text'] for r in api('answers')}
            print('saved before review', actual[teams[2]['id']])
            assert actual == expected
            expect(late.get_by_role('timer')).to_have_text('Время вышло')
            expect(late.locator('.pl-card .qp-checks[data-state=error]')).to_be_visible()
            late.screenshot(path=out / 'player-late-edit.png')
        assert {r['team_id']: r['answer_text'] for r in api('answers')} == expected
    state = api('session')
    assert state['paused_at'] is None and state['phase'] == 'question'
    assert datetime.fromisoformat(state['timer_started_at'].replace('Z','+00:00')) > datetime.fromisoformat(start)
    admin.wait_for_function('loss.writes.length >= 2')
    resume_result = admin.evaluate('loss')
    print('resume after lost receipt', resume_result)
    assert resume_result['writes'] == [200, 412]
    assert state['state_rev'] == paused['state_rev'] + 1
    elapsed = state['pause_ms'] - paused['pause_ms']
    old_timer = datetime.fromisoformat(paused['timer_started_at'].replace('Z', '+00:00'))
    new_timer = datetime.fromisoformat(state['timer_started_at'].replace('Z', '+00:00'))
    assert elapsed > 0 and new_timer - old_timer == timedelta(milliseconds=elapsed), (old_timer, new_timer, elapsed)
    print('timer shift ms', elapsed)
    if reconnect:
        # После автоперехода форма с квитанцией исчезает. На разборе должна
        # остаться именно принятая версия, даже после перезагрузки телефона.
        review = late.locator('.pl-review-row .txt')
        expect(review).to_have_text(names[2], timeout=30000)
        reviewed = api('session')
        assert reviewed['phase'] == 'show_answers' and reviewed['state_rev'] == state['state_rev'] + 1
        late.reload(wait_until='commit')
        expect(review).to_have_text(names[2], timeout=20000)
        assert {r['team_id']: r['answer_text'] for r in api('answers')} == expected
        print('review after late edit and reload OK')
    assert pause_result['errors'] == resume_result['errors'] == 0
    assert not errors, errors
    for page in pages:
        page.close()
    print(mode, 'OK')


out = Path(sys.argv[2])
out.mkdir(exist_ok=True, parents=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
    for mode in ('phones', 'paper'):
        with local_game(sys.argv[1]) as args:
            check(browser, mode, *args)
    browser.close()
