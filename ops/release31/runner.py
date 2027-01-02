#!/usr/bin/python3 -I
"""Only six pinned, separately requested upgrades. No SQL or paths from SSH."""
import hashlib
import importlib.util
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent
PREVIOUS = Path('/opt/quiz-release-0025')
HASH25 = 'dfa6a02e6b436397d280bb9a24f40491e01d9bf67c59fb147ee453f491c0c28b'
CHANGES = {'0026': '0026_team_answers.sql', '0027': '0027_answers_editor_only.sql', '0028': '0028_melody_deadline.sql',
           '0029': '0029_game_pause.sql', '0030': '0030_editor_integrity.sql',
           '0031': '0031_topic_answers.sql'}
COMMANDS = ('check-0026', 'check-0030', 'check-0031') + tuple(
    f'{mode}-{version}' for version in CHANGES for mode in ('plan', 'apply'))
FILES = {
    CHANGES['0028']: '099940dbc1c65c067f02f6d0ed936f20e97a3956751f292dd2260aef75c55abe',
    'reference-0028.txt': '4dfeaf9bd1a285449a234c47c305e11361b96281d029536ed75f984fbf52e5eb',
    CHANGES['0026']: '301f9e3f2963a865082a227c542cb1138240301cefb75dc96e3453d97b383f7b',
    CHANGES['0027']: '2d6f9a06049be32cb893d7cb02eec5c6d07283b780b66aadaaaf63e4cb3e014c',
    'reference-0026.txt': '628b00d108254befedccd05f280d50c7f14ab7f1420b757fc4dd9362f1fccf31',
    'reference-0027.txt': '7f0cb3bcfc1e6903d57739953451781641537529a70ff555bd102af09ab05c69',
    CHANGES['0029']: '6c4902ee2172de5e437f25a2f1b48ef7f40ce5480e3b20adbd0d9522002864f5',
    'reference-0029.txt': '12397ff10cff3ae964c1563ef28585f8eb48e64cf040b880daaabf9e8dafbad8',
    CHANGES['0030']: '5af27a5e3d403844fa3cea16efd7273bc3fb8e08ad34c2d7651438c5729c1c17',
    'reference-0030.txt': '0b0e59d8266dec132d1e264b7eff83ab3c9b2997d63ea867777189d172b1a0c9',
    CHANGES['0031']: '1f8a6e4cd1674888b48d72c4b436b87c1074d3f8595d5910c869637062d93ab2',
    'reference-0031.txt': 'c6d801d94628d3fde95b2cc9ae423746d882a281a3e9200a8fb0eee72592313b',
}
QUIET = """
LOCK TABLE public.game_sessions, public.teams, public.answers IN SHARE ROW EXCLUSIVE MODE;
DO $quiet$ BEGIN
 IF EXISTS (SELECT FROM public.teams JOIN public.game_sessions USING(game_id)
            WHERE last_seen_at >= clock_timestamp()-interval '10 minutes')
 THEN RAISE EXCEPTION 'recent team activity'; END IF;
END $quiet$;
"""
EDITOR_QUIET = """
DO $active$ BEGIN
 IF EXISTS (SELECT FROM public.game_sessions WHERE paused_at IS NOT NULL
       OR phase IS NULL OR phase NOT IN ('lobby','finale') OR (phase='lobby' AND pack_id IS NOT NULL))
 THEN RAISE EXCEPTION 'active or paused session'; END IF;
END $active$;
"""
RIGHTS = """
DO $rights$ DECLARE role_name text; signature text;
BEGIN
 FOREACH role_name IN ARRAY ARRAY['anon','authenticated'] LOOP
  IF has_table_privilege(role_name,'public.team_transfers','SELECT,INSERT,UPDATE,DELETE')
     OR has_function_privilege(role_name,'public.require_device(uuid,uuid,uuid)','EXECUTE')
     OR has_function_privilege(role_name,'public.issue_transfer(uuid,uuid)','EXECUTE')
        IS DISTINCT FROM (role_name='authenticated')
  THEN RAISE EXCEPTION 'unexpected transfer grants'; END IF;
  FOREACH signature IN ARRAY ARRAY['team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean)',
        'team_sheet(uuid,uuid,uuid,int,boolean)','claim_transfer(uuid,text,uuid)',
        'team_presence(uuid,uuid,uuid)'] LOOP
   IF NOT has_function_privilege(role_name,'public.'||signature,'EXECUTE')
   THEN RAISE EXCEPTION 'missing RPC grant'; END IF;
  END LOOP;
 END LOOP;
END $rights$;
"""

