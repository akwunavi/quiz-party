"""python3 -Bu scripts/e2e/game-restart.py dist. Only a disposable localhost game."""
from datetime import datetime, timezone
import json
import shutil
import sys
from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, origin, pin, api, outage):
    names = ['Альфа', 'Бета', 'Гамма', 'Дельта', 'Омега']
    teams = [api('teams', dict(name=n, game_id='test')) for n in names]
    question = dict(id='q', position=0, question_text='Город', media={}, service={},
                    answer=dict(mode='free_text', correct='Париж'))
    rnd = dict(id='r', mechanic='sprint', title_lines=['Города'], settings={}, rules=[],
               timer_seconds=300, questions=[question])
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=[rnd], settings=dict(play_mode='phones')))
    start = datetime.now(timezone.utc).isoformat(timespec='milliseconds')
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, timer_started_at=start, reveal=False), 'PATCH')
    errors = []

    def screen(role, width, team=None):
        page = browser.new_page(viewport=dict(width=width, height=720 if not role else 800),
                                has_touch=True, service_workers='block')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        key, value = ('qp-team', json.dumps(team)) if team else ('qp-local-pin', str(pin))
        page.add_init_script(f'localStorage.setItem("{key}", {json.dumps(value)})')
        page.goto(origin+'/quiz-party/#/'+role, wait_until='commit')
        return page

    admin, host = screen('admin', 375), screen('', 1280)
    phones = [screen('player', w, t) for w, t in zip([360,375,393,412,430], teams)]
    pages = [admin, host, *phones]
    fields = [p.get_by_placeholder('Ответ', exact=True) for p in phones]
    receipt = '.pl-receipt[data-confirmed=true]'
    for f, name in zip(fields, names):
        f.fill(name, timeout=60000)
    for p in phones[:2]:
        p.locator('.pl-send').tap()
        expect(p.locator(receipt)).to_be_visible(timeout=12000)
    before = api('session')
    first = api('answers')
    assert len(first) == 2
    with outage() as data:
        for page in pages:
            page.context.set_offline(True)
        for p in phones[2:4]:
            p.locator('.pl-send').tap()
            p.wait_for_function("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').length === 1")
        admin.wait_for_timeout(3500)
        assert json.loads((data/'state.json').read_text())['answers'] == first
    assert api('session') == before and api('answers') == first and api('health')['armed']
    for page in pages:
        page.context.set_offline(False)
    for p in phones[:4]:
        expect(p.locator(receipt)).to_be_visible(timeout=30000)
    expect(fields[4]).to_have_value(names[4])
    assert len(api('answers')) == 4
    phones[4].locator('.pl-send').tap()
    expect(phones[4].locator(receipt)).to_be_visible(timeout=20000)
    rows = api('answers')
    assert len(rows) == 5 and {a['team_id']:a['answer_text'] for a in rows} == {t['id']:t['name'] for t in teams}
    assert api('session')['timer_started_at'] == start
    print('live restart OK, 2 committed + 2 queued + 1 draft')

    admin.get_by_role('button', name='Пауза', exact=True).tap()
    for p in phones:
        expect(p.get_by_text('Таймер на паузе')).to_be_visible(timeout=15000)
    expect(host.locator('.game-pause-screen')).to_be_visible(timeout=15000)
    paused = api('session')
    frozen = phones[0].get_by_role('timer').inner_text()
    with outage():
        admin.wait_for_timeout(3500)
    assert api('session') == paused
    admin.reload(wait_until='commit')
    host.reload(wait_until='commit')
    expect(host.locator('.game-pause-screen')).to_be_visible(timeout=25000)
    for p in phones:
        expect(p.get_by_role('timer')).to_have_text(frozen)
    admin.get_by_role('button', name='Продолжить игру', exact=True).tap()
    expect(host.locator('.game-pause-screen')).to_have_count(0, timeout=20000)
    resumed = api('session')
    assert not resumed['paused_at'] and resumed['pause_ms'] >= 3500
    delta = datetime.fromisoformat(resumed['timer_started_at'].replace('Z','+00:00')) - datetime.fromisoformat(start)
    assert round(delta.total_seconds()*1000) == resumed['pause_ms']
    assert api('answers') == rows
    print('paused restart, single shift OK', resumed['pause_ms'])
    for i, row in enumerate(rows):
        api('answers/'+row['id'], dict(is_correct=i < 3), 'PATCH')
    api('answers', [dict(team_id=rows[0]['team_id'], game_id='test', question_ref='q-adjust-0',
                         round_number=0, answer_text='', stake=0.5, is_correct=True)])
    api('session', dict(phase='scoreboard'), 'PATCH')
    saved = api('answers')
    board = host.locator('.score-table tbody .total')
    expect(board).to_have_count(5, timeout=30000)
    expected = ['7.5', '7', '7', '0', '0']
    expect(board).to_have_text(expected, timeout=30000)
    print('totals', expected)
    with outage():
        admin.wait_for_timeout(1500)
    assert len(saved) == 6 and api('answers') == saved
    assert api('export')['answers'] == saved
    host.reload(wait_until='commit')
    expect(board).to_have_text(expected, timeout=30000)
    admin.locator('[aria-label="Команды"]').tap()
    admin.locator('.adm-ov-panel').last.get_by_text('Таблица результатов', exact=False).tap()
    expect(admin.locator('.adm-score-table .total')).to_have_text(expected, timeout=20000)
    assert not errors, errors
    print('scoreboard restart OK')


with sync_playwright() as pw, local_game(sys.argv[1], restartable=True) as game:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    check(browser, *game)
    browser.close()
