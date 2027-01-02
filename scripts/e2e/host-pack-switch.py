"""Проверка смены пакета только в локальном лобби. Аргумент — путь к сборке."""
import shutil
import sys
from local_game import local_game
from playwright.sync_api import sync_playwright, expect

with local_game(sys.argv[1]) as (origin, pin, api), sync_playwright() as pw:
    for key in ['one', 'two']:
        r = dict(id='round', mechanic='race', title_lines=['Гонка'], settings={},
                 rules=[], timer_seconds=30, questions=[])
        api('pack/' + key, dict(id=key, name='Quiz ' + key, theme='classic', rounds=[r],
                                settings=dict(play_mode='phones'), status='active'))
    lobby = dict(game_id='old', pack_id='one', phase='lobby', round_number=0,
                 question_index=0, timer_started_at=None, reveal=False, melody={})
    api('session', lobby, 'PATCH')
    api('teams', dict(name='Север', game_id='old'))
    b = pw.chromium.launch(executable_path=shutil.which('chromium'))
    p = b.new_page(viewport=dict(width=320, height=568), is_mobile=True, has_touch=True, service_workers='block')
    p.set_default_timeout(60000)
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    p.add_init_script(f'localStorage.setItem("qp-local-pin","{pin}")')
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    # Нет местной копии и первый запрос пакета не прошёл. Восстанавливаем тот же сеанс.
    blocked = '**/api/pack/one*'
    p.route(blocked, lambda route: route.fulfill(status=503, json={'error': 'offline'}))
    p.goto(origin + '/quiz-party/#/admin', wait_until='commit')
    load_status = p.locator('.adm-pad[role="status"]')
    expect(load_status).to_contain_text('Не удалось загрузить игру', timeout=20000)
    p.unroute(blocked)
    load_status.get_by_role('button', name='Повторить', exact=True).tap()
    expect(p.get_by_text('Перед стартом', exact=True)).to_be_visible(timeout=15000)
    assert api('session')['game_id'] == 'old'
    print('pack retry OK', flush=True)

    def open_picker():
        p.get_by_label('Ещё', exact=True).tap()
        p.get_by_text('Пакет и офлайн', exact=True).tap()
        p.get_by_text('Сменить пакет', exact=True).tap()

    def choose():
        open_picker()
        p.locator('.adm-ov-panel select:visible').first.select_option('two')

    choose()
    launch = p.get_by_text('Создать новую игру', exact=True)
    p.once('dialog', lambda d: d.dismiss())
    launch.tap()
    assert api('session')['game_id'] == 'old'
    print('cancel OK', flush=True)

    def start_elsewhere(dialog):
        api('session', dict(phase='question', melody=dict(race=dict(seed=99, stage='running'))), 'PATCH')
        dialog.accept()

    p.once('dialog', start_elsewhere)
    launch.tap()
    p.get_by_text('ЗАБЕГ ИДЁТ', exact=False).first.wait_for()
    p.wait_for_timeout(1200)
    state = api('session')
    assert state['game_id'] == 'old' and state['melody']['race']['seed'] == 99
    print('stale selection OK', flush=True)
    api('session', lobby, 'PATCH')
    p.get_by_text('Перед стартом', exact=True).wait_for()
    choose()
    p.once('dialog', lambda d: d.accept())
    launch.tap()
    expect(p.locator('.remote-head b')).to_have_text('Quiz two', timeout=30000)
    state = api('session')
    assert state['pack_id'] == 'two' and state['game_id'] != 'old' and state['phase'] == 'lobby'
    assert not errors, errors
    print('switch OK')

    for mode, message in [('single', 'Других пакетов пока нет.'), ('error', 'Не удалось загрузить пакеты. Обновите страницу.')]:
        p.route('**/api/pack', lambda route: route.fulfill(json=[dict(id='two', name='Quiz two')])
                if mode == 'single' else route.abort())
        p.reload(wait_until='commit')
        open_picker()
        p.get_by_text(message, exact=True).wait_for()
        assert api('session')['game_id'] == state['game_id']
        print(mode, 'OK')
    assert not errors, errors
    b.close()
