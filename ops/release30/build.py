"""Reproducible, offline package. Only fixed SQL files, fingerprints and runner."""
import hashlib
import re
import sys
from pathlib import Path

import runner


def seal(reference):
    # Only the disposable cluster can produce this file. No reads from the target.
    rows = (runner.ROOT.parent / 'release29/reference-0029.txt').read_text().splitlines()
    current = reference.splitlines()
    if len(current) != len(rows) or not reference.endswith('\n'):
        raise ValueError('invalid reference')
    for old, new in zip(rows, current):
        if old.startswith('functions|'):
            if not re.fullmatch(r'functions\|35\|[a-f0-9]{24}', new):
                raise ValueError('expected five editor functions')
        elif old != new:
            raise ValueError('unexpected schema change in 0030')
    runner.FILES['reference-0030.txt'] = hashlib.sha256(reference.encode()).hexdigest()


def payload(reference):
    seal(reference)
    root = runner.ROOT.parents[1]
    prev = runner.previous(root / 'ops/release25')
    prev.legacy(root / 'ops/release')
    files = {}
    for name, digest in runner.FILES.items():
        folder = root / 'supabase/migrations' if name.endswith('.sql') else runner.ROOT
        if name in ('reference-0026.txt', 'reference-0027.txt'):
            folder = root / 'ops/release27'
        elif name == 'reference-0028.txt':
            folder = root / 'ops/release28'
        elif name == 'reference-0029.txt':
            folder = root / 'ops/release29'
        files[name] = reference if name == 'reference-0030.txt' else prev.checked(folder / name, digest)
    template = (runner.ROOT/'runner.py').read_text()
    marker = "'reference-0030.txt': '',  # sealed by build.py"
    if template.count(marker) != 1:
        raise ValueError('invalid runner template')
    files['runner.py'] = template.replace(marker, "'reference-0030.txt': '" + runner.FILES['reference-0030.txt'] + "',")
    compile(files['runner.py'], 'runner.py', 'exec')
    return files


def build(reference):
    result = (runner.ROOT/'install.py').read_text()
    for marker, data in [('COMMANDS = ()  # allowlist', runner.COMMANDS), ('FILES = {}  # bundle', payload(reference))]:
        if result.count(marker) != 1:
            raise ValueError('missing or ambiguous bundle marker')
        result = result.replace(marker, marker.split(' = ')[0] + ' = ' + repr(data))
    compile(result, 'install-0030.py', 'exec')
    return result.encode()


if __name__ == '__main__':
    data = build(Path(sys.argv[1]).read_text())
    print(hashlib.sha256(data).hexdigest(), file=sys.stderr)
    sys.stdout.buffer.write(data)
