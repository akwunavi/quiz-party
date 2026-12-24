"""Изолированная локальная игра для браузерных проверок."""
from contextlib import contextmanager
import json
from pathlib import Path
import subprocess
import tempfile
from urllib.request import Request, urlopen


SERVER = """
import { createServer } from './local-server/server.mjs'
const { server, pin } = createServer({ dataDir: process.argv[1], appDir: process.argv[2], pin: process.argv[4] || undefined })
server.listen(Number(process.argv[3]), '127.0.0.1', () => console.log(JSON.stringify([server.address().port, pin])))
"""


@contextmanager
def local_game(build, restartable=False):
    build = Path(build).resolve()
    assert (build / 'index.html').exists()
    with tempfile.TemporaryDirectory() as data:
        def start(port=0, pin=''):
            return subprocess.Popen(['node', '--input-type=module', '-e', SERVER, data, str(build), str(port), pin],
                                    cwd=Path(__file__).resolve().parents[2], stdout=subprocess.PIPE)

        server = start()
        try:
            port, pin = json.loads(server.stdout.readline())

            @contextmanager
            def outage():
                nonlocal server
                server.kill()
                server.wait(timeout=10)
                server.stdout.close()
                yield Path(data)
                server = start(port, pin)
                assert json.loads(server.stdout.readline()) == [port, pin]

            origin = f'http://127.0.0.1:{port}'

            def api(path, body=None, method=None):
                data = json.dumps(body).encode() if body is not None else None
                req = Request(f'{origin}/api/{path}', data, {'X-QP-Pin': pin}, method=method)
                with urlopen(req, timeout=5) as response:
                    return json.loads(response.read() or 'null')

            api('arm', {})
            yield (origin, pin, api, outage) if restartable else (origin, pin, api)
        finally:
            server.terminate()
            server.wait()
