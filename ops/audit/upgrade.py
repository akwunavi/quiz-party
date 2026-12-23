"""Generate SQL for the synthetic upgrade database. No SSH or Docker calls."""
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'release'))
import runner

runner.ROOT = Path('supabase/migrations')
changes, checks = runner.statements(runner.load(), 'fixture')
print(runner.START, runner.GUARD, runner.FRESH, changes, checks, 'ROLLBACK;', sep='\n')
print(runner.START, runner.GUARD, runner.FRESH, changes, checks, 'COMMIT;', sep='\n')
print(runner.START, 'SET TRANSACTION READ ONLY;', runner.GUARD, checks, 'ROLLBACK;', sep='\n')
