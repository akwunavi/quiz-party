"""python -B scripts/e2e/spy.py <build> <screens>. Disposable local server and synthetic WAV."""
import json
import math
from pathlib import Path
import shutil
import struct
import sys
import wave
from playwright.sync_api import sync_playwright, expect
from local_game import local_game


def check(origin, pin, api, browser, out):
    with wave.open(str(out / 'test.wav'), 'wb') as sound:
        sound.setparams((1, 2, 16000, 0, 'NONE', ''))
        sound.writeframes(b''.join(struct.pack('<h', int(1800 * math.sin(2*math.pi*220*i/16000))) for i in range(24000)))
    names = ['Мира Соколова', 'Вера Орлова']
    blocks = [dict(id='block'+str(j), position=j, question_text=name, service={}, hidden=False,
                   answer=dict(mode='free_text', correct='Да', display=''),
                   media=dict(question=[origin+'/quiz-party/theatre/moon.webp'] if not j else [],
                              answer=[origin+'/test.wav']*10),
                   answer_note=json.dumps([dict(title='Песня '+str(i+1), artist='Другая' if i%2 else name) for i in range(10)]))
              for j, name in enumerate(names)]
    rnd = dict(id='r', mechanic='spy', title_lines=['Шпион'], rules=['Ищем голос'], timer_seconds=30,
               settings=dict(show_scoreboard_after=True, discussionSec=8, spyPoints=2), answers_reveal='after_round', questions=blocks)
    api('pack/p', dict(id='p', name='Проба', theme='theatre', rounds=[rnd], settings=dict(play_mode='phones')))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0, question_index=0), 'PATCH')
    errors = []

    def page(role, team=None):
        p = browser.new_page(viewport=dict(width=393, height=852) if role else dict(width=1280, height=720),
                             has_touch=True, service_workers='block')
        p.set_default_timeout(60000)
        p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin+'/') else r.abort())
        p.route('**/test.wav', lambda r: r.fulfill(path=out/'test.wav', content_type='audio/wav'))
        p.on('pageerror', lambda e: errors.append(str(e)))
        if team:
            p.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
        else:
            p.add_init_script(f'localStorage.setItem("qp-local-pin","{pin}")')
        p.goto(origin+'/quiz-party/#/'+role, wait_until='commit')
        return p

    a, h = page('admin'), page('')
    team = api('teams', dict(name='Три сосны', game_id='test'))
    p = page('player', team)
    def tap(name):
        print(name, flush=True)
        # В верхней панели есть одноимённая пауза всей игры.
        a.locator('.remote-slot').get_by_role('button', name=name, exact=True).tap()
    try:
        h.wait_for_selector('.spy-board')
        assert h.locator('.spy-board').bounding_box()['height'] >= 700
        h.mouse.click(100, 100)
        for j in range(2):
            expect(p.locator('.spy-phone h2')).to_have_text(names[j], timeout=20000)
            tap('Начать десятку')
            p.wait_for_selector('.spy-row.lit')
            h.wait_for_selector('.spy-ticks .lit')
            assert abs(int(p.locator('.spy-row.lit b').inner_text())-int(h.locator('.spy-ticks .lit').inner_text()))<=1
            if not j:
                tap('Пауза')
                expect(p.locator('.spy-step b')).to_have_text('Пауза', timeout=15000)
                state = api('session')
                assert state['paused_at'] is None and state['melody']['spy']['phase'] == 'pause'
                a.once('dialog', lambda d:d.accept())
                a.get_by_role('button', name='Сбой звука').tap()
                p.wait_for_selector('.spy-row.lit')
                p.get_by_text('Вне зачёта').wait_for()
            for b in p.get_by_role('button',name='Да', exact=True).all():
                b.tap()
            if not j:
                p.get_by_role('button',name='Нет',exact=True).first.tap()
            for tab, role in [(a,'admin'), (h,'host'), (p,'player')]:
                assert tab.evaluate('document.documentElement.scrollWidth <= innerWidth'),role
                tab.screenshot(path=out/f'{role}{j}.png')
            if not j:
                a.once('dialog', lambda d:d.accept())
                tap('Закрыть досрочно')
            else:
                tap('Открыть трек 1')
            for n in range(2,11):
                tap('Открыть трек '+str(n))
            expect(h.locator('.spy-copy')).to_contain_text('Трек 10', timeout=15000)
            h.wait_for_selector('.spy-results')
            h.screenshot(path=out/f'review{j}.png')
            tap('К исполнителю 2' if not j else 'Сохранить баллы')
            if not j:
                h.set_viewport_size(dict(width=1920,height=1080))
        tap('Завершить раунд')
        a.wait_for_timeout(2400)
        rows=[r for r in api('answers') if r['question_ref'].startswith('q-paper-spy-')]
        print(rows)
        assert sorted(r['stake'] for r in rows)==[10,10]
        assert api('session')['phase']=='scoreboard'
        expect(h.locator('body')).to_contain_text('20',timeout=20000)
        h.screenshot(path=out/'scoreboard.png')
        assert not errors,errors
        print('OK')
    finally:
        print(api('session').get('melody',{}).get('spy'),errors)
        for tab in [a,h,p]:
            print(tab.locator('body').inner_text()[:360])


if __name__=='__main__':
    dest = Path(sys.argv[2])
    dest.mkdir(exist_ok=True, parents=True)
    with local_game(sys.argv[1]) as game, sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        check(*game,browser,dest)
        browser.close()
