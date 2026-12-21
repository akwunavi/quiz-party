"""python scripts/e2e/reveal-timer.py <каталог сборки Vite> [all|partial|empty|paper]
Требуется Python Playwright с Chromium. Сервер и данные временные.
"""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
from time import monotonic
from urllib.request import Request, urlopen

from playwright.sync_api import sync_playwright


SERVER = """
import { createServer } from './local-server/server.mjs'
const { server, pin } = createServer({ dataDir: process.argv[1], appDir: process.argv[2] })
server.listen(0, '127.0.0.1', () => console.log(JSON.stringify([server.address().port, pin])))
"""


def check(port, pin, mode):
    origin = f'http://127.0.0.1:{port}'

    def api(path, body=None, method=None):
        data = json.dumps(body).encode() if body is not None else None
        req = Request(f'{origin}/api/{path}', data, {'X-QP-Pin': pin}, method=method)
        with urlopen(req, timeout=5) as response:
            return json.loads(response.read() or 'null')

    def wait_phase(phase):
        deadline = monotonic() + 60
        while monotonic() < deadline:
            rv = api('session').get('melody', {}).get('rv', {})
            if rv.get('phase') == phase:
                return rv
            # Обработчики запросов Playwright должны работать и во время опроса.
            page.wait_for_timeout(200)
        raise AssertionError((phase, rv))

    api('arm', {})
    teams = [api('teams', dict(name=name, game_id='test')) for name in
             ([] if mode == 'empty' else ['A', 'B'])]
    q = dict(id='q1', position=0, question_text='', media={}, service={},
             answer=dict(mode='crossword_word', word='КНИГА'))
    settings = dict(p1Sec=24, p2Sec=90, p3Sec=60, shortSec=10)
    r = dict(id='r', title_lines=['3 попытки'], mechanic='four_pics', questions=[q],
             settings=settings, rules=[], timer_seconds=30)
    api('pack/p', dict(id='p', name='Test', theme='classic', rounds=[r],
                       settings=dict(play_mode='paper' if mode == 'paper' else 'phones')))
    api('session', dict(game_id='test', pack_id='p', phase='question', round_number=0,
                        question_index=0, reveal=False), 'PATCH')

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        context = browser.new_context(service_workers='block')
        context.route('**/*', lambda route: route.continue_()
                   if route.request.url.startswith(origin + '/') else route.abort())
        context.add_init_script(f'localStorage.setItem("qp-local-pin", "{pin}")')
        page = context.new_page()
        page.goto(origin + '/quiz-party/#/', wait_until='commit')
        page.locator('.rv-screen').wait_for(timeout=90000)
        if mode == 'paper':
            assert not api('session').get('melody', {}).get('rv', {}).get('phase')
            admin = page.context.new_page()
            admin.goto(origin + '/quiz-party/#/admin', wait_until='commit')
            admin.get_by_text('Запустить таймер', exact=True).first.click(timeout=60000)
        first = wait_phase(1)
        # Отправляем после монтирования проектора и установки интервала фазы.
        page.locator('.rv-screen .timer-num').wait_for()
        page.wait_for_timeout(1500)
        if teams:
            api('answers', [dict(team_id=t['id'], game_id='test', question_ref='q-q1',
                                 round_number=0, answer_text='КНИГА', stake=1)
                            for t in (teams[:1] if mode == 'partial' else teams)])
        assert api('session')['melody']['rv'] == first
        second = wait_phase(2)
        print(mode, first, second, flush=True)
        assert second['short'] == (mode == 'all')
        assert second['phaseSec'] == (10 if mode == 'all' else 90)
        if mode == 'all':
            third = wait_phase(3)
            print('third', third)
            assert third['short'] and third['phaseSec'] == 10
        browser.close()


if __name__ == '__main__':
    build = Path(sys.argv[1]).resolve()
    mode = sys.argv[2] if len(sys.argv) > 2 else 'all'
    assert mode in ('all', 'partial', 'empty', 'paper') and (build / 'index.html').exists()
    with tempfile.TemporaryDirectory() as data:
        server = subprocess.Popen(['node', '--input-type=module', '-e', SERVER, data, str(build)],
                                  cwd=Path(__file__).resolve().parents[2], stdout=subprocess.PIPE)
        try:
            check(*json.loads(server.stdout.readline()), mode)
        finally:
            server.terminate()
            server.wait()
