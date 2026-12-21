"""python -B scripts/e2e/scoreboard.py <Vite build> <screenshots directory>"""
from pathlib import Path
import shutil
import sys

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, mode, theme, width, origin, pin, api):
    teams = [api('teams', dict(name=n, game_id='test', color=c)) for n, c in
             [('Альфа', '#f59342'), ('Бета', '#32baff'), ('Гамма', '#35ee88')]]
    rounds = [dict(id=str(i), mechanic='standard', title_lines=[title],
                   settings=dict(show_scoreboard_after=i == 0), rules=[], off_scoreboard=i == 1,
                   timer_seconds=30, questions=[dict(id=str(i), position=0, question_text=title,
                   media={}, service={}, answer=dict(mode='free_text', correct='Париж'))])
              for i, title in enumerate(['Города', 'Разминка', 'Страны'])]
    api('pack/p', dict(id='p', name='Тест', theme=theme, rounds=rounds, settings=dict(play_mode=mode)))
    key = 'paper' if mode == 'paper' else 'adjust'
    records = [dict(team_id=t['id'], game_id='test', question_ref=f'q-{key}-{i}', round_number=i,
                    answer_text='', stake=v, is_correct=True)
               for t, scores in zip(teams, [[3, 0, 4], [4, 0, 3], [2, 50, 1]]) for i, v in enumerate(scores)]

    def move(i, phase):
        api('session', dict(game_id='test', pack_id='p', phase=phase, round_number=i, question_index=0), 'PATCH')

    api('answers', [a for a in records if a['round_number'] == 0])
    move(0, 'scoreboard')
    ctx = browser.new_context(service_workers='block', has_touch=True)
    ctx.set_default_timeout(60000)
    ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    ctx.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    errors = []
    host, admin = ctx.new_page(), ctx.new_page()
    for page, w, h, role in [(admin, 393, 852, 'admin'), (host, width, width*9//16, '')]:
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('dialog', lambda d: d.accept())
        page.set_viewport_size(dict(width=w, height=h))
        page.goto(origin + '/quiz-party/#/' + role, wait_until='commit')

    theatre = theme == 'theatre'
    grid = host.locator('.th-fin-table' if theatre else '.score-table')
    visible = grid.locator('tbody tr[aria-hidden=false]' if theatre else 'tbody .is-in')
    admin.locator('[aria-label="Команды"]').tap()
    admin.locator('.adm-ov-panel').last.get_by_text('Таблица результатов', exact=False).tap()
    remote = admin.locator('.adm-score-table')

    def check_table(tag, expected):
        grid.wait_for()
        expect(visible).to_have_count(3, timeout=30000)
        host.wait_for_timeout(1700)
        expect(remote.locator('.total')).to_have_text([r[-1] for r in expected], timeout=20000)
        actual = [r.locator('td').all_text_contents() for r in visible.all()]
        phone = [r.locator('td').all_text_contents() for r in remote.locator('tbody tr').all()]
        print(theme, tag, actual, phone)
        assert phone == expected
        for row, control in zip(actual, expected):
            assert row[1] == control[1] and row[-1] == control[-1]
            assert row[2:-1] == control[2:len(row)-1]
            if theatre:
                assert row[0] == control[0]
            else:
                assert ('=' in row[0]) == ('=' in control[0])
        print('flip', grid.locator('.sb-flip').count())
        assert grid.locator('.sb-flip').count() == 0
        if not theatre:
            host.wait_for_function('''() => [...document.querySelectorAll('.sb-name')].every(el => {
                const css = getComputedStyle(el)
                return ['inset(0px 0% 0px 0px)', 'inset(0px)', 'inset(0%)', 'none'].includes(css.clipPath)
                    && css.visibility === 'visible' && Number(css.opacity) === 1
            })''', timeout=15000)
        for page, name in [(host, 'host'), (admin, 'admin')]:
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            page.screenshot(path=str(out / f'{theme}-{tag}-{name}.png'))

    first = [['1', 'Бета', '4', '0', '4'], ['2', 'Альфа', '3', '0', '3'], ['3', 'Гамма', '2', '0', '2']]
    tie = [['1=', 'Альфа', '3', '4', '7'], ['1=', 'Бета', '4', '3', '7'], ['2', 'Гамма', '2', '1', '3']]
    check_table('first', first)
    move(2, 'question')
    grid.wait_for(state='detached')
    api('answers', [a for a in records if a['round_number'] != 0])
    move(2, 'scoreboard')
    check_table('tie', tie)
    move(2, 'question')
    grid.wait_for(state='detached')
    move(2, 'scoreboard')
    check_table('repeat', tie)
    assert len(api('answers')) == 9 and not errors, errors
    ctx.close()


out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for mode, theme, width in [('phones', 'theatre', 1280), ('paper', 'classic', 1920)]:
        with local_game(sys.argv[1]) as game:
            check(browser, mode, theme, width, *game)
    browser.close()
    print('OK')
