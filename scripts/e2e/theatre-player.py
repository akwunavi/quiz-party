"""python3 -Bu scripts/e2e/theatre-player.py dist /report. Loopback only."""
import json
from datetime import datetime, timezone
from pathlib import Path
import shutil
import sys
import time
import traceback

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def stamp(seconds=0):
    return datetime.fromtimestamp(time.time() + seconds, timezone.utc).isoformat()


def q(key, text, mode='free_text', **options):
    return dict(id=key, question_text=text, answer=dict(mode=mode, **options), media={}, service={})


def scene(mechanic, title, questions=(), **settings):
    for i, question in enumerate(questions):
        question['position'] = i
    return dict(id=mechanic, title_lines=[title], mechanic=mechanic, questions=list(questions),
                settings=settings, rules=[], timer_seconds=120)


def choices(*texts):
    return [dict(key=k, text=t) for k, t in zip('АБВГ', texts)]


def fixture():
    grid = dict(rows=5, cols=7, words=[
        dict(word='ТЕАТР', clue='Дом спектаклей', number=1, dir='across', row=2, col=1),
        dict(word='СЦЕНА', clue='Площадка для актёров', number=2, dir='down', row=0, col=2)])
    return [
        scene('test_stop', 'Разминка', [
            q('choice', 'Какое блюдо часто называют «салатом в зимней шубе»?', 'choice',
              choices=choices('Оливье', 'Мимозу', 'Цезарь', 'Сельдь под шубой'),
              correct_choice='Г', display='Сельдь под шубой'),
            q('capital', 'Назовите столицу Италии.', correct='Рим'),
            q('book', 'Кто написал «Маленького принца»?'),
            q('sky', 'Как называется наша галактика?')], maxEdits=2),
        scene('stakes_unique', 'Ставки', [
            q('order', 'Расположите времена года по порядку, начиная с весны.', 'order',
              choices=choices('Лето', 'Осень', 'Весна', 'Зима'), correct_order='ВАБГ', display=[]),
            q('next', 'Назовите первый месяц зимы.')], stakesValues=[0, 1, 2, 3, 4, 5]),
        scene('four_pics', 'Три попытки', [q('three', 'Вечный город', 'crossword_word', word='РИМ')]),
        scene('crossword', 'Кроссворд', [
            q('hall', 'Дом спектаклей', 'crossword_word', word='ТЕАТР'),
            q('stage', 'Площадка для актёров', 'crossword_word', word='СЦЕНА')], grid=grid),
        scene('melody', 'Угадай мелодию'),
        scene('race', 'Гонка булей'),
        scene('anagram', 'Скрембл', [q('letters', 'На ней выступают артисты', 'anagram',
                                      phrase='СЦЕНА', order=[1, 3, 2, 4, 0])], hintIntervalSec=100),
        scene('sprint', 'Спринт', [q('one', 'Цвет неба?'), q('two', 'Цвет травы?')]),
        scene('stakes_free', 'Финал', [q('double', 'Какая планета ближе всех к Солнцу?')]),
        scene('jeopardy', 'Своя игра', themes=[dict(title='Премьеры', tiles=[dict(value=100, audio='', correct='Март')])]),
        scene('blitz', 'Блиц', [q('lamp', 'Что освещает сцену?', correct='Прожектор')]),
    ]


AUDIT = """() => {
  const clipped = [], covered = [];
  const root = document.querySelector('.colors,.pl-emoji-groups') || document;
  for (const el of root.querySelectorAll('button,input,.pl-slot,.pl-qlabel,.qp-checks,.pl-card-head,.pl-wait,.pl-review-row')) {
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height || b.top >= innerHeight || b.bottom <= 0) continue;
    const label = (el.className || el.tagName) + ':' + (el.innerText || '').slice(0,22);
    if (b.left < -2 || b.right > innerWidth+2) clipped.push(label);
    const x = b.left + b.width/2, y = b.top + b.height/2;
    if (el.matches('button:enabled,input:enabled') && y>0 && y<innerHeight &&
        !el.contains(document.elementFromPoint(x,y))) covered.push(label);
  }
  return {overflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - innerWidth,
          clipped, covered, viewport:[innerWidth,innerHeight]};
}"""


