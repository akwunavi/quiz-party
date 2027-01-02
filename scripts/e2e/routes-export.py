"""Старая ссылка игрока, переход в редактор и скачивание настоящей презентации.
Только локальная игра, тестовая роль и файлы в памяти, без внешней сети.
"""
import base64
import json
from pathlib import Path
import re
import shutil
import sys
from urllib.parse import urlparse
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from local_game import local_game


question = dict(id='q', round_id='r', position=0, question_text='Какой цвет на рисунке?',
                answer=dict(mode='free_text', correct='Синий', display='Синий'),
                media=dict(question=['blue.png'], answer=['answer.jpg']),
                status='ready', hidden=False, service={}, is_final_question=False)
rnd = dict(id='r', pack_id='demo', position=0, title_lines=['Цвета'], mechanic='standard',
           questions=[question], settings={}, rules=[], status='ready', timer_seconds=30,
           answers_reveal='after_question', off_scoreboard=False)
pack = dict(id='demo', name='Проверка слайдов', theme='classic', rounds=[rnd],
            settings=dict(play_mode='phones'), status='ready', created_by='test-editor',
            created_at='2026-01-01T00:00:00Z', updated_at='2026-01-01T00:00:00Z')
user = dict(id='test-editor', email='editor@fixture.invalid', role='authenticated')
role = dict(user_id=user['id'], display_name='Проверка', role='editor', can_edit_all=True)


def check(pw, build, out):
    out.mkdir(parents=True, exist_ok=True)
    with local_game(build) as (origin, pin, api):
        api('pack/demo', pack)
        api('session', dict(game_id='test', pack_id='demo', phase='lobby', round_number=0,
                            question_index=0, timer_started_at=None, reveal=False), 'PATCH')
        browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
        page = browser.new_page(viewport=dict(width=1280, height=800), service_workers='block')
        scripts, errors, images, held = [], [], {}, []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.add_init_script(f'localStorage.setItem("qp-local-pin", {json.dumps(str(pin))})')
        page.add_init_script("""if (!location.hash) {
          sessionStorage.setItem('qp-redirect','/quiz-party/player?room=local&pack=demo')
        }""")

        def route(r):
            req = r.request
            path = urlparse(req.url).path
            if req.url.startswith(origin + '/'):
                if path in images:
                    mime, data = images[path]
                    return r.fulfill(content_type=mime, body=data)
                if path.endswith('.js'):
                    scripts.append(path.rsplit('/', 1)[-1])
                    if scripts[-1].startswith('EditorApp-'):
                        held.append(r)
                        return
                return r.continue_()
            if not req.url.startswith('https://fixture.invalid/'):
                return r.abort()
            headers = {'access-control-allow-origin': origin,
                       'access-control-allow-methods': 'GET, POST, HEAD, OPTIONS',
                       'access-control-allow-headers': req.headers.get('access-control-request-headers', '*'),
                       'access-control-expose-headers': 'content-range'}
            if req.method == 'OPTIONS':
                return r.fulfill(status=204, headers=headers)
            if req.method == 'HEAD':
                return r.fulfill(headers={**headers, 'content-range': '0-0/1'}, body='')
            # Конечные точки тестового клиента редактора. Сам пакет читает локальный сервер.
            data = {
                '/auth/v1/token': dict(user=user, access_token='fixture', refresh_token='fixture',
                                       expires_in=3600, token_type='bearer'),
                '/auth/v1/user': user, '/rest/v1/editor_roles': role, '/rest/v1/packs': [pack],
            }
            return r.fulfill(headers=headers, json=data.get(path, []))

        page.route('**/*', route)
        page.goto(origin + '/quiz-party/', wait_until='domcontentloaded')
        expect(page).to_have_url(origin + '/quiz-party/#/player?room=local&pack=demo')
        page.wait_for_function("document.body.innerText.trim().length > 5")
        page.wait_for_timeout(2400)
        assert any(p.startswith('PlayerPage-') for p in scripts), scripts
        assert not any(p.startswith(('AdminPage-', 'HostScreen-', 'EditorApp-')) for p in scripts), scripts
        assert not page.evaluate("sessionStorage.getItem('qp-redirect')")
        print('Old player link, query and lazy loading OK', flush=True)

        for name, mime, color in [('blue.png', 'image/png', '#1133ff'), ('answer.jpg', 'image/jpeg', '#2266ff')]:
            data = page.evaluate("""([type, color]) => {
              const c = document.createElement('canvas')
              c.width = 64
              c.height = 36
              const ctx = c.getContext('2d')
              ctx.fillStyle = color
              ctx.fillRect(0, 0, c.width, c.height)
              return c.toDataURL(type).split(',')[1]
            }""", [mime, color])
            images['/api/media/' + name] = (mime, base64.b64decode(data))
        page.evaluate("location.hash = '#/admin?room=local&hide=1'")
        start = page.get_by_role('button', name='Начать игру', exact=True)
        expect(start).to_be_visible(timeout=15000)
        # Не отдаём код редактора, пока не убедимся, что пульт уже скрыт.
        page.evaluate("location.hash = '#/editor'")
        try:
            expect(page.get_by_text('ЗАГРУЖАЕМ ЭКРАН…', exact=True)).to_be_visible()
            expect(start).to_be_hidden()
            for _ in range(100):
                if held:
                    break
                page.wait_for_timeout(30)
            assert held, scripts
            assert api('session')['phase'] == 'lobby'
        finally:
            for request in held:
                request.continue_()
        print('Previous controls hidden during pending route OK', flush=True)
        page.get_by_label('Электронная почта').fill(user['email'])
        page.get_by_label('Пароль', exact=True).fill('fixture')
        page.get_by_role('button', name='Войти', exact=True).click()
        page.get_by_role('button', name='Открыть пакет «Проверка слайдов»', exact=True).click()
        page.get_by_role('button', name='Настройки', exact=True).click()
        export = page.get_by_role('button', name='Презентация .pptx')
        expect(export).to_be_enabled()
        print('Editor settings OK', flush=True)
        assert not any(p.startswith('pptxExport-') for p in scripts)
        with page.expect_download(timeout=20000) as item:
            export.click()
        dest = out / 'backup.pptx'
        assert item.value.suggested_filename.endswith('_резерв.pptx')
        item.value.save_as(dest)
        with ZipFile(dest) as zipfile:
            assert zipfile.testzip() is None
            slides = [p for p in zipfile.namelist() if re.fullmatch(r'ppt/slides/slide\d+\.xml', p)]
            assert len(slides) == 5, slides
            q = zipfile.read('ppt/slides/slide3.xml').decode()
            a = zipfile.read('ppt/slides/slide4.xml').decode()
            assert question['question_text'] in q and 'Синий' not in q and 'Синий' in a
            media = [zipfile.read(p) for p in zipfile.namelist() if p.startswith('ppt/media/')]
            assert all(data in media for _, data in images.values())
        from pack_check import verify_pack
        verify_pack(page, api, images, pack, question, rnd, out)
        page.go_back()
        expect(page).to_have_url(origin + '/quiz-party/#/admin?room=local&hide=1')
        expect(start).to_be_visible()
        page.go_back()
        expect(page).to_have_url(origin + '/quiz-party/#/player?room=local&pack=demo')
        expect(export).to_have_count(0)
        assert not errors, errors
        print('Downloaded PPTX, 5 slides, PNG, JPEG, answer and Back OK')
        browser.close()


with sync_playwright() as pw:
    check(pw, sys.argv[1], Path(sys.argv[2]))
