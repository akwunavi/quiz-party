#!/usr/bin/python3 -I
"""Run locally as root. Stage does not contact the DB or change SSH."""
import hashlib
import os
from pathlib import Path
import pwd
import subprocess
import sys
import tempfile

REV = '41fc0820570707ac72c8a993077d91d68a7ee418'
BASE = 'https://raw.githubusercontent.com/akwunavi/quiz-party/' + REV + '/'
HASH = '43ebfb80c251d60e85d0ccb68e205c6b16be24ef01564409375f1a699f9a43a4'
APP = Path('/opt/quiz-release-0024')
DATA = Path('/var/lib/quiz-release')
HOME = Path('/home/quiz-release')
USER = 'quiz-release'
KEY = Path('/root/quiz-release-0024')
RULE = Path('/etc/sudoers.d/quiz-release')
GATE = '''#!/bin/sh
set -eu
[ "$#" -eq 2 ] && [ "$1" = -c ] && [ "$2" = quiz-0024 ] || exit 64
case "${SSH_ORIGINAL_COMMAND:-}" in
  plan-0024) exec /usr/bin/sudo -n /opt/quiz-release-0024/runner.py plan </dev/null ;;
  apply-0024) exec /usr/bin/sudo -n /opt/quiz-release-0024/runner.py apply </dev/null ;;
  *) exit 64 ;;
esac
'''
SUDO = '''quiz-release ALL=(root) NOPASSWD: NOSETENV: /opt/quiz-release-0024/runner.py plan, /opt/quiz-release-0024/runner.py apply
'''


def command(*args):
    subprocess.run(args, check=True, stdin=subprocess.DEVNULL)


def fetch(path, dest, expected):
    command('/usr/bin/curl', '--proto', '=https', '--max-time', '45', '-fsS', BASE+path, '-o', dest)
    if hashlib.sha256(dest.read_bytes()).hexdigest() != expected:
        sys.exit('Checksum mismatch: ' + path)


def inspect_bundle(dest):
    runner = dest / 'runner.py'
    if hashlib.sha256(runner.read_bytes()).hexdigest() != HASH:
        sys.exit('Unexpected runner')
    import runpy
    return runpy.run_path(str(runner))


def stage():
    if APP.exists() or DATA.exists():
        sys.exit('Already staged or path occupied. Check existing installation.')
    with tempfile.TemporaryDirectory(dir='/opt') as tmp:
        dest = Path(tmp)
        runner = dest / 'runner.py'
        fetch('ops/release/runner.py', runner, HASH)
        batch = inspect_bundle(dest)
        for file, digest in batch['FILES'].items():
            fetch('supabase/migrations/'+file, dest/file, digest)
        batch['load']()
        runner.chmod(0o700)
        (dest / 'gate').write_text(GATE)
        (dest / 'gate').chmod(0o755)
        (dest / 'sudoers').write_text(SUDO)
        command('/usr/sbin/visudo','-cf',dest/'sudoers')
        command('/bin/sh','-n',dest/'gate')
        # Docker on Timeweb is in /usr/bin. Do not silently substitute another binary.
        if not os.access('/usr/bin/docker', os.X_OK):
            sys.exit('Docker path mismatch')
        dest.chmod(0o711)
        dest.rename(APP)
    DATA.mkdir(mode=0o700)
    print('STAGED 0022-0024')


def enable():
    # Separate explicit local step, after reviewing a successful rehearsal.
    inspect_bundle(APP)['load']()
    # PostgreSQL may emit NOTICE lines between the operation and its result.
    def rehearsed(path):
        lines = path.read_text().splitlines()
        return lines and lines[0] == 'plan' and lines[-1] == 'REHEARSED'
    if not any(rehearsed(p) for p in DATA.glob('*/run.log')):
        sys.exit('Run local plan first')
    if (APP/'gate').read_text() != GATE or (APP/'sudoers').read_text() != SUDO:
        sys.exit('Invalid gate or rule')
    if any(p.exists() or p.is_symlink() for p in (HOME,KEY,KEY.with_suffix('.pub'),RULE)):
        sys.exit('Existing account files; refusing overwrite')
    try:
        pwd.getpwnam(USER)
    except KeyError:
        pass
    else:
        sys.exit('Existing account')
    command('/usr/sbin/visudo','-cf',APP/'sudoers')
    command('/usr/sbin/visudo','-c')
    command('/usr/sbin/useradd','--system','--no-create-home','-d',HOME,'-s','/usr/sbin/nologin',USER)
    command('/usr/bin/setfacl','-m','u:quiz-release:---','/backups')
    command('/usr/bin/ssh-keygen','-q','-t','ed25519','-N','','-C','quiz-release-0024','-f',KEY)
    HOME.mkdir()
    HOME.chmod(0o755)
    ssh = HOME/'.ssh'
    ssh.mkdir()
    ssh.chmod(0o755)
    auth = ssh/'authorized_keys'
    auth.write_text('restrict,command="quiz-0024" ' + KEY.with_suffix('.pub').read_text())
    auth.chmod(0o644)
    command('/usr/bin/install','-o','root','-g','root','-m','0440',APP/'sudoers',RULE)
    command('/usr/sbin/visudo','-c')
    command('/usr/sbin/usermod','-s',APP/'gate',USER)
    print('ENABLED quiz-release')


if __name__ == '__main__':
    if os.getuid() != 0 or sys.argv[1:] not in (['stage'], ['enable']):
        sys.exit(64)
    os.umask(0o077)
    os.chdir('/')
    os.environ.clear()
    os.environ.update(PATH='/usr/sbin:/usr/bin:/bin', HOME='/root')
    (stage if sys.argv[1] == 'stage' else enable)()