PAUSE_RIGHTS = """
DO $pause_rights$ DECLARE role_name text;
BEGIN
 FOREACH role_name IN ARRAY ARRAY['anon','authenticated'] LOOP
  IF has_function_privilege(role_name,'public.guard_game_pause()','EXECUTE')
    OR has_function_privilege(role_name,'public.resume_blitz_clock()','EXECUTE')
  THEN RAISE EXCEPTION 'unexpected pause trigger grants'; END IF;
 END LOOP;
END $pause_rights$;
"""

EDITOR_RIGHTS = """
DO $editor_rights$ DECLARE signature text; fn oid;
BEGIN
 FOREACH signature IN ARRAY ARRAY[
     'save_editor_question(uuid,uuid,uuid,jsonb,jsonb)',
     'save_editor_layout(uuid,uuid,jsonb,jsonb)',
     'duplicate_editor_pack(uuid)',
     'move_editor_items(text,uuid,uuid[],integer[],integer,integer)',
     'swap_editor_positions(text,uuid,uuid,uuid,integer,integer)',
     'transfer_editor_question(text,uuid,uuid,integer,jsonb)'] LOOP
  fn := to_regprocedure('public.' || signature);
  IF fn IS NULL OR NOT EXISTS (
   SELECT FROM pg_proc p WHERE p.oid=fn AND p.prokind='f' AND NOT p.prosecdef
    AND NOT EXISTS (
     SELECT FROM aclexplode(coalesce(p.proacl, acldefault('f',p.proowner))) a
     WHERE a.grantee=0 AND a.privilege_type='EXECUTE'))
   OR has_function_privilege('anon',fn,'EXECUTE')
   OR NOT has_function_privilege('authenticated',fn,'EXECUTE')
  THEN RAISE EXCEPTION 'unexpected editor function or grants: %', signature; END IF;
 END LOOP;
END $editor_rights$;
"""

TOPIC_RIGHTS = """
DO $topic_rights$ DECLARE role_name text; fn oid := to_regprocedure('public.topic_action(jsonb)');
BEGIN
 IF fn IS NULL OR NOT EXISTS (
   SELECT FROM pg_proc p WHERE p.oid=fn AND p.prokind='f' AND p.prosecdef
    AND p.proconfig @> ARRAY['search_path=public, pg_temp']
    AND NOT EXISTS (
     SELECT FROM aclexplode(coalesce(p.proacl, acldefault('f',p.proowner))) a
     WHERE a.grantee=0 AND a.privilege_type='EXECUTE'))
 THEN RAISE EXCEPTION 'unexpected topic function'; END IF;
 FOREACH role_name IN ARRAY ARRAY['anon','authenticated'] LOOP
  IF NOT has_function_privilege(role_name,fn,'EXECUTE')
    OR has_table_privilege(role_name,'public.topic_devices','SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
    OR has_table_privilege(role_name,'public.topic_vault','SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
  THEN RAISE EXCEPTION 'unexpected topic grants'; END IF;
 END LOOP;
 IF public.topic_action('{"op":"check"}') IS DISTINCT FROM '{}'::jsonb
    OR public.topic_action('{"op":"check","capability":"answersFromRead"}')
       IS DISTINCT FROM '{"answersFromRead":true}'::jsonb
 THEN RAISE EXCEPTION 'missing topic capability'; END IF;
END $topic_rights$;
"""


def previous(folder):
    path = folder / 'runner.py'
    if hashlib.sha256(path.read_bytes()).hexdigest() != HASH25:
        raise ValueError('unexpected 0025 runner')
    spec = importlib.util.spec_from_file_location('release25', path)
    previous = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(previous)
    return previous


def load(prior):
    return {name: prior.checked(ROOT / name, digest) for name, digest in FILES.items()}


