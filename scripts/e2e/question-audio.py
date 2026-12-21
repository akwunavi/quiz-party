"""python -B scripts/e2e/question-audio.py <Vite build>. Chromium + локальная сессия."""
from io import BytesIO
from math import sin, pi
import shutil
import sys
import wave
from playwright.sync_api import sync_playwright
from local_game import local_game


def tone():
    buf = BytesIO()
    with wave.open(buf, 'wb') as w:
        w.setparams((1, 1, 8000, 0, 'NONE', ''))
        w.writeframes(bytes(int(128 + 32*sin(2*pi*440*i/8000)) for i in range(8000)) * 30)
    return buf.getvalue()


def check(browser, origin, pin, api, paper):
    questions = [dict(id=str(i), position=i, question_text=f'Город {i}', answer=dict(mode='free_text'),
                      media=m, service={}) for i, m in enumerate([
        dict(question=['song.wav']), dict(voice='voice.wav', question=['next.wav']), {},
    ])]
    rnd = dict(id='r', title_lines=['Города'], mechanic='standard', questions=questions,
               settings={}, rules=[], timer_seconds=120)
    mode = 'paper' if paper else 'phones'
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=[rnd], settings=dict(play_mode=mode)))
    page = browser.new_page(viewport=dict(width=1280 if paper else 1920, height=720 if paper else 1080),
                            service_workers='block')
    errors = []
    data = tone()

    def route(r):
        if not r.request.url.startswith(origin + '/'):
            return r.abort()
        if r.request.url.endswith('.wav'):
            return r.fulfill(body=data, content_type='audio/wav')
        r.continue_()

    def move(n, phase='question'):
        api('session', dict(game_id='test', pack_id='p', phase=phase, round_number=0,
                            question_index=n, reveal=False, timer_started_at=None), 'PATCH')

    page.set_default_timeout(90000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', route)
    page.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    page.add_init_script("""window.tracks = []
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function() {
        if (this instanceof HTMLAudioElement && this.src && !this.src.startsWith('data:')) tracks.push(this)
        return play.call(this)
      }""")
    move(0)
    page.goto(origin + '/quiz-party/#/', wait_until='commit')
    playing = "tracks.filter(a => !a.paused && a.currentTime > 0)"
    page.wait_for_function(playing + '.length === 1')
    page.wait_for_timeout(800)
    assert api('session')['timer_started_at']
    move(0, 'break')
    page.locator('.break-timer').wait_for()
    page.wait_for_timeout(600)
    print(mode, 'after unmount', page.evaluate(playing + '.length'))
    silent = page.evaluate(playing + '.length === 0')
    move(1)
    page.wait_for_function('tracks.length >= 2 && !tracks.at(-1).paused && tracks.at(-1).currentTime > 0')
    assert not api('session')['timer_started_at']
    page.evaluate('tracks.at(-1).currentTime = tracks.at(-1).duration - .25')
    page.wait_for_function('tracks.length >= 3 && !tracks.at(-1).paused && tracks.at(-1).currentTime > 0')
    page.wait_for_timeout(800)
    assert api('session')['timer_started_at']
    move(2)
    page.get_by_text('Город 2', exact=True).first.wait_for()
    page.wait_for_timeout(900)
    print(mode, 'after switch', page.evaluate(playing + '.length'), 'timer', bool(api('session')['timer_started_at']), errors)
    assert page.evaluate(playing + '.length === 0') and not errors
    assert bool(api('session')['timer_started_at']) != paper
    # Повтор того же трека после другого вопроса и возобновление вкладки.
    move(0)
    page.wait_for_function(playing + '.length === 1')
    page.wait_for_function('tracks.at(-1).currentTime > .5')
    stamp = api('session')['timer_started_at']
    assert stamp
    count = page.evaluate('tracks.length')
    cdp = page.context.new_cdp_session(page)
    cdp.send('Page.setWebLifecycleState', {'state': 'frozen'})
    page.wait_for_timeout(1200)
    cdp.send('Page.setWebLifecycleState', {'state': 'active'})
    page.wait_for_timeout(1500)
    assert page.evaluate('tracks.length') == count and api('session')['timer_started_at'] == stamp
    assert page.evaluate(playing + '.length === 1')
    print(mode, 'repeat, freeze and restore OK')
    move(1)
    page.wait_for_function('n => tracks.length > n && !tracks.at(-1).paused', arg=count)
    move(1, 'break')
    page.locator('.break-timer').wait_for()
    page.wait_for_timeout(1200)
    assert page.evaluate(playing + '.length === 0') and not api('session')['timer_started_at']
    assert not errors, errors
    print(mode, 'cancel voice OK')
    page.close()
    return silent


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'), args=['--autoplay-policy=no-user-gesture-required'])
    results = []
    for paper in (False, True):
        with local_game(sys.argv[1]) as game:
            results.append(check(browser, *game, paper))
    browser.close()
    assert all(results)
