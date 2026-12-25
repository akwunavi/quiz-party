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
    ]
    api('pack/p', dict(id='p', name='Test', theme='ny_book', rounds=rounds, settings=dict(play_mode='phones')))
    errors = []
    offline = False

    held = []
    pause = False
    def route(r):
        if pause and r.request.method=='POST' and '/api/answers' in r.request.url:
            held.append(r)
            return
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
        expect(first.get_by_role('status')).to_contain_text('Ответ доставленРим', timeout=12000)
        expect(first.locator('.pl-send')).to_be_disabled()
        first.get_by_placeholder('Ответ', exact=True).fill('Париж')
        expect(first.locator('.pl-draft')).to_be_visible()
        expect(first.get_by_role('status')).to_contain_text('Рим')
        shot('draft')
        offline = True
        fill(first, 'Париж')
        # Запись в очередь происходит до POST. Дожидаемся сетевой ошибки
        # transport и повтора, чтобы reload не прервал перехват запроса.
        expect(first.get_by_role('status')).to_contain_text('В очереди · повторим автоматическиПариж', timeout=12000)
        page.wait_for_function("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').some(a=>a.answer_text==='Париж')")
        page.reload(wait_until='commit')
        expect(first.locator('.pl-input-col input')).to_have_value('Париж', timeout=90000)
        expect(first.locator('.pl-send')).to_be_disabled()
        stored('Текст', 'Рим')
        expect(first.get_by_role('status')).to_contain_text('В очереди · повторим автоматическиПариж', timeout=12000)
        assert page.locator('.pl-fb-toggle, .pl-fb-comment').count() == 0
        shot('offline')
        offline = False
        stored('Текст', 'Париж')
        expect(first.get_by_role('status')).to_contain_text('Ответ доставленПариж', timeout=12000)
        shot('delivered')
        move(0, 1)
        opts = cards.nth(1).locator('.pl-opt')
        pause = True
        receipt = cards.nth(1).locator('.pl-receipt')
        page.evaluate("window.flashes=0;document.addEventListener('animationstart',e=>{if(e.animationName==='qp-answer-saved')window.flashes++})")
        opts.first.tap()
        expect(receipt).to_have_attribute('data-choice','sending')
        page.wait_for_function("getComputedStyle(document.querySelector('.pl-opt.sel'),'::after').opacity === '0.64'")
        for _ in range(60):
            if held: break
            page.wait_for_timeout(100)
        print('PENDING',len(held))
        assert len(held)==1
        pause = False
        held.pop().continue_()
        stored('Выбор', 'А')
        receipt = cards.nth(1).locator('.pl-receipt')
        expect(receipt).to_have_attribute('data-choice', 'saved')
        assert receipt.evaluate('e => e.offsetHeight <= 1')
        assert opts.first.evaluate("""b => {
            const mark = getComputedStyle(b, '::after')
            return mark.maskImage !== 'none' && mark.opacity === '1' &&
                parseFloat(mark.right) < 6 && parseFloat(mark.bottom) < 5
        }""")
        page.wait_for_function('window.flashes===1',timeout=8000)
        print('FLASH OK')
        offline = True
        opts.nth(1).tap()
        expect(receipt).to_contain_text('В очереди',timeout=10000)
        assert receipt.evaluate('e=>e.offsetHeight>10')
        print('RETRY VISIBLE')
        offline = False
        stored('Выбор', 'Б')
        expect(receipt).to_have_attribute('data-choice', 'saved')
        expect(opts.nth(1)).to_have_class('pl-opt sel')
        print("DELIVERED AFTER RETRY")
        browser.close()

if __name__ == '__main__':
    directory = Path(sys.argv[2]) if len(sys.argv) > 2 else None
    if directory:
        directory.mkdir(parents=True, exist_ok=True)
    with local_game(sys.argv[1]) as game:
        check(*game, directory)
