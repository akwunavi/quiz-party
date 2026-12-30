"""python -B scripts/e2e/intermission.py <Vite build> <screenshots directory>"""
from datetime import datetime, timezone, timedelta
from pathlib import Path
import shutil
import sys
import re

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check_lights(host):
    host.emulate_media(reduced_motion='reduce')
    try:
        for w, h in [(1024, 768), (1900, 887), (2560, 1080), (1280, 720)]:
            host.set_viewport_size(dict(width=w, height=h))
            host.locator('.th-stage[data-pair]').evaluate("""stage => {
                const width = stage.clientWidth, height = stage.clientHeight
                const night = stage.querySelector('.th-night')
                const offset = parseFloat(getComputedStyle(night).backgroundPositionY)
                const deck = offset + Math.max(height / 941, width / 1672) * 875
                if (!(deck > height * .9 && deck < height * .97)) throw Error('floor outside frame: ' + deck)
                for (const selector of ['.th-spill', '.th-fillLight']) {
                    const light = stage.querySelector(selector)
                    const cone = getComputedStyle(light, '::before')
                    const pool = getComputedStyle(light, '::after')
                    const bottom = light.offsetTop + light.offsetHeight
                    const center = bottom - parseFloat(pool.bottom) - parseFloat(pool.height) / 2
                    if (!(Math.abs(bottom - deck) < 2 && Math.abs(center - deck) < 2 &&
                          parseFloat(cone.height) > .7 * height && parseFloat(pool.height) > 0 &&
                          light.getAnimations().length === 0)) throw Error('light off deck: ' + selector)
                }
            }""")
    finally:
        host.emulate_media(reduced_motion='no-preference')


def check(browser, mode, theme, width, origin, pin, api):
    paper = mode == 'paper'
    team = api('teams', dict(name='Альфа', game_id='test'))
    rnd = dict(id='r', mechanic='standard', title_lines=['Города'], rules=[], timer_seconds=30,
               settings=dict(show_scoreboard_after=True, break_after_minutes=2),
               questions=[dict(id='q', position=0, question_text='Столица Франции?', media={}, service={},
                               answer=dict(mode='free_text', correct='Париж'))])
    api('pack/p', dict(id='p', name='Тест', theme=theme, rounds=[rnd], settings=dict(play_mode=mode)))
    api('session', dict(game_id='test', pack_id='p', phase='scoreboard', round_number=0, question_index=0), 'PATCH')
    ctx = browser.new_context(service_workers='block', has_touch=True)
    ctx.set_default_timeout(60000)
    ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    ctx.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    errors = []
    host, admin = ctx.new_page(), ctx.new_page()
    for page, w, h, role in [(admin, 393, 852, 'admin'), (host, width, width*9//16, '')]:
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.set_viewport_size(dict(width=w, height=h))
        page.goto(origin + '/quiz-party/#/' + role, wait_until='commit')

    def tap(label):
        admin.get_by_role('button', name=label, exact=True).tap()

    def phase(value):
        expect(admin.locator('.remote-head small').first).to_contain_text(value, timeout=60000)
        print(mode, value, api('session')['phase'])

    def age(seconds):
        start = datetime.now(timezone.utc) - timedelta(seconds=seconds)
        api('session', dict(timer_started_at=start.isoformat()), 'PATCH')

    def shot(tag):
        host.wait_for_timeout(1800)  # дождаться появления сцены и строк
        for page, role in [(host, 'host'), (admin, 'admin')]:
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            page.screenshot(path=str(out / f'{mode}-{tag}-{role}.png'))

    timer = host.locator('.th-watch' if theme == 'theatre' else '.break-timer')
    try:
        phase('Табло')
        tap('Дальше')
        phase('Перерыв')
        timer.wait_for()
        assert api('session')['timer_started_at']
        if theme == 'theatre':
            check_lights(host)
        age(65)
        expect(timer).to_have_text(re.compile(r'^(00:)?[1-5]\d$'), timeout=25000)
        host.reload(wait_until='commit')
        expect(timer).to_have_text(re.compile(r'^(00:)?[0-5]?\d$'), timeout=30000)
        print('reload', timer.inner_text())
        shot('break')
        tap('← Назад')
        phase('Табло')
        tap('Дальше')
        phase('Перерыв')
        expect(timer).to_have_text(re.compile(r'^(1\d\d|0[12]:\d\d)$'), timeout=20000)
        age(125)
        expect(timer).to_have_text(re.compile('^(0|00:00)$'), timeout=20000)
        assert api('session')['phase'] == 'break'
        shot('zero')
        # После перерыва именно основная кнопка должна вести к подсчёту на бланках.
        tap('Дальше')
        expect(admin.locator('.remote-head small').first).to_have_text(re.compile('Подсчёт|Финал'), timeout=60000)
        print(mode, 'primary', api('session')['phase'])
        if paper:
            assert api('session')['phase'] == 'counting'
            phase('Подсчёт')
            expect(timer).to_have_text(re.compile(r'^(2[5-9]\d|300|0[45]:\d\d)$'), timeout=20000)
            age(305)
            expect(timer).to_have_text(re.compile('^(0|00:00)$'), timeout=20000)
            assert api('session')['phase'] == 'counting'
            row = admin.locator('.paper-row').filter(has_text='Альфа')
            row.locator('input').fill('7')
            row.locator('button').tap()
            expect(row.locator('button')).to_have_text('✔', timeout=15000)
            shot('counting')
            tap('ПЕРЕЙТИ К ИТОГАМ →')
        phase('Финал')
        host.locator('.th-secret-live, .secret-results').first.wait_for()
        row = host.locator('tbody tr').filter(has_text='Альфа').first
        expect(row.locator('td').last).to_have_text('7' if paper else '0', timeout=30000)
        expect(row.locator('td').last).to_have_css('opacity', '1', timeout=20000)
        expect(row.locator('td').last).to_be_in_viewport()
        shot('finale')
        assert api('session')['question_index'] == 0
        if paper:
            assert [(a['team_id'], a['stake']) for a in api('answers')] == [(team['id'], 7)]
        assert not errors, errors
    finally:
        print(admin.locator('body').inner_text()[:350], host.locator('body').inner_text()[:130], errors)
        ctx.close()


out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for mode, theme, width in [('paper', 'theatre', 1280), ('phones', 'classic', 1920)]:
        with local_game(sys.argv[1]) as game:
            check(browser, mode, theme, width, *game)
    browser.close()
    print('OK')
