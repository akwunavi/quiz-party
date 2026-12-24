#!/usr/bin/python3 -I
"""Template. build.py embeds the reviewed files; the server fetches no dependencies."""
import os
from pathlib import Path
import pwd
import re
import subprocess
import sys
import tempfile

FILES = {'0028_game_pause.sql': "-- Only after 0027. All clients read the same persistent pause marker.\nbegin;\nset local lock_timeout='3s';\ndo $$ begin\n if not exists(select from pg_policies where schemaname='public' and tablename='answers'\n               and policyname='answers_editor_only') then raise exception '0027 required'; end if;\nend $$;\nalter table public.game_sessions add column if not exists paused_at timestamptz;\n\nalter table public.game_sessions add column if not exists pause_ms bigint not null default 0;\n\ncreate or replace function public.guard_game_pause() returns trigger\nlanguage plpgsql security definer set search_path=pg_catalog,pg_temp as $$\ndeclare g uuid; paused timestamptz; delta bigint; duration interval;\n        m jsonb; path text[]; field text; r text;\nbegin\n if tg_table_name='game_sessions' then\n   new.pause_ms := old.pause_ms;\n   if old.paused_at is not null then\n     if new.paused_at is not null or\n       (to_jsonb(new)-array['updated_at','state_rev','paused_at','timer_started_at','melody'])\n       is distinct from\n       (to_jsonb(old)-array['updated_at','state_rev','paused_at','timer_started_at','melody'])\n     then raise exception using errcode='QP001', message='Game paused'; end if;\n     -- Derive every deadline from the locked row, including time spent waiting for the write.\n     delta := greatest(0,floor(extract(epoch from clock_timestamp()-old.paused_at)*1000)::bigint);\n     duration := delta * interval '1 millisecond';\n     new.pause_ms := old.pause_ms + delta;\n     new.timer_started_at := old.timer_started_at + duration;\n     m := old.melody;\n     r := old.round_number::text;\n     foreach field in array array['deadline','bidOpensAt','rv.startedAt','duel.deadline',\n         'race.startedAt','race.preparingAt','maze.cur.deadline','maze.cur.pauseUntil',\n         'maze.cur.previewUntil','maze.cur.nextAt'] loop\n       path := string_to_array(field,'.');\n       if nullif(m#>>path,'') is null then continue; end if;\n       if field='bidOpensAt' and (m#>>path)::timestamptz <= old.paused_at then continue; end if;\n       m := jsonb_set(m,path,to_jsonb((m#>>path)::timestamptz + duration));\n     end loop;\n     if (m#>>'{remoteTiming,hold,started}')::timestamptz = old.timer_started_at then\n       m := jsonb_set(m,'{remoteTiming,hold,started}',to_jsonb(new.timer_started_at));\n     end if;\n     if m#>>array['wagers',r,'game'] = old.game_id::text then\n       path := array['wagers',r,'deadline'];\n       if (m#>>path)::bigint > 0 then m := jsonb_set(m,path,to_jsonb((m#>>path)::bigint+delta)); end if;\n     end if;\n     if m#>>'{spy,game}' = old.game_id::text and m#>>'{spy,round}' = r then\n       foreach field in array array['start','deadline'] loop\n         path := array['spy',field];\n         if (m#>>path)::bigint > 0 then m := jsonb_set(m,path,to_jsonb((m#>>path)::bigint+delta)); end if;\n       end loop;\n     end if;\n     new.melody := m;\n   elsif new.paused_at is not null then\n     new.paused_at:=clock_timestamp();\n   end if;\n   return new;\n end if;\n g:=new.game_id;\n select paused_at,pause_ms into paused,delta from public.game_sessions where game_id=g for share;\n if new.state ? '__pauseMs' then\n   if (new.state->>'__pauseMs')::bigint is distinct from delta then\n     raise exception using errcode='QP001', message='Stale blitz write';\n   end if;\n   new.state:=new.state-'__pauseMs';\n end if;\n if paused is not null then raise exception using errcode='QP001', message='Game paused'; end if;\n return new;\nend $$;\nrevoke all on function public.guard_game_pause() from public,anon,authenticated;\n\ncreate or replace function public.resume_blitz_clock() returns trigger\nlanguage plpgsql security definer set search_path=pg_catalog,pg_temp as $$\ndeclare delta bigint:=new.pause_ms-old.pause_ms;\nbegin\n -- Keep the team's elapsed time and the remaining verdict window unchanged.\n update public.blitz_state set state=jsonb_set(state,'{current}',\n     (state->'current') || jsonb_build_object('shownAt',(state#>>'{current,shownAt}')::bigint+delta)\n     || case when state#>>'{current,pausedAt}' ~ '^[0-9]{1,15}$'\n          then jsonb_build_object('pausedAt',(state#>>'{current,pausedAt}')::bigint+delta)\n          else '{}'::jsonb end),updated_at=clock_timestamp()\n where game_id=new.game_id and round_number=new.round_number\n   and state#>>'{current,shownAt}' ~ '^[0-9]{1,15}$';\n return new;\nend $$;\nrevoke all on function public.resume_blitz_clock() from public,anon,authenticated;\n\ndrop trigger if exists game_pause_guard on public.game_sessions;\ncreate trigger game_pause_guard before update on public.game_sessions\n for each row execute function public.guard_game_pause();\ndrop trigger if exists game_pause_resume on public.game_sessions;\ncreate trigger game_pause_resume after update on public.game_sessions\n for each row when(old.paused_at is not null and new.paused_at is null)\n execute function public.resume_blitz_clock();\ndrop trigger if exists game_pause_guard on public.blitz_state;\ncreate trigger game_pause_guard before insert or update on public.blitz_state\n for each row execute function public.guard_game_pause();\n\n-- Preserve 0023 and 0024 validation. Only the time used for cutoffs changes.\ncreate or replace function public.answers_sprint_guard() returns trigger\nlanguage plpgsql security definer set search_path = public, pg_temp as $$\ndeclare\n  s public.game_sessions%rowtype;\n  r public.pack_rounds%rowtype;\n  timing jsonb;\n  override jsonb;\n  seconds integer;\nbegin\n  if new.question_ref !~ '^q-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' then return new; end if;\n  select pr.* into r from public.pack_questions q\n    join public.pack_rounds pr on pr.id = q.round_id\n    where q.id = substr(new.question_ref, 3)::uuid and pr.mechanic = 'sprint';\n  if not found or public.is_editor() then return new; end if;\n  if exists (select 1 from pg_roles where (rolsuper or rolbypassrls)\n    and rolname = case when current_setting('role') = 'none' then session_user::text else current_setting('role') end)\n  then return new; end if;\n\n  select * into s from public.game_sessions where game_id = new.game_id and pack_id = r.pack_id for share;\n  -- packLoader сортирует по position, а номер в сессии отсчитывается с нуля.\n  if not found or s.phase <> 'question' or s.round_number <> new.round_number\n     or s.round_number <> (select count(*) from public.pack_rounds where pack_id = r.pack_id and position < r.position)\n  then raise exception using errcode = 'QS001', message = 'Спринт закрыт'; end if;\n  if s.timer_started_at is null then return new; end if;\n\n  seconds := r.timer_seconds;\n  timing := s.melody -> 'remoteTiming';\n  if timing ->> 'game' = s.game_id::text then\n    -- Сравниваем момент, а не строку часового пояса. Неверный формат\n    -- настройки не должен нарушить запись ответа.\n    override := timing -> 'rounds' -> (r.id::text);\n    if timing #>> '{hold,id}' = r.id::text then\n      begin\n        if (timing #>> '{hold,started}')::timestamptz = s.timer_started_at then\n          override := timing #> '{hold,values}';\n        end if;\n      exception when data_exception then null;\n      end;\n    end if;\n    if jsonb_typeof(override -> 'timer_seconds') = 'number' and\n       override ->> 'timer_seconds' ~ '^[0-9]{1,3}$' then\n      if (override ->> 'timer_seconds')::integer between 5 and 600 then\n        seconds := (override ->> 'timer_seconds')::integer;\n      end if;\n    end if;\n  end if;\n  if coalesce(s.paused_at,statement_timestamp()) >= s.timer_started_at + make_interval(secs => seconds) then\n    raise exception using errcode = 'QS001', message = 'Время на ответ истекло';\n  end if;\n  return new;\nend;\n$$;\ncreate or replace function public.topic_action(p jsonb) returns jsonb\nlanguage plpgsql security definer set search_path = public, pg_temp as $$\ndeclare\n g uuid:=(p->>'game')::uuid; r int:=(p->>'round')::int; t uuid:=(p->>'team')::uuid;\n op text:=p->>'op'; k uuid:=(p->>'ticket')::uuid; d jsonb; ph text; q uuid;\n frozen timestamptz; rec public.topic_vault; result jsonb;\nbegin\n if op='check' then return '{}'::jsonb;end if;\n if op='register' then\n  if t is null or k is null or nullif(trim(p->>'name'),'') is null or not exists(select 1 from public.game_sessions where game_id=g)\n  then raise exception 'Проверьте комнату и имя команды'; end if;\n  insert into public.teams(id,game_id,name,color,icon,last_seen_at)\n  values(t,g,trim(p->>'name'),p->>'color',p->>'icon',now()) on conflict(id) do nothing;\n  if found then insert into public.topic_devices(team,game,ticket) values(t,g,k);end if;\n  if not exists(select 1 from public.topic_devices where team=t and game=g and ticket=k) then raise exception 'Команда уже зарегистрирована';end if;\n  return (select to_jsonb(x) from public.teams x where id=t and game_id=g);\n end if;\n select melody->'wagers'->(r::text),paused_at into d,frozen from public.game_sessions\n where game_id=g and round_number=r and phase='question' for update;\n if d is null or d->>'game' is distinct from g::text or d->>'rev' is distinct from p->>'rev'\n then raise exception 'Ход изменился. Обновите экран'; end if;\n ph:=d->>'phase';\n if op in ('prepare','zero','review') and not coalesce(public.is_editor(),false) then raise exception 'Только ведущий'; end if;\n if op='prepare' and ph='choose' and jsonb_array_length(d->'removed')=9 then\n  select value::uuid into strict q from jsonb_array_elements_text(d->'topics') where not (d->'removed' ? value);\n  delete from public.topic_vault where game=g and rn=r;\n  insert into public.topic_vault(game,rn,team,qid,cap,bid,ticket)\n  select g,r,id,q,(p->'caps'->>id::text)::int,case when (p->'caps'->>id::text)::int=0 then 0 end,dev.ticket\n  from public.teams left join public.topic_devices dev on dev.team=id and dev.game=g where game_id=g and (d->'order' ? id::text);\n  if (select count(*) from public.topic_vault where game=g and rn=r)<>jsonb_array_length(d->'order')\n  then raise exception 'Изменился состав команд'; end if;\n  return '{}'::jsonb;\n end if;\n if op='status' then\n  select jsonb_build_object('legacy',coalesce(jsonb_agg(team) filter(where ticket is null),'[]'),'ready',coalesce(jsonb_agg(team) filter(where bid is not null),'[]'),\n   'sent',coalesce(jsonb_agg(team) filter(where reply is not null),'[]')) into result\n  from public.topic_vault where game=g and rn=r;\n  return result;\n end if;\n if op='review' and ph='checking' and extract(epoch from coalesce(frozen,clock_timestamp()))*1000 >= (d->>'deadline')::bigint then\n  select jsonb_build_object('sheet',jsonb_object_agg(team,coalesce(reply,''))) into result\n  from public.topic_vault where game=g and rn=r;\n  return result;\n end if;\n select * into rec from public.topic_vault where game=g and rn=r and team=t;\n if not found then raise exception 'Команда не входит в раунд'; end if;\n if op='zero' and ph='bid' and rec.bid is null then\n  update public.topic_vault set bid=0 where game=g and rn=r and team=t;\n  return '{}'::jsonb;\n end if;\n if k is null or rec.ticket is distinct from k then raise exception 'Вернитесь на телефон команды'; end if;\n if op='bid' and ph='bid' and p->>'value' ~ '^[0-9]+$' and rec.cap>0 then\n  rec.bid:=(p->>'value')::int;\n elsif op='answer' and ph='answer' and (d->>'extra' is null or d->>'extra'=t::text)\n  and length(trim(p->>'text')) between 1 and 500 and extract(epoch from coalesce(frozen,clock_timestamp()))*1000 < (d->>'deadline')::bigint then\n  rec.reply:=trim(p->>'text');\n elsif op is distinct from 'mine' or ph not in ('bid','read','answer') then\n  raise exception 'Приём закрыт или действие недоступно';\n end if;\n update public.topic_vault set ticket=k,bid=rec.bid,reply=rec.reply where game=g and rn=r and team=t;\n return jsonb_build_object('cap',rec.cap,'bid',rec.bid,'reply',rec.reply);\nend $$;\nnotify pgrst,'reload schema';\ncommit;\n", 'reference-0028.txt': 'cols|144|354b76a15cb7a98ebd3bd918\nconstraints|48|3cefe4643d06c6918a56c5ec\ndefaults|72|38cdafef1e9fa62f810f6c14\nfunctions|30|efe98f8b3e73c0245f8ea986\ngrants|144|da016ecdf4c1a55efc231402\nindexes|34|c98212b38dbb53447abed8c9\npolicies|45|89e13c4cf62a00c683b40509\ntables|18|7c1e4b7efef0470aa66fc7f3\ntriggers|16|bfa6debf0e68ba111dd3df7d\n', 'runner.py': '#!/usr/bin/python3 -I\n"""One additional reviewed migration, using the immutable 0027 transaction engine."""\nimport hashlib\nimport importlib.util\nfrom pathlib import Path\nimport sys\n\nROOT = Path(__file__).resolve().parent\nOLD = Path(\'/opt/quiz-release-0027\')\nHASH27 = \'5986787124039bbd95159354a2c6094ed9ebcd8f73d4ec0d3dfcefe812a4351d\'\nCHANGE = \'0028_game_pause.sql\'\nFILES = {\n    CHANGE: \'9a5041ab68f3c2842916b94be5d48c392222c607fde55b59dbf5e5119de75dec\',\n    \'reference-0028.txt\': \'ef1b20b843eb7f5361591451422d26e78ed14c71865933bdd1d314f5a9ad93fa\',\n}\n\n\ndef engine(folder, package):\n    path = folder / \'runner.py\'\n    if hashlib.sha256(path.read_bytes()).hexdigest() != HASH27:\n        raise ValueError(\'unexpected 0027 runner\')\n    spec = importlib.util.spec_from_file_location(\'release27\', path)\n    module = importlib.util.module_from_spec(spec)\n    spec.loader.exec_module(module)\n    # Private in-memory copy. The old installation keeps its original interface.\n    module.CHANGES[\'0028\'] = CHANGE\n    module.FILES.update(FILES)\n\n    def load(prior):\n        return {name: prior.checked((package if name in FILES else folder) / name, digest)\n                for name, digest in module.FILES.items()}\n\n    module.load = load\n    return module\n\n\ndef main():\n    if len(sys.argv) != 2 or sys.argv[1] not in (\'check-0028\', \'plan-0028\', \'apply-0028\'):\n        sys.exit(64)\n    op = sys.argv[1].split(\'-\')[0]\n    batch = engine(OLD, ROOT)\n    prior = batch.previous(batch.PREVIOUS)\n    base = prior.legacy(prior.BASE)\n    sys.argv[1] = \'plan\' if op == \'check\' else op\n\n    def dispatch(mode, folder):\n        (folder / \'step\').write_text(op + \'-0028\\n\')\n        return batch.run(base, prior, \'0028\', op, folder)\n\n    base.run = dispatch\n    base.main()\n\n\nif __name__ == \'__main__\':\n    main()\n'}
APP = Path('/opt/quiz-release-0028')
OLD = Path('/opt/quiz-release-0027')
USER = 'quiz-release'
RULE = Path('/etc/sudoers.d/quiz-release-0028')
AUTH = Path('/home/quiz-release/.ssh/authorized_keys')
GATE = '''#!/bin/sh
set -eu
[ "$#" -eq 2 ] && [ "$1" = -c ] && [ "$2" = quiz-0024 ] || exit 64
case "${SSH_ORIGINAL_COMMAND:-}" in
  check-0028) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py check-0028 </dev/null ;;
  plan-0028) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py plan-0028 </dev/null ;;
  apply-0028) exec /usr/bin/sudo -n /opt/quiz-release-0028/runner.py apply-0028 </dev/null ;;
  *) exit 64 ;;
esac
'''
SUDO = 'quiz-release ALL=(root) NOPASSWD: NOSETENV: ' + ', '.join(
    str(APP / 'runner.py') + ' ' + command for command in
    ('check-0028', 'plan-0028', 'apply-0028')) + '\n'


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
    print(result.decode().strip(), 'ENABLED 0028')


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
        print('STAGED 0028')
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
        print('DISABLED 0028')


if __name__ == '__main__':
    main()
