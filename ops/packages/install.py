#!/usr/bin/python3 -I
"""One-time root installation after 0029."""
import fcntl
import hashlib
import os
from pathlib import Path
import pwd
import re
import subprocess
import sys
import tempfile
import stat
import uuid

LAB = False
FILES = {}  # bundle
APP = Path('/opt/quiz-packages')
DATA = Path('/var/lib/quiz-release')
RULE = Path('/etc/sudoers.d/quiz-packages')
ROLES = ('delivery', 'operator', 'publish')


def command(*args):
    subprocess.run(args, check=True, stdin=subprocess.DEVNULL)


def write(path, content, mode):
    with path.open('x') as out:
        out.write(content)
    path.chmod(mode)


def check(path, mode, content=None):
    info = path.lstat()
    kind = stat.S_ISDIR if content is None else stat.S_ISREG
    if not kind(info.st_mode) or info.st_uid or stat.S_IMODE(info.st_mode) != mode:
        sys.exit('Unsafe installation path ' + str(path))
    if content is not None and path.read_bytes() != content.encode():
        sys.exit('Installation mismatch ' + str(path))


def setup(paths, mode):
    keys = []
    for path in paths:
        match = re.fullmatch(r'(ssh-ed25519 [A-Za-z0-9+/]{68})(?: [^\n]*)?\n?', Path(path).read_text())
        if not match:
            sys.exit('Expected Ed25519 public key')
        keys.append(match[1])
    if len(set(keys)) != len(ROLES) + 1:
        sys.exit('Use separate keys')
    files = {name: (content, {'worker.py': 0o700, 'gate': 0o755}.get(name, 0o600))
             for name, content in FILES.items()}
    files['signers'] = ('quiz-release-approver ' + keys[-1] + '\n', 0o600)
    sudo = ''
    for role, key in zip(ROLES, keys):
        name = 'quiz-' + role
        files[name + '/.ssh/authorized_keys'] = ('restrict,command="quiz-package-' + hashlib.sha256(key.encode()).hexdigest() + '" ' + key + '\n', 0o644)
        sudo += f'{name} ALL=(root) NOPASSWD: NOSETENV: {APP}/worker.py {role}\n'
    files['sudoers'] = (sudo, 0o440)
    if not LAB:
        command('/usr/bin/python3', '-I', '-c', FILES['preflight.py'], '--before-install')
    command('/usr/sbin/visudo', '-c')
    command('/opt/quiz-release-0029/runner.py', 'check-0026')
    live = subprocess.check_output(['/usr/bin/docker', 'exec', '-i', 'supabase-db', 'psql',
        '-XqAt', '-v', 'ON_ERROR_STOP=1', '-U', 'postgres', '-d', 'postgres'],
        input=b"BEGIN READ ONLY; SET LOCAL statement_timeout='5s'; SELECT max(version) "
              b"FROM quiz_release.access_history; ROLLBACK;", timeout=20)
    if live != b'0029\n':
        sys.exit('Expected 0029')
    inbox = DATA / 'inbox'
    if mode not in ('resume', 'resume-lab'):
        for role in ROLES:
            try:
                pwd.getpwnam('quiz-' + role)
            except KeyError:
                continue
            sys.exit('Account already exists')
        for path in (APP, RULE, inbox):
            if path.exists() or path.is_symlink():
                sys.exit('Refusing to overwrite ' + str(path))
        with tempfile.TemporaryDirectory(dir='/opt') as tmp:
            root = Path(tmp)
            for role in ROLES:
                home = root / ('quiz-' + role)
                (home / '.ssh').mkdir(parents=True)
                home.chmod(0o755)
                (home / '.ssh').chmod(0o755)
            for name, (content, perm) in files.items():
                write(root / name, content, perm)
            for key in paths:
                command('/usr/bin/ssh-keygen', '-lf', key)
            command('/usr/sbin/visudo', '-cf', root / 'sudoers')
            write(root / 'pending', uuid.uuid4().hex, 0o600)
            root.chmod(0o711)
            root.rename(APP)
    check(APP, 0o711)
    if not (APP / 'pending').is_file() or (APP / 'enabled').exists():
        sys.exit('No interrupted installation')
    token = (APP / 'pending').read_text()
    if not re.fullmatch('[a-f0-9]{32}', token):
        sys.exit('Invalid installation marker')
    check(APP / 'pending', 0o600, token)
    for role in ROLES:
        home = APP / ('quiz-' + role)
        check(home, 0o755)
        check(home / '.ssh', 0o755)
    for name, (content, perm) in files.items():
        check(APP / name, perm, content)
    inbox.mkdir(exist_ok=True)
    check(inbox, 0o700)
    for role in ROLES:
        name = 'quiz-' + role
        try:
            account = pwd.getpwnam(name)
        except KeyError:
            command('/usr/sbin/useradd', '--system', '--no-create-home', '-d', APP / name,
                    '-s', APP / 'gate', name)
            account = pwd.getpwnam(name)
        if (account.pw_shell != str(APP / 'gate') or account.pw_dir != str(APP / name)
                or account.pw_uid == 0 or os.getgrouplist(name, account.pw_gid) != [account.pw_gid]):
            sys.exit('Unexpected account')
        command('/usr/bin/setfacl', '-m', 'u:' + name + ':---', '/backups')
    if mode == 'prepare-lab':
        print('PREPARED')
        return
    command(APP / 'worker.py', 'bootstrap')
    if not RULE.exists():
        with tempfile.NamedTemporaryFile(dir=RULE.parent, prefix='.quiz-') as tmp:
            tmp.write(sudo.encode())
            tmp.flush()
            os.fchmod(tmp.fileno(), 0o440)
            os.link(tmp.name, RULE)
    check(RULE, 0o440, sudo)
    command('/usr/sbin/visudo', '-c')
    if not LAB:
        command('/usr/bin/python3', '-I', APP / 'preflight.py', '--pending')
    (APP / 'pending').rename(APP / 'enabled')
    print('ENABLED')


