"""python scripts/e2e/paper-timer.py <каталог сборки Vite>. Нужен Playwright и Chromium."""
import shutil
import sys

from playwright.sync_api import expect, sync_playwright

from local_game import local_game


def check(origin, pin, api):
    cases = [
        # Название, механика, содержимое, нужен ли общий ручной запуск.
        ('Гонка', 'race', None, False),
        ('Мелодия', 'melody', None, False),
        ('Своя игра', 'jeopardy', None, False),
        ('Пустая сетка', 'crossword', None, False),
        ('Вопрос', 'standard', 'text', True),
        ('Автозвук', 'standard', 'audio', False),
        ('Общий слайд', 'sprint', 'text', True),
        ('Три попытки', 'four_pics', 'text', True),
        ('Скрэмбл', 'anagram', 'text', True),
        ('Разбор слова', 'anagram', 'revealed', False),
    ]
    rounds = []
    for i, (name, mechanic, content, _) in enumerate(cases):
        answer = dict(mode='crossword_word', word='КНИГА') if mechanic in ('four_pics', 'anagram') else dict(mode='free_text', correct='Книга')
        q = dict(id=f'q{i}', position=0, question_text='Слово', service={}, answer=answer,
                 media=dict(question=['example.mp3'] if content == 'audio' else []))
        rounds.append(dict(id=f'r{i}', position=i, title_lines=[name], mechanic=mechanic,
                           questions=[q] if content else [], rules=[], settings={}, timer_seconds=30))
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=rounds, settings=dict(play_mode='paper')))
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        page = browser.new_page(viewport=dict(width=393, height=852), has_touch=True, service_workers='block')
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin + '/') else r.abort())
        page.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        start = page.get_by_role('button', name='Запустить таймер', exact=True)
        for i, (name, mechanic, content, manual) in enumerate(cases):
            api('session', dict(game_id='test', pack_id='p', phase='question', round_number=i,
                                question_index=0, reveal=content == 'revealed', timer_started_at=None,
                                melody={}), 'PATCH')
            if not i:
                page.goto(origin + '/quiz-party/#/admin', wait_until='commit')
            page.locator('.adm-root b').filter(has_text=' · ' + name).first.wait_for(timeout=90000)
            print(name, start.count(), errors, flush=True)
            assert not errors
            expect(start).to_have_count(int(manual))
            if not content:
                expect(page.get_by_text('ПОВТОР ВОПРОСА', exact=False)).to_have_count(0)
            if manual:
                start.tap()
                expect(start).to_have_count(0, timeout=15000)
                assert api('session')['timer_started_at']
            if mechanic == 'race':
                expect(page.get_by_text('ЗАКРЫТЬ ВЫБОР', exact=False)).to_be_disabled()
        assert not errors
        browser.close()


if __name__ == '__main__':
    with local_game(sys.argv[1]) as game:
        check(*game)
