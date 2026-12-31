"""python -B scripts/e2e/player-answers.py <Vite build> [screenshots directory].

Requires Chromium and Python Playwright. Uses a disposable loopback game.
"""
import json
from pathlib import Path
import shutil
import sys
from time import monotonic

from playwright.sync_api import expect, sync_playwright

from local_game import local_game


def question(key, mode='free_text', **options):
    return dict(id=key, question_text=key, answer=dict(mode=mode, **options), media={}, service={})


def scenario(mechanic, questions, **settings):
    for index, q in enumerate(questions):
        q['position'] = index
    return dict(id=mechanic, title_lines=[mechanic], mechanic=mechanic, questions=questions,
                settings=settings, rules=[], timer_seconds=120)


def check(origin, pin, api, out):
    team = api('teams', dict(name='Три сосны', game_id='test'))
    options = [dict(key=k, text=t) for k, t in zip('АБВ', ['Москва', 'Самара', 'Казань'])]
    letters = [dict(key=k, text='') for k in 'АБВ']
    rounds = [
        scenario('standard', [
            question('Текст', correct='Париж'),
            dict(question('Скрытый'), hidden=True),
            question('Выбор', 'choice', choices=options, correct_choice='Б', display='Самара'),
            question('Порядок', 'order', choices=options, correct_order='ВАБ', display=[]),
            question('Пары', 'match', left=['1', '2'], right=['А', 'Б'], correct_pairs=['1Б', '2А'], display=''),
            question('Буквы', 'choice', choices=letters, correct_choice='В', display='В'),
            question('Цепочка', 'order', choices=letters, correct_order='АВБ', display=[]),
        ], maxEdits=1),
        scenario('stakes_unique', [question('Ставка'), question('Резерв')], stakesValues=[0, 3]),
        scenario('stakes_free', [question('Удвоение')]),
        scenario('sprint', [question('Старт'), question('Финиш')]),
        scenario('crossword', [dict(question('Нет'), hidden=True)]),
        scenario('test_stop', [question('Только раз', 'choice', choices=options, correct_choice='А', display='Москва')], maxEdits=0),
    ]
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=rounds, settings=dict(play_mode='phones', max_edits=3)))
    errors = []
    offline = False

    def route(r):
        if not r.request.url.startswith(origin + '/'):
            return r.abort()
        if offline and r.request.method == 'POST' and '/api/answers' in r.request.url:
            return r.abort()
        r.continue_()

    def move(n, i=0, phase='question', started=None):
        api('session', dict(game_id='test', pack_id='p', phase=phase, round_number=n,
                            question_index=i, reveal=False, timer_started_at=started), 'PATCH')

    def stored(key, value, stake=None):
        end = monotonic() + 30
        while monotonic() < end:
            rows = [r for r in api('answers') if r['question_ref'] == 'q-' + key]
            if len(rows) == 1 and rows[0]['answer_text'] == value and rows[0]['stake'] == stake:
                print(key, repr(value), stake, flush=True)
                return
            page.wait_for_timeout(150)
        raise AssertionError((key, rows, errors))

    def shot(name):
        assert not errors, errors
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if out:
            page.screenshot(path=out / (name + '.png'))

    def fill(card, value):
        card.get_by_placeholder('Ответ', exact=True).fill(value)
        card.locator('.pl-send').tap()

    move(0)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        page = browser.new_page(viewport=dict(width=393, height=852), has_touch=True, service_workers='block')
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/*', route)
        page.add_init_script(f'localStorage.setItem("qp-team", JSON.stringify({json.dumps(team)}))')
        page.set_default_timeout(90000)
        page.goto(origin + '/quiz-party/#/player', wait_until='commit')
        cards = page.locator('.pl-card')
        first = cards.first
        first.locator('.pl-send').wait_for()
        assert cards.count() == 6 and cards.nth(1).locator('.pl-card-body').count() == 0
        expect(first.locator('.pl-send')).to_be_disabled()
        shot('initial')
        fill(first, '  Рим  ')
        stored('Текст', 'Рим')
        expect(first.get_by_role('status')).to_have_accessible_name('Доставлено', timeout=12000)
        expect(first.get_by_role('status').locator('svg path')).to_have_count(2)
        stored('Текст', 'Рим')
        expect(first.locator('.pl-send')).to_be_disabled()
        first.get_by_placeholder('Ответ', exact=True).fill('Париж')
        expect(first.locator('.pl-draft')).to_be_visible()
        # Подтверждение относится к сохранённому Риму, не к черновику «Париж».
        previous = first.locator('.qp-checks[role=status]')
        expect(previous).to_have_attribute('data-state', 'saved')
        expect(previous.locator('svg path')).to_have_count(2)
        expect(previous).to_be_hidden()
        expect(first.get_by_role('status', name='Доставлено')).to_have_count(0)
        stored('Текст', 'Рим')
        shot('draft')
        offline = True
        fill(first, 'Париж')
        # Запись в очередь происходит до POST. Дожидаемся сетевой ошибки
        # transport и повтора, чтобы reload не прервал перехват запроса.
        expect(first.get_by_role('status')).to_have_attribute('data-state', 'sending', timeout=12000)
        expect(first.get_by_role('status').locator('svg path')).to_have_count(1)
        page.wait_for_function("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').some(a=>a.answer_text==='Париж')")
        page.reload(wait_until='commit')
        expect(first.locator('.pl-input-col input')).to_have_value('Париж', timeout=90000)
        expect(first.locator('.pl-send')).to_be_disabled()
        stored('Текст', 'Рим')
        expect(first.get_by_role('status')).to_have_attribute('data-state', 'sending', timeout=12000)
        expect(first.get_by_role('status').locator('svg path')).to_have_count(1)
        assert page.locator('.pl-fb-toggle, .pl-fb-comment').count() == 0
        shot('offline')
        offline = False
        stored('Текст', 'Париж')
        expect(first.get_by_role('status')).to_have_accessible_name('Доставлено', timeout=12000)
        expect(first.get_by_role('status').locator('svg path')).to_have_count(2)
        stored('Текст', 'Париж')
        shot('delivered')
        move(0, 1)
        opts = cards.nth(1).locator('.pl-opt')
        opts.first.tap()
        stored('Выбор', 'А')
        receipt = cards.nth(1).locator('.qp-checks')
        expect(receipt).to_have_attribute('data-choice', 'saved')
        expect(receipt.locator('svg path')).to_have_count(2)
        assert opts.first.evaluate("""b => {
            const mark = getComputedStyle(b, '::after')
            return mark.maskImage !== 'none' && mark.opacity === '1' &&
                parseFloat(mark.right) < 6 && parseFloat(mark.bottom) < 5
        }""")
        opts.nth(1).tap()
        stored('Выбор', 'Б')
        expect(receipt).to_have_attribute('data-choice', 'saved')
        expect(opts.nth(1)).to_have_class('pl-opt sel')
        expect(opts.last).to_be_disabled()
        move(0, 1, 'answer_time')
        order = cards.nth(2)
        for i in [2, 0, 1]:
            order.locator('.pl-opt').nth(i).tap()
            expect(order.locator('.pl-opt').nth(i)).to_be_disabled()
        stored('Порядок', 'ВАБ')
        expect(order).to_contain_text('правок: 0/1')
        order.scroll_into_view_if_needed()
        shot('choices')
        match = cards.nth(3)
        buttons = match.locator('.pl-match button')
        for i in [0, 3, 1]:
            buttons.nth(i).tap()
        expect(buttons.nth(3)).to_be_disabled()
        buttons.nth(2).tap()
        stored('Пары', '1Б,2А')
        shot('pairs')
        match.get_by_text('сброс', exact=True).tap()
        stored('Пары', '')
        cards.nth(4).locator('.pl-choices button').last.tap()
        stored('Буквы', 'В')
        expect(cards.nth(4).locator('.qp-checks')).to_have_attribute('data-choice', 'saved')
        for k in 'АВБ':
            cards.nth(5).get_by_role('button', name=k, exact=True).tap()
        stored('Цепочка', 'АВБ')
        shot('letters')
        move(1, phase='round_intro')
        page.locator('.pl-wait').wait_for()
        move(1)
        page.get_by_text('Ставка', exact=True).first.wait_for()
        expect(first).to_contain_text('правок: 0/3')
        fill(first, 'Луна')
        stored('Ставка', 'Луна')
        first.locator('.pl-stakes button').last.tap()
        stored('Ставка', 'Луна', 3)
        page.reload(wait_until='commit')
        first.locator('.pl-stakes .sel').wait_for()
        shot('restored')
        # Прямой переход с пульта минует заставку и не должен смешивать ответы.
        move(0)
        first.get_by_text('Текст', exact=True).wait_for()
        expect(first.locator('.pl-input-col input')).to_have_value('Париж')
        expect(first.locator('.pl-send')).to_be_disabled()
        shot('back')
        move(1)
        first.get_by_text('Ставка', exact=True).wait_for()
        expect(first.locator('.pl-input-col input')).to_have_value('Луна')
        expect(first.locator('.pl-stakes .sel')).to_have_text('3')
        expect(first.locator('.pl-send')).to_be_disabled()
        stored('Текст', 'Париж')
        stored('Ставка', 'Луна', 3)
        move(1, 1)
        cards.nth(1).locator('.pl-stakes').wait_for()
        expect(cards.nth(1).locator('.pl-stakes button').last).to_be_disabled()
        cards.nth(1).locator('.pl-stakes button').first.tap()
        stored('Резерв', '', 0)
        first.locator('.pl-card-head').tap()
        first.locator('.pl-erase').tap()
        stored('Ставка', '', 3)
        move(2, phase='round_intro')
        page.locator('.pl-wait').wait_for()
        move(2)
        first.locator('.pl-x2').wait_for()
        fill(first, 'Орбита')
        first.locator('.pl-x2 span').tap()
        stored('Удвоение', 'Орбита', 2)
        first.locator('.pl-x2 span').tap()
        stored('Удвоение', 'Орбита', 0)
        move(3, phase='round_intro')
        page.locator('.pl-wait').wait_for()
        move(3)
        page.get_by_text('Финиш', exact=True).wait_for()
        assert cards.locator('.pl-send').count() == 2
        move(3, started='2020-01-01T00:00:00Z')
        expect(cards.locator('.pl-send')).to_have_count(0, timeout=30000)
        move(4)
        page.get_by_text('В раунде нет вопросов').wait_for()
        shot('empty')
        move(5)
        first.get_by_text('Только раз', exact=True).wait_for()
        single = first.locator('.pl-opt')
        expect(single.first).to_be_enabled()
        single.first.tap()
        stored('Только раз', 'А')
        expect(single.last).to_be_disabled()
        page.reload(wait_until='commit')
        expect(first.locator('.qp-checks')).to_have_attribute('data-choice', 'saved', timeout=15000)
        expect(single.last).to_be_disabled()
        print('Pack default, round override and first answer at limit 0 OK', flush=True)
        print('OK', flush=True)
        browser.close()


if __name__ == '__main__':
    directory = Path(sys.argv[2]) if len(sys.argv) > 2 else None
    if directory:
        directory.mkdir(parents=True, exist_ok=True)
    with local_game(sys.argv[1]) as game:
        check(*game, directory)
