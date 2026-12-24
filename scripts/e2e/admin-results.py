"""python -B scripts/e2e/admin-results.py <Vite build> <screenshots directory>"""
from pathlib import Path
import csv
import json
import shutil
import sys

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, mode, origin, pin, api):
    paper = mode == 'paper'
    team = api('teams', dict(name='Альфа', game_id='test'))
    api('teams', dict(name='Бета', game_id='test'))
    rounds = [dict(id=str(i), mechanic='standard', title_lines=[title], settings={}, rules=[],
                   off_scoreboard=i == 1, timer_seconds=30,
                   questions=[dict(id=str(i), position=0, question_text=title, media={}, service={},
                                   answer=dict(mode='free_text', correct='Париж'))])
              for i, title in enumerate(['Города', 'Разминка', 'Страны'])]
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=rounds, settings=dict(play_mode=mode)))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=2,
                        question_index=0, reveal=False), 'PATCH')
    api('answers', [dict(team_id=team['id'], game_id='test', question_ref='q-adjust-0', round_number=0,
                         answer_text='Уточнение', stake=3, is_correct=True)])
    page = browser.new_page(viewport=dict(width=393, height=852), has_touch=True, service_workers='block')
    errors = []
    page.set_default_timeout(60000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    page.add_init_script(f'localStorage.setItem("qp-local-pin", {json.dumps(str(pin))})')
    page.goto(origin + '/quiz-party/#/admin', wait_until='commit')
    page.locator('[aria-label="Команды"]').tap()
    panel = page.locator('.adm-ov-panel').last

    def close():
        panel.locator('.adm-ov-close').tap()

    def table(score):
        panel.get_by_text('Таблица результатов', exact=False).tap()
        grid = panel.locator('.adm-score-table')
        expect(grid.locator('th')).to_have_text(['#', 'Команда', 'Р1', 'Р2', 'Σ'])
        row = grid.locator('tbody tr').filter(has_text='Альфа')
        expect(row.locator('.total')).to_have_text(str(score), timeout=20000)
        assert row.locator('td').all_text_contents()[2:4] == ['3', str(score - 3)]
        print(mode, grid.inner_text())
        page.screenshot(path=str(out / f'{mode}-{score}-{api("session")["phase"]}.png'))
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        with page.expect_download() as download:
            panel.get_by_text('ВЫГРУЗИТЬ ОТВЕТЫ', exact=False).tap()
        with download.value.path().open(encoding='utf-8-sig', newline='') as exported:
            records = list(csv.DictReader(exported, delimiter=';'))
        actual = [(r['№ раунда'], r['Раунд'], r['Команда'], r['Ставка']) for r in records]
        expected = [('1', 'Города', 'Альфа', '3')]
        if score == 7:
            expected.append(('2', 'Страны', 'Альфа', '4'))
        assert actual == expected, actual
        close()

    table(3)
    if paper:
        panel.get_by_text('Список команд', exact=False).tap()
        expect(panel.locator('input[value="Альфа"]')).to_be_visible()
        close()
        panel.get_by_text('Внести баллы за раунд', exact=False).tap()
        row = panel.locator('.paper-row').filter(has_text='Альфа')
        row.locator('input').fill('4')
        row.locator('button').tap()
    else:
        panel.get_by_text('Ручная коррекция', exact=False).tap()
        form = panel.locator('.adm-adjust-form')
        form.locator('select').first.select_option(team['id'])
        expect(form.locator('select').last.locator('option')).to_have_text(
            ['Р1 · Города', 'Вне зачёта · Разминка', 'Р2 · Страны'])
        form.locator('select').last.select_option('2')
        page.screenshot(path=str(out / 'adjust.png'))
        form.locator('[type=number]').fill('4')
        form.locator('button').tap()
        expect(form.locator('[type=number]')).to_have_value('', timeout=20000)
        expect(panel.locator('.adm-adjust-row').filter(has_text='+4')).to_contain_text('Р2', timeout=20000)
    close()
    table(7)
    close()
    page.locator('[aria-label="Команды"]').tap()
    table(7)
    close()
    for phase, label in [('scoreboard', 'Табло'), ('finale', 'Финал')]:
        api('session', dict(phase=phase, question_index=0), 'PATCH')
        expect(page.locator('.remote-head small').first).to_contain_text(label, timeout=30000)
        page.locator('[aria-label="Команды"]').tap()
        table(7)
        close()
    records = api('answers')
    assert len(records) == 2
    assert {a['question_ref']: a['stake'] for a in records} == {
        'q-adjust-0': 3, ('q-paper-2' if paper else 'q-adjust-2'): 4,
    }
    assert not errors, errors
    page.close()


out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for mode in ('phones', 'paper'):
        with local_game(sys.argv[1]) as game:
            check(browser, mode, *game)
    browser.close()
    print('OK')
