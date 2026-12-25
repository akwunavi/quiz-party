"""python3 -B scripts/e2e/sw-upgrade.py BUILD [PREVIOUS_BUILD]"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import re
import shutil
import sys
from threading import Thread

from playwright.sync_api import sync_playwright

build = Path(sys.argv[1])
previous = Path(sys.argv[2]) if len(sys.argv) > 2 else build
shell = json.loads((build / 'shell.json').read_text())
phase = 'old'
requests = []


class Server(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def do_GET(self):
        requests.append(self.path)
        if self.path == '/observer':
            self.send_response(200)
            self.send_header('Content-Type', 'text/html')
            self.end_headers()
            return
        if not self.path.startswith('/quiz-party/'):
            return self.send_error(404)
        self.directory = str(previous if phase == 'old' else build)
        self.path = self.path.removeprefix('/quiz-party')
        if self.path == '/assets/probe.js':
            self.send_response(200)
            self.send_header('Content-Type', 'text/javascript')
            self.end_headers()
            return
        if phase == 'old' and previous == build and self.path in ('/sw.js', '/shell.json'):
            version = re.search(r"const VERSION = '([0-9.]+)'", (build / 'sw.js').read_text())[1]
            self.send_response(200)
            self.send_header('Content-Type', self.guess_type(self.path))
            self.end_headers()
            self.wfile.write((build / self.path[1:]).read_text().replace(version, '0.001').encode())
            return
        if phase == 'unavailable' or (phase == 'broken' and self.path == '/' + shell['entry']):
            return self.send_error(503)
        super().do_GET()


with ThreadingHTTPServer(('127.0.0.1', 0), Server) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    origin = f'http://127.0.0.1:{server.server_port}'
    base = origin + '/quiz-party/'
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    ctx = browser.new_context()
    ctx.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin + '/') else route.abort())
    observer = ctx.new_page()
    observer.goto(origin + '/observer')
    host = ctx.new_page()
    host.goto(base + '#/admin')
    host.wait_for_function('!!navigator.serviceWorker.controller')
    projector = ctx.new_page()
    projector.goto(base + '#/')
    observer.evaluate("async url => { window.reg = await navigator.serviceWorker.getRegistration(url); window.old = reg.active }", base)
    phase = 'broken'
    observer.evaluate('''async () => {
        reg.addEventListener('updatefound', () => { window.failed = reg.installing }, {once: true})
        await reg.update()
    }''')
    observer.wait_for_function("window.failed?.state === 'redundant'")
    assert observer.evaluate('reg.active === old && !reg.waiting')
    print('Missing script rejected, previous worker still active')
    phase = 'new'
    observer.evaluate('reg.update()')
    observer.wait_for_function("reg.waiting?.state === 'installed'")
    assert observer.evaluate('reg.active === old')
    host.close()
    assert observer.evaluate('reg.active === old && !!reg.waiting')
    projector.close()
    observer.wait_for_function("reg.active !== old && reg.active?.state === 'activated'")
    print('Activated after closing both tabs', observer.evaluate('caches.keys()'))
    assert observer.evaluate('''async shell => {
        const cache = await caches.open('qp-' + shell.version)
        const paths = (await cache.keys()).map(req => new URL(req.url).pathname)
        return ['', ...shell.assets].every(f => paths.includes('/quiz-party/' + f))
    }''', shell)
    observer.evaluate('''base => reg.active.postMessage({type:'warm', urls:[
        base + 'api/private.png', base + 'index.html?private=1', base + 'assets/probe.js'
    ]})''', base)
    observer.wait_for_function("async () => !!(await caches.match('/quiz-party/assets/probe.js'))")
    assert '/quiz-party/api/private.png' not in requests and '/quiz-party/index.html?private=1' not in requests
    ctx.set_offline(True)
    for route in ['#/admin', 'index.html?room=demo#/player', '#/']:
        page = ctx.new_page()
        page.goto(base + route)
        expected = 'ВЫБЕРИ ИГРУ' if 'player' in route else 'ВХОД ВЕДУЩЕГО'
        page.wait_for_function("text => document.body.innerText.toUpperCase().includes(text)", arg=expected, timeout=10000)
        assert page.locator('script[type=module]').get_attribute('src') == '/quiz-party/' + shell['entry']
        print(route, page.locator('#root').inner_text()[:50])
        page.close()
    ctx.set_offline(False)
    phase = 'unavailable'
    assert ctx.new_page().goto(base).status == 200
    browser.close()
    server.shutdown()
