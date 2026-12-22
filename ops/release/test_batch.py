"""Integration test against a disposable, unexposed PostgreSQL 17 container."""
import subprocess
import tempfile
import uuid
from pathlib import Path
from unittest.mock import patch
from unittest import TestCase

import runner as r

fixture = """
create role anon;
create role authenticated;
create function is_editor() returns bool language sql as $$select false$$;
create table teams(id uuid primary key,name text,color text,icon text,last_seen_at timestamptz,game_id uuid);
create table answers(team_id uuid,game_id uuid,round_number int,question_ref text,answer_text text,
 stake numeric,is_correct bool,updated_at timestamptz,unique(team_id,question_ref));
create table game_sessions(game_id uuid,phase text,round_number int,melody jsonb,pack_id uuid,timer_started_at timestamptz);
create table packs(id uuid,is_private bool);
create table pack_rounds(id uuid,pack_id uuid,mechanic text,position int,timer_seconds int);
create table pack_questions(id uuid,position int,hidden bool,round_id uuid,answer jsonb,media jsonb);
create function answers_service_guard() returns trigger language plpgsql as $$begin /* q-blitz */ return new; end$$;
create trigger answers_service_guard before insert on answers for each row execute function answers_service_guard();
create trigger game_sessions_state_rev before update on game_sessions for each row execute function answers_service_guard();
insert into teams(id,name) values(gen_random_uuid(),'fixture');
"""
base = r.ROOT.parents[1] / 'supabase/migrations'
r.ROOT = base
tc = TestCase()
name = 'quiz-test-' + uuid.uuid4().hex
r.DOCKER = ['docker', 'exec', '-i', name]
subprocess.run(['docker','run','--rm','-d','--network=none','--name',name,
                '-e','POSTGRES_HOST_AUTH_METHOD=trust','postgres:17'],check=True)
try:
    r.db(['sh','-ec','until [ "$(cat /proc/1/comm)" = postgres ] && pg_isready -U postgres; do sleep 1; done'])
    r.query(fixture + (base / '0021_hide_answer_accept.sql').read_text())
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        def clean():
            tc.assertEqual(r.query("""select to_regnamespace('quiz_release') is null
              and to_regclass('public.topic_vault') is null
              and to_regprocedure('public.answers_sprint_guard()') is null
              and not exists(select from pg_proc where proname='answers_service_guard'
                and prosrc like '%q-maze-res-%')"""), 't')
        tc.assertEqual(r.run('plan', folder), 'REHEARSED')
        clean()
        r.query('create table topic_devices(x int)')
        with tc.assertRaises(subprocess.CalledProcessError):
            r.run('apply',folder)
        r.query('drop table topic_devices')
        clean()
        with patch.object(r,'snapshot',side_effect=OSError), tc.assertRaises(OSError):
            r.run('apply',folder)
        clean()
        with patch.dict(r.FILES, {next(iter(r.FILES)): 'wrong'}), tc.assertRaises(ValueError):
            r.run('apply',folder)
        bad = r.load()
        bad['0024_topic_wager_verify.sql'] = 'select false as ready;'
        broken = folder / 'broken'
        broken.mkdir()
        with patch.object(r,'load',return_value=bad), tc.assertRaises(subprocess.CalledProcessError):
            r.run('apply',broken)
        clean()
        tc.assertEqual(r.run('apply',folder), 'APPLIED')
        tc.assertEqual(r.run('apply',folder), 'VERIFIED')
        tc.assertEqual(r.query('select count(*) from quiz_release.history'), '3')
        r.query('create database restored')
        with (folder/'postgres.dump').open('rb') as src:
            r.db(['pg_restore','-U','postgres','-d','restored','--exit-on-error'],stdin=src)
        assert r.db(r.PSQL[:-1]+['restored','-c',"""select name from teams where
          to_regnamespace('quiz_release') is null"""],stdout=subprocess.PIPE).stdout.strip()==b'fixture'
        r.query("update quiz_release.history set digest='wrong'")
        with tc.assertRaises(subprocess.CalledProcessError):
            r.run('apply',folder)
        print('PostgreSQL release tests passed')
finally:
    subprocess.run(['docker','stop',name],check=True)
