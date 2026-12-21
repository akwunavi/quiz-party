"""python -B scripts/e2e/review-grades.py <Vite build> <screenshots directory>"""
from pathlib import Path
import shutil
import sys
from playwright.sync_api import sync_playwright
from local_game import local_game


def check(browser, origin, pin, api, theme, width):
    questions = [dict(id=str(i), position=i, question_text=f'Столица {country}?',
                      answer=dict(mode='free_text', correct=city), service={}, media={})
                 for i, (country, city) in enumerate([('Италии', 'Рим'), ('Франции', 'Париж')])]
    rnd = dict(id='r', title_lines=['Города'], mechanic='standard', questions=questions,
               answers_reveal='after_round', settings={}, rules=[], timer_seconds=30)
    api('pack/p', dict(id='p', name='Test', theme=theme, rounds=[rnd], settings=dict(play_mode='phones')))
    for name in ['Три сосны', 'Знатоки', 'Квадрат']:
        team = api('teams', dict(name=name, game_id='test'))
        api('answers', [dict(team_id=team['id'], game_id='test', round_number=0,
                             question_ref='q-'+q['id'], answer_text=q['answer']['correct']) for q in questions])
    rows = api('answers?game=test&round=0')
    first, second = [r['id'] for r in rows[:2]]
    manual = rows[3]['id']
    concurrent = rows[5]['id']
    intercepted = []

    def intercept(route):
        req = route.request
        if not req.url.startswith(origin+'/'):
            return route.abort()
        # Вердикт ведущего приходит после опроса, но раньше записи проектора.
        if req.method == 'PATCH' and '/api/answers/'+concurrent in req.url and not intercepted:
            api('answers/'+concurrent, dict(is_correct=False), 'PATCH')
            intercepted.append(True)
        route.continue_()

    api('answers/'+manual, dict(is_correct=False), 'PATCH')

    def grade(key):
        return next(r['is_correct'] for r in api('answers?game=test&round=0') if r['id'] == key)

    def wait_grade(key):
        for _ in range(250):
            if grade(key) is True:
                return
            host.wait_for_timeout(100)
        raise AssertionError(('Нет автопроверки', errors, host.locator('body').inner_text()[:250]))

    api('session', dict(game_id='test', pack_id='p', round_number=0, question_index=0,
                        phase='show_answers', reveal=True, timer_started_at=None), 'PATCH')
    errors = []

    def tab(w, h, path):
        p = browser.new_page(viewport=dict(width=w, height=h), has_touch=w < 500, service_workers='block')
        p.set_default_timeout(45000)
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
        p.route('**/*', intercept)
        p.goto(origin+'/quiz-party/#/'+path, wait_until='commit')
        return p

    host = tab(width, width*9//16, '')
    host.wait_for_function("document.body.innerText.includes('Италии')")
    admin = tab(393, 852, 'admin')
    wait_grade(first)
    admin.get_by_role('button', name='СЛЕД. ВОПРОС →', exact=True).tap()
    host.get_by_text('Столица Франции?', exact=False).first.wait_for()
    host.wait_for_timeout(350)
    hidden = api('session')['reveal'] is False
    early = grade(second)
    print(theme, 'hidden', hidden, 'early grade', early)
    host.screenshot(path=str(out/f'{theme}-hidden.jpg'))
    assert admin.evaluate('document.documentElement.scrollWidth <= innerWidth')
    admin.screenshot(path=str(out/f'{theme}-phone.jpg'))
    host.wait_for_function("document.body.innerText.includes('Париж')")
    wait_grade(second)
    host.wait_for_timeout(2100)
    host.screenshot(path=str(out/f'{theme}-shown.jpg'))
    print(theme, 'final', grade(second), 'manual', grade(manual), 'errors', errors)
    assert grade(manual) is False and not errors
    admin.close()
    host.close()
    print(theme, 'concurrent manual', grade(concurrent))
    return hidden and early is None and bool(intercepted) and grade(concurrent) is False


out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    results = []
    for theme, width in [('classic', 1920), ('theatre', 1280)]:
        with local_game(Path(sys.argv[1])) as game:
            results.append(check(browser, *game, theme, width))
    browser.close()
    assert all(results)
