#!/bin/bash
# Только временный кластер с Unix socket и новым каталогом данных.
set -euo pipefail
export LC_ALL=C PGUSER=postgres PGDATABASE=postgres
unset PGHOSTADDR PGSERVICE PGSERVICEFILE PGOPTIONS PGPASSWORD PGPORT
python3 -B ops/audit/check_migrations.py
python3 -B ops/media/test_snapshot.py -v
bash ops/media/rehearse.sh
lab=$(mktemp -d)
export PGHOST=$lab
initdb -D "$lab/db" -U postgres --no-locale -E UTF8 -A trust > "$lab/init.log"
pg_ctl -D "$lab/db" -l "$lab/server.log" -o "-c listen_addresses='' -k $lab -c jit=off" -w start
trap 'pg_ctl -D "$lab/db" -m fast -w stop' EXIT
export PGOPTIONS='-c client_min_messages=warning'
sql() { psql -X -v ON_ERROR_STOP=1 -qAt "$@"; }
sql -f ops/audit/bootstrap.sql
for f in supabase/migrations/*.sql; do
  [[ $f == */0026_* || $f == */0027_* || $f == */0028_* || $f == */0029_* || $f == */0030_* ]] && continue
  [[ $f == *_verify.sql ]] && continue
  echo ">>> $f"
  sql -f "$f" > "$lab/${f##*/}.log"
  if [[ $f == */0008_* ]]; then
    createdb -T postgres legacy
    sql -d legacy -f ops/audit/legacy.sql
  elif [[ $f > supabase/migrations/0008_ && $f < supabase/migrations/0022_ ]]; then
    sql -d legacy -f "$f"
    if [[ $f == */0010_* ]]; then
      sql -d legacy -c "update packs set last_game_id=(select game_id from teams)"
    fi
  fi
  createdb -T postgres repeat_one
  if sql -d repeat_one -f "$f" > "$lab/repeat" 2>&1; then
    echo "repeat OK"
  else
    echo "repeat FAILED $(head -1 "$lab/repeat")"
  fi
  dropdb -h "$lab" repeat_one
done
for f in supabase/migrations/*verify.sql; do
  echo ">>> $f"
  sql -f "$f" | tee "$lab/check"
  if grep -Eq '(^|[|])f([|]|$)' "$lab/check"; then exit 1; fi
done
sql -f ops/audit/compare.sql | tee "$lab/initial"
diff -u ops/audit/reference-0025.txt "$lab/initial"
python3 -B ops/audit/upgrade.py | sql -d legacy
python3 -B ops/release25/test_release.py
python3 -B ops/release27/test_release.py
python3 -B ops/release28/test_release.py
python3 -B ops/packages/test_stage.py
sql -d legacy -f ops/audit/compare.sql > "$lab/upgrade"
diff -u "$lab/initial" "$lab/upgrade"
sql -d legacy -c "select 'upgrade',1/((count(*)=1 and bool_and(a.accepted_at=a.updated_at and a.answer_text='fixture'))::int) from answers a join pack_plays h using(game_id)"
sql -c "select tablename,cmd,roles,qual,with_check from pg_policies where schemaname='public' and tablename in ('game_sessions','answers','teams','question_ratings','pack_questions','pack_plays','blitz_state','question_shown') order by 1,2" > "$lab/policies"
cat "$lab/policies"
sql -f ops/audit/records.sql
sql -f ops/audit/scenarios.sql
sql -f ops/audit/data.sql > "$lab/data"
pg_dump -Fc -f "$lab/fixture.dump" postgres
createdb -T template0 restored
pg_restore --exit-on-error --single-transaction -d restored "$lab/fixture.dump"
sql -d restored -f ops/audit/compare.sql > "$lab/after"
sql -d restored -f ops/audit/data.sql > "$lab/data-after"
diff -u "$lab/initial" "$lab/after"
diff -u "$lab/data" "$lab/data-after"
echo "RESTORED $(wc -l < "$lab/data") table fingerprints match"
sql -d restored -f ops/audit/metrics.sql
sql -d restored -f ops/audit/records.sql
# Сохраняем эталон 0025 для уже выпущенного автоматического установщика.
for db in postgres legacy restored; do
  for f in supabase/migrations/002[67]_*.sql; do
    sql -d "$db" -f "$f"
  done
  sql -d "$db" -f ops/audit/access.sql
  sql -d "$db" -f ops/audit/compare.sql > "$lab/access-$db"
  diff -u "$lab/access-postgres" "$lab/access-$db"
done
for db in postgres legacy restored; do
  sql -d "$db" -f supabase/migrations/0028_game_pause.sql
  sql -d "$db" -f ops/audit/pause.sql
  sql -d "$db" -f ops/audit/access.sql
  sql -d "$db" -f ops/audit/compare.sql > "$lab/pause-$db"
  diff -u ops/release28/reference-0028.txt "$lab/pause-$db"
  diff -u "$lab/pause-postgres" "$lab/pause-$db"
done

for db in postgres legacy restored; do
  sql -d "$db" -f supabase/migrations/0029_reveal_question.sql
  sql -d "$db" -f ops/audit/reveal.sql
  sql -d "$db" -f ops/audit/access.sql
  sql -d "$db" -f ops/audit/pause.sql
  sql -d "$db" -f ops/audit/compare.sql > "$lab/reveal-$db"
  diff -u "$lab/reveal-postgres" "$lab/reveal-$db"
done
bash ops/audit/reveal-retry.sh

for db in postgres legacy restored; do
  sql -d "$db" -f supabase/migrations/0030_anagram_deadline.sql
  sql -d "$db" -f ops/audit/anagram.sql
  sql -d "$db" -f ops/audit/reveal.sql
  sql -d "$db" -f ops/audit/pause.sql
  sql -d "$db" -f ops/audit/access.sql
  sql -d "$db" -f ops/audit/compare.sql > "$lab/anagram-$db"
  diff -u "$lab/anagram-postgres" "$lab/anagram-$db"
done
