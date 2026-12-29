"""Run from the repo root after npm ci with Playwright for Python and system Chrome."""
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


# Compare the actual painted lines of text, in viewport coordinates (also for scaled previews).
GEOMETRY = """
stage => {
  const box = stage.getBoundingClientRect()
  const items = [], issues = []
  const walker = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode, el = node.parentElement
    const name = node.textContent.trim().slice(0, 40)
    if (!name || el.closest('svg, [aria-hidden=true]') ||
        !el.checkVisibility({opacityProperty:true,visibilityProperty:true})) continue
    const range = document.createRange()
    range.selectNodeContents(node)
    for (const rect of range.getClientRects()) {
      if (!rect.width || !rect.height) continue
      const {top, left, bottom, right} = rect
      if (left < box.left-3 || top < box.top-3 || bottom > box.bottom+3 || right > box.right+3)
        issues.push('off-stage: ' + name)
      const owner = el.closest('.th-fit, .boards-theme, .boards-tile, .rev-line') || el
      for (const other of items) {
        if (owner === other.owner || owner.contains(other.owner) || other.owner.contains(owner)) continue
        const dx = Math.min(right, other.right) - Math.max(left, other.left)
        const dy = Math.min(bottom, other.bottom) - Math.max(top, other.top)
        if (dx > 3 && dy > 3) issues.push('overlap: ' + name + ' / ' + other.name)
      }
      items.push({owner, name, top, left, bottom, right})
    }
  }
  for (const text of stage.querySelectorAll('.th-fit > div')) {
    const fit = text.parentElement
    if (fit.clientWidth && fit.clientHeight &&
        (text.scrollWidth > fit.clientWidth + 3 || text.offsetHeight > fit.clientHeight + 3))
      issues.push('Fit overflow: ' + text.textContent.slice(0,40))
  }
  if (!items.length || !box.width || !box.height) issues.push('empty stage')
  return issues
}
"""


