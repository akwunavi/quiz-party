"""Проверка порядка и содержимого локальных миграций, без доступа к БД."""
from hashlib import sha256
from pathlib import Path

root = Path(__file__).resolve().parents[2]
audit = root / 'ops/audit'
files = sorted((root / 'supabase/migrations').glob('*.sql'))
manifest = ''.join(f'{sha256(f.read_bytes()).hexdigest()}  {f.relative_to(root).as_posix()}\n' for f in files)
expected = (audit / 'manifest.sha256').read_text() + (audit / '0025.sha256').read_text() + (audit / 'access.sha256').read_text() + (audit / 'pause.sha256').read_text() + (audit / 'reveal.sha256').read_text() + (audit / 'anagram.sha256').read_text()
if manifest != expected:
    raise SystemExit('Изменился состав или содержимое миграций. Проверьте имена и SHA-256.')
print(f'Проверено SQL-файлов: {len(files)}')
