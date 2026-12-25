"""python3 -B scripts/e2e/two-host-scores.py dist"""
import shutil
import sys
from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, mode, origin, pin, api):
    team = api('teams', dict(name='Альфа', game_id='test'))
    question = dict(id='one', position=0, question_text='', media={}, service={},
                    answer=dict(mode='crossword_word', word='МОРКОВЬ'))
    rnd = dict(id='r', mechanic='four_pics', title_lines=['Три попытки'], settings={},
               rules=[], timer_seconds=60, questions=[question])
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=[rnd],
                       settings=dict(play_mode='paper' if mode == 'paper' else 'phones')))
    api('session', dict(game_id='test', pack_id='p', round_number=0, question_index=0,
                        phase='question' if mode == 'grade' else 'scoreboard',
                        melody=dict(rv=dict(qid='one', phase='review'))), 'PATCH')
    if mode == 'grade':
        api('answers', [dict(team_id=team['id'], game_id='test', question_ref='q-one',
                             round_number=0, answer_text='Морковь', stake=2)])
    errors = []

    def remote(width):
        page = browser.new_page(viewport=dict(width=width, height=800), has_touch=True, service_workers='block')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d: d.accept())
        page.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
        page.goto(origin+'/quiz-party/#/admin', wait_until='commit')
        return page

    a, b = remote(375), remote(393)
    for page in [a, b]:
        if mode == 'grade':
            page.locator('.adm-tile-row .adm-grade.ok').wait_for()
        else:
            page.locator('[aria-label="Команды"]').tap()
            label = 'Внести баллы за раунд' if mode == 'paper' else 'Ручная коррекция баллов'
            page.locator('.adm-ov-panel').last.get_by_text(label, exact=False).tap()

    def write(page, value):
        if mode == 'grade':
            page.locator('.adm-tile-row .adm-grade.' + ('ok' if value else 'no')).tap()
        elif mode == 'paper':
            page.locator('.paper-row input').fill(str(value))
            page.locator('.paper-row button').tap()
        else:
            page.locator('.adm-adjust-form input').first.fill(str(value))
            page.locator('.adm-adjust-form button').tap()

    # Первый пульт видит старый снимок до возобновления опроса.
    before = api('answers')

    def frozen(route):
        if route.request.method == 'GET':
            route.fulfill(json=before)
        else:
            route.continue_()

    a.route('**/api/answers**', frozen)
    a.wait_for_timeout(500)
    a.context.set_offline(True)
    write(b, True if mode == 'grade' else 4)
    key = 'is_correct' if mode == 'grade' else 'stake'
    value = True if mode == 'grade' else 4
    for _ in range(50):
        rows = api('answers')
        if rows and rows[0][key] == value:
            break
        b.wait_for_timeout(100)
    assert len(rows) == 1 and rows[0][key] == value
    a.context.set_offline(False)
    with a.expect_response(lambda r: r.request.method != 'GET' and '/api/answers' in r.url) as reply:
        write(a, False if mode == 'grade' else 1)
    a.unroute('**/api/answers**', frozen)
    current = api('answers')
    print(mode, reply.value.status, rows[0][key], '->', current[0][key])
    assert current == rows and reply.value.status == 412 and not errors, errors
    for page in [a, b]:
        if mode == 'grade':
            expect(page.locator('.adm-tile-row .adm-grade.ok.on')).to_be_visible(timeout=12000)
        elif mode == 'paper':
            expect(page.locator('.paper-row input')).to_have_value('4', timeout=12000)
        else:
            expect(page.locator('.adm-adjust-plus')).to_have_text('+4', timeout=12000)
    with a.expect_response(lambda r: r.request.method == 'PUT' and '/api/answers' in r.url) as correction:
        write(a, False if mode == 'grade' else 3)
    assert correction.value.status == 200
    updated, = api('answers')
    assert updated['id'] == current[0]['id'] and updated[key] == (False if mode == 'grade' else 3)
    if mode == 'grade':
        expect(b.locator('.adm-tile-row .adm-grade.no.on')).to_be_visible(timeout=12000)
    elif mode == 'paper':
        expect(b.locator('.paper-row input')).to_have_value('3', timeout=12000)
    else:
        expect(b.locator('.adm-adjust-plus')).to_have_text('+3', timeout=12000)
    assert not errors, errors
    print(mode, 'correction after sync OK')
    a.close()
    b.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for mode in sys.argv[2:] or ['grade', 'adjust', 'paper']:
        with local_game(sys.argv[1]) as game:
            check(browser, mode, *game)
    browser.close()
