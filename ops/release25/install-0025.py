#!/usr/bin/python3 -I
"""Template. build.py embeds the reviewed files; the server fetches no dependencies."""
import os
from pathlib import Path
import pwd
import re
import subprocess
import sys
import tempfile

FILES = {'0025_game_records.sql': "-- Применять после 0024 до обновления клиента. Старые игры не переписываем.\nbegin;\nset local lock_timeout='3s';\n\n-- Две записи и статус фиксируются вместе. Повтор не меняет дату и последнюю игру.\ncreate or replace function public.record_final(p_room uuid,p_game uuid,p_pack uuid)\nreturns boolean language plpgsql security invoker set search_path = pg_catalog, public as $$\nbegin\n  if not public.is_editor() then raise exception 'Нужны права редактора'; end if;\n  perform 1 from public.game_sessions where id=p_room and game_id=p_game\n    and pack_id=p_pack and phase='finale' for update;\n  if not found then raise exception 'Игра уже сменилась'; end if;\n  insert into public.pack_plays(pack_id,game_id) values(p_pack,p_game)\n    on conflict(pack_id,game_id) do nothing;\n  if found then\n    update public.packs set last_game_id=p_game,status='played' where id=p_pack;\n    if not found then raise exception 'Пакет недоступен для записи'; end if;\n  end if;\n  return exists(select from public.pack_plays where pack_id=p_pack and game_id=p_game);\nend $$;\n\ndrop policy if exists qr_insert on public.question_ratings;\ncreate policy qr_insert on public.question_ratings for insert with check (public.is_editor());\n\n-- Только устройство, зарегистрировавшее команду через 0024. Без общих прав UPDATE/DELETE.\ncreate or replace function public.team_feedback(p_game uuid,p_team uuid,p_ticket uuid,\n  p_round integer,p_ref text,p_rating integer,p_note text)\nreturns boolean language plpgsql security definer set search_path = pg_catalog, pg_temp as $$\ndeclare note text:=nullif(btrim(p_note),'');\nbegin\n  if p_round is null or p_round<0 or p_ref is null or not exists(\n    select from public.topic_devices d join public.teams t on t.id=d.team and t.game_id=d.game\n    join public.game_sessions s on s.game_id=d.game\n    where d.team=p_team and d.game=p_game and d.ticket=p_ticket\n  ) then raise exception 'Нет подтверждения команды'; end if;\n  if p_ref='r'||p_round||'-comment' and p_rating is null then\n    if note is null then\n      delete from public.question_ratings where team_id=p_team and game_id=p_game\n        and question_ref=p_ref and round_number=p_round and rating is null;\n      return not exists(select from public.question_ratings where team_id=p_team and question_ref=p_ref);\n    end if;\n  elsif p_ref !~ '^q-[0-9a-fA-F-]{36}$' or p_rating is null or p_rating not between 1 and 10 or p_note is not null then\n    raise exception 'Проверьте оценку и вопрос';\n  end if;\n  insert into public.question_ratings as qr(team_id,game_id,round_number,question_ref,rating,comment,updated_at)\n    values(p_team,p_game,p_round,p_ref,p_rating,note,now())\n    on conflict(team_id,question_ref) do update set rating=excluded.rating,comment=excluded.comment,updated_at=now()\n    where qr.game_id=p_game and qr.round_number=p_round;\n  return found;\nend $$;\n\n-- Завершающая запись регистрации 0024 синхронизируется с очисткой.\n-- После смены игры регистрация старого устройства должна откатиться целиком.\ncreate or replace function public.check_team_game()\nreturns trigger language plpgsql security invoker set search_path = pg_catalog, pg_temp as $$\nbegin\n  perform 1 from public.game_sessions where game_id=new.game for share;\n  if not found then raise exception 'Игра уже сменилась. Подключитесь заново'; end if;\n  return new;\nend $$;\nrevoke all on function public.check_team_game() from public,anon,authenticated;\ndrop trigger if exists check_team_game on public.topic_devices;\ncreate trigger check_team_game before insert on public.topic_devices\n  for each row execute function public.check_team_game();\n\n-- Только пустое по результатам лобби. Пакет остаётся выбранным.\ncreate or replace function public.clear_lobby(p_room uuid,p_game uuid,p_teams uuid[])\n-- Доступ к закрытым ставкам нужен только для запрета потери данных при каскаде.\nreturns integer language plpgsql security definer set search_path = pg_catalog, pg_temp as $$\ndeclare removed integer;\nbegin\n  if not public.is_editor() or coalesce(cardinality(p_teams),0)=0 then raise exception 'Уточните состав команд'; end if;\n  perform 1 from public.game_sessions where id=p_room and game_id=p_game and phase='lobby' and not (coalesce(melody,'{}') ? 'wagers')\n    and (created_by=auth.uid() or public.is_owner()) for update;\n  if not found then raise exception 'Проверьте лобби и права ведущего'; end if;\n  perform 1 from public.teams where game_id=p_game order by id for update;\n  if exists(select from public.game_sessions where game_id=p_game and id<>p_room)\n    or exists(select from public.pack_plays where game_id=p_game)\n    or exists(select from public.topic_vault where game=p_game or team=any(p_teams))\n    or exists(select from public.question_shown where game_id=p_game)\n    or exists(select from public.blitz_state where game_id=p_game)\n    or exists(select from public.answers where game_id=p_game or team_id=any(p_teams))\n    or exists(select from public.question_ratings where team_id=any(p_teams))\n    or exists(select from public.teams where game_id=p_game and not(id=any(p_teams)))\n  then raise exception 'Игра содержит результаты или состав команд изменился'; end if;\n  delete from public.teams where game_id=p_game and id=any(p_teams);\n  get diagnostics removed=row_count;\n  if removed<>cardinality(p_teams) or exists(select from public.teams where game_id=p_game)\n    then raise exception 'Состав команд изменился. Обновите список'; end if;\n  update public.game_sessions set game_id=gen_random_uuid(),random_groups='[]',melody='{}'\n    where id=p_room and game_id=p_game;\n  if not found then raise exception 'Лобби изменилось'; end if;\n  return removed;\nend $$;\n\n-- Обычная новая игра сохраняет команды и ответы. Не сбрасывать чужие пакеты.\ncreate or replace function public.new_room_game(p_room uuid,p_game uuid,p_rev bigint)\nreturns boolean language plpgsql security invoker set search_path = pg_catalog, public as $$\ndeclare s public.game_sessions;\nbegin\n  select * into s from public.game_sessions where id=p_room and game_id=p_game and state_rev=p_rev for update;\n  if not found then raise exception 'Игра изменилась. Проверьте пульт'; end if;\n  if not public.is_editor() then raise exception 'Нужны права редактора'; end if;\n  if s.phase='finale' and s.pack_id is not null then\n    if not public.record_final(p_room,p_game,s.pack_id) then raise exception 'История не сохранена'; end if;\n  end if;\n  update public.game_sessions set game_id=gen_random_uuid(),pack_id=null,phase='lobby',\n    round_number=0,question_index=0,timer_started_at=null,reveal=false,\n    completed_rounds='[]',random_groups='[]',jeopardy_opened='[]',melody='{}' where id=p_room;\n  if not found then raise exception 'Комната изменилась'; end if;\n  update public.packs set status='ready' where id=s.pack_id and status='active'\n    and not exists(select from public.game_sessions where pack_id=s.pack_id);\n  return true;\nend $$;\n\nrevoke all on function public.new_room_game(uuid,uuid,bigint),public.record_final(uuid,uuid,uuid),public.clear_lobby(uuid,uuid,uuid[]),\n  public.team_feedback(uuid,uuid,uuid,integer,text,integer,text) from public,anon,authenticated;\ngrant execute on function public.new_room_game(uuid,uuid,bigint),public.record_final(uuid,uuid,uuid),public.clear_lobby(uuid,uuid,uuid[]) to authenticated;\ngrant execute on function public.team_feedback(uuid,uuid,uuid,integer,text,integer,text) to anon,authenticated;\ncommit;\n", '0025_game_records_verify.sql': "select has_function_privilege('authenticated','public.new_room_game(uuid,uuid,bigint)','execute') and not has_function_privilege('anon','public.new_room_game(uuid,uuid,bigint)','execute') as reset,\n  has_function_privilege('authenticated','public.record_final(uuid,uuid,uuid)','execute')\n  and not has_function_privilege('anon','public.record_final(uuid,uuid,uuid)','execute') as history,\n  has_function_privilege('authenticated','public.clear_lobby(uuid,uuid,uuid[])','execute')\n  and not has_function_privilege('anon','public.clear_lobby(uuid,uuid,uuid[])','execute') as cleanup,\n  has_function_privilege('anon','public.team_feedback(uuid,uuid,uuid,integer,text,integer,text)','execute')\n  and has_function_privilege('authenticated','public.team_feedback(uuid,uuid,uuid,integer,text,integer,text)','execute') as feedback;\nselect exists(select from pg_trigger where tgrelid='public.topic_devices'::regclass\n  and tgname='check_team_game' and tgenabled='O') as registration;\n", 'compare.sql': 'BEGIN READ ONLY;\nSET LOCAL statement_timeout=\'10s\';\nSET LOCAL search_path=pg_catalog,public;\nWITH t AS (\n SELECT oid,relname,relrowsecurity,relforcerowsecurity FROM pg_class\n WHERE relnamespace=\'public\'::regnamespace AND relkind IN (\'r\',\'p\')\n), parts(kind,definition) AS (\n SELECT \'tables\',row(relname,relrowsecurity,relforcerowsecurity)::text FROM t\n UNION ALL SELECT \'cols\',row(relname,attname,format_type(atttypid,atttypmod),attnotnull,attidentity,attgenerated)::text FROM t JOIN pg_attribute ON attrelid=t.oid WHERE attnum>0 AND NOT attisdropped\n UNION ALL SELECT \'defaults\',row(relname,attname,pg_get_expr(adbin,adrelid))::text FROM t JOIN pg_attrdef ON adrelid=t.oid JOIN pg_attribute ON attrelid=t.oid AND attnum=adnum\n UNION ALL SELECT \'constraints\',row(relname,pg_get_constraintdef(c.oid),convalidated)::text FROM t JOIN pg_constraint c ON conrelid=t.oid\n UNION ALL SELECT \'indexes\',row(relname,pg_get_indexdef(indexrelid),indisvalid,indisready)::text FROM t JOIN pg_index ON indrelid=t.oid\n UNION ALL SELECT \'triggers\',row(pg_get_triggerdef(g.oid),tgenabled)::text FROM t JOIN pg_trigger g ON tgrelid=t.oid WHERE NOT tgisinternal\n UNION ALL SELECT \'policies\',row(tablename,policyname,permissive,roles,cmd,qual,with_check)::text FROM pg_policies WHERE schemaname=\'public\'\n UNION ALL SELECT \'functions\',pg_get_functiondef(p.oid) FROM pg_proc p WHERE pronamespace=\'public\'::regnamespace AND prokind=\'f\' AND NOT EXISTS(SELECT FROM pg_depend WHERE classid=\'pg_proc\'::regclass AND objid=p.oid AND deptype=\'e\')\n UNION ALL SELECT \'grants\',row(relname,r,a,has_table_privilege(r,t.oid,a))::text FROM t CROSS JOIN unnest(ARRAY[\'anon\',\'authenticated\']) r CROSS JOIN unnest(ARRAY[\'SELECT\',\'UPDATE\',\'INSERT\',\'DELETE\']) a\n)\nSELECT kind,count(*),left(encode(sha256(convert_to(string_agg(definition,chr(10) ORDER BY definition COLLATE "C"),\'UTF8\')),\'hex\'),24) FROM parts GROUP BY kind ORDER BY kind;\nROLLBACK;\n', 'reference.txt': 'cols|137|c4c288e87d9707c4b4befe1f\nconstraints|45|2469bb4a1e8a8db80668fa3b\ndefaults|71|db40b088d439217d0b7dbc4e\nfunctions|17|8d50c9d264d7a064c9145dc5\ngrants|136|b82cbe025e8976d93bbc2153\nindexes|32|c1fca87ca6751e5bb1956ec0\npolicies|43|3f943103bccdbc10fe3fe07e\ntables|17|6fb7f34197e9fd188073c7c3\ntriggers|12|1c72d40a6b42b8cb41a1cdc8\n', 'reference-0025.txt': 'cols|137|c4c288e87d9707c4b4befe1f\nconstraints|45|2469bb4a1e8a8db80668fa3b\ndefaults|71|db40b088d439217d0b7dbc4e\nfunctions|22|8ab8ba3f4098c59dd4d92029\ngrants|136|b82cbe025e8976d93bbc2153\nindexes|32|c1fca87ca6751e5bb1956ec0\npolicies|43|54c86196d09112a84dc657f2\ntables|17|6fb7f34197e9fd188073c7c3\ntriggers|13|cc0545a293bba9adf8d0dfe9\n', 'runner.py': '#!/usr/bin/python3 -I\n"""Fixed 0025 release. Reuse the pinned 0024 Docker, backup, lock and logging code."""\nimport hashlib\nimport importlib.util\nfrom pathlib import Path\nimport re\n\nROOT = Path(__file__).resolve().parent\nBASE = Path(\'/opt/quiz-release-0024\')\nBASE_HASH = \'43ebfb80c251d60e85d0ccb68e205c6b16be24ef01564409375f1a699f9a43a4\'\nCHANGE = \'0025_game_records.sql\'\nVERIFY = \'0025_game_records_verify.sql\'\nFILES = {\n    CHANGE: \'d9287b9a6fd19d7c3c1713e3467f54ae4da5e24c0a3f27f50f508361a95f2581\',\n    VERIFY: \'29e907000c51a5756e32978eb4442a4b6afa4391151510456614812506e5af1e\',\n    \'compare.sql\': \'f4dce17aaf898e8510b06d736e26c0d4111fd35c4bb4edb0b7abedbfbeb84c4f\',\n    \'reference.txt\': \'002823fbfed9be20ad1430dbbbc7e7c78b501ad13179c67b5c05180de22d20ed\',\n    \'reference-0025.txt\': \'003dc22a38e298498db046e0698394da180400a24fb5bb6172eec13bbe674660\',\n}\n\n\ndef checked(path, digest):\n    raw = path.read_bytes()\n    if hashlib.sha256(raw).hexdigest() != digest:\n        raise ValueError(\'checksum mismatch: \' + path.name)\n    return raw.decode()\n\n\ndef legacy(directory):\n    path = directory / \'runner.py\'\n    checked(path, BASE_HASH)\n    spec = importlib.util.spec_from_file_location(\'release24\', path)\n    old = importlib.util.module_from_spec(spec)\n    spec.loader.exec_module(old)\n    return old\n\n\ndef fingerprint(compare, reference):\n    # The six historical CRLF function bodies on Timeweb were verified separately.\n    select = compare[compare.index(\'WITH t AS\'):].removesuffix(\';\\nROLLBACK;\\n\')\n    select = select.replace(\'pg_get_functiondef(p.oid)\',\n                            \'replace(pg_get_functiondef(p.oid),chr(13)||chr(10),chr(10))\')\n    rows = []\n    for line in reference.splitlines():\n        name, count, digest = line.split(\'|\')\n        rows.append(f"(\'{name}\',{int(count)},\'{digest}\')")\n    if len(rows) != 9 or \';\' in select:\n        raise ValueError(\'invalid comparison\')\n    return f"""\nDO $schema$\nBEGIN\n IF EXISTS(WITH actual AS ({select}), expected AS (VALUES {\',\'.join(rows)})\n   (TABLE actual EXCEPT TABLE expected) UNION ALL (TABLE expected EXCEPT TABLE actual))\n THEN RAISE EXCEPTION \'schema mismatch\'; END IF;\nEND $schema$;\n"""\n\n\ndef statements(old, files, backup):\n    if not re.fullmatch(\'[a-zA-Z0-9_-]+\', backup):\n        raise ValueError(\'invalid backup label\')\n    _, baseline = old.statements(old.load(), \'unused\')\n    before = fingerprint(files[\'compare.sql\'], files[\'reference.txt\'])\n    after = fingerprint(files[\'compare.sql\'], files[\'reference-0025.txt\'])\n    _, body = files[CHANGE].split(\'\\nbegin;\\n\')\n    if not body.endswith(\'\\ncommit;\\n\'):\n        raise ValueError(\'invalid transaction\')\n    body = body.removesuffix(\'\\ncommit;\\n\')\n    tests = files[VERIFY].strip().removesuffix(\';\').split(\';\\n\')\n    if len(tests) != 2:\n        raise ValueError(\'invalid checks\')\n    checks = \'\'.join(f"""\nDO $check$\nBEGIN\n IF (SELECT count(*)=1 AND bool_and(NOT EXISTS (\n     SELECT FROM jsonb_each(to_jsonb(v)) WHERE value IS DISTINCT FROM \'true\'::jsonb))\n     FROM ({test}) v) IS NOT TRUE THEN RAISE EXCEPTION \'0025 verification failed\'; END IF;\nEND $check$;\n""" for test in tests)\n    # The old installer requires exactly three rows in history.\n    changes = f"""\n{body}\nCREATE TABLE quiz_release.batches(\n version text primary key, digest text not null, verification text not null,\n backup text not null, installed_at timestamptz not null default transaction_timestamp());\nREVOKE ALL ON quiz_release.batches FROM PUBLIC, anon, authenticated;\nINSERT INTO quiz_release.batches(version,digest,verification,backup)\n VALUES (\'0025\',\'{FILES[CHANGE]}\',\'{FILES[VERIFY]}\',\'{backup}\');\n"""\n    verify = after + checks + f"""\nDO $ledger$\nBEGIN\n IF (SELECT count(*) FROM quiz_release.batches)<>1 OR NOT EXISTS(\n  SELECT FROM quiz_release.batches WHERE version=\'0025\' AND digest=\'{FILES[CHANGE]}\'\n  AND verification=\'{FILES[VERIFY]}\' AND backup<>\'\')\n THEN RAISE EXCEPTION \'0025 ledger mismatch\'; END IF;\nEND $ledger$;\n"""\n    fresh = before + """\nDO $fresh$\nBEGIN\n IF to_regclass(\'quiz_release.batches\') IS NOT NULL\n THEN RAISE EXCEPTION \'already installed\'; END IF;\n IF EXISTS (SELECT FROM public.teams t JOIN public.game_sessions s USING(game_id)\n            WHERE t.last_seen_at >= clock_timestamp()-interval \'2 minutes\')\n THEN RAISE EXCEPTION \'recent team activity\'; END IF;\nEND $fresh$;\n"""\n    return old.GUARD + baseline, fresh, changes, verify\n\n\ndef run(old, mode, folder):\n    if mode not in (\'plan\', \'apply\'):\n        raise ValueError(\'invalid operation\')\n    files = {name: checked(ROOT / name, digest) for name, digest in FILES.items()}\n    guard, fresh, changes, verify = statements(old, files, folder.name)\n    read = old.START + \'SET TRANSACTION READ ONLY;\\n\' + guard\n    state = old.query(read + "SELECT to_regclass(\'quiz_release.batches\') IS NOT NULL; ROLLBACK;")\n    if state == \'t\':\n        old.query(read + verify + \'ROLLBACK;\')\n        return \'VERIFIED\'\n    if state != \'f\':\n        raise ValueError(\'unknown ledger\')\n    batch = old.START + guard + fresh + changes + verify\n    old.query(batch + \'ROLLBACK;\')\n    if mode == \'plan\':\n        return \'REHEARSED\'\n    old.snapshot(folder)\n    old.query(batch + \'COMMIT;\')\n    old.query(read + verify + \'ROLLBACK;\')\n    return \'APPLIED\'\n\n\nif __name__ == \'__main__\':\n    base = legacy(BASE)\n    base.run = lambda mode, folder: run(base, mode, folder)\n    base.main()\n'}
APP = Path('/opt/quiz-release-0025')
OLD = Path('/opt/quiz-release-0024')
USER = 'quiz-release'
RULE = Path('/etc/sudoers.d/quiz-release-0025')
AUTH = Path('/home/quiz-release/.ssh/authorized_keys')
GATE = '''#!/bin/sh
set -eu
[ "$#" -eq 2 ] && [ "$1" = -c ] && [ "$2" = quiz-0024 ] || exit 64
case "${SSH_ORIGINAL_COMMAND:-}" in
  plan-0024) exec /usr/bin/sudo -n /opt/quiz-release-0024/runner.py plan </dev/null ;;
  apply-0024) exec /usr/bin/sudo -n /opt/quiz-release-0024/runner.py apply </dev/null ;;
  plan-0025) exec /usr/bin/sudo -n /opt/quiz-release-0025/runner.py plan </dev/null ;;
  apply-0025) exec /usr/bin/sudo -n /opt/quiz-release-0025/runner.py apply </dev/null ;;
  *) exit 64 ;;
esac
'''
SUDO = 'quiz-release ALL=(root) NOPASSWD: NOSETENV: /opt/quiz-release-0025/runner.py plan, /opt/quiz-release-0025/runner.py apply\n'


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
    result = subprocess.check_output([APP/'runner.py', 'plan'], stdin=subprocess.DEVNULL)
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
    print(result.decode().strip(), 'ENABLED 0025')


def main():
    if not FILES or os.getuid() != 0 or sys.argv[1:] not in (['stage'], ['enable'], ['disable']):
        sys.exit(64)
    os.umask(0o077)
    os.environ.clear()
    os.environ.update(PATH='/usr/sbin:/usr/bin:/bin', HOME='/root')
    os.chdir('/')
    for path in (OLD, OLD/'gate', OLD/'runner.py', AUTH.parent.parent, AUTH.parent, AUTH,
                 Path('/var/lib/quiz-release')):
        trusted(path)
    if not re.fullmatch(r'restrict,command="quiz-0024" ssh-ed25519 [A-Za-z0-9+/=]+(?: [^\n]*)?\n?', AUTH.read_text()):
        sys.exit('Unexpected SSH configuration')
    if pwd.getpwnam(USER).pw_shell not in (str(OLD/'gate'), str(APP/'gate')):
        sys.exit('Unexpected login shell')
    if sys.argv[1] == 'stage':
        stage()
        print('STAGED 0025')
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
        print('DISABLED 0025')


if __name__ == '__main__':
    main()