def run(browser, origin, pin, api, width, height, out):
    failures = []
    report = []
    api('pack/p', dict(id='p', name='Премьера', theme='theatre', rounds=fixture(), settings=dict(play_mode='phones')))
    page = browser.new_page(viewport=dict(width=width, height=height), is_mobile=width < 500,
                            has_touch=True, service_workers='block', locale='ru-RU')
    page.on('pageerror', lambda e: failures.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') and
               r.request.resource_type != 'media' else r.abort())
    page.set_default_timeout(12000)
    loc = page.locator

    def move(n, i=0, phase='question', melody=None, started=None):
        api('session', dict(game_id='test', pack_id='p', phase=phase, round_number=n,
                            question_index=i, reveal=phase == 'show_answers', timer_started_at=started,
                            melody=melody or {}), 'PATCH')

    def shot(tag):
        page.evaluate('document.fonts.ready.then(() => true)')
        page.wait_for_timeout(240)
        page.screenshot(path=out / f'{width}-{tag}.jpg', quality=87, animations='disabled')
        data = page.evaluate(AUDIT)
        print(width, tag, data)
        report.append(dict(screen=tag, **data))
        if data['overflow'] > 2 or data['clipped'] or data['covered'] or data['viewport'][0] != width:
            failures.append(f'{tag}: {data}')

    def saved():
        checks = loc('.qp-checks[data-state="saved"]').first
        checks.wait_for(state='attached')
        expect(checks.locator('svg path')).to_have_count(2)

    def stored(key, answer, stake=None):
        end = time.monotonic() + 10
        while time.monotonic() < end:
            rows = [r for r in api('answers') if r['question_ref'] == 'q-' + key]
            if len(rows) == 1 and rows[0]['answer_text'] == answer and (stake is None or rows[0]['stake'] == stake):
                return rows[0]
            page.wait_for_timeout(120)
        raise AssertionError((key, rows))

    def register():
        move(0, phase='lobby')
        page.goto(origin + '/quiz-party/#/player', wait_until='commit')
        name = loc('.theme-theatre .pl-register input')
        name.wait_for(timeout=45000)
        shot('register')
        name.fill('Изподвыподверта')
        loc('.pl-pick').first.tap()
        loc('.color-dot').first.wait_for()
        shot('colors')
        loc('.color-dot').nth(2).tap()
        loc('.pl-pick').last.tap()
        loc('.pl-emoji-cell').first.wait_for()
        shot('icons')
        loc('.pl-emoji-cell').first.tap()
        shot('team')
        page.get_by_role('button', name='Играть!', exact=True).tap()
        page.get_by_text('ОЖИДАЕМ НАЧАЛА ИГРЫ').wait_for()
        assert len(api('teams')) == 1
        shot('lobby')
        move(0, phase='round_intro')
        loc('.pl-wait').filter(has_text='РАУНД').first.wait_for()
        shot('intro')

    def choice():
        move(0)
        opts = loc('.pl-opts button')
        opts.first.wait_for()
        shot('choice')
        opts.nth(3).tap()
        row = stored('choice', 'Г')
        saved()
        shot('choice-saved')
        assert loc('.pl-opt.sel').evaluate("""button => {
          const tick = getComputedStyle(button, '::after')
          return tick.content !== 'none' && tick.maskImage !== 'none' &&
            parseFloat(tick.bottom) <= 5 && parseFloat(tick.right) <= 5
        }""")
        api('answers/' + row['id'], dict(is_correct=True), 'PATCH')

    def pause():
        move(0, 1, started=stamp())
        field = loc('.pl-card-body input').first
        field.wait_for()
        field.fill('Рим')
        shot('draft')
        try:
            api('session?ifStateRev=' + str(api('session')['state_rev']), dict(paused_at=stamp()), 'PATCH')
            loc('.game-pause-note').wait_for()
            shot('pause')
            loc('.pl-send').first.tap()
            stored('capital', 'Рим')
            loc('.pl-card-body .qp-checks[data-state="saved"]').first.wait_for(state='attached')
            saved()
            shot('pause-saved')
        finally:
            state = api('session')
            if state.get('paused_at'):
                api('session?ifStateRev=' + str(state['state_rev']), dict(paused_at=None), 'PATCH')
        loc('.game-pause-note').wait_for(state='detached')
        shot('resume')

    def review():
        move(0, 3, phase='show_answers')
        loc('.pl-review-row').first.wait_for()
        shot('review')

    def order():
        move(1)
        slot = loc('.pl-slot')
        slot.first.wait_for()
        shot('order')
        for index in (2, 0, 1, 3):
            loc('.pl-opts button').nth(index).tap()
        expect(slot.first).to_have_text('В → А → Б → Г')
        loc('.pl-stakes button').last.tap()
        stored('order', 'ВАБГ', 5)
        saved()
        shot('stakes')
        assert loc('.pl-stakes button').evaluate_all(
            'buttons => new Set(buttons.map(b => b.offsetTop)).size === 1')

    def three():
        move(2, melody=dict(rv=dict(qid='three', phase=1, phaseSec=120, startedAt=stamp())))
        word = page.get_by_placeholder('Слово')
        word.wait_for()
        shot('three')
        word.fill('РИМ')
        loc('.pl-send').first.tap()
        row = stored('three', 'РИМ')
        saved()
        shot('three-saved')
        api('answers/' + row['id'], dict(is_correct=True), 'PATCH')
        move(2, melody=dict(rv=dict(qid='three', phase='review')))
        page.get_by_text('Верно', exact=True).wait_for()
        shot('three-correct')

    def crossword():
        move(3)
        field = loc('.pl-card-open input').first
        field.wait_for()
        shot('crossword')
        field.fill('ТЕАТР')
        loc('.pl-card-open .pl-send').tap()
        stored('hall', 'ТЕАТР')
        saved()
        shot('crossword-saved')

    def melody():
        move(4, melody=dict(stage='bidding', key='0-0', bidOpensAt=stamp(-1), deadline=stamp(120)))
        keys = loc('.mel-keys button')
        expect(keys).to_have_count(5, timeout=12000)
        shot('melody')
        keys.nth(1).tap()
        loc('.mel-keys button.sel').wait_for()
        saved()
        shot('melody-bid')
        turn = dict(stage='answering', key='0-0', order=[api('teams')[0]['id']], turn=0, snippetSec=4)
        move(4, melody=dict(**turn, deadline=stamp(120)))
        field = page.get_by_placeholder('Исполнитель')
        field.wait_for()
        shot('melody-turn')
        field.fill('Оркестр')
        loc('.pl-send').first.tap()
        stored('mel-0-0', 'Оркестр')
        saved()
        shot('melody-saved')
        move(4, melody=dict(**turn, deadline=stamp(-5)))
        page.get_by_text('ПРИЁМ ЗАКРЫТ').wait_for()
        shot('melody-closed')

    def race():
        move(5, melody=dict(race=dict(game='test', round=5, stage='betting')))
        loc('.bd-picker').wait_for()
        shot('race')
        loc('.bd-arrow').first.tap()
        loc('.bd-dots span:last-child.on').wait_for()
        page.wait_for_timeout(600)
        loc('.bd-picker .pl-send').tap()
        stored('race-5', '5')
        saved()
        shot('race-saved')
        move(5, melody=dict(race=dict(game='test', round=5, stage='running')))
        page.get_by_text('БЕГУТ!').first.wait_for()
        shot('running')

    def anagram():
        move(6, started=stamp())
        loc('.pl-an-tile').first.tap()
        loc('.pl-an-cell.filled').first.wait_for()
        shot('anagram')

    def sprint():
        move(7, started=stamp())
        expect(loc('.pl-send')).to_have_count(2, timeout=12000)
        loc('.pl-input-col input').first.fill('Голубой')
        loc('.pl-send').first.tap()
        stored('one', 'Голубой')
        saved()
        shot('sprint')

    def double():
        move(8)
        loc('.pl-x2').wait_for()
        loc('.pl-input-col input').first.fill('Меркурий')
        loc('.pl-send').first.tap()
        stored('double', 'Меркурий')
        loc('.pl-x2 span').first.tap()
        stored('double', 'Меркурий', 2)
        saved()
        shot('double')

    def jeopardy():
        move(9, started=stamp(), melody=dict(jp=dict(tile=0, answer=False, replay=1)))
        loc('.pl-tile-value').wait_for()
        loc('.pl-input-col input').first.fill('Март')
        loc('.pl-send').first.tap()
        saved()
        shot('jeopardy')
        loc('.pl-input-col input').first.fill('Черновик')
        move(9, started=stamp(), melody=dict(jp=dict(tile=0, answer=True, replay=1)))
        page.wait_for_selector('.pl-input-col input[readonly]')
        assert loc('.pl-input-col input').first.input_value() == 'Март'
        assert loc('.pl-send').first.is_disabled()

    def blitz():
        team_id = api('teams')[0]['id']
        state = dict(order=[team_id], turn=0, left={team_id: 60000}, correct={team_id: 0},
                     missed={team_id: 0}, used=[], current=None, finished=False)
        endpoint = 'blitz?round=10&game=test'
        api(endpoint, state, 'PUT')
        move(10)
        loc('.pl-blitz.ready').wait_for()
        shot('blitz-ready')
        state.update(used=['lamp'], current=dict(questionId='lamp', attempts=0, shownAt=int(time.time()*1000)))
        api(endpoint, state, 'PUT')
        loc('.pl-bz-skip').wait_for()
        shot('blitz')
        loc('.pl-blitz input').fill('Прожектор')
        loc('.pl-bz-send').tap()
        stored('lamp', 'Прожектор')
        saved()
        shot('blitz-saved')

    def results():
        for phase, text in [('counting', 'СЧИТАЕМ БАЛЛЫ'), ('scoreboard', 'ПОДВОДИМ ИТОГИ'),
                            ('break', 'ПЕРЕРЫВ'), ('finale', 'ИГРА ЗАВЕРШЕНА')]:
            move(9, phase=phase)
            page.get_by_text(text).first.wait_for()
            shot(phase)

    try:
        for step in (register, choice, pause, review, order, three, crossword, melody, race, anagram,
                     sprint, double, jeopardy, blitz, results):
            try:
                step()
            except Exception as exc:
                traceback.print_exc()
                failures.append(f'{step.__name__}: {exc}')
                page.screenshot(path=out / f'{width}-error-{step.__name__}.jpg', quality=87)
                if step == register:
                    break
    finally:
        page.close()
        (out / f'{width}-audit.json').write_text(json.dumps(dict(screens=report, errors=failures),
                                                          ensure_ascii=False, indent=2), encoding='utf-8')
    return failures


