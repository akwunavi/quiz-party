-- Проверка миграции 0020 (отдельным запуском ПОСЛЕ неё; только чтение).
-- Ожидание: name_unique_gone = true; game_idx = true.
select
  not exists (select 1 from pg_constraint c join pg_class t on t.oid = c.conrelid
              where t.relname = 'teams' and c.contype = 'u'
                and (select array_agg(a.attname::text) from pg_attribute a
                     where a.attrelid = t.oid and a.attnum = any(c.conkey)) = array['name']) as name_unique_gone,
  exists (select 1 from pg_indexes where tablename = 'teams' and indexname = 'teams_game_id_idx') as game_idx;
