"""Two editor sessions on the disposable cluster created by replay.sh."""
import os
from pathlib import Path
import select
import subprocess
import time
from uuid import uuid4

lab = Path(os.environ["PGHOST"])
if not lab.is_absolute() or not (lab / "db/postmaster.pid").is_file():
    raise RuntimeError("expected private Unix socket")
cmd = ["psql", "-XqAt", "-v", "ON_ERROR_STOP=1", "-d", "postgres"]


def sql(query):
    return subprocess.check_output(cmd, text=True, input=query, timeout=10).strip()


if Path(sql("show data_directory;")) != lab / "db":
    raise RuntimeError("wrong database")
u, v, p, r, q = (str(uuid4()) for _ in range(5))
sql(f"""
insert into auth.users(id) values ('{u}'),('{v}');
insert into editor_roles(user_id,role,can_edit_all) values ('{u}','editor',true),('{v}','editor',true);
insert into packs(id,name,created_by) values ('{p}','two editors','{u}');
insert into pack_rounds(id,pack_id,position,mechanic) values ('{r}','{p}',0,'standard');
insert into pack_questions(id,round_id,position,question_text) values ('{q}','{r}',0,'original');
""")


def edit(user, title):
    return f"""
begin;
set local statement_timeout='15s';
set local role authenticated;
set local request.jwt.claim.sub='{user}';
with base as (select jsonb_build_object(
    'question_text',question_text,'answer',answer,'media',media,
    'answer_note',answer_note,'service',service - 'layout',
    'is_final_question',is_final_question,'status',status,'hidden',hidden
) as fields from pack_questions where id='{q}')
select save_editor_question('{p}','{r}','{q}',fields,
    fields || jsonb_build_object('question_text','{title}')) from base;
"""


def blocked():
    return sql("""select exists(select from pg_stat_activity
        where application_name='editor-second' and cardinality(pg_blocking_pids(pid))>0);""") == "t"


with subprocess.Popen(cmd, text=True, stdin=subprocess.PIPE, stdout=subprocess.PIPE) as first, \
     subprocess.Popen(cmd, text=True, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                      env=dict(os.environ, PGAPPNAME='editor-second')) as second:
    try:
        first.stdin.write(edit(u, "first") + "\n")
        first.stdin.flush()
        if not select.select([first.stdout], [], [], 10)[0] or first.stdout.readline().strip() != "saved":
            raise RuntimeError("first session could not edit")
        second.stdin.write(edit(v, "second") + "\ncommit;\n")
        second.stdin.flush()
        end = time.monotonic() + 6
        while not blocked():
            if time.monotonic() >= end or second.poll() is not None:
                raise RuntimeError("second editor did not wait for the first")
            time.sleep(.05)
        first.communicate("commit;\n", timeout=10)
        output, _ = second.communicate(timeout=10)
        if first.returncode or second.returncode or output.strip() != "conflict":
            raise RuntimeError("stale editor did not get a conflict")
    finally:
        for proc in (first, second):
            if proc.poll() is None:
                proc.kill()
if sql(f"select question_text from pack_questions where id='{q}'") != "first":
    raise RuntimeError("first edit was lost")
sql(f"""delete from packs where id='{p}';
delete from editor_roles where user_id in ('{u}','{v}');
delete from auth.users where id in ('{u}','{v}');""")
print('EDITOR CONCURRENT SAVES VERIFIED')
