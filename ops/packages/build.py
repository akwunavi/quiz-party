"""Bundle only the reviewed gate, database checks and package handler."""
import hashlib
from pathlib import Path
import sys

root = Path(__file__).resolve().parent
files = {name: (root / name).read_text() for name in
         ('maintenance.py', 'worker.py', 'gate', 'preflight.py', 'delivery.py', 'stage.py', 'verify.py')}
for name in ('runner.py', 'reference-0029.txt'):
    files[name] = (root.parent / 'release29' / name).read_text()
source = (root / 'install.py').read_text().replace('FILES = {}  # bundle', 'FILES = ' + repr(files))
if sys.argv[1:] == ['--lab']:
    source = source.replace('LAB = False', 'LAB = True')
elif sys.argv[1:]:
    sys.exit(64)
compile(source, 'install-packages.py', 'exec')
print(hashlib.sha256(source.encode()).hexdigest(), file=sys.stderr)
sys.stdout.buffer.write(source.encode())
