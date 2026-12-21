"""python -B scripts/e2e/finale.py <Vite build> <screenshots directory>"""
from pathlib import Path
import shutil
import sys
from time import monotonic

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, mode, width, origin, pin, api):
    teams = [api('teams', dict(name=n, game_id='test', color=c)) for n, c in
             [('Альфа', '#f59342'), ('Бета', '#32baff'), ('Гамма', '#35ee88')]]
    rounds = [dict(id=str(i), mechanic='standard', title_lines=[title],
                   settings=dict(show_scoreboard_after=i == 0), rules=[], off_scoreboard=i == 1,
                   timer_seconds=30, questions=[dict(id=str(i), position=0, question_text=title,
                   media={}, service={}, answer=dict(mode='free_text', correct='Париж'))])
              for i, title in enumerate(['Города', 'Разминка', 'Страны'])]
    api('pack/p', dict(id='p', name='Тест', theme='theatre', rounds=rounds, settings=dict(play_mode=mode)))
    key = 'paper' if mode == 'paper' else 'adjust'
    records = [dict(team_id=t['id'], game_id='test', question_ref=f'q-{key}-{i}', round_number=i,
                    answer_text='', stake=v, is_correct=True)
               for t, scores in zip(teams, [[3, 0, 4], [4, 0, 3], [2, 50, 1]]) for i, v in enumerate(scores)]
    api('answers', records)
    api('session', dict(game_id='test', pack_id='p', phase='finale', round_number=2, question_index=0,
                         melody=dict(fin=dict(game='test', scenario='bar', epoch=1, auto=False))), 'PATCH')
    original = api('answers')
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

    def shot(name):
        host.wait_for_timeout(900)
        print(mode, name, api('session')['question_index'], host.locator('body').inner_text()[:140].replace('\n', '/'))
        for p, tag in [(admin, 'admin'), (host, 'host')]:
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
            p.screenshot(path=str(out / f'{mode}-{tag}-{name}.png'))

    def tap(text):
        admin.get_by_role('button', name=text, exact=True).tap()

    def table():
        grid = host.locator('.th-fin-table:not(.th-secret-live)')
        grid.wait_for()
        expect(grid.locator('tbody tr')).to_have_count(3, timeout=15000)
        data = {row.locator('td').nth(1).inner_text(): row.locator('td').all_text_contents()
                for row in grid.locator('tbody tr').all()}
        print(data)
        for name, place, score in [('Альфа', '1=', '7'), ('Бета', '1=', '7'), ('Гамма', '2', '3')]:
            assert data[name][0] == place and data[name][-1] == score
        host.wait_for_timeout(2800)

    try:
        admin.get_by_text('Награждение · шаг 1 из 3').wait_for()
        host.locator('.th-fin-award-name').filter(has_text='Гамма').wait_for()
        shot('second')
        tap('СЛЕДУЮЩИЙ ПОБЕДИТЕЛЬ →')
        admin.get_by_text('Награждение · шаг 2 из 3').wait_for()
        host.locator('.th-fin-award-name').filter(has_text='Альфа').wait_for()
        expect(host.locator('.th-fin-award-name')).to_have_count(2)
        shot('tie')
        tap('← НАЗАД')
        host.locator('.th-fin-award-name').filter(has_text='Гамма').wait_for()
        tap('СЛЕДУЮЩИЙ ПОБЕДИТЕЛЬ →')
        tap('ПОКАЗАТЬ ТАБЛИЦУ →')
        table()
        shot('bar')
        tap('ТАЙНЫЙ ПОБЕДИТЕЛЬ')
        admin.get_by_text('РАСКРЫТИЕ ИТОГОВ · ШАГ 2 ИЗ 6').wait_for()
        host.locator('.th-secret-live').wait_for()
        shot('veil')
        tap('РАСКРЫТЬ СЛЕДУЮЩУЮ →')
        admin.get_by_text('РАСКРЫТИЕ ИТОГОВ · ШАГ 3 ИЗ 6').wait_for()
        tap('← НАЗАД')
        admin.get_by_text('РАСКРЫТИЕ ИТОГОВ · ШАГ 2 ИЗ 6').wait_for()
        admin.get_by_label('Пауза раскрытия').select_option('1')
        until = monotonic() + 20
        while api('session')['melody']['fin'].get('gapSec') != 1:
            assert monotonic() < until
            admin.wait_for_timeout(200)
        auto = admin.get_by_label('Автоматическое раскрытие')
        auto.tap()
        expect(auto).to_be_checked(timeout=20000)
        admin.get_by_text('РАСКРЫТИЕ ИТОГОВ · ШАГ 6 ИЗ 6').wait_for(timeout=100000)
        table()
        shot('secret')
        # Повторный вход проектора не должен начинать раскрытие заново.
        before = api('session')
        host.reload(wait_until='commit')
        table()
        shot('reentry')
        after = api('session')
        assert after['phase'] == 'finale' and after['question_index'] == before['question_index'] == 5
        assert after['melody']['fin'] == before['melody']['fin']
        tap('ШОУ (АВТО)')
        host.locator('.th-fin-retro').wait_for()
        host.locator('.th-fin-award').wait_for()
        table()
        shot('show')
        assert api('answers') == original and len(original) == len(records) and not errors, errors
    finally:
        print('end', api('session').get('melody'), errors, admin.locator('body').inner_text()[:450])
        ctx.close()


out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for mode, width in [('phones', 1280), ('paper', 1920)]:
        with local_game(sys.argv[1]) as game:
            check(browser, mode, width, *game)
    browser.close()
    print('OK')
