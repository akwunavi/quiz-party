"""python3 -B scripts/e2e/host-first.py BUILD_DIR SCREEN_DIR"""
from pathlib import Path
from datetime import datetime, timezone
import shutil
import sys
from playwright.sync_api import sync_playwright, expect
from local_game import local_game


def check(mode, origin, pin, api, browser, out):
    names = ['Разминка', '120 секунд', 'Гонка булей']
    rounds = [dict(id=str(i), mechanic=k, title_lines=[names[i]], settings=dict(show_scoreboard_after=True),
                   timer_seconds=120, rules=[], questions=[dict(id=f'q{i}', position=0,
                   question_text='Столица Италии?', media={}, service={}, answer=dict(mode='free_text', correct='Рим'))])
              for i, k in enumerate(['standard', 'sprint', 'race'])]
    if mode == 'phones':
        themes = [dict(name=f'Кинопремьеры {i + 1}', tiles=[
            dict(value=v, audio='intro.mp3', correct='Рим') for v in [0.5, 1, 1.5, 2]]) for i in range(8)]
        rounds.append(dict(id='3', mechanic='jeopardy', title_lines=['Своя игра'], rules=[],
                           timer_seconds=30, settings=dict(themes=themes), questions=[]))
    slide = dict(id='s', title='Анонс', show_at='manual', body='Привет', images=[])
    api('pack/p', dict(id='p', name='Вечер с друзьями', theme='classic', rounds=rounds,
                       settings=dict(play_mode=mode, info_slides=[slide])))
    teams = [api('teams', dict(name=n, game_id='test')) for n in
             ['Изподвыподверта', 'Ромашки', 'Северный ветер', 'Омега', 'Очень длинное название']]

    def move(phase, i=0, **kw):
        api('session', dict(game_id='test', pack_id='p', phase=phase, round_number=i,
                            question_index=0, reveal=False, timer_started_at=None, melody=kw), 'PATCH')

    move('lobby')
    p = browser.new_page(viewport=dict(width=320, height=568), is_mobile=True, has_touch=True, service_workers='block')
    p.set_default_timeout(18000)
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    p.add_init_script(f'localStorage.setItem("qp-local-pin","{pin}")')
    errors, dialogs = [], []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('dialog', lambda d: (dialogs.append(d.message), d.dismiss()))
    p.goto(origin + '/quiz-party/#/admin', wait_until='commit')

    def shot(tag):
        p.wait_for_timeout(450)
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert p.locator('.remote-tools button').evaluate_all(
            'buttons=>buttons.every(b=>b.getBoundingClientRect().right<=innerWidth && b.offsetHeight>=44)')
        if tag in ('menu', 'menu393'):
            links = p.locator('.adm-ov-panel .remote-connect .adm-link')
            assert links.evaluate_all('''buttons => buttons.length > 0 && buttons.every(b =>
                b.offsetHeight === 44 && b.scrollWidth <= b.clientWidth)''')
        p.screenshot(path=out / f'{mode}-{tag}.jpg', quality=78)
        print(mode, tag, flush=True)

    def label(name):
        p.get_by_label(name, exact=True).first.tap()

    expect(p.get_by_text('Перед стартом')).to_be_visible()
    shot('lobby')
    label('Команды')
    expect(p.locator('.adm-ov-panel .remote-roster')).to_contain_text('Северный ветер')
    shot('teams')
    label('Закрыть')
    label('Ещё')
    panel = p.locator('.adm-ov-panel')
    expect(panel.get_by_text('Показать слайд', exact=True)).to_be_visible()
    expect(panel.get_by_text('Сменить пакет', exact=True)).to_be_hidden()
    shot('menu')
    panel.get_by_text('Выбрать раунд', exact=True).tap()
    p.locator('.adm-round').nth(1).tap()
    assert len(dialogs) == 1 and api('session')['phase'] == 'lobby'
    label('Закрыть')
    p.set_viewport_size(dict(width=393, height=695))
    label('Ещё')
    shot('menu393')
    label('Закрыть')
    move('question')
    expect(p.get_by_text('Столица Италии?', exact=True).first).to_be_visible()
    if mode == 'phones':
        expect(p.get_by_text('↻ ПОВТОР ВОПРОСА', exact=True)).to_be_visible()
    shot('question')
    if mode == 'phones':
        # Первый запуск и явный повтор уже идущего отсчёта.
        for _ in range(2):
            before = api('session')
            p.get_by_text('↻ ПОВТОР ВОПРОСА', exact=True).tap()
            for _ in range(50):
                p.wait_for_timeout(200)
                after = api('session')
                if after['timer_started_at'] != before['timer_started_at']:
                    break
            assert after['timer_started_at'] and after['timer_started_at'] != before['timer_started_at']
            assert all(before[k] == after[k] for k in ('game_id', 'round_number', 'question_index', 'phase'))
            p.wait_for_timeout(1500)
        print('repeat OK', flush=True)
    move('question', 1)
    if mode == 'phones':
        api('answers', [dict(team_id=teams[0]['id'], game_id='test', round_number=1,
                             question_ref='q-q1', answer_text='Рим')])
        expect(p.locator('.remote-guide')).to_contain_text('1 из 5')
        p.get_by_text('К ОТВЕТАМ →', exact=True).tap()
        assert 'приём' in dialogs[-1] and api('session')['phase'] == 'question'
    expect(p.locator('.remote-guide')).to_be_visible()
    expect(p.locator('.remote-slot button:visible')).to_have_count(1)
    if mode == 'paper':
        p.get_by_text('Запустить таймер', exact=True).tap()
    else:
        api('session', dict(timer_started_at=datetime.now(timezone.utc).isoformat()), 'PATCH')
    expect(p.locator('.remote-guide strong span')).to_contain_text('с')
    shot('sprint')
    move('question', 2, race=dict(game='test', round=2, seed=7, stage='running'))
    expect(p.get_by_text('ЗАБЕГ ИДЁТ', exact=False)).to_be_visible()
    shot('race')
    for button in ['Прервать гонку', '← НАЗАД']:
        count = len(dialogs)
        p.get_by_text(button, exact=False).first.tap()
        assert len(dialogs) == count + 1 and 'гонку' in dialogs[-1]
        assert api('session')['phase'] == 'question'
    move('question', 2, race=dict(game='test', round=2, seed=7, stage='done'))
    expect(p.get_by_text('ЗАБЕГ ЗАВЕРШЁН', exact=False)).to_be_visible()
    p.get_by_text('ЗАВЕРШИТЬ РАУНД', exact=False).first.tap()
    expect(p.locator('.remote-head small')).to_contain_text('Табло')
    assert api('session')['phase'] == 'scoreboard' and not errors, errors
    if mode == 'phones':
        move('question', 3)
        board = p.locator('.adm-jp-grid')
        expect(board.locator('button')).to_have_count(32, timeout=12000)
        for width, height in [(320, 568), (390, 844)]:
            p.set_viewport_size(dict(width=width, height=height))
            board.evaluate('e => { e.scrollLeft = e.scrollWidth }')
            shot(f'jeopardy-{width}')
            assert p.evaluate('document.documentElement.scrollWidth') <= width
            assert board.evaluate("""e => {
                const b = e.getBoundingClientRect()
                const cells = [...e.querySelectorAll('button')].map(c => c.getBoundingClientRect())
                return e.scrollLeft > 0 && cells.at(-1).right <= b.right + 1
                    && [...e.querySelectorAll('.adm-jp-theme')].every(c => c.scrollWidth <= c.clientWidth + 1)
                    && cells.every((c, i) => c.width >= 44 && c.height >= 44
                        && (i < 4 || cells[i - 4].right <= c.left))
            }""")
        last = board.locator('button').last
        last.tap()
        close = p.locator('.remote-slot').get_by_text('ЗАКРЫТЬ ПЛИТКУ')
        expect(close).to_be_visible(timeout=12000)
        assert api('session')['melody']['jp']['tile'] == 31
        close.tap()
        expect(last).to_be_disabled(timeout=12000)
        assert board.evaluate('e => e.scrollLeft > 0 && e.scrollLeft + e.clientWidth >= e.scrollWidth - 1')
        assert not errors, errors
    p.close()
    print(mode, 'OK', flush=True)


if __name__ == '__main__':
    output = Path(sys.argv[2])
    output.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        for mode in ['phones', 'paper']:
            with local_game(sys.argv[1]) as game:
                check(mode, *game, browser, output)
        browser.close()
