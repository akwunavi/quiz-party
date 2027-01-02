"""Chromium. Локальная игра без облака, с отключением загрузки JS после прогрева."""
from pathlib import Path
import json
import shutil
import sys
from time import monotonic
from urllib.parse import urlparse
from playwright.sync_api import expect, sync_playwright
from local_game import local_game


def seed(api, theme, enabled, count=3):
    media = [f'fixture-{i}.webp' for i in range(count)]
    q = dict(id='q', position=0, question_text='Какая фигура находится в центре?',
             answer=dict(mode='free_text', correct='Круг'), media={'question': media}, service={})
    rnd = dict(id='r', title_lines=['Фигуры'], mechanic='standard', questions=[q],
               settings={}, rules=[], timer_seconds=90)
    api('pack/p', dict(id='p', name='Проверка', theme=theme, rounds=[rnd],
        settings=dict(play_mode='paper', show_intro=enabled, show_final_cinematic=enabled)))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, timer_started_at=None, reveal=False), 'PATCH')


def screen(browser, build, theme, mode, role='', label='after'):
    with local_game(build) as (origin, pin, api):
        seed(api, theme, mode != 'plain')
        page = browser.new_page(viewport=dict(width=1280, height=720), service_workers='block')
        errors, chunks, missed = [], [], []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.add_init_script(f'localStorage.setItem("qp-local-pin", {json.dumps(str(pin))})')
        page.add_init_script("""{
          const ctx = HTMLCanvasElement.prototype.getContext
          window.tried3D = 0
          HTMLCanvasElement.prototype.getContext = function(type, ...rest) {
            if (type.startsWith('webgl')) { window.tried3D++; return null }
            return ctx.call(this, type, ...rest)
          }
        }""")
        freeze = False

        def route(r):
            if not r.request.url.startswith(origin + '/'):
                return r.abort()
            path = urlparse(r.request.url).path
            if 'fixture-' in path:
                i = int(path.split('fixture-')[1].split('.')[0])
                return r.fulfill(content_type='image/svg+xml', body=(
                    f'<svg xmlns="http://www.w3.org/2000/svg" width="{220+i*70}" height="210">'
                    f'<rect width="100%" height="100%" fill="{["#36235a","#0f5a85","#a3452d"][i]}"/>'
                    '<circle cx="100" cy="100" r="52" fill="#ffd086"/></svg>'))
            if path.endswith('.js'):
                if freeze:
                    missed.append(path)
                    return r.abort()
                if '/cinematicThree-' in path or '/three-core-' in path:
                    chunks.append(path)
                    if mode == 'broken':
                        return r.abort()
            r.continue_()

        page.route('**/*', route)
        page.goto(origin + '/quiz-party/#/' + role, wait_until='commit')
        if role:
            page.wait_for_function("document.body.innerText.trim().length > 15")
            page.wait_for_timeout(2400)
            assert not chunks and not errors, (chunks, errors)
            page.close()
            print(role, 'without WebGL OK')
            return
        expect(page.locator('body')).to_contain_text('Какая фигура', timeout=20000)
        page.add_style_tag(content='*,*::before,*::after{animation:none!important;transition:none!important}')
        pics = 'img[src*="fixture-"]'
        page.wait_for_function("""sel => {
          const nodes = [...document.querySelectorAll(sel)]
          return nodes.length === 3 && nodes.every(n => n.complete && n.naturalWidth)
        }""", arg=pics, timeout=10000)
        page.evaluate('document.fonts.ready')
        metrics = []
        if mode in ('plain','theatre'):
            for width in (1280, 1920):
                page.set_viewport_size(dict(width=width, height=width*9//16))
                page.wait_for_timeout(550)
                rects = page.locator(pics).evaluate_all("""imgs => imgs.map(i => {
                  const { x, y, width, height } = i.getBoundingClientRect()
                  return [x,y,width,height].map(Math.round)
                })""")
                assert all(w > 0 and h > 0 for x,y,w,h in rects), rects
                metrics.append(rects)
                page.screenshot(path=out / f'{label}-{theme}-{width}.png', animations='disabled')
            assert not chunks, chunks
        else:
            page.wait_for_timeout(800)
            assert any('/cinematicThree-' in c for c in chunks), chunks
            freeze = True
            api('session', dict(phase='intro'), 'PATCH')
            title = page.locator('.intro-flat-title')
            expect(title).to_be_visible(timeout=14000)
            assert title.evaluate("el => parseFloat(getComputedStyle(el).fontSize) >= 48")
            page.screenshot(path=out / f'intro-{mode}.png')
            # Пропускать заставку автоматически может только действующий проектор.
            deadline = monotonic() + 22
            phase = api('session')['phase']
            while phase == 'intro' and monotonic() < deadline:
                page.wait_for_timeout(250)
                phase = api('session')['phase']
            assert phase == 'round_intro', (mode, phase, errors, missed)
            assert (page.evaluate('window.tried3D') > 0) == (mode == 'warm')
            if mode == 'warm':
                assert not missed, missed
        assert not errors, errors
        print(label, theme, mode, 'OK', len(chunks), '3D files', metrics, flush=True)
        page.close()
        return metrics


out = Path(sys.argv[2])
out.mkdir(exist_ok=True, parents=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'))
    for theme in ['classic', 'ny_book', 'theatre']:
        mode = 'theatre' if theme == 'theatre' else 'plain'
        actual = screen(browser, sys.argv[1], theme, mode)
        if len(sys.argv) > 3:
            before = screen(browser, sys.argv[3], theme, mode, label='before')
            assert actual == before, (theme, before, actual)
    screen(browser, sys.argv[1], 'classic', 'warm', role='admin')
    screen(browser, sys.argv[1], 'classic', 'warm')
    screen(browser, sys.argv[1], 'classic', 'broken')
    browser.close()
