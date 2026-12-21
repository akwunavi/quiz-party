"""python -B scripts/e2e/recap-audio.py <Vite build> <screenshots directory>"""
from io import BytesIO
from pathlib import Path
import shutil
import sys
import wave
from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, origin, pin, api, paper):
    mode = 'paper' if paper else 'phones'
    team = api('teams', dict(name='Три сосны', game_id='test'))
    questions = [dict(id=str(i), position=i, hidden=i == 1, question_text=f'Город {i}',
                      answer=dict(mode='free_text', correct='Рим'), service={},
                      media=dict(voice='voice.wav' if i == 0 else None, answer=['answer.wav']))
                 for i in range(3)]
    settings = dict(recap_before_answers=True, recapSec=3, answerTimeSeconds=45)
    if not paper:
        settings['bg_music'] = 'round.wav'
    rnd = dict(id='r', title_lines=['Города'], mechanic='standard', questions=questions,
               answers_reveal='after_round', settings=settings, rules=[], timer_seconds=30)
    api('pack/p', dict(id='p', name='Test', theme='theatre' if paper else 'classic', rounds=[rnd],
                       settings=dict(play_mode=mode, bg_music='pack.wav')))
    if not paper:
        api('answers', [dict(team_id=team['id'], game_id='test', round_number=0,
                             question_ref='q-0', answer_text='Рим')])

    def move(phase, reveal=False, index=0):
        api('session', dict(game_id='test', pack_id='p', round_number=0, question_index=index,
                            phase=phase, reveal=reveal, timer_started_at=None), 'PATCH')

    w = 1280 if paper else 1920
    page = browser.new_page(viewport=dict(width=w, height=w*9//16), service_workers='block')
    page.set_default_timeout(60000)
    page.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    page.add_init_script("""window.tracks = []
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function() {
        if (this instanceof HTMLAudioElement && !this.src.startsWith('data:')) tracks.push(this)
        return play.call(this)
      }""")
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    buf = BytesIO()
    with wave.open(buf, 'wb') as wav:
        wav.setparams((1, 1, 8000, 0, 'NONE', ''))
        wav.writeframes(bytes([120, 136])*120000)

    def intercept(route):
        if not route.request.url.startswith(origin + '/'):
            return route.abort()
        if route.request.url.endswith('.wav'):
            return route.fulfill(body=buf.getvalue(), content_type='audio/wav')
        route.continue_()

    page.route('**/*', intercept)
    active = "tracks.filter(a => !a.paused && a.currentTime > 0)"
    def wait_track(name):
        page.wait_for_function("name => " + active + ".some(a => a.src.endsWith(name))", arg=name)
        assert page.evaluate(active + '.length') == 1

    def shot(tag):
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=str(out / f'{mode}-{tag}.jpg'))

    move('recap')
    page.goto(origin + '/quiz-party/#/', wait_until='commit')
    page.wait_for_function(active + '.length > 0')
    print('first track', page.evaluate(active + '.map(a => a.src.slice(0,90))'))
    page.wait_for_timeout(3650)
    held = page.evaluate('tracks.length > 0 && !tracks[0].paused && !tracks[0].loop')
    print(mode, 'long voice still playing', held)
    if held:
        shot('recap')
        page.evaluate(active + '[0].currentTime = 29.8')
        page.get_by_text('Город 2', exact=True).first.wait_for(timeout=10000)
    wait_track('pack.wav' if paper else 'round.wav')
    assert api('session')['timer_started_at']
    if not paper:
        page.locator('.at-team').filter(has_text='1/2').wait_for()
    shot('waiting')
    move('show_answers')
    page.wait_for_function(active + '.length === 0')
    page.wait_for_timeout(500)
    move('show_answers', True)
    page.wait_for_function(active + '.some(a => !a.loop)')
    page.wait_for_timeout(700)
    shot('answer')
    move('break')
    page.wait_for_function(active + '.length === 0')
    print(mode, 'background, reveal, cleanup OK', errors)
    # Ведущий может прервать длинный файл прямо с телефона.
    admin = browser.new_page(viewport=dict(width=393, height=852), has_touch=True, service_workers='block')
    admin.set_default_timeout(60000)
    admin.on('pageerror', lambda e: errors.append(str(e)))
    admin.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    admin.route('**/*', intercept)
    admin.goto(origin + '/quiz-party/#/admin', wait_until='commit')
    phase = admin.locator('.remote-head small').first
    expect(phase).to_contain_text('Перерыв', timeout=60000)
    move('recap')
    page.wait_for_function(active + '.some(a => !a.loop)')
    expect(phase).to_contain_text('Повтор', timeout=20000)
    assert admin.evaluate('document.documentElement.scrollWidth <= innerWidth')
    admin.screenshot(path=str(out / f'{mode}-remote.jpg'))
    admin.get_by_role('button', name='Пропустить повтор', exact=True).tap()
    expect(phase).to_contain_text('Сбор ответов', timeout=20000)
    wait_track('pack.wav' if paper else 'round.wav')
    stamp = api('session')['timer_started_at']
    page.wait_for_timeout(3500)
    assert stamp and api('session')['timer_started_at'] == stamp
    admin.get_by_role('button', name='К ОТВЕТАМ →', exact=True).tap()
    expect(phase).to_contain_text('Разбор', timeout=20000)
    page.wait_for_function(active + '.length === 0')
    print(mode, 'remote skip and timer OK')
    admin.close()
    assert not errors, errors
    page.close()
    return held


out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'), args=['--autoplay-policy=no-user-gesture-required'])
    results = []
    for mode in (False, True):
        with local_game(Path(sys.argv[1])) as game:
            results.append(check(browser, *game, mode))
    browser.close()
    assert all(results)
