#!/usr/bin/python3 -I
"""Template. build.py embeds the reviewed files; the server fetches no dependencies."""
import os
from pathlib import Path
import pwd
import re
import subprocess
import sys
import tempfile

FILES = {'0028_melody_deadline.sql': "-- После 0027. Меняется только приём командных ответов через team_submit.\n-- Для отката восстановить определение team_submit из 0026, сохранив права.\nbegin;\nset local lock_timeout='3s';\ndo $guard$\nbegin\n  if to_regprocedure('public.team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean)') is null\n    or exists (\n      select from (values ('answers','answers_editor_only','ALL'), ('teams','teams_editor_update','UPDATE')) as t(tab,pol,cmd)\n      where not exists (\n        select from pg_catalog.pg_policies p\n        join pg_catalog.pg_class c on c.oid = to_regclass('public.' || t.tab)\n        where p.schemaname='public' and p.tablename=t.tab and c.relrowsecurity\n          and p.policyname=t.pol and p.permissive='RESTRICTIVE'\n          and p.cmd=t.cmd and p.roles @> array['anon','authenticated']::name[]\n      )\n    )\n  then raise exception 'Сначала установите 0026 и 0027'; end if;\nend $guard$;\ncreate or replace function public.team_submit(g uuid,t uuid,k uuid,r int,ref text,reply text,\n  points numeric default null, set_points boolean default false)\nreturns jsonb language plpgsql security definer set search_path=pg_catalog,pg_temp as $$\ndeclare saved public.answers; session_row public.game_sessions; m jsonb;\nbegin\n  perform public.require_device(g,t,k);\n  select * into session_row from public.game_sessions where game_id=g and round_number=r for share;\n  if not found or ref is null or reply is null or ref !~ '^q-' then return null; end if;\n  if ref like 'q-mel-%' and ref not like '%-bid' then\n    m := session_row.melody;\n    if session_row.phase is distinct from 'question'\n      or ref is distinct from ('q-mel-' || (m->>'key'))\n      or (m->'order'->>coalesce((m->>'turn')::int,0)) is distinct from t::text\n      or m->>'answerClosed' = 'true'\n      or coalesce(m->>'stage','') not in ('snippet','answering','passed')\n    then return null; end if;\n    -- Первый отрывок и полное прослушивание второй команды предшествуют таймеру.\n    if (m->>'stage' = 'answering' or (m->>'stage' = 'passed' and m->>'deadline' is not null))\n      and (m->>'deadline' is null or clock_timestamp() >= (m->>'deadline')::timestamptz)\n    then return null; end if;\n  end if;\n  -- Не перезаписывать ставку при правке только текста. Остальные ограничения\n  -- на вердикт, время, фазы и служебные строки сохраняют триггеры 0012–0024.\n  insert into public.answers as a(game_id,team_id,round_number,question_ref,answer_text,stake)\n    values(g,t,r,ref,reply,case when set_points then points end)\n    on conflict(team_id,question_ref) do update set answer_text=excluded.answer_text,\n      stake=case when set_points then excluded.stake else a.stake end,updated_at=clock_timestamp()\n    where a.game_id=g and a.round_number=r\n    returning * into saved;\n  if not found then return null; end if;\n  return to_jsonb(saved);\nend $$;\ncommit;\n", 'reference-0028.txt': 'cols|142|014b0b598238f0b74a657641\nconstraints|48|3cefe4643d06c6918a56c5ec\ndefaults|71|db40b088d439217d0b7dbc4e\nfunctions|28|54db0348e62f75a7227ab58f\ngrants|144|da016ecdf4c1a55efc231402\nindexes|34|c98212b38dbb53447abed8c9\npolicies|45|89e13c4cf62a00c683b40509\ntables|18|7c1e4b7efef0470aa66fc7f3\ntriggers|13|cc0545a293bba9adf8d0dfe9\n', '0026_team_answers.sql': "-- Переходная версия API. Прямой доступ закрывает 0027 после замены клиентов.\nbegin;\nset local lock_timeout='3s';\n\ncreate table if not exists public.team_transfers (\n  team uuid primary key references public.teams(id) on delete cascade,\n  game uuid not null, digest bytea unique not null, expires timestamptz not null,\n  claimed uuid\n);\nalter table public.team_transfers enable row level security;\nrevoke all on public.team_transfers from public,anon,authenticated;\n\ncreate or replace function public.issue_transfer(g uuid,t uuid) returns text\nlanguage plpgsql security definer set search_path=pg_catalog,pg_temp as $$\ndeclare code text:=left(replace(gen_random_uuid()::text,'-',''),12);\nbegin\n  perform 1 from public.game_sessions s join public.teams a on a.game_id=s.game_id\n    where s.game_id=g and a.id=t and public.is_editor()\n      and (s.created_by=auth.uid() or public.is_owner()) for share of s,a;\n  if not found then raise insufficient_privilege using message='Нужен создатель комнаты'; end if;\n  insert into public.team_transfers(team,game,digest,expires)\n  values(t,g,sha256(convert_to(code,'UTF8')),clock_timestamp()+interval '2 minutes')\n  on conflict(team) do update set digest=excluded.digest,expires=excluded.expires,\n    game=excluded.game,claimed=null;\n  return code;\nend $$;\n\ncreate or replace function public.claim_transfer(g uuid,code text,k uuid) returns jsonb\nlanguage plpgsql security definer set search_path=pg_catalog,pg_temp as $$\ndeclare a public.teams; transfer public.team_transfers;\nbegin\n  perform 1 from public.game_sessions where game_id=g for share;\n  if not found or k is null then raise insufficient_privilege; end if;\n  select * into transfer from public.team_transfers\n    where game=g and digest=sha256(convert_to(code,'UTF8')) for update;\n  if not found or transfer.expires<=clock_timestamp()\n     or (transfer.claimed is not null and transfer.claimed<>k)\n  then raise insufficient_privilege using message='Код недействителен'; end if;\n  select * into strict a from public.teams where id=transfer.team and game_id=g for share;\n  -- Повтор после потери HTTP-ответа разрешён только тому же новому телефону.\n  insert into public.topic_devices(team,game,ticket) values(a.id,g,k)\n    on conflict(team) do update set ticket=k where topic_devices.game=g;\n  if not found then raise insufficient_privilege; end if;\n  update public.topic_vault set ticket=k where team=a.id and game=g;\n  update public.team_transfers set claimed=k where team=a.id;\n  return to_jsonb(a);\nend $$;\n\ncreate or replace function public.require_device(g uuid,t uuid,k uuid) returns void\nlanguage plpgsql security definer set search_path=pg_catalog,pg_temp as $$\nbegin\n  perform 1 from public.game_sessions s\n    join public.topic_devices d on d.game=s.game_id\n    join public.teams a on a.id=d.team and a.game_id=d.game\n    where d.game=g and d.team=t and d.ticket=k for share of s,d;\n  if not found then raise exception using errcode='QT403',message='Нет подтверждения устройства'; end if;\nend $$;\n\ncreate or replace function public.team_presence(g uuid,t uuid,k uuid) returns void\nlanguage plpgsql security definer set search_path=pg_catalog,pg_temp as $$\nbegin\n  perform public.require_device(g,t,k);\n  update public.teams set last_seen_at=clock_timestamp() where id=t and game_id=g;\nend $$;\nrevoke all on function public.team_presence(uuid,uuid,uuid) from public;\ngrant execute on function public.team_presence(uuid,uuid,uuid) to anon,authenticated;\n\ncreate or replace function public.team_sheet(g uuid,t uuid,k uuid,r int, race boolean default false)\nreturns jsonb language plpgsql security definer set search_path=pg_catalog,pg_temp as $$\ndeclare counts int[];\nbegin\n  perform public.require_device(g,t,k);\n  if race then\n    counts:=array(select count(a.id)::int from generate_series(1,5) dog\n      left join public.answers a on a.game_id=g and a.round_number=r\n       and a.question_ref='q-race-'||r and a.answer_text=dog::text\n      group by dog order by dog);\n  end if;\n  return jsonb_build_object('counts',counts,'rows',coalesce((\n    select jsonb_agg(a order by a.id) from public.answers a\n    where a.team_id=t and a.game_id=g and a.round_number=r),'[]'::jsonb));\nend $$;\n\ncreate or replace function public.team_submit(g uuid,t uuid,k uuid,r int,ref text,reply text,\n  points numeric default null, set_points boolean default false)\nreturns jsonb language plpgsql security definer set search_path=pg_catalog,pg_temp as $$\ndeclare saved public.answers; session_row public.game_sessions;\nbegin\n  perform public.require_device(g,t,k);\n  select * into session_row from public.game_sessions where game_id=g and round_number=r;\n  if not found or ref is null or reply is null or ref !~ '^q-' then return null; end if;\n  -- Не перезаписывать ставку при правке только текста. Остальные ограничения\n  -- на вердикт, время, фазы и служебные строки сохраняют триггеры 0012–0024.\n  insert into public.answers as a(game_id,team_id,round_number,question_ref,answer_text,stake)\n    values(g,t,r,ref,reply,case when set_points then points end)\n    on conflict(team_id,question_ref) do update set answer_text=excluded.answer_text,\n      stake=case when set_points then excluded.stake else a.stake end,updated_at=clock_timestamp()\n    where a.game_id=g and a.round_number=r\n    returning * into saved;\n  if not found then return null; end if;\n  return to_jsonb(saved);\nend $$;\n\nrevoke all on function public.require_device(uuid,uuid,uuid),\n public.issue_transfer(uuid,uuid),public.claim_transfer(uuid,text,uuid),\n public.team_sheet(uuid,uuid,uuid,int,boolean),\n public.team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean) from public,anon,authenticated;\ngrant execute on function public.issue_transfer(uuid,uuid) to authenticated;\ngrant execute on function public.claim_transfer(uuid,text,uuid),\n public.team_sheet(uuid,uuid,uuid,int,boolean),\n public.team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean) to anon,authenticated;\nnotify pgrst,'reload schema';\ncommit;\n", '0027_answers_editor_only.sql': "-- Только после перехода телефонов на 0026. Старые клиенты потеряют доступ.\nbegin;\nset local lock_timeout='3s';\ndo $$ begin\n  if to_regprocedure('public.team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean)') is null\n    or to_regprocedure('public.team_sheet(uuid,uuid,uuid,int,boolean)') is null then\n    raise exception 'Сначала установите 0026';\n  end if;\nend $$;\nalter table public.answers enable row level security;\ndrop policy if exists answers_editor_only on public.answers;\ncreate policy answers_editor_only on public.answers as restrictive for all to anon,authenticated\n  using (public.is_editor()) with check (public.is_editor());\ndrop policy if exists teams_editor_update on public.teams;\ncreate policy teams_editor_update on public.teams as restrictive for update to anon,authenticated\n  using (public.is_editor()) with check (public.is_editor());\ncommit;\n", 'reference-0026.txt': 'cols|142|014b0b598238f0b74a657641\nconstraints|48|3cefe4643d06c6918a56c5ec\ndefaults|71|db40b088d439217d0b7dbc4e\nfunctions|28|a968a6831409c0f5d6451565\ngrants|144|da016ecdf4c1a55efc231402\nindexes|34|c98212b38dbb53447abed8c9\npolicies|43|54c86196d09112a84dc657f2\ntables|18|7c1e4b7efef0470aa66fc7f3\ntriggers|13|cc0545a293bba9adf8d0dfe9\n', 'reference-0027.txt': 'cols|142|014b0b598238f0b74a657641\nconstraints|48|3cefe4643d06c6918a56c5ec\ndefaults|71|db40b088d439217d0b7dbc4e\nfunctions|28|a968a6831409c0f5d6451565\ngrants|144|da016ecdf4c1a55efc231402\nindexes|34|c98212b38dbb53447abed8c9\npolicies|45|89e13c4cf62a00c683b40509\ntables|18|7c1e4b7efef0470aa66fc7f3\ntriggers|13|cc0545a293bba9adf8d0dfe9\n', 'runner.py': '#!/usr/bin/python3 -I\n"""Only three pinned, separately requested upgrades. No SQL or paths from SSH."""\nimport hashlib\nimport importlib.util\nfrom pathlib import Path\nimport re\nimport sys\n\nROOT = Path(__file__).resolve().parent\nPREVIOUS = Path(\'/opt/quiz-release-0025\')\nHASH25 = \'dfa6a02e6b436397d280bb9a24f40491e01d9bf67c59fb147ee453f491c0c28b\'\nCHANGES = {\'0026\': \'0026_team_answers.sql\', \'0027\': \'0027_answers_editor_only.sql\', \'0028\': \'0028_melody_deadline.sql\'}\nFILES = {\n    CHANGES[\'0028\']: \'099940dbc1c65c067f02f6d0ed936f20e97a3956751f292dd2260aef75c55abe\',\n    \'reference-0028.txt\': \'4dfeaf9bd1a285449a234c47c305e11361b96281d029536ed75f984fbf52e5eb\',\n    CHANGES[\'0026\']: \'301f9e3f2963a865082a227c542cb1138240301cefb75dc96e3453d97b383f7b\',\n    CHANGES[\'0027\']: \'2d6f9a06049be32cb893d7cb02eec5c6d07283b780b66aadaaaf63e4cb3e014c\',\n    \'reference-0026.txt\': \'628b00d108254befedccd05f280d50c7f14ab7f1420b757fc4dd9362f1fccf31\',\n    \'reference-0027.txt\': \'7f0cb3bcfc1e6903d57739953451781641537529a70ff555bd102af09ab05c69\',\n}\nQUIET = """\nLOCK TABLE public.game_sessions, public.teams, public.answers IN SHARE ROW EXCLUSIVE MODE;\nDO $quiet$ BEGIN\n IF EXISTS (SELECT FROM public.teams JOIN public.game_sessions USING(game_id)\n            WHERE last_seen_at >= clock_timestamp()-interval \'10 minutes\')\n THEN RAISE EXCEPTION \'recent team activity\'; END IF;\nEND $quiet$;\n"""\nRIGHTS = """\nDO $rights$ DECLARE role_name text; signature text;\nBEGIN\n FOREACH role_name IN ARRAY ARRAY[\'anon\',\'authenticated\'] LOOP\n  IF has_table_privilege(role_name,\'public.team_transfers\',\'SELECT,INSERT,UPDATE,DELETE\')\n     OR has_function_privilege(role_name,\'public.require_device(uuid,uuid,uuid)\',\'EXECUTE\')\n     OR has_function_privilege(role_name,\'public.issue_transfer(uuid,uuid)\',\'EXECUTE\')\n        IS DISTINCT FROM (role_name=\'authenticated\')\n  THEN RAISE EXCEPTION \'unexpected transfer grants\'; END IF;\n  FOREACH signature IN ARRAY ARRAY[\'team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean)\',\n        \'team_sheet(uuid,uuid,uuid,int,boolean)\',\'claim_transfer(uuid,text,uuid)\',\n        \'team_presence(uuid,uuid,uuid)\'] LOOP\n   IF NOT has_function_privilege(role_name,\'public.\'||signature,\'EXECUTE\')\n   THEN RAISE EXCEPTION \'missing RPC grant\'; END IF;\n  END LOOP;\n END LOOP;\nEND $rights$;\n"""\n\n\ndef previous(folder):\n    path = folder / \'runner.py\'\n    if hashlib.sha256(path.read_bytes()).hexdigest() != HASH25:\n        raise ValueError(\'unexpected 0025 runner\')\n    spec = importlib.util.spec_from_file_location(\'release25\', path)\n    previous = importlib.util.module_from_spec(spec)\n    spec.loader.exec_module(previous)\n    return previous\n\n\ndef load(prior):\n    return {name: prior.checked(ROOT / name, digest) for name, digest in FILES.items()}\n\n\ndef ledger(version):\n    expected = \',\'.join(f"(\'{v}\',\'{FILES[name]}\')" for v, name in CHANGES.items() if v <= version)\n    return f"""\nDO $ledger$ BEGIN\n IF EXISTS(WITH actual AS (SELECT version,digest FROM quiz_release.access_history WHERE backup<>\'\'),\n                  expected AS (VALUES {expected})\n           (TABLE actual EXCEPT TABLE expected) UNION ALL (TABLE expected EXCEPT TABLE actual))\n    OR EXISTS(SELECT FROM quiz_release.access_history WHERE backup=\'\')\n THEN RAISE EXCEPTION \'access ledger mismatch\'; END IF;\nEND $ledger$;\n"""\n\n\ndef run(base, prior, version, mode, folder):\n    if version not in CHANGES or mode not in (\'plan\', \'apply\', \'check\') or not re.fullmatch(\'[a-zA-Z0-9_-]+\', folder.name):\n        raise ValueError(\'invalid operation\')\n    files = load(prior)\n    compare = prior.checked(prior.ROOT / \'compare.sql\', prior.FILES[\'compare.sql\'])\n    ref25 = prior.checked(prior.ROOT / \'reference-0025.txt\', prior.FILES[\'reference-0025.txt\'])\n    _, baseline = base.statements(base.load(), \'unused\')\n    guard = base.GUARD + baseline + f"""\nDO $v25$ BEGIN\n IF (SELECT count(*) FROM quiz_release.batches)<>1 OR NOT EXISTS(\n  SELECT FROM quiz_release.batches WHERE version=\'0025\' AND digest=\'{prior.FILES[prior.CHANGE]}\'\n    AND verification=\'{prior.FILES[prior.VERIFY]}\' AND backup<>\'\')\n THEN RAISE EXCEPTION \'0025 ledger mismatch\'; END IF;\nEND $v25$;\n"""\n    read = base.START + \'SET TRANSACTION READ ONLY;\\n\' + guard\n    state = base.query(read + "SELECT to_regclass(\'quiz_release.access_history\') IS NOT NULL; ROLLBACK;")\n    if state == \'t\':\n        current = base.query(read + \'SELECT max(version) FROM quiz_release.access_history; ROLLBACK;\')\n        if current not in CHANGES:\n            raise ValueError(\'unknown ledger\')\n    elif state == \'f\':\n        current = \'0025\'\n    else:\n        raise ValueError(\'unknown state\')\n\n    def check(v):\n        if v == \'0025\':\n            return prior.fingerprint(compare, ref25)\n        return prior.fingerprint(compare, files[f\'reference-{v}.txt\']) + ledger(v) + RIGHTS\n\n    if current >= version:\n        base.query(read + check(current) + \'ROLLBACK;\')\n        return \'VERIFIED\'\n    if mode == \'check\':\n        raise ValueError(\'migration required before deploying clients\')\n    if int(version) != int(current) + 1:\n        raise ValueError(\'previous migration required\')\n    name = CHANGES[version]\n    _, sql = files[name].split(\'\\nbegin;\\n\')\n    if not sql.endswith(\'\\ncommit;\\n\'):\n        raise ValueError(\'unexpected transaction\')\n    batch = base.START + guard + QUIET + check(current) + sql.removesuffix(\'commit;\\n\')\n    if version == \'0026\':\n        batch += """\nCREATE TABLE quiz_release.access_history(\n version text primary key, digest text not null, backup text not null,\n installed_at timestamptz not null default transaction_timestamp());\nREVOKE ALL ON quiz_release.access_history FROM PUBLIC,anon,authenticated;\n"""\n    batch += f"INSERT INTO quiz_release.access_history(version,digest,backup) VALUES (\'{version}\',\'{FILES[name]}\',\'{folder.name}\');\\n"\n    batch += check(version)\n    base.query(batch + \'ROLLBACK;\')\n    if mode == \'plan\':\n        return \'REHEARSED\'\n    base.snapshot(folder)\n    base.query(batch + \'COMMIT;\')\n    base.query(read + check(version) + \'ROLLBACK;\')\n    return \'APPLIED\'\n\n\nif __name__ == \'__main__\':\n    if len(sys.argv) != 2 or not re.fullmatch(\'(?:check-0026|(?:plan|apply)-002[678])\', sys.argv[1]):\n        sys.exit(64)\n    operation, target = sys.argv[1].split(\'-\')\n    prior = previous(PREVIOUS)\n    base = prior.legacy(prior.BASE)\n    sys.argv[1] = \'plan\' if operation == \'check\' else operation\n    def dispatch(mode, folder):\n        (folder / \'step\').write_text(operation + \'-\' + target + \'\\n\')\n        return run(base, prior, target, operation, folder)\n\n    base.run = dispatch\n    base.main()\n'}
APP = Path('/opt/quiz-release-0028')
OLD = Path('/opt/quiz-release-0027')
USER = 'quiz-release'
RULE = Path('/etc/sudoers.d/quiz-release-0028')
AUTH = Path('/home/quiz-release/.ssh/authorized_keys')
GATE = '''#!/bin/sh
set -eu
[ "$#" -eq 2 ] && [ "$1" = -c ] && [ "$2" = quiz-0024 ] || exit 64
case "${SSH_ORIGINAL_COMMAND:-}" in
  check-0026) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py check-0026 </dev/null ;;
  plan-0026) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py plan-0026 </dev/null ;;
  apply-0026) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py apply-0026 </dev/null ;;
  plan-0027) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py plan-0027 </dev/null ;;
  apply-0027) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py apply-0027 </dev/null ;;
  plan-0028) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py plan-0028 </dev/null ;;
  apply-0028) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py apply-0028 </dev/null ;;
  *) exit 64 ;;
esac
'''
SUDO = 'quiz-release ALL=(root) NOPASSWD: NOSETENV: ' + ', '.join(
    str(APP / 'runner.py') + ' ' + command for command in
    ('check-0026', 'plan-0026', 'apply-0026', 'plan-0027', 'apply-0027', 'plan-0028', 'apply-0028')) + '\n'


