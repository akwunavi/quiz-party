"""python -B scripts/e2e/info-slides.py <Vite build> <screenshots directory>"""
from pathlib import Path
import shutil
import sys
from playwright.sync_api import sync_playwright
from local_game import local_game


def check(browser, mode, width, origin, pin, api):
    rnd = dict(id='r', mechanic='standard', title_lines=['Города'], rules=[], timer_seconds=30,
               settings={}, questions=[dict(id='q', position=0, question_text='Столица?', media={},
                                             service={}, answer=dict(mode='free_text', correct='Париж'))])
    slides = [dict(id=str(i), title=title, body='Проверка слайдов', images=[], show_at=when)
              for i, (title, when) in enumerate([('Начало', 'lobby'), ('Анонс', 'manual'), ('Итоги', 'finale')])]
    api('pack/p', dict(id='p', name='Тест', theme='classic' if mode == 'phones' else 'theatre',
                        rounds=[rnd], settings=dict(play_mode=mode, info_slides=slides)))
    ctx = browser.new_context(service_workers='block', has_touch=True)
    ctx.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    ctx.set_default_timeout(60000)
    errors, writes, results = [], [], []
    conflict = False

    def intercept(route):
        nonlocal conflict
        req = route.request
        if not req.url.startswith(origin + '/'):
            return route.abort()
        if req.method == 'PATCH' and '/api/session' in req.url:
            writes.append(req.post_data_json)
            if conflict:
                conflict = False
                api('session', dict(phase='question', question_index=0), 'PATCH')
        route.continue_()

    ctx.route('**/*', intercept)

    def move(i):
        api('session', dict(game_id='test', pack_id='p', phase='info', round_number=0,
                            question_index=i, reveal=False, timer_started_at=None), 'PATCH')

    def session():
        s = api('session')
        return s['phase'], s['question_index']

    move(0)
    host, admin = ctx.new_page(), ctx.new_page()
    for p, w, h, role in [(admin, 393, 852, 'admin'), (host, width, width*9//16, '')]:
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.set_viewport_size(dict(width=w, height=h))
        p.goto(origin + '/quiz-party/#/' + role, wait_until='commit')

    def tap(label):
        admin.get_by_role('button', name=label, exact=True).tap()

    def click(label):
        host.locator('.host-actions button').filter(has_text=label).first.evaluate('el => el.click()')

    def shown(i):
        host.get_by_text(slides[i]['title'], exact=True).first.wait_for()
        admin.locator('.remote-head small').filter(has_text='Объявление').wait_for()
        host.wait_for_timeout(800)

    def verify(case, ok):
        print(mode, case, session(), ok, writes[-2:])
        results.append(ok)

    def shot(name):
        for p, tag in [(admin, 'admin'), (host, 'host')]:
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
            p.screenshot(animations='disabled', path=str(out / f'{mode}-{tag}-{name}.jpg'))

    try:
        shown(0)
        shot('round')
        tap('ДАЛЬШЕ →')
        admin.locator('.remote-head small').filter(has_text='Правила').wait_for()
        verify('round', session() == ('round_intro', 0))
        admin.locator('.adm-cmd-row').filter(has_text='служебное').first.tap()
        admin.locator('.adm-slides .adm-link').tap()
        writes.clear()
        tap('2. Анонс')
        shown(1)
        verify('manual', session() == ('info', 1) and len(writes) == 1)
        conflict = True
        click('Дальше →')
        host.wait_for_timeout(1600)
        verify('stale host', not conflict and session() == ('question', 0))
        move(1)
        shown(1)
        click('← Назад')
        shown(0)
        click('Дальше →')
        shown(1)
        click('К раунду →')
        admin.locator('.remote-head small').filter(has_text='Правила').wait_for()
        verify('host round', session() == ('round_intro', 0))
        move(2)
        shown(2)
        shot('final')
        expected = 'counting' if mode == 'paper' else 'finale'
        tap('ДАЛЬШЕ →')
        admin.wait_for_timeout(2200)
        verify('admin final', session()[0] == expected)
        move(2)
        shown(2)
        click('К подсчёту →' if mode == 'paper' else 'К итогам →')
        host.wait_for_timeout(2200)
        verify('host final', session()[0] == expected)
        move(0)
        shown(0)
        menu = admin.locator('.adm-slides .adm-link')
        if not menu.is_visible():
            admin.locator('.adm-cmd-row').filter(has_text='служебное').first.tap()
        menu.tap()
        conflict = True
        tap('2. Анонс')
        admin.wait_for_timeout(1600)
        verify('stale admin', not conflict and session() == ('question', 0))
        assert not errors, errors
    finally:
        print(mode, errors, admin.locator('body').inner_text()[:250])
        ctx.close()
    return all(results)


out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    checks = []
    for mode, w in [('phones', 1280), ('paper', 1920)]:
        with local_game(sys.argv[1]) as game:
            checks.append(check(browser, mode, w, *game))
    browser.close()
    assert all(checks)
