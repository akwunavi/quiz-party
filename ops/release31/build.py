"""Reproducible, offline package. Only fixed SQL files, fingerprints and runner."""
import hashlib
import sys
from pathlib import Path

import runner


def payload(editor, topic):
    references = {'reference-0030.txt': editor, 'reference-0031.txt': topic}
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
        if name in references:
            if hashlib.sha256(references[name].encode()).hexdigest() != digest:
                raise ValueError('unexpected reference: ' + name)
            files[name] = references[name]
        else:
            files[name] = prev.checked(folder / name, digest)
    files['runner.py'] = (runner.ROOT/'runner.py').read_text()
    compile(files['runner.py'], 'runner.py', 'exec')
    return files


def build(editor, topic):
    result = (runner.ROOT/'install.py').read_text()
    for marker, data in [('COMMANDS = ()  # allowlist', runner.COMMANDS), ('FILES = {}  # bundle', payload(editor, topic))]:
        if result.count(marker) != 1:
            raise ValueError('missing or ambiguous bundle marker')
        result = result.replace(marker, marker.split(' = ')[0] + ' = ' + repr(data))
    compile(result, 'install-0031.py', 'exec')
    return result.encode()


if __name__ == '__main__':
    data = build(Path(sys.argv[1]).read_text(), Path(sys.argv[2]).read_text())
    print(hashlib.sha256(data).hexdigest(), file=sys.stderr)
    sys.stdout.buffer.write(data)
