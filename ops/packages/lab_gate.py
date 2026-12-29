"""Process boundary for replay.sh only. No network listener or production adapter."""
from pathlib import Path
import os
import signal
import sys
import uuid

from delivery import dispatch
from stage import release

sys.path.insert(0, str(Path('ops/release29').resolve()))
import runner


def lab_db(database):
    lab = Path(os.environ['PGHOST'])
    if (not lab.is_absolute() or not (lab / 'db/postmaster.pid').is_file()
            or not (lab / 'package29/reference-0029.txt').is_file()
            or os.environ.get('PGHOSTADDR') or os.environ.get('PGSERVICE')):
        raise RuntimeError('use ops/audit/replay.sh')
    if database not in ('rollout', 'packaged'):
        raise RuntimeError('wrong database')
    engine = runner
    prior = engine.previous(Path('ops/release25'))
    base = prior.legacy(Path('ops/release'))
    base.DOCKER = []
    base.PSQL[-1] = database
    if Path(base.query('show data_directory')) != lab / 'db' or base.query('show listen_addresses'):
        raise RuntimeError('wrong cluster')
    db = base.db

    def local(args, **kw):
        if args[0] == 'pg_dump':
            if args[-1] != 'postgres':
                raise ValueError('unexpected database')
            args = args[:-1] + ['packaged']
        return db(args, **kw)

    base.db = local
    compare = prior.checked(Path('ops/audit/compare.sql'), prior.FILES['compare.sql'])
    return lab, engine, prior, base, compare


if __name__ == '__main__':
    signal.alarm(20)  # Bound stalled stdin in this disposable lab.
    grants = {'delivery': {'stage', 'plan', 'check'}, 'operator': {'plan', 'apply', 'check'}}[sys.argv[1]]

    def run(stream, pid, confirm, check_only=False):
        signal.alarm(0)
        lab, engine, prior, base, compare = lab_db('packaged')
        return release(base, prior, engine, compare, lab / 'signers', stream, pid,
                       lab / uuid.uuid4().hex, confirm, check_only=check_only)

    try:
        # Keep server-side diagnostics off the transport.
        with open(os.devnull, 'wb') as sink:
            os.dup2(sink.fileno(), 2)
        print(dispatch(Path(os.environ['PGHOST']) / 'inbox', grants,
                       os.environ.get('SSH_ORIGINAL_COMMAND', ''), sys.stdin.buffer, run))
    except Exception:
        sys.exit(64)
