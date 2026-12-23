#!/usr/bin/python3 -I
"""Disposable Ubuntu VM installer. Do not install on Timeweb."""
import fcntl
import os
from pathlib import Path
import pwd
import re
import subprocess
import sys

FILES = {}  # bundle
APP = Path('/opt/quiz-packages')
DATA = Path('/var/lib/quiz-release')
RULE = Path('/etc/sudoers.d/quiz-packages')
ROLES = ('delivery', 'operator')


def command(*args):
    subprocess.run(args, check=True, stdin=subprocess.DEVNULL)


def write(path, content, mode):
    with path.open('x') as out:
        out.write(content)
    path.chmod(mode)


def setup(paths):
    keys = []
    for path in paths:
        match = re.fullmatch(r'(ssh-ed25519 [A-Za-z0-9+/]{68})(?: [^\n]*)?\n?', Path(path).read_text())
        if not match:
            sys.exit('Expected Ed25519 public key')
        keys.append(match[1])
    if len(set(keys)) != 3:
        sys.exit('Use separate keys')
    for role in ROLES:
        try:
            pwd.getpwnam('quiz-' + role)
        except KeyError:
            continue
        sys.exit('Account already exists')
    for path in (APP, RULE, DATA / 'inbox'):
        if path.exists() or path.is_symlink():
            sys.exit('Refusing to overwrite ' + str(path))
    command('/usr/sbin/visudo', '-c')
    command('/opt/quiz-release-0028/runner.py', 'check-0028')
    APP.mkdir()
    for name, content in FILES.items():
        write(APP / name, content, {'worker.py': 0o700, 'gate': 0o755}.get(name, 0o600))
    write(APP / 'signers', 'quiz-release-approver ' + keys[2] + '\n', 0o600)
    sudo = ''
    for role, key in zip(ROLES, keys):
        name = 'quiz-' + role
        home = APP / name
        home.mkdir()
        (home / '.ssh').mkdir()
        auth = home / '.ssh/authorized_keys'
        write(auth, 'restrict,command="quiz-package" ' + key + '\n', 0o644)
        command('/usr/bin/ssh-keygen', '-lf', auth)
        home.chmod(0o755)
        auth.parent.chmod(0o755)
        sudo += f'{name} ALL=(root) NOPASSWD: NOSETENV: {APP}/worker.py {role}\n'
    command('/usr/bin/ssh-keygen', '-lf', paths[2])
    write(APP / 'sudoers', sudo, 0o440)
    command('/usr/sbin/visudo', '-cf', APP / 'sudoers')
    APP.chmod(0o711)
    (DATA / 'inbox').mkdir()
    for role in ROLES:
        name = 'quiz-' + role
        command('/usr/sbin/useradd', '--system', '--no-create-home', '-d', APP / name,
                '-s', APP / 'gate', name)
        command('/usr/bin/setfacl', '-m', 'u:' + name + ':---', '/backups')
    command(APP / 'worker.py', 'bootstrap')
    write(RULE, sudo, 0o440)
    command('/usr/sbin/visudo', '-c')
    write(APP / 'enabled', 'enabled\n', 0o600)
    print('ENABLED')


if __name__ == '__main__':
    if os.getuid() or not FILES:
        sys.exit(64)
    os.umask(0o077)
    os.environ.clear()
    os.environ.update(PATH='/usr/sbin:/usr/bin:/bin', HOME='/root')
    for path in (Path('/opt'), DATA, Path('/var/lib'), Path('/etc/sudoers.d')):
        if path.is_symlink() or path.stat().st_uid or path.stat().st_mode & 0o022:
            sys.exit('Untrusted path ' + str(path))
    if sys.argv[1:] == ['disable']:
        with (DATA / 'lock').open('a') as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            (APP / 'enabled').unlink(missing_ok=True)
            print('DISABLED')
    elif len(sys.argv) == 5 and sys.argv[1] == 'install-lab':
        setup(sys.argv[2:])
    else:
        sys.exit(64)