if __name__ == '__main__':
    if os.getuid() or not FILES:
        sys.exit(64)
    os.umask(0o077)
    os.environ.clear()
    os.environ.update(PATH='/usr/sbin:/usr/bin:/bin', HOME='/root')
    for path in (Path('/opt'), Path('/backups'), DATA, Path('/var/lib'), Path('/etc/sudoers.d')):
        if path.is_symlink() or path.stat().st_uid or path.stat().st_mode & 0o022:
            sys.exit('Untrusted path ' + str(path))
    with (DATA / 'installer.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        if sys.argv[1:] == ['disable']:
            with (DATA / 'lock').open('a') as operations:
                fcntl.flock(operations, fcntl.LOCK_EX)
                if (APP / 'enabled').is_file():
                    if os.path.lexists(APP / 'disabled'):
                        sys.exit(64)
                    (APP / 'enabled').rename(APP / 'disabled')
                elif not (APP / 'disabled').is_file():
                    sys.exit('No enabled installation')
                print('DISABLED')
        elif sys.argv[1:] == ['reactivate']:
            with (DATA / 'lock').open('a') as operations:
                fcntl.flock(operations, fcntl.LOCK_EX)
                check(APP, 0o711)
                marker = APP / 'disabled'
                token = marker.read_text()
                if (not re.fullmatch('[a-f0-9]{32}', token)
                        or os.path.lexists(APP / 'pending') or os.path.lexists(APP / 'enabled')):
                    sys.exit(64)
                check(marker, 0o600, token)
                for name, body in FILES.items():
                    check(APP / name, {'worker.py': 0o700, 'gate': 0o755}.get(name, 0o600), body)
                check(RULE, 0o440, (APP / 'sudoers').read_text())
                if not LAB:
                    command('/usr/bin/python3', '-I', APP / 'preflight.py', '--pending')
                marker.rename(APP / 'enabled')
                print('REACTIVATED')
        elif len(sys.argv) == len(ROLES) + 3 and sys.argv[1] in (
                ('prepare-lab', 'install-lab', 'resume-lab') if LAB else ('install', 'resume')):
            setup(sys.argv[2:], sys.argv[1])
        else:
            sys.exit(64)
