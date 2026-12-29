"""python3 -B scripts/e2e/projector-recovery.py dist [silent.webm]"""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import shutil
import sys
from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, origin, pin, api, mode):
    questions = [dict(id=str(i), position=i, question_text=f'Экран {i}', answer=dict(mode='free_text'),
                      media=m, service={}) for i, m in enumerate([
        dict(voice='intro.wav', question=['clip.wav']), dict(question=['movie.webm']), {},
    ])]
    rnd = dict(id='r', title_lines=['Экран'], mechanic='standard', questions=questions,
               settings={}, rules=[], timer_seconds=120)
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=[rnd], settings=dict(play_mode=mode)))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, reveal=False, timer_started_at=None), 'PATCH')
    for i in range(5):
        team = api('teams', dict(name=f'Команда {i}', game_id='test'))
        api('answers', [dict(team_id=team['id'], game_id='test', round_number=0,
                             question_ref='q-0', answer_text=f'Город {i}')])
    saved = api('answers')
    assert len(saved) == 5
    width = 1280 if mode == 'paper' else 1920
    page = browser.new_page(viewport=dict(width=width, height=width*9//16), service_workers='block')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    video = Path(sys.argv[2]).read_bytes() if len(sys.argv) > 2 else None

    def route(r):
        if not r.request.url.startswith(origin + '/'):
            return r.abort()
        if video and r.request.url.endswith('movie.webm'):
            data = video
            start = int(r.request.headers.get('range','bytes=0-').split('=')[1].split('-')[0])
            return r.fulfill(status=206, body=data[start:], content_type='video/webm',
                             headers={'Content-Range':f'bytes {start}-{len(data)-1}/{len(data)}','Accept-Ranges':'bytes'})
        r.continue_()

    page.route('**/*', route)
    page.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
    # Измеряем команды плеера без звуковых файлов. Для локальной проверки
    # можно передать немой ролик и дополнительно проверить реальную перемотку.
    page.add_init_script("""window.calls = []
      const play = HTMLMediaElement.prototype.play
      HTMLMediaElement.prototype.play = function() {
        if (!/\\.(webm|wav)$/.test(this.src)) return Promise.resolve()
        calls.push([this.src.split('/').pop(), this.currentTime])
        if (this instanceof HTMLVideoElement && window.realVideo) return play.call(this)
        if (this.src.endsWith('intro.wav')) window.voice = this
        this.onerror = null
        Object.defineProperty(this, 'paused', {value:false, configurable:true})
        this.removeAttribute('src')
        return Promise.resolve()
      }""")
    if video:
        page.add_init_script('window.realVideo = true')
    page.set_default_timeout(20000)

    def reload_at(n):
        page.reload(wait_until='commit')
        expect(page.get_by_text(f'Экран {n}', exact=True).first).to_be_visible(timeout=30000)
        page.wait_for_timeout(650)
        return page.evaluate('calls')

    def at(seconds):
        return (datetime.now(timezone.utc)-timedelta(seconds=seconds)).isoformat(timespec='milliseconds')

    page.goto(origin+'/quiz-party/#/', wait_until='commit')
    expect(page.get_by_text('Экран 0', exact=True).first).to_be_visible(timeout=30000)

    def current():
        state = api('session')
        return {key: state[key] for key in ('game_id', 'pack_id', 'phase', 'round_number',
                                            'question_index', 'reveal', 'timer_started_at', 'paused_at', 'pause_ms')}

    def recover(n):
        state = current()
        calls = reload_at(n)
        print(mode, 'live', n, calls)
        assert current() == state and api('answers') == saved
        assert len(calls) == 1 and calls[0][0] == ('clip.wav' if n == 0 else 'movie.webm')
        elapsed = (datetime.now(timezone.utc)-datetime.fromisoformat(state['timer_started_at'].replace('Z','+00:00'))).total_seconds()
        assert 7 <= calls[0][1] <= elapsed + 1 and abs(elapsed - calls[0][1]) < 3, elapsed
        if n == 1 and video:
            page.wait_for_function("document.querySelector('video')?.currentTime > 7 && !document.querySelector('video').paused")
            page.wait_for_timeout(350)
            assert page.locator('video').first.evaluate('v => v.currentTime') > calls[0][1]

    def pause():
        state = api('session')
        api(f"session?ifStateRev={state['state_rev']}", dict(paused_at=None if state['paused_at'] else at(0)), 'PATCH')

    assert reload_at(0) == [['intro.wav', 0]]
    assert not api('session')['timer_started_at']
    page.evaluate("voice.dispatchEvent(new Event('ended'))")
    for _ in range(60):
        if current()['timer_started_at']:
            break
        page.wait_for_timeout(100)
    assert current()['timer_started_at'] and page.evaluate('calls') == [['intro.wav', 0], ['clip.wav', 0]]
    for n in [0, 1]:
        api('session', dict(question_index=n, timer_started_at=at(8)), 'PATCH')
        recover(n)
    pause()
    expect(page.locator('.game-pause-screen')).to_be_visible(timeout=10000)
    frozen = current()
    page.reload(wait_until='commit')
    expect(page.locator('.game-pause-screen')).to_be_visible(timeout=30000)
    assert page.evaluate('calls') == [] and current() == frozen
    pause()
    expect(page.get_by_text('Экран 1', exact=True).first).to_be_visible(timeout=12000)
    page.wait_for_function('calls.length > 0')
    assert page.evaluate('calls.length === 1 && calls[0][1] > 7')
    recover(1)
    for n in [0, 1]:
        api('session', dict(question_index=n, timer_started_at=at(125)), 'PATCH')
        assert reload_at(n) == []
    api('session', dict(question_index=2, timer_started_at=None), 'PATCH')
    assert reload_at(2) == []
    page.wait_for_timeout(2300)
    assert bool(current()['timer_started_at']) == (mode == 'phones')
    assert api('answers') == saved and not errors, errors
    print(mode, 'pause, expiry, text question, five saved answers OK')
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'), args=['--autoplay-policy=no-user-gesture-required'])
    for mode in ('phones','paper'):
        with local_game(sys.argv[1]) as args:
            check(browser, *args, mode)
    browser.close()
