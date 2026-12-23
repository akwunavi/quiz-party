"""Offline gate. No database connection, package extraction or SQL execution."""
from dataclasses import dataclass
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
import tempfile

NAMESPACE = 'quiz-party-timeweb-migration-v1'
IDENTITY = 'quiz-release-approver'
BASELINE = 27


def digest(data):
    return sha256(data).hexdigest()


def manifest(version, before, after, sql):
    if type(version) is not int or not BASELINE < version <= 9999:
        raise ValueError('invalid target')
    if not 0 < len(sql) <= 1024 * 1024 or not sql.strip() or b'\x00' in sql:
        raise ValueError('invalid migration')
    sql.decode('utf-8')
    for snapshot in (before, after):
        if len(snapshot) > 1024:
            raise ValueError('oversize schema')
        if not snapshot.endswith(b'\n'):
            raise ValueError('missing schema terminator')
        lines = snapshot[:-1].decode('ascii').split('\n')
        kinds = 'cols constraints defaults functions grants indexes policies tables triggers'.split()
        if len(lines) != len(kinds) or any(
            not re.fullmatch(rf'{kind}\|(?:0|[1-9][0-9]*)\|[a-f0-9]{{24}}', line)
            for kind, line in zip(kinds, lines)
        ):
            raise ValueError('invalid schema snapshot')
    fields = dict(scope=NAMESPACE, previous=version-1, target=version,
                  before=digest(before), after=digest(after), migration=digest(sql))
    return (json.dumps(fields, sort_keys=True, separators=(',', ':')) + '\n').encode()


@dataclass(frozen=True)
class Verified:
    version: int
    package_id: str
    sql: bytes
    expected_schema: bytes


def verify(*, current, observed, package_id, sql, after, signature, allowed_signers):
    """current and observed come from trusted local state, never from the sender."""
    if type(current) is not int or not BASELINE <= current < 9999:
        raise ValueError('unexpected baseline')
    if not 0 < len(signature) <= 4096:
        raise ValueError('invalid signature size')
    message = manifest(current+1, observed, after, sql)
    if digest(message) != package_id:
        raise ValueError('wrong package or schema')
    with tempfile.TemporaryDirectory() as tmp:
        sig = Path(tmp) / 'manifest.sig'
        sig.write_bytes(signature)
        subprocess.run(['/usr/bin/ssh-keygen', '-Y', 'verify', '-f', str(allowed_signers),
                        '-I', IDENTITY, '-n', NAMESPACE, '-s', str(sig)],
                       input=message, check=True, timeout=5, capture_output=True)
    return Verified(current+1, package_id, sql, after)
