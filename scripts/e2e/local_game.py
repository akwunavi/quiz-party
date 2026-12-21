"""Изолированная локальная игра для браузерных проверок."""
from contextlib import contextmanager
import json
from pathlib import Path
import subprocess
import tempfile
from urllib.request import Request, urlopen


SERVER = """
import { createServer } from './local-server/server.mjs'
const { server, pin } = createServer({ dataDir: process.argv[1], appDir: process.argv[2] })
server.listen(0, '127.0.0.1', () => console.log(JSON.stringify([server.address().port, pin])))
"""


@contextmanager
def local_game(build):
    build = Path(build).resolve()
    assert (build / 'index.html').exists()
    with tempfile.TemporaryDirectory() as data:
        server = subprocess.Popen(['node', '--input-type=module', '-e', SERVER, data, str(build)],
                                  cwd=Path(__file__).resolve().parents[2], stdout=subprocess.PIPE)
        try:
            port, pin = json.loads(server.stdout.readline())
            origin = f'http://127.0.0.1:{port}'

            def api(path, body=None, method=None):
                data = json.dumps(body).encode() if body is not None else None
                req = Request(f'{origin}/api/{path}', data, {'X-QP-Pin': pin}, method=method)
                with urlopen(req, timeout=5) as response:
                    return json.loads(response.read() or 'null')

            api('arm', {})
            yield origin, pin, api
        finally:
            server.terminate()
            server.wait()
