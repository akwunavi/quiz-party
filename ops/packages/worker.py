#!/usr/bin/python3 -I
"""Local release worker. No remote bootstrap command."""
import fcntl
import os
from pathlib import Path
import signal
import re
import hashlib
import subprocess
import sys
import uuid

APP = Path('/opt/quiz-packages')
sys.path.insert(0, str(APP))
import runner
from delivery import dispatch
from stage import initialize, release, snapshot

DATA = Path('/var/lib/quiz-release')
INBOX = DATA / 'inbox'
GRANTS = {'publish': {'check'}, 'delivery': {'stage', 'plan', 'check'}, 'operator': {'plan', 'apply', 'check'}}


def main(role):
    os.umask(0o077)
    os.chdir('/')
    os.environ.clear()
    os.environ.update(PATH='/usr/bin:/bin', HOME='/root')
    if role in GRANTS:
        signal.alarm(20)
        forced = sys.stdin.buffer.readline(80)
        command = sys.stdin.buffer.readline(73).decode('ascii')
        if not command.endswith('\n'):
            sys.exit(64)
    engine = runner
    prior = engine.previous(engine.PREVIOUS)
    base = prior.legacy(prior.BASE)
    compare = prior.checked(prior.ROOT / 'compare.sql', prior.FILES['compare.sql'])
    if role == 'bootstrap':
        status = subprocess.check_output(['/opt/quiz-release-0029/runner.py', 'check-0026'])
        if status != b'VERIFIED\n':
            sys.exit(64)
    with (DATA / 'lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        if role == 'bootstrap':
            base.query("BEGIN READ ONLY; SET LOCAL statement_timeout='5s'; "
                       "SET LOCAL search_path=pg_catalog,public;" + engine.ledger('0029')
                       + engine.RIGHTS + engine.PAUSE_RIGHTS + "ROLLBACK;")
            token = (APP / 'pending').read_text()
            if not re.fullmatch('[a-f0-9]{32}', token):
                sys.exit(64)
            if base.query("SELECT to_regclass('quiz_release.packages') IS NOT NULL") == 't':
                # A crash after COMMIT must not create another role or another dump.
                rows = base.query("SELECT version,package,expected,payload,backup FROM quiz_release.packages")
                parts = rows.split('|')
                if (len(parts) != 5 or parts[:4] != ['29', engine.FILES[engine.CHANGES['0029']],
                        engine.FILES['reference-0029.txt'], token]
                        or not re.fullmatch('bootstrap-[a-f0-9]{32}', parts[4])):
                    sys.exit('Unexpected bootstrap history')
                folder = DATA / parts[4]
                with (folder / 'postgres.dump').open('rb') as dump:
                    checksum = hashlib.file_digest(dump, 'sha256').hexdigest()
                if (folder / 'SHA256SUMS').read_text() != checksum + '  postgres.dump\n':
                    sys.exit('Invalid bootstrap backup')
                if base.query("""SELECT NOT rolcanlogin AND NOT rolsuper AND NOT rolcreaterole
                         AND NOT rolcreatedb AND NOT rolbypassrls AND NOT rolreplication
                         AND has_schema_privilege(oid,'public','CREATE')
                         AND NOT EXISTS (SELECT FROM pg_auth_members WHERE member=pg_roles.oid OR roleid=pg_roles.oid)
                         FROM pg_roles WHERE rolname='quiz_schema_writer'""") != 't':
                    sys.exit('Unexpected database role')
                return 'RESUMED'
            folder = DATA / ('bootstrap-' + uuid.uuid4().hex)
            snapshot(base, folder)
            initialize(base, prior, engine, compare, APP / 'reference-0029.txt', folder.name, token)
            return 'INITIALIZED'
        auth = (APP / ('quiz-' + role) / '.ssh/authorized_keys').read_bytes()
        if (not re.fullmatch(rb'quiz-package-[a-f0-9]{64}\n', forced)
                or not auth.startswith(b'restrict,command="' + forced[:-1] + b'" ')):
            sys.exit(64)
        if not (APP / 'enabled').is_file():
            sys.exit(64)

        def run(stream, pid, confirm, check_only=False):
            signal.alarm(0)
            return release(base, prior, engine, compare, APP / 'signers', stream, pid,
                           DATA / uuid.uuid4().hex, confirm, check_only=check_only)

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