def ledger(version):
    expected = ','.join(f"('{v}','{FILES[name]}')" for v, name in CHANGES.items() if v <= version)
    return f"""
DO $ledger$ BEGIN
 IF EXISTS(WITH actual AS (SELECT version,digest FROM quiz_release.access_history WHERE backup<>''),
                  expected AS (VALUES {expected})
           (TABLE actual EXCEPT TABLE expected) UNION ALL (TABLE expected EXCEPT TABLE actual))
    OR EXISTS(SELECT FROM quiz_release.access_history WHERE backup='')
 THEN RAISE EXCEPTION 'access ledger mismatch'; END IF;
END $ledger$;
"""


def run(base, prior, version, mode, folder):
    if version not in CHANGES or mode not in ('plan', 'apply', 'check') or not re.fullmatch('[a-zA-Z0-9_-]+', folder.name):
        raise ValueError('invalid operation')
    files = load(prior)
    compare = prior.checked(prior.ROOT / 'compare.sql', prior.FILES['compare.sql'])
    ref25 = prior.checked(prior.ROOT / 'reference-0025.txt', prior.FILES['reference-0025.txt'])
    _, baseline = base.statements(base.load(), 'unused')
    guard = base.GUARD + baseline + f"""
DO $v25$ BEGIN
 IF (SELECT count(*) FROM quiz_release.batches)<>1 OR NOT EXISTS(
  SELECT FROM quiz_release.batches WHERE version='0025' AND digest='{prior.FILES[prior.CHANGE]}'
    AND verification='{prior.FILES[prior.VERIFY]}' AND backup<>'')
 THEN RAISE EXCEPTION '0025 ledger mismatch'; END IF;
END $v25$;
"""
    read = base.START + 'SET TRANSACTION READ ONLY;\n' + guard
    state = base.query(read + "SELECT to_regclass('quiz_release.access_history') IS NOT NULL; ROLLBACK;")
    if state == 't':
        current = base.query(read + 'SELECT max(version) FROM quiz_release.access_history; ROLLBACK;')
        if current not in CHANGES:
            raise ValueError('unknown ledger')
    elif state == 'f':
        current = '0025'
    else:
        raise ValueError('unknown state')

    def check(v):
        if v == '0025':
            return prior.fingerprint(compare, ref25)
        return (prior.fingerprint(compare, files[f'reference-{v}.txt']) + ledger(v) + RIGHTS
                + (PAUSE_RIGHTS if v >= '0029' else '')
                + (EDITOR_RIGHTS if v >= '0030' else '')
                + (TOPIC_RIGHTS if v >= '0031' else ''))

    if current >= version:
        base.query(read + check(current) + 'ROLLBACK;')
        return 'VERIFIED'
    if mode == 'check':
        raise ValueError('migration required before deploying clients')
    if int(version) != int(current) + 1:
        raise ValueError('previous migration required')
    name = CHANGES[version]
    _, sql = files[name].split('\nbegin;\n')
    if not sql.endswith('\ncommit;\n'):
        raise ValueError('unexpected transaction')
    idle = QUIET + (EDITOR_QUIET if version >= '0030' else '')
    batch = base.START + guard + idle + check(current) + sql.removesuffix('commit;\n')
    if version == '0026':
        batch += """
CREATE TABLE quiz_release.access_history(
 version text primary key, digest text not null, backup text not null,
 installed_at timestamptz not null default transaction_timestamp());
REVOKE ALL ON quiz_release.access_history FROM PUBLIC,anon,authenticated;
"""
    batch += f"INSERT INTO quiz_release.access_history(version,digest,backup) VALUES ('{version}','{FILES[name]}','{folder.name}');\n"
    batch += check(version)
    base.query(batch + 'ROLLBACK;')
    if mode == 'plan':
        return 'REHEARSED'
    base.snapshot(folder)
    base.query(batch + 'COMMIT;')
    base.query(read + check(version) + 'ROLLBACK;')
    return 'APPLIED'


if __name__ == '__main__':
    if len(sys.argv) != 2 or sys.argv[1] not in COMMANDS:
        sys.exit(64)
    operation, target = sys.argv[1].split('-')
    prior = previous(PREVIOUS)
    base = prior.legacy(prior.BASE)
    sys.argv[1] = 'plan' if operation == 'check' else operation
    def dispatch(mode, folder):
        (folder / 'step').write_text(operation + '-' + target + '\n')
        return run(base, prior, target, operation, folder)

    base.run = dispatch
    base.main()
