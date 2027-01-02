#!/bin/bash
# Только временный кластер с Unix socket и новым каталогом данных.
set -euo pipefail
export LC_ALL=C PGUSER=postgres PGDATABASE=postgres
unset PGHOSTADDR PGSERVICE PGSERVICEFILE PGOPTIONS PGPASSWORD PGPORT
python3 -B ops/audit/check_migrations.py
lab=$(mktemp -d)
export PGHOST=$lab
initdb -D "$lab/db" -U postgres --no-locale -E UTF8 -A trust > "$lab/init.log"
pg_ctl -D "$lab/db" -l "$lab/server.log" -o "-c listen_addresses='' -k $lab -c jit=off" -w start
trap 'pg_ctl -D "$lab/db" -m fast -w stop' EXIT
export PGOPTIONS='-c client_min_messages=warning'
sql() { psql -X -v ON_ERROR_STOP=1 -qAt "$@"; }
sql -f ops/audit/bootstrap.sql
for f in supabase/migrations/*.sql; do
  [[ $f == */002[6789]_* || $f == */003[01]_* ]] && continue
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
python3 -B ops/release28/build.py >/dev/null
python3 -B ops/release28/test_release.py
python3 -B ops/release29/test_release.py
if [[ ${QUIZ_PACKAGE_LAB:-} == 1 ]]; then
  python3 -B ops/packages/test_stage.py
fi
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
  for f in supabase/migrations/002[678]_*.sql; do
    sql -d "$db" -f "$f"
    if [[ $db == postgres && $f == */0027_* ]]; then
      if sql -d "$db" -f supabase/migrations/0029_game_pause.sql >"$lab/skipped-0028" 2>&1; then
        echo '0029 accepted without 0028' >&2
        exit 1
      fi
      grep -q 'team_submit.*0028' "$lab/skipped-0028"
    fi
  done
  sql -d "$db" -f ops/audit/access.sql
  sql -d "$db" -f ops/audit/melody.sql
  sql -d "$db" -f ops/audit/compare.sql > "$lab/access-$db"
  diff -u "$lab/access-postgres" "$lab/access-$db"
done
# Проверяем паузу после 0028 и повторяем все проверки доступа команд.
for db in postgres legacy restored; do
  sql -d "$db" -f supabase/migrations/0029_game_pause.sql
  sql -d "$db" -f ops/audit/pause.sql
  sql -d "$db" -f ops/audit/access.sql
  sql -d "$db" -f ops/audit/melody.sql
  sql -d "$db" -f ops/audit/compare.sql > "$lab/pause-$db"
  diff -u ops/release29/reference-0029.txt "$lab/pause-$db"
done
sql -f supabase/migrations/0029_game_pause.sql
sql -f ops/audit/compare.sql > "$lab/pause-repeat"
diff -u "$lab/pause-postgres" "$lab/pause-repeat"

if sql -f supabase/migrations/0031_topic_answers.sql >"$lab/skipped-0030" 2>&1; then
  echo '0031 accepted without 0030' >&2
  exit 1
fi
grep -q '0030 required' "$lab/skipped-0030"

# Только завершённая игра из legacy.sql. Служебная строка не является ответом на вопрос.
sql -d legacy -f ops/release31/after-game.sql > "$lab/after-game"
grep -Eq '^[0-9-]+ [0-9:]+\|1\|0\|1\|0\|0\|0\|0\|0\|0\|$' "$lab/after-game"
echo 'AFTER GAME 0029 READ ONLY VERIFIED'
sha256sum ops/release31/after-game.sql

# Редактор после 0029, чистая установка, обновление и восстановление.
sha256sum supabase/migrations/0030_editor_integrity.sql
for db in postgres legacy restored; do
  sql -d "$db" -f supabase/migrations/0030_editor_integrity.sql
  sql -d "$db" -f ops/audit/compare.sql > "$lab/editor-$db"
  diff -u "$lab/editor-postgres" "$lab/editor-$db"
done
echo BEGIN_REF30
cat "$lab/editor-postgres"
echo END_REF30
sha256sum "$lab/editor-postgres"
sql -f ops/audit/editor-save.sql
sql -f ops/audit/editor-actions.sql
sql -f ops/audit/move-editor-rounds-test.sql
python3 -B ops/audit/editor-concurrent.py
sql -f supabase/migrations/0030_editor_integrity.sql
sql -f ops/audit/compare.sql > "$lab/editor-repeat"
diff -u "$lab/editor-postgres" "$lab/editor-repeat"
python3 -B ops/release30/test_release.py
echo 'EDITOR SAVES SWAPS TRANSFERS VERIFIED'

# Отдельная проверка после установщика 0030. Его эталон и пакет остаются прежними.
for db in postgres legacy restored; do
  sql -d "$db" -c "select public.topic_action('{\"op\":\"check\",\"capability\":\"answersFromRead\"}')" | grep -Fxq '{}'
  sql -d "$db" -f supabase/migrations/0031_topic_answers.sql
  sql -d "$db" -f supabase/migrations/0024_topic_wager_verify.sql > "$lab/topic-verify-$db"
  grep -Fxq 't|t|t|t|t|t|t' "$lab/topic-verify-$db"
  sql -d "$db" -f ops/audit/topic.sql
  sql -d "$db" -f ops/audit/pause.sql
  sql -d "$db" -f ops/audit/access.sql
  sql -d "$db" -f ops/audit/compare.sql > "$lab/topic-$db"
  diff -u "$lab/topic-postgres" "$lab/topic-$db"
done
sql -f supabase/migrations/0031_topic_answers.sql
sql -f ops/audit/topic.sql
sql -f ops/audit/compare.sql > "$lab/topic-repeat"
diff -u "$lab/topic-postgres" "$lab/topic-repeat"
echo BEGIN_REF31
cat "$lab/topic-postgres"
echo END_REF31
sha256sum "$lab/topic-postgres"
sha256sum supabase/migrations/0031_topic_answers.sql
python3 -B ops/release31/test_release.py
