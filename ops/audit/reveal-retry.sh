#!/bin/bash
# Только из replay.sh, в копии одноразового кластера.
set -euo pipefail
: "${PGHOST:?}"
sql() { psql -XqAt -v ON_ERROR_STOP=1 "$@"; }
[[ $PGHOST == /* && $(sql -c 'show data_directory') == "$PGHOST/db" ]]
createdb -T postgres reveal_retry
export PGDATABASE=reveal_retry
sql <<'SQL'
insert into packs(name) values('Тест повтора') returning id as p \gset
insert into pack_rounds(pack_id,position,mechanic) values(:'p',1,'four_pics') returning id as r \gset
insert into pack_questions(round_id,position) values(:'r',1) returning id as q \gset
insert into game_sessions(pack_id,phase,melody) values(:'p','question',
 jsonb_build_object('rv',jsonb_build_object('qid',:'q','phase',2))) returning game_id as g \gset
create table retry_sample as select i,gen_random_uuid() t,gen_random_uuid() k,:'g'::uuid g,
 'q-'||:'q' ref from generate_series(1,5) i;
grant select on retry_sample to anon;
set role anon;
select count(topic_action(jsonb_build_object('op','register','ticket',k,'game',g,'team',t,
 'name','Повтор '||i,'color','red'))) from retry_sample;
SQL
pids=()
for i in {1..5}; do
  for copy in 1 2 3; do
    sql -v i="$i" > "$PGHOST/retry-$i-$copy" <<'SQL' &
set role anon;
select team_submit(g,t,k,0,ref,'Морковь',1,true)->>'id' from retry_sample where i=:i;
SQL
    pids+=("$!")
  done
done
for pid in "${pids[@]}"; do wait "$pid"; done
for i in {1..5}; do
  [[ $(sort -u "$PGHOST"/retry-"$i"-* | wc -l) == 1 ]]
  grep -Eq '^[0-9a-f-]{36}$' "$PGHOST/retry-$i-1"
done
[[ $(sql -c 'select count(*) from answers a join retry_sample s on a.team_id=s.t and a.game_id=s.g and a.question_ref=s.ref where a.stake=2') == 5 ]]
echo 'REVEAL 15 requests, 5 answers OK'
