#!/usr/bin/env bash
# Run as an ordinary user in the disconnected rehearsal container.
set -euo pipefail
umask 077
cd "$(dirname "$0")"
python3 -BE - <<'PY'
from datetime import date, timedelta
import gzip
import json
from pathlib import Path
import secrets
from tempfile import TemporaryDirectory
import unittest

import replica as r
import snapshot

check = unittest.TestCase()
with TemporaryDirectory() as tmp:
    lab = Path(tmp)
    password = lab / 'password'
    password.write_text(secrets.token_hex(32) + '\n')
    env = lab / 'restic.env'
    env.write_text('RESTIC_REPOSITORY=rest:https://example.invalid/fixture/\n'
                   f'RESTIC_PASSWORD_FILE={password}\n')
    settings = r.config(env)
    for path in (env, password):
        path.chmod(0o644)
        with check.assertRaises(ValueError):
            r.config(env)
        path.chmod(0o600)
    env.write_text(env.read_text() + 'RESTIC_PASSWORD_COMMAND=forbidden\n')
    with check.assertRaises(ValueError):
        r.config(env)
    # A test-only path injected directly into the helper. CLI accepts HTTPS only.
    settings['RESTIC_REPOSITORY'] = str(lab / 'repo')
    r.run(settings, 'init')
    backup = lab / 'backups'
    store = lab / 'store'
    store.mkdir()
    backup.mkdir()
    (store / 'sample').write_bytes(b'local sample')
    day = date.today()
    dump = backup / f'db-{day}.sql.gz'
    dump.write_bytes(gzip.compress(b'CREATE TABLE fixture(id int);\n'))
    snapshot.snapshot(store, backup, day)
    base = backup / 'quiz-media'
    pair = base / f'media-{day}.zip'
    original = pair.read_bytes()

    def status():
        snapshot.restore_check(pair)
        return day

    with check.assertRaises(ValueError):
        r.replicate(base, settings, status=lambda: day - timedelta(days=1))
    pair.write_bytes(b'broken')
    with check.assertRaises(Exception):
        r.replicate(base, settings, status=status)
    assert not json.loads(r.run(settings, 'snapshots', '--json'))
    pair.write_bytes(original)
    ref = r.replicate(base, settings, status=status)
    pair.unlink()
    dump.unlink()
    with check.assertRaises(ValueError):
        r.replicate(base, settings, 'latest')
    assert r.replicate(base, settings, ref) == ref
    recovered = base / ('recovery-' + ref) / pair.name
    assert recovered.read_bytes() == original
    import sys
    from unittest.mock import patch
    with patch.object(snapshot, 'BASE', backup), patch.object(sys, 'argv', [
            'snapshot.py', 'extract', '--recovery', ref, '--day', str(day), '--output', str(lab / 'out')]):
        snapshot.main()
    assert (lab / 'out/storage/sample').read_bytes() == b'local sample'
    assert (lab / 'out' / dump.name).is_file()
    snapshot.restore_check(recovered)
    with check.assertRaises(FileExistsError):
        r.replicate(base, settings, ref)
    assert recovered.read_bytes() == original and not pair.exists()
    print('MEDIA RESTIC TEST OK')
PY