def command(*args):
    subprocess.run(args, check=True, stdin=subprocess.DEVNULL)


def trusted(path):
    if path.is_symlink() or path.stat().st_uid or path.stat().st_mode & 0o022:
        sys.exit('Check owner and mode: ' + str(path))


def validate(folder):
    trusted(folder)
    for name, content in {**FILES, 'gate': GATE, 'sudoers': SUDO}.items():
        path = folder / name
        trusted(path)
        if path.read_bytes() != content.encode():
            sys.exit('Different file: ' + name)
    command('/bin/sh', '-n', folder/'gate')
    command('/usr/sbin/visudo', '-cf', folder/'sudoers')


def stage():
    if APP.is_symlink() or APP.exists():
        validate(APP)
        return
    with tempfile.TemporaryDirectory(dir='/opt') as tmp:
        folder = Path(tmp)
        for name, content in {**FILES, 'gate': GATE, 'sudoers': SUDO}.items():
            path = folder / name
            path.write_bytes(content.encode())
            path.chmod({'runner.py': 0o700, 'gate': 0o755}.get(name, 0o600))
        validate(folder)
        folder.chmod(0o711)
        folder.rename(APP)


def enable():
    validate(APP)
    # Rehearse this exact build. Old REHEARSED log entries cannot authorize it.
    result = subprocess.check_output([APP/'runner.py', 'plan-0028'], stdin=subprocess.DEVNULL)
    if result not in (b'REHEARSED\n', b'VERIFIED\n'):
        sys.exit('Unexpected rehearsal status')
    command('/usr/sbin/visudo', '-c')
    if RULE.is_symlink() or RULE.exists():
        trusted(RULE)
        if RULE.read_text() != SUDO:
            sys.exit('Different sudo rule')
    else:
        command('/usr/bin/install', '-o', 'root', '-g', 'root', '-m', '0440', APP/'sudoers', RULE)
    command('/usr/sbin/visudo', '-c')
    if pwd.getpwnam(USER).pw_shell != str(APP/'gate'):
        command('/usr/sbin/usermod', '-s', APP/'gate', USER)
    print(result.decode().strip(), 'ENABLED 0026-0028')


