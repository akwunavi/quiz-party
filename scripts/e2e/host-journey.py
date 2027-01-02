"""python3 -B scripts/e2e/host-journey.py dist shots/flow

Одна локальная игра без перемотки состояния. После создания лобби тест
только читает API. Команды, ответы, оценки и переходы проходят через UI.
"""
from pathlib import Path
import shutil
import sys

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


# Независимый эталон. Порядок регистрации не совпадает с итогом.
VOTES = {
    'Маяк':   'ААВГ' + 'АБ АВ АБ ГБ АБ ГБ АВ'.replace(' ', ''),
    'Панда':  'БААГ' + 'ГГ АГ ГБ АГ ГГ ГБ АГ'.replace(' ', ''),
    'Бобры':  'ГВАБ' + 'ГГ ГГ ГБ ГГ АГ ГГ ГБ'.replace(' ', ''),
    'Ракета': 'АБВГ' + 'АБ АБ АБ АБ ГБ АБ АГ'.replace(' ', ''),
    'Искра':  'АБАА' + 'АБ ГГ ГБ АБ АГ ГГ АГ'.replace(' ', ''),
}
FINAL = [
    ['1', 'Ракета', '2', '2', '2', '2', '2', '2', '1', '2', '1', '16'],
    ['2', 'Маяк',   '1', '2', '2', '1', '2', '1', '2', '1', '1', '13'],
    ['3', 'Искра',  '2', '0', '2', '0', '1', '2', '1', '0', '1',  '9'],
    ['4', 'Панда',  '0', '1', '0', '1', '1', '1', '0', '1', '1',  '6'],
    ['5', 'Бобры',  '0', '0', '0', '0', '1', '0', '1', '0', '1',  '3'],
]
KEYS = 'АБВГ'


def make_round(index, title, questions, options):
    items = []
    for pos, prompt in enumerate(questions):
        n = 2 * index + pos
        correct = n if index < 2 else pos
        answer = dict(mode='choice', correct_choice=KEYS[correct], display=options[correct],
                      choices=[dict(key=k, text=v) for k, v in zip(KEYS, options)])
        items.append(dict(id=f'flow{n}', position=pos, question_text=prompt,
                          media={}, service={}, answer=answer))
    return dict(id=f'round{index}', mechanic='standard', title_lines=[title], rules=[],
                timer_seconds=120, answers_reveal='after_round', questions=items,
                settings=dict(pointsPerQuestion=1, show_scoreboard_after=index == 0))


