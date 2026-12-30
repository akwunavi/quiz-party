"""Disposable GitHub-hosted Ubuntu only. Run after ops/health/ubuntu.sh."""
from base64 import b64encode
from hashlib import sha1
from http.client import HTTPConnection
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import subprocess
import tempfile
from threading import Thread
import time
from uuid import uuid4

LOCAL = '127.0.0.1'
PORT = 18087
ADMIN = '127.0.0.1:18088'
ROUTE = '/quiz-health/v1'
ORIGIN = 'https://akwunavi.github.io'
CONF = '/etc/caddy/Caddyfile'
NAME = 'quiz-health-test-' + uuid4().hex[:12]
PROXY = 'reverse_proxy localhost:8000'
BEFORE = f"""{{
    admin {ADMIN}
    auto_https off
}}
http://{LOCAL}:{PORT} {{
    bind {LOCAL}
    {PROXY}
}}
"""
AFTER = BEFORE.replace(PROXY, f'reverse_proxy {ROUTE} {LOCAL}:8765\n    {PROXY}')
SOCKET = '/realtime/v1/websocket?vsn=1.0.0'


class Kong(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, *args):
        pass

    def send(self, code, body):
        self.send_response(code)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Connection', 'close')
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if (self.path != '/rest/v1/rpc/is_owner' or self.headers.get('apikey') != 'fixture'
                or self.rfile.read(int(self.headers['Content-Length'])) != b'{}'):
            return self.send(404, b'')
        auth = self.headers.get('Authorization')
        if auth == 'Bearer mock.owner':
            self.send(200, b'true')
        elif auth == 'Bearer mock.editor':
            self.send(200, b'false')
        else:
            self.send(401, b'')

    def do_GET(self):
        if self.path == SOCKET and self.headers.get('Upgrade', '').lower() == 'websocket':
            challenge = self.headers['Sec-WebSocket-Key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11'
            self.send_response(101)
            self.send_header('Upgrade', 'websocket')
            self.send_header('Connection', 'Upgrade')
            self.send_header('Sec-WebSocket-Accept', b64encode(sha1(challenge.encode()).digest()).decode())
            self.end_headers()
            self.connection.settimeout(4)
            self.rfile.read(1)  # let the client close the upgraded socket
            self.close_connection = True
            return
        self.send(200, b'fixture-kong')


def request(path, status, headers=None, method='GET'):
    conn = HTTPConnection(LOCAL, PORT, timeout=4)
    try:
        conn.request(method, path, headers=headers or {})
        response = conn.getresponse()
        body = response.read()
        assert response.status == status, (method, path, response.status, status)
        return response.headers, body
    finally:
        conn.close()


def routes():
    for path in ['/rest/v1/', '/storage/v1/object/public/quiz-media/demo.webp',
                 '/auth/v1/health', ROUTE + '/other']:
        assert request(path, 200)[1] == b'fixture-kong', path
    headers, _ = request(SOCKET, 101, {
        'Upgrade': 'websocket', 'Connection': 'Upgrade', 'Sec-WebSocket-Version': '13',
        'Sec-WebSocket-Key': 'dGhlIHNhbXBsZSBub25jZQ==',
    })
    assert headers.get('Sec-WebSocket-Accept') == 's3pPLMBiTxaQ9kYGzzhZRbK+xOo='


def report():
    origin = {'Origin': ORIGIN}
    owner = {**origin, 'Authorization': 'Bearer mock.owner', 'apikey': 'fixture'}
    for status, headers in [
        (403, {}), (403, {**owner, 'Origin': 'https://invalid.example'}),
        (401, origin), (401, {**owner, 'Authorization': 'Bearer mock.expired'}),
        (403, {**owner, 'Authorization': 'Bearer mock.editor'}),
    ]:
        response, body = request(ROUTE, status, headers)
        assert not body
        assert response.get('Access-Control-Allow-Origin') == (
            ORIGIN if headers.get('Origin') == ORIGIN else None)
    preflight = {**origin, 'Access-Control-Request-Method': 'GET',
                 'Access-Control-Request-Headers': 'apikey,authorization,cache-control,pragma'}
    response, body = request(ROUTE, 204, preflight, 'OPTIONS')
    assert not body and response.get('Access-Control-Allow-Origin') == ORIGIN
    assert response.get('Access-Control-Allow-Methods') == 'GET'
    assert 'authorization' in response['Access-Control-Allow-Headers'].lower()
    request(ROUTE, 403, {**preflight, 'Access-Control-Request-Method': 'POST'}, 'OPTIONS')
    response, body = request(ROUTE, 200, owner)
    assert 'no-store' in response['Cache-Control']
    assert response['Access-Control-Allow-Origin'] == ORIGIN
    data = json.loads(body)
    assert data['schema'] == 1 and data['migration'] == '0030' and data['backup'] == 'ok'


def docker(*args):
    subprocess.run(['docker', *args], check=True, timeout=120)


def rehearse(config):
    config.write_text(BEFORE)
    docker('run', '-d', '--name', NAME, '--network', 'host', '--mount',
           f'type=bind,src={config},dst={CONF},readonly', 'caddy:2',
           'caddy', 'run', '--config', CONF, '--adapter', 'caddyfile')
    try:
        for i in range(60):
            try:
                assert request(ROUTE, 200)[1] == b'fixture-kong'
                break
            except ConnectionRefusedError:
                time.sleep(.25)
        else:
            raise RuntimeError('Caddy did not start')
        routes()
        for candidate in (AFTER, BEFORE):
            # Keep the mounted inode. The real host configuration is untouched.
            config.write_text(candidate)
            flags = ['--config', CONF, '--adapter', 'caddyfile']
            docker('exec', NAME, 'caddy', 'validate', *flags)
            docker('exec', NAME, 'caddy', 'reload', '--address', ADMIN, *flags)
            routes()
            if candidate == AFTER:
                report()
            else:
                assert request(ROUTE, 200)[1] == b'fixture-kong'
    except Exception:
        docker('logs', NAME)
        raise
    finally:
        docker('rm', '-f', NAME)


def main():
    if (not __debug__ or os.getenv('GITHUB_ACTIONS') != 'true'
            or os.getenv('RUNNER_ENVIRONMENT') != 'github-hosted'
            or os.getenv('RUNNER_OS') != 'Linux'
            or 'ID=ubuntu' not in Path('/etc/os-release').read_text().splitlines()):
        raise SystemExit('Only for disposable GitHub-hosted Ubuntu')
    with ThreadingHTTPServer((LOCAL, 8000), Kong) as server, tempfile.TemporaryDirectory() as work:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            rehearse(Path(work) / 'Caddyfile')
        finally:
            server.shutdown()
            thread.join()
    print('OWNER CADDY RELOAD / AUTHORIZATION / API / WEBSOCKET / ROLLBACK OK')


if __name__ == '__main__':
    main()