def main():
    if not FILES or os.getuid() != 0 or sys.argv[1:] not in (['stage'], ['enable'], ['disable']):
        sys.exit(64)
    os.umask(0o077)
    os.environ.clear()
    os.environ.update(PATH='/usr/sbin:/usr/bin:/bin', HOME='/root')
    os.chdir('/')
    for path in (Path('/opt/quiz-release-0024'), Path('/opt/quiz-release-0024/runner.py'),
                 OLD, OLD/'gate', OLD/'runner.py', AUTH.parent.parent, AUTH.parent, AUTH,
                 Path('/var/lib/quiz-release')):
        trusted(path)
    if not re.fullmatch(r'restrict,command="quiz-0024" ssh-ed25519 [A-Za-z0-9+/=]+(?: [^\n]*)?\n?', AUTH.read_text()):
        sys.exit('Unexpected SSH configuration')
    if pwd.getpwnam(USER).pw_shell not in (str(OLD/'gate'), str(APP/'gate')):
        sys.exit('Unexpected login shell')
    if sys.argv[1] == 'stage':
        stage()
        print('STAGED 0026-0028')
    elif sys.argv[1] == 'enable':
        enable()
    else:
        command('/usr/sbin/usermod', '-s', OLD/'gate', USER)
        if RULE.exists() or RULE.is_symlink():
            trusted(RULE)
            if RULE.read_text() != SUDO:
                sys.exit('Different sudo rule')
            RULE.unlink()
        command('/usr/sbin/visudo', '-c')
        print('DISABLED 0026-0028')


if __name__ == '__main__':
    main()
