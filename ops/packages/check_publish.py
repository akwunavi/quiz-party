"""Read-only deployment prerequisite for the isolated package lab."""
import base64
import os
from pathlib import Path
import re
import tempfile
import textwrap
import subprocess
import sys


def check(package_id, host, port, key, hosts):
    if (not re.fullmatch('0028|[a-f0-9]{64}', package_id)
            or not re.fullmatch('[a-zA-Z0-9][a-zA-Z0-9.-]*', host)
            or not 1 <= int(port) <= 65535
            or not re.fullmatch('/[a-zA-Z0-9_./-]+', hosts)):
        raise ValueError('invalid release configuration')
    account, command = (('quiz-release', 'check-0028') if package_id == '0028'
                        else ('quiz-publish', 'check ' + package_id))
    result = subprocess.run([
        '/usr/bin/ssh', '-F', 'none', '-nT', '-p', str(int(port)), '-i', key,
        '-o', 'IdentitiesOnly=yes', '-o', 'IdentityAgent=none', '-o', 'BatchMode=yes',
        '-o', 'StrictHostKeyChecking=yes', '-o', 'HostKeyAlgorithms=ssh-ed25519',
        '-o', 'GlobalKnownHostsFile=/dev/null', '-o', 'UpdateHostKeys=no',
        '-o', 'UserKnownHostsFile=' + hosts, account + '@' + host, command
    ], capture_output=True, timeout=30)
    if result.returncode or result.stdout != b'VERIFIED\n':
        raise ValueError('unconfirmed package')


def identity(raw):
    start, end = '-----BEGIN OPENSSH PRIVATE KEY-----', '-----END OPENSSH PRIVATE KEY-----'
    compact = ''.join(raw.split())
    if not compact.startswith('-----'):
        decoded = base64.b64decode(compact, validate=True)
        if decoded.startswith(b'openssh-key-v1\0'):
            compact = ''.join((start + compact + end).split())
        else:
            compact = ''.join(decoded.decode('ascii').split())
    match = re.fullmatch('-----BEGINOPENSSHPRIVATEKEY-----([A-Za-z0-9+/]+=*)-----ENDOPENSSHPRIVATEKEY-----', compact)
    if not match or not base64.b64decode(match[1], validate=True).startswith(b'openssh-key-v1\0'):
        raise ValueError('invalid key')
    return '\n'.join([start, *textwrap.wrap(match[1], 70), end, ''])


def environment(port=22):
    private = identity(os.environ.pop('SSH_KEY', ''))
    host = os.environ.get('TARGET', '')
    pin = re.fullmatch(r'(ssh-ed25519 [A-Za-z0-9+/]{68})(?: [^\r\n]*)?', os.environ.get('HOST_KEY', '').strip())
    if not pin:
        raise ValueError('invalid host key')
    with tempfile.TemporaryDirectory() as tmp:
        key, hosts = Path(tmp) / 'id', Path(tmp) / 'hosts'
        key.write_text(private)
        key.chmod(0o600)
        label = host if port == 22 else f'[{host}]:{port}'
        hosts.write_text(f'{label} {pin[1]}\n')
        check(os.environ.get('DB_TARGET', ''), host, port, str(key), str(hosts))


if __name__ == '__main__':
    os.umask(0o077)
    try:
        if len(sys.argv) in (2, 3) and sys.argv[1] == '--environment':
            environment(22 if len(sys.argv) == 2 else int(sys.argv[2]))
        elif len(sys.argv) == 6:
            check(*sys.argv[1:])
        else:
            sys.exit(64)
    except (OSError, ValueError, subprocess.TimeoutExpired):
        sys.exit('Release check failed')
    print('VERIFIED')
