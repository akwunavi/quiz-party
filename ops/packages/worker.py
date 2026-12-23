#!/usr/bin/python3 -I
"""Only installed by the isolated Ubuntu test. No remote bootstrap command."""
import fcntl
import os
from pathlib import Path
import signal
import subprocess
import sys
import uuid

APP = Path('/opt/quiz-packages')
sys.path.insert(0, str(APP))
import runner
from delivery import dispatch
from stage import initialize, release

DATA = Path('/var/lib/quiz-release')
INBOX = DATA / 'inbox'
GRANTS = {'delivery': {'stage', 'plan'}, 'operator': {'plan', 'apply'}}


def main(role):
    os.umask(0o077)
    os.chdir('/')
    os.environ.clear()
    os.environ.update(PATH='/usr/bin:/bin', HOME='/root')
    if role in GRANTS:
        signal.alarm(20)
        command = sys.stdin.buffer.readline(73).decode('ascii')
        if not command.endswith('\n'):
            sys.exit(64)
    engine = runner.engine(runner.OLD, APP)
    prior = engine.previous(engine.PREVIOUS)
    base = prior.legacy(prior.BASE)
    compare = prior.checked(prior.ROOT / 'compare.sql', prior.FILES['compare.sql'])
    if role == 'bootstrap':
        status = subprocess.check_output(['/opt/quiz-release-0028/runner.py', 'check-0028'])
        if status != b'VERIFIED\n':
            sys.exit(64)
    with (DATA / 'lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        if role == 'bootstrap':
            folder = DATA / ('bootstrap-' + uuid.uuid4().hex)
            folder.mkdir()
            base.snapshot(folder)
            initialize(base, prior, engine, compare, APP / 'reference-0028.txt')
            return 'INITIALIZED'
        if not (APP / 'enabled').is_file():
            sys.exit(64)

        def run(stream, pid, confirm):
            signal.alarm(0)
            return release(base, prior, engine, compare, APP / 'signers', stream, pid,
                           DATA / uuid.uuid4().hex, confirm)

        return dispatch(INBOX, GRANTS[role], command[:-1], sys.stdin.buffer, run)


if __name__ == '__main__':
    if os.getuid() or len(sys.argv) != 2 or sys.argv[1] not in (*GRANTS, 'bootstrap'):
        sys.exit(64)
    os.umask(0o077)
    if sys.argv[1] == 'bootstrap':
        print(main('bootstrap'))
    else:
        with (DATA / 'packages.log').open('ab') as log:
            os.dup2(log.fileno(), 2)
            try:
                status = main(sys.argv[1])
            except Exception as error:
                print(sys.argv[1], type(error).__name__, file=sys.stderr)
                sys.exit(64)
            print(sys.argv[1], status, file=sys.stderr)
            print(status)
