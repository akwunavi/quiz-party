"""python3 -B scripts/e2e/player-reconnect.py BUILD — реальный SW, изолированная локальная игра."""
import shutil
import sys
from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def check(browser, origin, api):
    team = api('teams', dict(name='Сосны', game_id='test'))
    questions = [dict(id=str(i), position=i, question_text=f'Город {i}', answer=dict(mode='free_text'),
                      media={}, service={}) for i in range(2)]
    rnd = dict(id='r', title_lines=['Города'], mechanic='test_stop', questions=questions,
               settings={}, rules=[], timer_seconds=120)
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=[rnd], settings=dict(play_mode='phones')))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=1, reveal=False), 'PATCH')
    page = browser.new_page(viewport=dict(width=360, height=740), has_touch=True)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
    page.goto(origin + '/quiz-party/#/player', wait_until='commit')
    page.wait_for_function('!!navigator.serviceWorker.controller')
    page.evaluate("team => localStorage.setItem('qp-team', JSON.stringify(team))", team)
    page.reload(wait_until='commit')
    cards = page.locator('.pl-card')
    expect(cards).to_have_count(2, timeout=25000)

    def field(index):
        card = cards.nth(index)
        answer = card.get_by_placeholder('Ответ', exact=True)
        if not answer.is_visible():
            card.locator('.pl-card-head').tap()
        return answer

    field(0).fill('Рим')
    field(1).fill('Париж')
    expect(field(0)).to_have_value('Рим')
    page.context.set_offline(True)
    page.reload(wait_until='domcontentloaded')
    page.wait_for_function("document.querySelector('#root')?.innerText.trim().length > 0")
    assert page.evaluate("!!document.querySelector('meta[name=qp-local]')")
    page.context.set_offline(False)
    expect(cards).to_have_count(2, timeout=20000)
    assert page.evaluate("localStorage.getItem('qp-answer-queue') === null")
    assert api('answers') == []
    expect(field(0)).to_have_value('Рим')
    expect(field(1)).to_have_value('Париж')
    page.context.set_offline(True)
    cards.nth(1).locator('.pl-send').tap()
    page.wait_for_function("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').length === 1")
    page.reload(wait_until='domcontentloaded')
    page.context.set_offline(False)
    expect(cards).to_have_count(2, timeout=20000)
    page.wait_for_function("JSON.parse(localStorage.getItem('qp-answer-queue') || '[]').length === 0")
    rows = api('answers')
    assert [(r['team_id'], r['question_ref'], r['answer_text']) for r in rows] == [(team['id'], 'q-1', 'Париж')]
    expect(field(0)).to_have_value('Рим')
    expect(field(1)).to_have_value('Париж')
    expect(page.locator('.pl-draft')).to_have_count(0)
    field(1).fill('Лион')
    page.reload(wait_until='commit')
    expect(cards).to_have_count(2, timeout=20000)
    expect(field(1)).to_have_value('Лион')
    expect(cards.nth(1).locator('.pl-draft')).to_be_visible()
    expect(cards.nth(1).locator('.pl-receipt[data-confirmed=true]')).to_contain_text('Париж', timeout=12000)
    assert [r['answer_text'] for r in api('answers')] == ['Париж']
    assert not errors, errors
    print('OK — one queued answer delivered, other draft still local')


with sync_playwright() as pw, local_game(sys.argv[1]) as (origin, _, api):
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    check(browser, origin, api)
    browser.close()
