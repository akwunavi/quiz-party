"""python -B scripts/e2e/intermission-stale.py <Vite build>"""
from pathlib import Path
import shutil
import sys
from playwright.sync_api import sync_playwright
from local_game import local_game


def check(browser, origin, pin, api):
    rnd = dict(id='r', mechanic='standard', title_lines=['Города'], rules=[], timer_seconds=30,
               settings=dict(show_scoreboard_after=True, break_after_minutes=2),
               questions=[dict(id='q', position=0, question_text='Столица?', media={}, service={},
                               answer=dict(mode='free_text', correct='Париж'))])
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=[rnd], settings=dict(play_mode='paper', info_slides=[
        dict(id='s', title='Финал', body='Итоги', images=[], show_at='finale')])))
    ctx = browser.new_context(service_workers='block', has_touch=True, viewport=dict(width=393, height=852))
    ctx.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    ctx.set_default_timeout(60000)
    errors, writes, results = [], [], []

    def intercept(route):
        req = route.request
        if not req.url.startswith(origin + '/'):
            return route.abort()
        if req.method == 'PATCH' and '/api/session' in req.url:
            writes.append(req.url.split('/api/')[-1])
            # Другой пульт уже сменил фазу между чтением состояния и записью.
            api('session', dict(phase='question'), 'PATCH')
        route.continue_()

    ctx.route('**/*', intercept)
    cases = [
        ('admin', 'break', '← Назад'),
        ('admin', 'counting', 'ПЕРЕЙТИ К ИТОГАМ →'),
        ('', 'scoreboard', 'Перерыв →'),
        ('', 'counting', 'К итогам →'),
        ('', 'info', 'К подсчёту →'),
        ('admin', 'info', 'ДАЛЬШЕ →'),
    ]
    for role, phase, label in cases:
        api('session', dict(game_id='test', pack_id='p', phase=phase, round_number=0, question_index=0), 'PATCH')
        page = ctx.new_page()
        page.on('pageerror', lambda e: errors.append(str(e)))
        if not role:
            page.set_viewport_size(dict(width=1280, height=720))
        page.goto(origin + '/quiz-party/#/' + role, wait_until='commit')
        with page.expect_response(lambda r: r.request.method == 'PATCH' and '/api/session' in r.url) as reply:
            if role:
                page.get_by_role('button', name=label, exact=True).tap()
            else:
                # На проекторе кнопки скрываются. Проверяем обработчик независимо от видимости.
                page.locator('.host-actions button').filter(has_text=label).first.evaluate('el => el.click()')
        page.wait_for_timeout(1700)
        results.append((reply.value.status, api('session')['phase']))
        print(role or 'host', phase, writes[-1], results[-1], errors)
        page.close()
    ctx.close()
    assert results == [(412, 'question')] * len(cases) and len(writes) == len(cases) and not errors


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    with local_game(Path(sys.argv[1])) as game:
        check(browser, *game)
    browser.close()
    print('OK')