def run(browser, origin, pin, api, out):
    rounds = [make_round(0, 'Столицы', ['Столица Италии?', 'Столица Франции?'],
                         ['Рим', 'Париж', 'Осло', 'Прага']),
              make_round(1, 'Счёт', ['Дважды два?', 'Три плюс два?'], ['Два', 'Три', 'Четыре', 'Пять']),
              make_round(2, 'Планеты', ['Красная планета?', 'Самая большая планета?'],
                         ['Марс', 'Юпитер', 'Уран', 'Земля']),
              make_round(3, 'Животные', ['Кто строит плотины?', 'Кто меняет цвет?'],
                         ['Бобр', 'Хамелеон', 'Зубр', 'Лось']),
              make_round(4, 'Цвета', ['Цвет спелого лимона?', 'Цвет ясного неба?'],
                         ['Жёлтый', 'Голубой', 'Серый', 'Чёрный']),
              make_round(5, 'Города', ['Где Колизей?', 'Где Эрмитаж?'],
                         ['Рим', 'Петербург', 'Лондон', 'Мадрид']),
              make_round(6, 'Слова', ['Антоним слова «день»?', 'Антоним слова «юг»?'],
                         ['Ночь', 'Север', 'Запад', 'Зима']),
              make_round(7, 'Геометрия', ['Что имеет три стороны?', 'Что имеет четыре равные стороны?'],
                         ['Треугольник', 'Квадрат', 'Круг', 'Луч']),
              make_round(8, 'Время', ['Сколько минут в часе?', 'Сколько часов в сутках?'],
                         ['60', '24', '12', '30'])]
    api('pack/p', dict(id='p', name='Репетиция', theme='classic', rounds=rounds,
                       settings=dict(play_mode='phones')))
    api('session', dict(game_id='test', pack_id='p', phase='lobby', round_number=0,
                        question_index=0, timer_started_at=None, reveal=False, melody={}), 'PATCH')
    errors = []

    def page(role, w, h):
        ctx = browser.new_context(viewport=dict(width=w, height=h), has_touch=bool(role),
                                  is_mobile=bool(role), service_workers='block')
        ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        if hasattr(ctx, 'route_web_socket'):
            ctx.route_web_socket('**/*', lambda ws: ws.close())
        if role != 'player':
            ctx.add_init_script(f'localStorage.setItem("qp-local-pin","{pin}")')
        p = ctx.new_page()
        p.on('pageerror', lambda e: errors.append((role or 'host', w, str(e))))
        p.set_default_timeout(30000)
        p.goto(origin + '/quiz-party/#/' + role, wait_until='commit')
        return p

    def shot(p, tag):
        p.screenshot(path=out / f'{tag}.jpg', quality=75)

    host = page('', 1280, 720)
    admin = page('admin', 393, 852)
    players = {name: page('player', w, 740) for name, w in zip(VOTES, [320, 360, 375, 393, 430])}

    def move(button, heading, phase, rnd, index=None):
        print(button, '→', heading, rnd + 1, flush=True)
        current = api('session')
        expect(admin.locator('.remote-head')).to_have_attribute(
            'data-state-rev', str(current['state_rev']), timeout=15000)
        admin.locator('.remote-slot').get_by_text(button, exact=True).tap()
        try:
            expect(admin.locator('.remote-head > div:first-child > small')).to_have_text(heading, timeout=15000)
        except AssertionError:
            print('Current stage', api('session')['phase'], 'remote', admin.locator('body').inner_text()[:600], errors)
            raise
        state = api('session')
        assert (state['game_id'], state['phase'], state['round_number']) == ('test', phase, rnd), state
        if index is not None:
            assert state['question_index'] == index, state

    def table(p, selector):
        rows = p.locator(selector)
        expect(rows).to_have_count(5)
        return [r.locator('td').all_text_contents() for r in rows.all()]

    for name, phone in players.items():
        phone.get_by_label('Название команды', exact=True).fill(name)
        phone.get_by_role('button', name='Играть!', exact=True).tap()
        phone.get_by_text('ОЖИДАЕМ НАЧАЛА ИГРЫ').wait_for()
    teams = api('teams')
    ids = {t['name']: t['id'] for t in teams}
    assert ids.keys() == VOTES.keys() and len(teams) == len(set(ids.values())) == 5
    expect(admin.locator('.remote-lobby-teams button')).to_have_text('Команды · 5')
    expect(host.locator('.lobby-team')).to_have_count(5)
    assert set(host.locator('.lobby-team').all_text_contents()) == set(VOTES)
    shot(host, 'lobby')

    expected = {}
    for rnd, spec in enumerate(rounds):
        advance = 'Начать игру' if rnd == 0 else 'Дальше' if rnd == 1 else 'СЛЕДУЮЩИЙ РАУНД →'
        move(advance, 'Правила', 'round_intro', rnd, 0)
        host.get_by_text(spec['title_lines'][0], exact=True).first.wait_for()
        for phone in players.values():
            phone.locator('.pl-wait').filter(has_text=f'РАУНД {rnd + 1}').first.wait_for()
        for i, q in enumerate(spec['questions']):
            n = rnd * 2 + i
            move('Дальше', f'Вопрос · {i + 1} из 2', 'question', rnd, i)
            host.get_by_text(q['question_text'], exact=False).first.wait_for()
            for name, phone in players.items():
                key = VOTES[name][n]
                card = phone.locator('.pl-card').filter(has_text=q['question_text'])
                card.locator('.pl-opts button').nth(KEYS.index(key)).tap()
                expect(card.locator('.qp-checks[data-state=saved] svg path')).to_have_count(2)
                expected[ids[name], 'q-' + q['id']] = (rnd, key, key == q['answer']['correct_choice'])
            if n == 0:
                shot(host, 'question')
                shot(players['Маяк'], 'receipt')
        move('Дальше', 'Сбор ответов', 'answer_time', rnd)
        for phone in players.values():
            phone.get_by_text('ОЖИДАЮ ОТВЕТЫ', exact=False).wait_for()
        for i, q in enumerate(spec['questions']):
            move('СЛЕД. ВОПРОС →' if i else 'К ОТВЕТАМ →', f'Разбор · {i + 1} из 2',
                 'show_answers', rnd, i)
            # Проектор сам раскрывает ответ и записывает оценки после анимации.
            expect(admin.locator('.adm-answer .adm-grade.on')).to_have_count(5)
            assert api('session')['reveal'] is True
            for name, phone in players.items():
                row = phone.locator('.pl-review-row').nth(i)
                _, key, correct = expected[ids[name], 'q-' + q['id']]
                expect(row.locator('.txt')).to_have_text(key)
                expect(row.locator('.mark')).to_have_text('✓' if correct else '✗')
                if i == 0:
                    expect(phone.locator('.pl-review-row').nth(1).locator('.mark')).to_have_count(0)
        records = api('answers')
        actual = {(r['team_id'], r['question_ref']): (r['round_number'], r['answer_text'], r['is_correct'])
                  for r in records}
        assert len(records) == len(expected) and actual == expected, (actual, expected)
        if rnd == 0:
            move('К ТАБЛО →', 'Табло', 'scoreboard', rnd)
            for phone in players.values():
                phone.get_by_text('ПОДВОДИМ ИТОГИ…').wait_for()
            mid = table(host, '.score-table tbody .is-in')
            assert [r[-1] for r in mid] == ['2', '2', '1', '0', '0'], mid
            assert {r[1]: r[2:] for r in mid} == {r[1]: [r[2], *(['0'] * (len(rounds) - 1)), r[2]] for r in FINAL}, mid
            shot(host, 'scoreboard')

    assert len(expected) == 90
    move('К ИТОГАМ →', 'Финал', 'finale', len(rounds) - 1, 0)
    for phone in players.values():
        phone.get_by_text('ИГРА ЗАВЕРШЕНА').wait_for()
    admin.once('dialog', lambda d: d.accept())
    admin.get_by_role('button', name='НАГРАЖДЕНИЕ (БАР)', exact=True).tap()
    for step, place in enumerate([3, 2, 1], 1):
        admin.get_by_text(f'Награждение · шаг {step} из 4').wait_for()
        expect(host.locator(f'.fin-award.p{place} .fin-award-name')).to_have_text(FINAL[place - 1][1])
        admin.get_by_role('button', name='СЛЕДУЮЩИЙ ПОБЕДИТЕЛЬ →' if place > 1
                          else 'ПОКАЗАТЬ ТАБЛИЦУ →', exact=True).tap()
    screen = table(host, '.fin-table tbody .is-in')
    assert screen == FINAL, screen
    admin.get_by_label('Команды', exact=True).first.tap()
    admin.locator('.adm-ov-panel').last.get_by_text('Таблица результатов', exact=False).tap()
    remote = table(admin, '.adm-score-table tbody tr')
    assert remote == FINAL, remote
    shot(admin, 'final-admin')
    shot(host, 'final-host')
    assert not errors, errors
    print('OK — 5 команд, 9 раундов, 90 ответов и оценок, итоги на проекторе и пульте', screen)


if __name__ == '__main__':
    out = Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    expect.set_options(timeout=30000)
    with local_game(sys.argv[1]) as game, sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        try:
            run(browser, *game, out)
        finally:
            browser.close()