def exercise(browser, origin, folder):
    context = browser.new_context(service_workers='block', viewport={'width': 1280, 'height': 720})
    errors = []

    def fence(route):
        req = route.request
        url = urlsplit(req.url)
        if (req.method != 'GET' or req.resource_type == 'media' or
                url.path.startswith(('/rest/', '/auth/', '/api/', '/storage/'))):
            errors.append(f'unexpected {req.method} {req.resource_type} {url.path}')
            return route.abort()
        if not req.url.startswith(origin + '/'):
            if req.resource_type in ('fetch', 'xhr'):
                errors.append('unexpected external ' + req.resource_type)
            return route.abort()
        route.continue_()

    context.route('**/*', fence)
    context.route_web_socket('**/*', lambda ws: ws.close())
    page = context.new_page()
    page.set_default_timeout(5500)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('response', lambda r: errors.append(f'{r.status} {urlsplit(r.url).path}') if r.status >= 400 else None)
    root = origin + '/quiz-party/e2e/theatre/flight/index.html'
    scene = page.locator('.th-stage.th-melody')

    findings = []
    def check(value, msg):
        if not value:
            findings.append(tag + ' ' + msg[:480])
            print('QA FINDING', findings[-1])

    def shot(name):
        page.screenshot(path=folder / f'{tag}-{name}.jpg', quality=87)

    def visit(search):
        print('visit', search)
        page.goto(root + search, wait_until='domcontentloaded', timeout=60000)
        scene.wait_for(timeout=15000)
        page.evaluate('Promise.race([document.fonts.ready.then(() => true), new Promise(r=>setTimeout(r,3000))])')

    def switch(stage):
        page.evaluate('(stage) => window.flight(stage)', stage)
        page.locator(f'[data-flight="{stage}"]').wait_for(state='attached')

    def inspect(stage, snapshot=True, tiles=25):
        print("inspect",tag,stage)
        board = stage in ('board', 'returned')
        if board:
            page.locator('.boards-melody .boards-wall').wait_for()
            check(page.locator('.boards-tile').count() == tiles, 'wrong tile count')
        else:
            active = {'answering-check': 'answering', 'reveal-miss': 'reveal'}.get(stage, stage)
            page.locator(f'.melody-scene[data-stage="{active}"]').wait_for()
            page.locator('.melody-grid').wait_for(state='detached')
        page.wait_for_timeout(1150 if board else 700)
        if snapshot:
            shot(stage)
        issues = scene.evaluate(GEOMETRY)
        check(not issues, stage + ' ' + str(issues))
        if tag == 'editor':
            bar = page.locator('.pv-stages:not(.pv-lay)').bounding_box()
            check(bar['y'] + bar['height'] <= scene.bounding_box()['y'] + 1, 'toolbar overlap')
        if stage == 'answering':
            check('Ставка 0 с' not in scene.inner_text(), 'missing bid')
        if stage == 'returned':
            check(not page.locator('.melody-track').count(), 'old topic stayed')
            check(page.locator('.boards-tile').nth(7).get_attribute('aria-label') == 'Сыграно',
                  'wrong spent tile')
            check(page.locator('.boards-spent').count() == 1, 'spent count')
        elif stage in ('reveal', 'reveal-miss'):
            check(not page.locator('.th-watch').count(), 'fake reveal timer')
            page.locator('.melody-correct').first.wait_for()
            check('ветер' in scene.inner_text().lower() or 'оркестр' in scene.inner_text().lower(),
                  'missing correct answer')
        elif stage != 'answering-check':
            check(not page.locator('.melody-correct:visible').count(), 'answer revealed early')
        if stage == 'listen':
            page.locator('.melody-topic').first.wait_for()
            page.locator('.melody-lens').first.wait_for()
        if stage == 'bids':
            page.locator('.rev-bids .rev-line').first.wait_for()
        if errors:
            raise AssertionError(errors)
        print(tag, stage, 'inspected')

    tag = 'editor'
    try:
        visit('?editor')
        inspect('board')
        for label, stage in [
            ('Слушаем', 'listen'), ('Ставки', 'bidding'), ('Показ ставок', 'bids'),
            ('Отрывок', 'snippet'), ('Ответ', 'answering'), ('Проверка ответа', 'answering-check'),
            ('Разбор', 'reveal'), ('Никто не угадал', 'reveal-miss'), ('Доска', 'board'),
        ]:
            page.get_by_role('button', name=label, exact=True).click()
            inspect(stage, stage != 'board')
            if stage == 'answering-check':
                page.locator('.melody-guess').first.wait_for()

        for viewport in [{'width': 390, 'height': 844}, {'width': 844, 'height': 390}]:
            page.set_viewport_size(viewport)
            page.get_by_role('button', name='Слушаем', exact=True).click()
            inspect('listen', False)
            if viewport['width'] == 390:
                check(page.locator('.pv-stages').evaluate('el => el.scrollWidth <= el.clientWidth && el.scrollHeight <= el.clientHeight'), 'hidden phone buttons')
            shot('phone-' + str(viewport['width']))
            page.get_by_role('button', name='Доска', exact=True).click()
            inspect('board', False)
        for tag, width, search in [('720p', 1280, ''), ('1080p', 1920, '?long'), ('small', 1280, '?small')]:
            page.set_viewport_size({'width': width, 'height': width * 9 // 16})
            visit(search)
            inspect('board')
            if tag == 'small':
                check(scene.bounding_box()['width'] < 800, 'preview scale missing')
            switch('spinning')
            page.locator('.boards-hot').wait_for()
            page.locator('.boards-landed').wait_for()
            shot('landed')
            switch('listen')
            page.wait_for_timeout(340)
            check(scene.locator('.melody-grid[aria-hidden=true]').count() == 1, 'no departure')
            shot('flight')
            inspect('listen')
            for stage in ['bidding', 'bids', 'snippet', 'answering', 'passed', 'reveal', 'returned']:
                switch(stage)
                if stage == 'returned':
                    page.wait_for_timeout(430)
                    check(scene.locator('.melody-track[aria-hidden=true]').count() == 1, 'no return')
                    shot('landing')
                inspect(stage)
                if stage == 'answering' and tag == '720p':
                    page.reload(wait_until='domcontentloaded')
                    scene.wait_for()
                    check(not page.locator('.melody-grid').count(), 'replayed board on reload')
                    inspect('answering', False)

        tag = 'sparse'
        visit('?sparse')
        inspect('board', tiles=13)
        switch('listen')
        inspect('listen')

        tag = 'reduced'
        page.emulate_media(reduced_motion='reduce')
        visit('?long')
        switch('listen')
        page.locator('.melody-grid').wait_for(state='detached', timeout=500)
        inspect('listen')
        switch('reveal')
        inspect('reveal')
        switch('returned')
        inspect('returned')
        # Rapid navigation during a departure must not let an old timeout remove the new board.
        page.emulate_media(reduced_motion='no-preference')
        switch('listen')
        page.wait_for_timeout(160)
        switch('bidding')
        switch('board')
        inspect('board')
        if findings:
            raise AssertionError(str(findings))
    except Exception:
        print('browser errors', errors)
        shot('failure')
        raise
    finally:
        context.close()


def main():
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.mkdtemp(prefix='flight-'))
    out.mkdir(parents=True, exist_ok=True)
    print('Screenshots', out)
    chrome = shutil.which('google-chrome') or shutil.which('chromium')
    import http.server
    import threading
    from functools import partial
    handler = partial(http.server.SimpleHTTPRequestHandler, directory='flight-dist')
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=chrome)
            try:
                exercise(browser, 'http://127.0.0.1:' + str(server.server_port), out)
            finally:
                browser.close()

if __name__ == '__main__':
    main()
