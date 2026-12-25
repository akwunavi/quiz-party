"""Bundle only the reviewed gate, database checks and package handler."""
import hashlib
from pathlib import Path
import sys

root = Path(__file__).resolve().parent
files = {name: (root / name).read_text() for name in
         ('maintenance.py', 'worker.py', 'gate', 'delivery.py', 'stage.py', 'verify.py')}
for name in ('runner.py', 'reference-0028.txt'):
    files[name] = (root.parent / 'release28' / name).read_text()
source = (root / 'install.py').read_text().replace('FILES = {}  # bundle', 'FILES = ' + repr(files))
compile(source, 'install-packages.py', 'exec')
print(hashlib.sha256(source.encode()).hexdigest(), file=sys.stderr)
sys.stdout.buffer.write(source.encode())
