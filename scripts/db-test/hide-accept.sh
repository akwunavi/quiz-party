#!/usr/bin/env bash
# Проверка миграции 0021 на НАСТОЯЩЕМ PostgreSQL: телефон не получает answer.accept (и по-прежнему не получает correct).
# Запуск: bash scripts/db-test/hide-accept.sh
set -u
PGBIN=${PGBIN:-/usr/lib/postgresql/16/bin}; D=${PGTMP:-/tmp/pgtest-accept}; PORT=${PGPORT:-54332}; ROOT=$(cd "$(dirname "$0")/../.." && pwd)
M=$ROOT/supabase/migrations
if [ "$(id -u)" = 0 ]; then RUN="su postgres -c"; id postgres >/dev/null 2>&1 || useradd -m postgres; else RUN="bash -c"; fi
rm -rf "$D"; mkdir -p "$D"; chown postgres "$D" 2>/dev/null
$RUN "$PGBIN/initdb -D $D/data -A trust >/dev/null && $PGBIN/pg_ctl -D $D/data -o '-p $PORT -k $D' -l $D/log -w start >/dev/null"
trap '$RUN "$PGBIN/pg_ctl -D $D/data -m immediate stop >/dev/null" 2>&1' EXIT
P() { psql -X -q -h "$D" -p $PORT -U postgres -d postgres -v ON_ERROR_STOP=1 "$@"; }
FAIL=0; ok() { if [ "$2" = "$3" ]; then echo "  ✓ $1"; else echo "  ✗ $1: ждали «$3», получили «$2»"; FAIL=1; fi; }
P <<SQL
create role anon nologin; create role authenticated nologin; create schema auth; create function auth.uid() returns uuid language sql stable as \$\$ select nullif(current_setting('test.uid', true), '')::uuid \$\$;
create table editor_roles(user_id uuid primary key, role text default 'editor');
create function is_editor() returns boolean language sql stable security definer as \$\$ select exists (select 1 from editor_roles where user_id = auth.uid()) \$\$;
create function is_owner() returns boolean language sql stable security definer as \$\$ select exists (select 1 from editor_roles where user_id = auth.uid() and role='owner') \$\$;
create table teams(id uuid primary key default gen_random_uuid(), game_id uuid);
create table game_sessions(id text primary key, game_id uuid, pack_id uuid, round_number int);
create table packs(id uuid primary key, is_private boolean default false);
create table pack_rounds(id uuid primary key, pack_id uuid);
create table pack_questions(id uuid primary key default gen_random_uuid(), round_id uuid, position int, question_text text, media jsonb, answer jsonb, answer_note text, service jsonb default '{}', hidden boolean default false);
create table answers(id uuid primary key default gen_random_uuid(), team_id uuid references teams(id), game_id uuid, question_ref text, round_number int, answer_text text default '', stake numeric, is_correct boolean, unique(team_id, question_ref));
SQL
P -f $M/0018_audit_guards.sql
P -f $M/0021_hide_answer_accept.sql
P <<SQL
create role app nologin; grant usage on schema public, auth to app; grant all on all tables in schema public to app; grant execute on all functions in schema public to app;
insert into packs values ('bbbbbbbb-0000-0000-0000-000000000001', false);
insert into pack_rounds values ('cccccccc-0000-0000-0000-000000000001','bbbbbbbb-0000-0000-0000-000000000001');
insert into pack_questions(round_id,position,question_text,media,answer,answer_note,hidden) values
 ('cccccccc-0000-0000-0000-000000000001',1,'Тема','{"question":[1]}','{"mode":"free_text","correct":"Майкл Джексон","display":"Майкл Джексон","accept":["Michael Jackson","МД"]}','разбор',false);
SQL
PQ() { P -At -c "set role app" -c "$1" | tail -1; }
R=$(PQ "select player_pack_questions('bbbbbbbb-0000-0000-0000-000000000001')")
J() { echo "$R" | python3 -c "import sys,json; q=json.load(sys.stdin)[0]; $1"; }
echo "0021: пакет для телефона"
ok "accept вырезан" "$(J 'print("accept" in q["answer"])')" "False"
ok "correct и display по-прежнему вырезаны" "$(J 'print("correct" in q["answer"] or "display" in q["answer"])')" "False"
ok "режим, тема и звук остались" "$(J 'print(q["answer"]["mode"], q["question_text"], q["media"]["question"])')" "free_text Тема [1]"
ok "идемпотентность: повторный прогон 0021 проходит" "$(P -f $M/0021_hide_answer_accept.sql >/dev/null 2>&1 && echo yes)" "yes"
ok "verify: три строки true" "$(P -At -f $M/0021_hide_answer_accept_verify.sql | grep -c '|t$')" "3"
ok "исходные данные в таблице целы (редактор accept видит)" "$(P -At -c "select answer->'accept'->>0 from pack_questions")" "Michael Jackson"
[ $FAIL = 0 ] && echo "ВСЁ ЗЕЛЁНОЕ" || { echo "ЕСТЬ ПРОВАЛЫ"; exit 1; }