def projector_race(browser, origin, pin, api, out):
    """Настоящие атласы, игровые часы и расчёт мест. Отдельная локальная игра без внешних запросов."""
    api('pack/p', dict(id='p', name='Набережная', theme='theatre',
                       rounds=[scene('race', 'Скачки бульдогов', courseSec=20)], settings=dict(play_mode='phones')))
    teams = [api('teams', dict(name=n, game_id='test')) for n in ('Север', 'Запад', 'Юг', 'Восток', 'Маяк')]
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, timer_started_at=None, reveal=False,
                        melody=dict(race=dict(game='test', round=0, stage='betting'))), 'PATCH')
    api('answers', [dict(team_id=t['id'], game_id='test', question_ref='q-race-0',
                         round_number=0, answer_text=str(i + 1)) for i, t in enumerate(teams)])
    page = browser.new_page(viewport=dict(width=1280, height=720), service_workers='block')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    page.add_init_script(f'localStorage.setItem("qp-local-pin","{pin}")')
    # Фиксируем команды рисования, не подменяя часы, декодирование и кадры.
    page.add_init_script("""
        const ctx = CanvasRenderingContext2D.prototype, draw = ctx.drawImage, text = ctx.fillText;
        const seen = window.raceArt = { podium: false, road: false, frames: [], portraits: new Set(), winners: new Set() };
        ctx.fillText = function(label, ...args) {
            if (label === 'ПЬЕДЕСТАЛ') seen.podium = true;
            return text.call(this, label, ...args);
        };
        ctx.drawImage = function(src, ...args) {
            if (src instanceof HTMLImageElement && src.src.endsWith('/arena/theatre/track.jpg')) {
                seen.road = true;
                seen.frames.push(performance.now());
            }
            if (this.canvas.matches?.('.bulldog-canvas') && args[2] === 227 && args[3] === 283) {
                if (seen.podium && args[6] === 227 * 1.5) seen.winners.add(Math.round(args[4] / 200));
                else if (!seen.road && args[6] > 227) seen.portraits.add(Math.round(args[4] / 200));
            }
            return draw.call(this, src, ...args);
        };
    """)
    page.set_default_timeout(30000)
    try:
        page.goto(origin + '/quiz-party/#/', wait_until='commit')
        canvas = page.locator('.race-theatre .bulldog-canvas')
        canvas.wait_for()
        start = page.locator('.race-theatre .race-betbar button')
        expect(start).to_be_enabled(timeout=20000)
        page.wait_for_function('window.raceArt.portraits.size === 5')
        for w, h in ((1024, 768), (1366, 768), (1920, 800), (1280, 720), (1920, 1080)):
            page.set_viewport_size(dict(width=w, height=h))
            page.wait_for_timeout(240)
            box, bar = canvas.bounding_box(), start.bounding_box()
            assert box['x'] >= -1 and box['x'] + box['width'] <= w + 1 and box['height'] > h * .65, box
            assert canvas.evaluate("el => getComputedStyle(el).objectFit") == 'contain'
            assert box['y'] + box['height'] <= bar['y'] + 1 and bar['y'] + bar['height'] <= h, (box, bar)
            page.screenshot(path=out / f'{w}-race-choice.jpg', quality=89)
        start.click()
        page.wait_for_function('window.raceArt.road', timeout=45000)
        page.wait_for_timeout(2500)
        # Отдельно измеряем реальные вызовы отрисовки дорожки. Время сцены
        # и расчёт финиша остаются игровыми, их не подменяем.
        session = page.context.new_cdp_session(page)
        try:
            for rate in (1, 4):
                session.send('Emulation.setCPUThrottlingRate', {'rate': rate})
                sample = page.evaluate("""async () => {
                    const start = performance.now(), frames = window.raceArt.frames;
                    await new Promise(resolve => setTimeout(resolve, 3200));
                    const section = frames.filter(t => t >= start);
                    const delays = section.slice(1).map((t, i) => t - section[i]).sort((a,b) => a - b);
                    return {frames: section.length, fps: +(section.length * 1000 / (performance.now()-start)).toFixed(1),
                        gap95: Math.round(delays[Math.floor(delays.length * .95)] || 0)};
                }""")
                print('Race frames, CPU x', rate, sample, flush=True)
                assert sample['frames'] > 1, sample
        finally:
            session.send('Emulation.setCPUThrottlingRate', {'rate': 1})
            session.detach()
        page.wait_for_timeout(3200)
        page.screenshot(path=out / '1920-race-running.jpg', quality=89)
        page.wait_for_function('window.raceArt.winners.size === 3', timeout=95000)
        page.screenshot(path=out / '1920-race-podium.jpg', quality=89)
        page.set_viewport_size(dict(width=1280, height=720))
        page.wait_for_timeout(500)
        page.screenshot(path=out / '1280-race-podium.jpg', quality=89)
        points = sorted(int(r['stake']) for r in api('answers') if r['question_ref'] == 'q-race-0')
        assert points == [1, 2, 3, 4, 5], points
        assert api('session')['melody']['race']['stage'] == 'done'
        assert not errors, errors
        print('OK — Театр, выбор пяти собак, набережная, три портрета призёров, баллы', points, flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    target = Path(sys.argv[2])
    target.mkdir(parents=True, exist_ok=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        for w, h in ((390, 844), (320, 640), (1280, 800)):
            with local_game(sys.argv[1]) as game:
                errors.extend(run(browser, *game, w, h, target))
        with local_game(sys.argv[1]) as game:
            projector_race(browser, *game, target)
        browser.close()
    if errors:
        raise SystemExit(f'FAIL: {len(errors)} errors. See audit reports.\n' + '\n'.join(errors))
    print('OK')
