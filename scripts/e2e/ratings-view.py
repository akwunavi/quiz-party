"""python -B scripts/e2e/ratings-view.py <сборка Vite> [каталог снимков].
Весь HTTP перехватывается Playwright. Проверяется облачный UI, без реальной БД.
"""
from pathlib import Path
import shutil
import sys
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


def check(page, build, out):
    team = dict(id='team', game_id='test', name='Три сосны')
    session = dict(id='room', game_id='test', pack_id='p', phase='round_intro', round_number=0,
                   question_index=0, reveal=False, melody={})
    data = {
        'game_sessions': [session],
        'teams': [team],
        'packs': dict(id='p', name='Игра', theme='classic', settings=dict(play_mode='phones')),
        'pack_rounds': [dict(id='r', title_lines=['Раунд'], position=0, mechanic='standard',
                             settings={}, rules=[], timer_seconds=30)],
        'pack_questions': [dict(id='q1', position=0, round_id='r', question_text='Столица?',
                                      answer=dict(mode='free_text'), media={}, service={})],
    }
    data['pack_rounds'].insert(0,dict(id='warm',position=-1,off_scoreboard=True,title_lines=['Разминка'],mechanic='standard',settings={},rules=[],timer_seconds=30))
    data['editor_roles'] = dict(user_id='host',role='owner',display_name='Тест',can_edit_all=True)
    errors, requests = [], []
    headers = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*',
               'Access-Control-Allow-Methods': 'GET, POST, DELETE, PATCH, OPTIONS',
               'Access-Control-Expose-Headers': 'Content-Range'}

    def route(r):
        url = urlparse(r.request.url)
        if url.hostname == 'game.invalid':
            path = (build / (url.path.removeprefix('/quiz-party/') or 'index.html')).resolve()
            if path.is_relative_to(build) and path.is_file():
                return r.fulfill(path=path)
            return r.abort()
        if url.hostname not in ('test.invalid', 'fixture.invalid'):
            return r.abort()
        if r.request.method == 'OPTIONS':
            return r.fulfill(status=204, headers=headers)
        user = dict(id='host',email='test@game.invalid')
        if url.path == '/auth/v1/token':
            return r.fulfill(json=dict(access_token='fixture',refresh_token='fixture',expires_in=3600,
                                       token_type='bearer',user=user),headers=headers)
        if url.path == '/auth/v1/user':
            return r.fulfill(json=user,headers=headers)
        if not url.path.startswith('/rest/v1/'):
            return r.abort()
        table = url.path.split('/')[-1]

        if table == 'question_ratings':
            requests.append(1)
            if len(requests)==1:
                return r.fulfill(json={'message':'offline'},status=403,headers=headers)
            return r.fulfill(json=[dict(team_id='team',game_id='test',round_number=i,question_ref='q-q1',rating=8)
                                   for i in [0,1]],headers=headers)
        return r.fulfill(json=data.get(table, []), headers=headers)

    page.set_default_timeout(25000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*',route)
    page.goto('https://game.invalid/quiz-party/#/admin?room=room',wait_until='commit')
    try:
        page.get_by_placeholder('email').fill('test@game.invalid')
        page.get_by_placeholder('пароль').fill('mock')
        page.get_by_role('button',name='Войти').tap()
        page.locator('[aria-label="Команды"]').tap()
        assert not requests
        page.get_by_text('Как команды оценили игру',exact=False).first.tap()
        page.get_by_text('Не удалось загрузить оценки.',exact=False).wait_for()
        assert 'оценок пока нет' not in page.locator('body').inner_text()
        if out: page.screenshot(path=out/'failure.png')
        page.get_by_role('button',name='Повторить',exact=True).tap()
        page.get_by_text('Вне зачёта Разминка').wait_for()
        page.get_by_text('Р1 Раунд').wait_for()
        if out: page.screenshot(path=out/'retry.png')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert len(requests)==2 and not errors
        print('OK')
    finally:
        print(errors, page.locator('body').inner_text()[-440:])

if __name__ == '__main__':
    directory = Path(sys.argv[2]) if len(sys.argv) > 2 else None
    if directory:
        directory.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        page = browser.new_page(viewport=dict(width=393, height=852), has_touch=True, service_workers='block')
        check(page, Path(sys.argv[1]).resolve(), directory)
        browser.close()
