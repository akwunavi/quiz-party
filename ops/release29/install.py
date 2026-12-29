#!/usr/bin/python3 -I
"""Template. build.py embeds the reviewed files; the server fetches no dependencies."""
import os
from pathlib import Path
import pwd
import re
import subprocess
import sys
import tempfile

FILES = {}  # bundle
APP = Path('/opt/quiz-release-0029')
OLD = Path('/opt/quiz-release-0028')
USER = 'quiz-release'
RULE = Path('/etc/sudoers.d/quiz-release-0029')
AUTH = Path('/home/quiz-release/.ssh/authorized_keys')
GATE = '''#!/bin/sh
set -eu
[ "$#" -eq 2 ] && [ "$1" = -c ] && [ "$2" = quiz-0024 ] || exit 64
case "${SSH_ORIGINAL_COMMAND:-}" in
  check-0026) exec /usr/bin/sudo -n /opt/quiz-release-0029/runner.py check-0026 </dev/null ;;
  plan-0026) exec /usr/bin/sudo -n /opt/quiz-release-0029/runner.py plan-0026 </dev/null ;;
  apply-0026) exec /usr/bin/sudo -n /opt/quiz-release-0029/runner.py apply-0026 </dev/null ;;
  plan-0027) exec /usr/bin/sudo -n /opt/quiz-release-0029/runner.py plan-0027 </dev/null ;;
  apply-0027) exec /usr/bin/sudo -n /opt/quiz-release-0029/runner.py apply-0027 </dev/null ;;
  plan-0028) exec /usr/bin/sudo -n /opt/quiz-release-0029/runner.py plan-0028 </dev/null ;;
  apply-0028) exec /usr/bin/sudo -n /opt/quiz-release-0029/runner.py apply-0028 </dev/null ;;
  plan-0029) exec /usr/bin/sudo -n /opt/quiz-release-0029/runner.py plan-0029 </dev/null ;;
  apply-0029) exec /usr/bin/sudo -n /opt/quiz-release-0029/runner.py apply-0029 </dev/null ;;
  *) exit 64 ;;
esac
'''
SUDO = 'quiz-release ALL=(root) NOPASSWD: NOSETENV: ' + ', '.join(
    str(APP / 'runner.py') + ' ' + command for command in
    ('check-0026', 'plan-0026', 'apply-0026', 'plan-0027', 'apply-0027', 'plan-0028', 'apply-0028', 'plan-0029', 'apply-0029')) + '\n'


def command(*args):
    subprocess.run(args, check=True, stdin=subprocess.DEVNULL)


def trusted(path):
    if path.is_symlink() or path.stat().st_uid or path.stat().st_mode & 0o022:
        sys.exit('Check owner and mode: ' + str(path))


def validate(folder):
    trusted(folder)
    for name, content in {**FILES, 'gate': GATE, 'sudoers': SUDO}.items():
        path = folder / name
        trusted(path)
        if path.read_bytes() != content.encode():
            sys.exit('Different file: ' + name)
    command('/bin/sh', '-n', folder/'gate')
    command('/usr/sbin/visudo', '-cf', folder/'sudoers')


def stage():
    if APP.is_symlink() or APP.exists():
        validate(APP)
        return
    with tempfile.TemporaryDirectory(dir='/opt') as tmp:
        folder = Path(tmp)
        for name, content in {**FILES, 'gate': GATE, 'sudoers': SUDO}.items():
            path = folder / name
            path.write_bytes(content.encode())
            path.chmod({'runner.py': 0o700, 'gate': 0o755}.get(name, 0o600))
        validate(folder)
        folder.chmod(0o711)
        folder.rename(APP)


def enable():
    validate(APP)
    # Rehearse this exact build. Old REHEARSED log entries cannot authorize it.
    result = subprocess.check_output([APP/'runner.py', 'plan-0029'], stdin=subprocess.DEVNULL)
    if result not in (b'REHEARSED\n', b'VERIFIED\n'):
        sys.exit('Unexpected rehearsal status')
    command('/usr/sbin/visudo', '-c')
    if RULE.is_symlink() or RULE.exists():
        trusted(RULE)
        if RULE.read_text() != SUDO:
            sys.exit('Different sudo rule')
    else:
        command('/usr/bin/install', '-o', 'root', '-g', 'root', '-m', '0440', APP/'sudoers', RULE)
    command('/usr/sbin/visudo', '-c')
    if pwd.getpwnam(USER).pw_shell != str(APP/'gate'):
        command('/usr/sbin/usermod', '-s', APP/'gate', USER)
    print(result.decode().strip(), 'ENABLED 0026-0029')


def main():
    if not FILES or os.getuid() != 0 or sys.argv[1:] not in (['stage'], ['enable'], ['disable']):
        sys.exit(64)
    os.umask(0o077)
    os.environ.clear()
    os.environ.update(PATH='/usr/sbin:/usr/bin:/bin', HOME='/root')
    os.chdir('/')
    for path in (Path('/opt/quiz-release-0024'), Path('/opt/quiz-release-0024/runner.py'),
                 Path('/opt/quiz-release-0025'), Path('/opt/quiz-release-0025/runner.py'),
                 OLD, OLD/'gate', OLD/'runner.py', AUTH.parent.parent, AUTH.parent, AUTH,
                 Path('/var/lib/quiz-release')):
        trusted(path)
    if not re.fullmatch(r'restrict,command="quiz-0024" ssh-ed25519 [A-Za-z0-9+/=]+(?: [^\n]*)?\n?', AUTH.read_text()):
        sys.exit('Unexpected SSH configuration')
    if pwd.getpwnam(USER).pw_shell not in (str(OLD/'gate'), str(APP/'gate')):
        sys.exit('Unexpected login shell')
    if sys.argv[1] == 'stage':
        stage()
        print('STAGED 0026-0029')
    elif sys.argv[1] == 'enable':
        enable()
    else:
        command('/usr/sbin/usermod', '-s', OLD/'gate', USER)
        if RULE.exists() or RULE.is_symlink():
            trusted(RULE)
            if RULE.read_text() != SUDO:
                sys.exit('Different sudo rule')
            RULE.unlink()
        command('/usr/sbin/visudo', '-c')
        print('DISABLED 0026-0029')


if __name__ == '__main__':
    main()
