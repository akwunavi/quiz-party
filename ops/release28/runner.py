#!/usr/bin/python3 -I
"""One additional reviewed migration, using the immutable 0027 transaction engine."""
import hashlib
import importlib.util
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
OLD = Path('/opt/quiz-release-0027')
HASH27 = '5986787124039bbd95159354a2c6094ed9ebcd8f73d4ec0d3dfcefe812a4351d'
CHANGE = '0028_game_pause.sql'
FILES = {
    CHANGE: '6563a801e319be2acb6b4a27f8693e9ca1340ece1ed3e884749e01f268d21720',
    'reference-0028.txt': 'f699974f446cb1e49423d0cc324e20262bb852a481447c1c63ad1340564927f1',
}


def engine(folder, package):
    path = folder / 'runner.py'
    if hashlib.sha256(path.read_bytes()).hexdigest() != HASH27:
        raise ValueError('unexpected 0027 runner')
    spec = importlib.util.spec_from_file_location('release27', path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    # Private in-memory copy. The old installation keeps its original interface.
    module.CHANGES['0028'] = CHANGE
    module.FILES.update(FILES)

    def load(prior):
        return {name: prior.checked((package if name in FILES else folder) / name, digest)
                for name, digest in module.FILES.items()}

    module.load = load
    return module


def main():
    if len(sys.argv) != 2 or sys.argv[1] not in ('check-0028', 'plan-0028', 'apply-0028'):
        sys.exit(64)
    op = sys.argv[1].split('-')[0]
    batch = engine(OLD, ROOT)
    prior = batch.previous(batch.PREVIOUS)
    base = prior.legacy(prior.BASE)
    sys.argv[1] = 'plan' if op == 'check' else op

    def dispatch(mode, folder):
        (folder / 'step').write_text(op + '-0028\n')
        return batch.run(base, prior, '0028', op, folder)

    base.run = dispatch
    base.main()


if __name__ == '__main__':
    main()
