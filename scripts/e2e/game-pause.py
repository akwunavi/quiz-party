"""python3 -B scripts/e2e/game-pause.py BUILD_DIR SCREEN_DIR"""
import json
from pathlib import Path
import shutil
import sys
from datetime import datetime, timezone, timedelta

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, mode, origin, pin, api):
    team = api('teams', dict(name='Альфа', game_id='test'))
    question = dict(id='q', position=0, question_text='Назовите город', media={}, service={},
                    answer=dict(mode='free_text', correct='Париж'))
    rnd = dict(id='r', mechanic='sprint' if mode=='phones' else 'standard', title_lines=['Города'], settings={}, rules=[],
               timer_seconds=120, questions=[question])
    api('pack/p', dict(id='p', name='Тест', theme='classic', rounds=[rnd], settings=dict(play_mode=mode)))
    start = datetime.now(timezone.utc).isoformat()
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, timer_started_at=start, reveal=False), 'PATCH')
    errors = []

    def screen(role, width, height):
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True, service_workers='block')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        if role == 'player':
            page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
        else:
            page.add_init_script(f'localStorage.setItem("qp-local-pin", {json.dumps(str(pin))})')
        page.goto(origin + '/quiz-party/#/' + role, wait_until='commit')
        return page

    admin = screen('admin', 360, 740)
    host = screen('', 1280, 720)
    pages = [admin, host]
    if mode == 'phones':
        pages.append(screen('player', 393, 852))
    pause = admin.get_by_role('button', name='Пауза', exact=True)
    expect(pause).to_be_visible(timeout=20000)
    for width in [320, 393, 360]:
        admin.set_viewport_size(dict(width=width, height=740))
        admin.wait_for_timeout(200)
        assert admin.locator('.remote-tools button').evaluate_all(
            '(buttons) => buttons.every(b => b.scrollWidth <= b.clientWidth+1 && b.getBoundingClientRect().right <= innerWidth)')
    admin.screenshot(path=out / (mode + '-dock.png'))
    # Wait until initial projector navigation has finished stopping old media.
    if mode == 'paper':
        expect(host.locator('body')).to_contain_text('Назовите город', timeout=20000)
    host.evaluate('''async () => {
        const canvas = document.createElement('canvas')
        const video = document.createElement('video')
        video.muted = true
        video.id = 'pause-test'
        video.srcObject = canvas.captureStream(10)
        document.body.appendChild(video)
        canvas.getContext('2d').fillRect(0,0,10,10)
        await video.play()
    }''')
    assert not host.locator('#pause-test').evaluate('(el) => el.paused')
    if mode == 'phones':
        player = pages[-1]
        answer = player.get_by_placeholder('Ответ', exact=True)
        answer.fill('Париж')
        start = (datetime.now(timezone.utc) - timedelta(seconds=112)).isoformat()
        api('session', dict(timer_started_at=start), 'PATCH')
        admin.wait_for_timeout(3000)
    pause.tap()
    for page in (admin, host):
        expect(page.get_by_role('heading', name='Пауза')).to_be_visible(timeout=8000)
    host.wait_for_function("document.querySelector('#pause-test').paused")
    if mode == 'phones':
        expect(player.get_by_text('Таймер на паузе')).to_be_visible(timeout=7000)
        player.wait_for_timeout(350)
        frozen = player.get_by_role('timer').inner_text()
        player.wait_for_timeout(5600)
        expect(player.get_by_role('timer')).to_have_text(frozen)
        assert (datetime.now(timezone.utc)-datetime.fromisoformat(start)).total_seconds() > 120
        expect(answer).to_have_value('Париж')
        player.screenshot(path=out / 'player-paused.png')
        player.locator('.pl-send').tap()
        for _ in range(30):
            if any(row['answer_text']=='Париж' for row in api('answers')):
                break
            player.wait_for_timeout(100)
        else:
            raise AssertionError('answer not saved during pause')
    admin.reload(wait_until='commit')
    expect(admin.get_by_role('button', name='Продолжить игру')).to_be_visible(timeout=20000)
    if mode == 'phones':
        player.reload(wait_until='commit')
        expect(player.get_by_text('Таймер на паузе')).to_be_visible(timeout=15000)
        expect(answer).to_have_value('Париж', timeout=15000)
    host.reload(wait_until='commit')
    expect(host.locator('.game-pause-screen')).to_be_visible(timeout=10000)
    for width in [1280, 1920]:
        host.set_viewport_size(dict(width=width, height=width*9//16))
        host.screenshot(path=out / (mode + str(width) + '.png'))
    admin.screenshot(path=out / (mode + '-paused.png'))
    resume = admin.get_by_role('button', name='Продолжить игру')
    admin.context.set_offline(True)
    resume.tap()
    expect(admin.locator('.game-pause-error')).to_be_visible(timeout=20000)
    assert api('session')['paused_at'] is not None
    admin.context.set_offline(False)
    resume.tap()
    for page in pages:
        expect(page.locator('.game-pause-screen')).to_have_count(0, timeout=8000)
    if mode == 'phones':
        expect(player.get_by_text('Таймер на паузе')).to_have_count(0, timeout=8000)
    state = api('session')
    assert state['paused_at'] is None and state['phase'] == 'question'
    assert datetime.fromisoformat(state['timer_started_at'].replace('Z','+00:00')) > datetime.fromisoformat(start)
    assert not errors, errors
    for page in pages:
        page.close()
    print(mode, 'OK')


out = Path(sys.argv[2])
out.mkdir(exist_ok=True, parents=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for mode in ('phones', 'paper'):
        with local_game(sys.argv[1]) as args:
            check(browser, mode, *args)
    browser.close()
