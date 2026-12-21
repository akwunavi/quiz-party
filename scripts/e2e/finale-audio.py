"""python -B scripts/e2e/finale-audio.py <Vite build>. Chromium, синтетическая видимость вкладки."""
from io import BytesIO
from pathlib import Path
import shutil
import sys
import wave

from playwright.sync_api import sync_playwright
from local_game import local_game


def check(browser, origin, pin, api, paper):
    rnd = dict(id='r', mechanic='standard', title_lines=['Города'], rules=[], timer_seconds=30,
               settings={}, questions=[dict(id='q', position=0, question_text='Столица?', media={},
                                            service={}, answer=dict(mode='free_text', correct='Париж'))])
    settings = dict(play_mode='paper' if paper else 'phones', bg_music='background.wav',
                    info_slides=[dict(id='s', title='Объявление', body='Итоги', images=[], show_at='finale')])
    if paper:
        settings['finale_music'] = 'final.wav'
    else:
        settings['show_final_cinematic'] = True
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=[rnd], settings=settings))
    api('teams', dict(name='Три сосны', game_id='test'))
    width = 1280 if paper else 1920
    page = browser.new_page(viewport=dict(width=width, height=width*9//16), service_workers='block')
    page.set_default_timeout(60000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    page.add_init_script("""window.tracks = []
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function() {
        if (this.loop && this.volume === .55) tracks.push(this)
        return play.call(this)
      }
      window.hide = value => {
        Object.defineProperty(document, 'hidden', {configurable:true, value})
        document.dispatchEvent(new Event('visibilitychange'))
      }""")
    buf = BytesIO()
    with wave.open(buf, 'wb') as w:
        w.setparams((1, 1, 8000, 0, 'NONE', ''))
        w.writeframes(bytes([120, 136])*40000)

    def intercept(route):
        if not route.request.url.startswith(origin + '/'):
            return route.abort()
        if route.request.url.endswith('.wav'):
            return route.fulfill(body=buf.getvalue(), content_type='audio/wav')
        route.continue_()

    page.route('**/*', intercept)

    def move(phase):
        api('session', dict(game_id='test', pack_id='p', phase=phase, round_number=0,
                            question_index=0, reveal=False), 'PATCH')

    def switch(phase):
        move(phase)
        if phase == 'info':
            page.get_by_text('Объявление', exact=True).first.wait_for()
        else:
            if phase == 'finale':
                intro = page.locator('.fincine-root')
                intro.wait_for()
                assert page.evaluate('tracks.every(a => a.paused)')
                intro.evaluate('el => el.click()')
            page.locator('.counting-screen' if phase == 'counting' else '.secret-results').wait_for()
        page.wait_for_timeout(450)

    active = '[...new Set(tracks)].filter(a => !a.paused && a.currentTime > 0)'
    move('break')
    page.goto(origin + '/quiz-party/#/', wait_until='commit')
    page.locator('.break-timer').wait_for()
    page.mouse.click(10, 10)
    phase = 'counting' if paper else 'finale'
    switch(phase)
    page.wait_for_function(active + '.length === 1')
    expected = settings.get('finale_music', settings['bg_music'])
    assert page.evaluate(active + '[0].src').endswith(expected)
    switch('info')
    assert page.evaluate(active + '.length') == 0
    page.evaluate('hide(true)')
    switch(phase)
    switch('info')
    page.evaluate('hide(false)')
    page.wait_for_timeout(500)
    assert page.evaluate('tracks.length') == 1
    page.evaluate('hide(true)')
    switch(phase)
    assert page.evaluate('tracks.length') == 1
    page.evaluate('hide(false)')
    page.wait_for_timeout(1500)
    resumed = page.evaluate(active + '.length')
    print(phase, expected, 'on return', resumed, 'errors', errors)
    if resumed:
        page.evaluate('hide(true); hide(false)')
        assert page.evaluate('tracks.length') == 2
        page.evaluate('hide(true); tracks.at(-1).pause(); hide(false)')
        page.wait_for_function(active + '.length === 1')
        assert page.evaluate('tracks.length === 3 && tracks[1] === tracks[2]')
        for muted in (True, False):
            cmd = dict(game='test', round=0, id='mute-' + str(muted), muted=muted)
            api('session', dict(melody=dict(projectorMute=cmd)), 'PATCH')
            page.wait_for_function('m => tracks.at(-1).muted === m', arg=muted)
            page.evaluate('hide(true); hide(false)')
            assert page.evaluate('tracks.length === 3 && !tracks.at(-1).paused')
        switch('info')
        assert page.evaluate(active + '.length') == 0
        print(phase, 'resume, mute and cleanup OK')
    page.close()
    return resumed == 1 and not errors


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'), args=['--autoplay-policy=no-user-gesture-required'])
    results = []
    for mode in (True, False):
        with local_game(Path(sys.argv[1])) as game:
            results.append(check(browser, *game, mode))
    browser.close()
    assert all(results)
