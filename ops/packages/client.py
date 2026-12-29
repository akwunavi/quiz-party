"""Send one reviewed package to the fixed SSH gate, with no arbitrary commands."""
import io
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
from check_publish import identity
from stage import receive, ddl, LIMIT
from verify import manifest, digest

ROLES = dict(stage='delivery', plan='delivery', apply='operator', check='publish')


def validate(op, pid, confirm, base):
    if op not in ROLES or not re.fullmatch('[a-f0-9]{64}', pid):
        raise ValueError('bad request')
    folder = base / pid
    if base.is_symlink() or folder.is_symlink():
        raise ValueError('unexpected path')

    def read(name, limit):
        path = folder / name
        if not path.is_file() or path.is_symlink() or path.stat().st_size > limit:
            raise ValueError('invalid package file')
        return path.read_bytes()

    version = read('version', 5).decode('ascii')
    if not re.fullmatch('[0-9]{4}\n', version):
        raise ValueError('invalid version')
    version = version.strip()
    if confirm != ('APPLY-' + version + '-' + pid if op == 'apply' else ''):
        raise ValueError('confirmation mismatch')
    wire = read('packet.json', LIMIT)
    data = receive(io.BytesIO(wire))
    ddl(data['sql'])
    if (not 0 < len(data['signature']) <= 4096 or
            digest(manifest(int(version), read('before.txt', 1024),
                            data['after'], data['sql'])) != pid):
        raise ValueError('mismatched package')
    return version, wire


def execute(op, pid, wire, send):
    def request(command, allowed):
        status = send(command + ' ' + pid, wire if command == 'stage' else b'')
        if status not in allowed:
            raise ValueError('unexpected release status')
        return status.decode('ascii').strip()

    if op == 'apply':
        state = request('plan', (b'REHEARSED\n', b'VERIFIED\n'))
        if state == 'REHEARSED':
            request('apply', (b'APPLIED\n', b'VERIFIED\n'))
        return request('check', (b'VERIFIED\n',))
    return request(op, (b'VERIFIED\n',) if op == 'check' else (b'REHEARSED\n', b'VERIFIED\n'))


def run(port=22, base=ROOT / 'approved'):
    op, pid = os.environ.get('OPERATION', ''), os.environ.get('DB_TARGET', '')
    version, wire = validate(op, pid, os.environ.get('CONFIRM', ''), base)
    host = os.environ.get('TARGET', '')
    pin = re.fullmatch(r'(ssh-ed25519 [A-Za-z0-9+/]{68})(?: [^\r\n]*)?', os.environ.get('HOST_KEY', '').strip())
    if not pin or not 1 <= port <= 65535 or not re.fullmatch('[a-zA-Z0-9][a-zA-Z0-9.-]*', host):
        raise ValueError('invalid destination')
    with tempfile.TemporaryDirectory() as tmp:
        key, hosts = Path(tmp) / 'id', Path(tmp) / 'hosts'
        key.write_text(identity(os.environ.pop('SSH_KEY', '')))
        key.chmod(0o600)
        label = host if port == 22 else f'[{host}]:{port}'
        hosts.write_text(f'{label} {pin[1]}\n')

        def send(command, data):
            return subprocess.run([
                '/usr/bin/ssh', '-F', 'none', '-T', '-p', str(port), '-i', str(key),
                '-o', 'IdentitiesOnly=yes', '-o', 'IdentityAgent=none', '-o', 'BatchMode=yes',
                '-o', 'StrictHostKeyChecking=yes', '-o', 'HostKeyAlgorithms=ssh-ed25519',
                '-o', 'GlobalKnownHostsFile=/dev/null', '-o', 'UpdateHostKeys=no',
                '-o', 'ConnectTimeout=12', '-o', 'UserKnownHostsFile=' + str(hosts),
                'quiz-' + ROLES[op] + '@' + host, command
            ], input=data, capture_output=True, check=True, timeout=300).stdout

        print(version, pid, execute(op, pid, wire, send))


if __name__ == '__main__':
    os.umask(0o077)
    try:
        run()
    except (OSError, ValueError, TypeError, subprocess.SubprocessError):
        sys.exit('Package operation failed. Check the installed version before retrying.')
