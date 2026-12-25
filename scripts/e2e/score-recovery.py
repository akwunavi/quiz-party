"""python3 -B scripts/e2e/score-recovery.py dist"""
from datetime import datetime, timezone
import re
import shutil
import sys
from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, origin, pin, api):
    names = ['Альфа', 'Бета', 'Гамма', 'Дельта', 'Омега']
    teams = [api('teams', dict(name=n, game_id='test')) for n in names]
    rounds = [dict(id=str(i), mechanic=kind, title_lines=[kind], settings={}, rules=[],
                   off_scoreboard=i == 1, timer_seconds=120,
                   questions=[dict(id=str(i), position=0, question_text='Вопрос', media={}, service={},
                                   answer=dict(mode='free_text', correct='Париж'))])
              for i, kind in enumerate(['standard', 'standard', 'four_pics'])]
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=rounds, settings=dict(play_mode='phones')))
    start = datetime.now(timezone.utc).isoformat(timespec='milliseconds')
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, timer_started_at=start, reveal=False), 'PATCH')

    def submit(i, scores):
        api('answers', [dict(team_id=t['id'], game_id='test', question_ref=f'q-{i}', round_number=i,
                             answer_text='Париж', stake=stake, is_correct=correct)
                        for t, (stake, correct) in zip(teams, scores)])

    submit(0, [(None, True), (None, True), (None, False), (None, False), (None, True)])
    ctx = browser.new_context(service_workers='block', has_touch=True)
    ctx.set_default_timeout(30000)
    ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    ctx.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    errors = []
    host, admin = ctx.new_page(), ctx.new_page()
    for page, w, h, role in [(admin, 393, 852, 'admin'), (host, 1280, 720, '')]:
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d: d.accept())
        page.set_viewport_size(dict(width=w, height=h))
        page.goto(origin + '/quiz-party/#/' + role, wait_until='commit')

    repeat = admin.get_by_role('button', name=re.compile('повтор вопроса', re.I))
    repeat.tap()
    for _ in range(40):
        if api('session')['timer_started_at'] != start:
            break
        admin.wait_for_timeout(150)
    assert api('session')['timer_started_at'] != start and len(api('answers')) == 5
    print('repeat OK')
    submit(1, [(None, False), (None, True), (None, True), (None, True), (None, True)])
    submit(2, [(1, True), (2, True), (3, True), (1, False), (3, True)])
    api('session', dict(phase='scoreboard', round_number=2, question_index=0), 'PATCH')
    admin.locator('[aria-label="Команды"]').tap()
    panel = admin.locator('.adm-ov-panel').last
    panel.get_by_text('Ручная коррекция баллов', exact=False).tap()
    form = admin.locator('.adm-adjust-form')
    form.locator('select').first.select_option(label='Гамма')
    form.locator('select').last.select_option('2')
    remove = admin.locator('.adm-adjust-row button')
    # Повтор того же числа меняет updated_at, хотя на экране всё ещё +2.
    # До свежего чтения нельзя удалять поправку по прежней версии строки.
    def drop_read(route):
        if route.request.method == 'GET':
            route.abort()
        else:
            route.continue_()

    for i, points in enumerate(['1', '2', '2']):
        if i == 2:
            admin.route('**/api/answers?*', drop_read)
        form.locator('input').first.fill(points)
        form.get_by_text('Сохранить').tap()
        expect(form.locator('input').first).to_have_value('')
        if i == 2:
            expect(remove).to_be_disabled(timeout=1500)
            admin.unroute('**/api/answers?*', drop_read)
            expect(remove).to_be_enabled(timeout=15000)
        expect(admin.locator('.adm-adjust-plus')).to_have_text('+' + points, timeout=10000)
    expect(admin.locator('.adm-adjust-row')).to_have_count(1, timeout=10000)
    assert len(api('answers')) == 16

    def reject(route):
        if route.request.method == 'PUT':
            route.fulfill(status=503, json={'error': 'Тестовый сбой'})
        else:
            route.continue_()

    admin.route('**/api/answers', reject)
    remove.tap()
    expect(panel.get_by_text('Не сохранено:', exact=False)).to_be_visible(timeout=20000)
    assert next(a for a in api('answers') if a['question_ref'] == 'q-adjust-2')['stake'] == 2
    admin.unroute('**/api/answers', reject)
    remove.tap()
    expect(remove).to_have_count(0, timeout=10000)
    assert next(a for a in api('answers') if a['question_ref'] == 'q-adjust-2')['stake'] == 0
    form.locator('input').first.fill('2')
    form.get_by_text('Сохранить').tap()
    expect(remove).to_have_count(1, timeout=10000)
    print('failed removal, retry, restore OK')
    panel.locator('.adm-ov-close').tap()
    panel.get_by_text('Таблица результатов', exact=False).tap()
    expected = [['Альфа','1','2','3'], ['Гамма','0','2.5','2.5'], ['Бета','1','1','2'],
                ['Омега','1','0.5','1.5'], ['Дельта','0','0','0']]

    def verify(grid):
        rows = grid.locator('tbody tr')
        expect(rows).to_have_count(5, timeout=30000)
        expect(rows.locator('td:last-child')).to_have_text([r[-1] for r in expected], timeout=30000)
        actual = [r.locator('td').all_text_contents()[1:] for r in rows.all()]
        print(grid, actual)
        assert actual == expected

    verify(admin.locator('.adm-score-table'))
    verify(host.locator('.score-table'))
    host.set_viewport_size(dict(width=1920, height=1080))
    host.reload(wait_until='commit')
    admin.reload(wait_until='commit')
    admin.locator('[aria-label="Команды"]').tap()
    panel.get_by_text('Таблица результатов', exact=False).tap()
    verify(admin.locator('.adm-score-table'))
    verify(host.locator('.score-table'))
    api('session', dict(phase='finale', question_index=20), 'PATCH')
    verify(host.locator('.fin-table'))
    assert len(api('answers')) == 16 and not errors, errors
    ctx.close()


def paper(browser, origin, pin, api):
    team = api('teams', dict(name='Альфа', game_id='test'))
    rnd = dict(id='r', mechanic='standard', title_lines=['Раунд'], settings={}, rules=[],
               timer_seconds=120, questions=[])
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=[rnd], settings=dict(play_mode='paper')))
    api('session', dict(game_id='test', pack_id='p', phase='scoreboard', round_number=0, question_index=0), 'PATCH')
    admin = browser.new_page(viewport=dict(width=375, height=740), has_touch=True, service_workers='block')
    admin.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    admin.goto(origin + '/quiz-party/#/admin', wait_until='commit')
    admin.locator('[aria-label="Команды"]').tap()
    admin.locator('.adm-ov-panel').last.get_by_text('Внести баллы за раунд', exact=False).tap()
    row = admin.locator('.paper-row').filter(has_text='Альфа')
    field = row.locator('input')
    save = row.locator('button')
    held = []
    admin.route('**/api/answers', lambda r: held.append(r) if r.request.method == 'PUT' else r.continue_())
    field.fill('2,5')
    save.tap()
    expect(save).to_be_disabled()
    expect(field).to_be_disabled()
    for _ in range(50):
        if held:
            break
        admin.wait_for_timeout(100)
    assert len(held) == 1
    # Успешная запись уже вернулась, но пока нет новой версии строки.
    def drop_reads(route):
        route.abort()
    admin.route('**/api/answers?*', drop_reads)
    held[0].continue_()
    expect(field).to_have_value('2.5')
    expect(field).to_be_disabled()
    admin.unroute('**/api/answers?*', drop_reads)
    admin.unroute('**/api/answers')
    expect(field).to_be_enabled(timeout=15000)
    expect(field).to_have_value('2.5')
    expect(save).to_be_disabled()
    result, = api('answers')
    assert result['stake'] == 2.5 and result['team_id'] == team['id']
    field.fill('3')
    with admin.expect_response(lambda r: r.request.method == 'PUT' and '/api/answers' in r.url) as correction:
        save.tap()
    assert correction.value.status == 200 and correction.value.request.post_data_json['expected'] == result
    expect(field).to_be_enabled(timeout=15000)
    result, = api('answers')
    assert result['stake'] == 3
    api('answers', [{**result, 'stake': 4, 'answer_text': '4'}])
    expect(field).to_have_value('4', timeout=10000)
    print('paper decimal, double tap protection, remote correction OK')
    admin.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for scenario in [check, paper]:
        with local_game(sys.argv[1]) as game:
            scenario(browser, *game)
    browser.close()
