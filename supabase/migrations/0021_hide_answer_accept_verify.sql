-- Проверка миграции 0021 (запускать ОТДЕЛЬНО, после неё). Только чтение.
select 'функция player_pack_questions есть' as что, exists (select 1 from pg_proc where proname = 'player_pack_questions') as ok
union all select 'функция вырезает accept', coalesce((select pg_get_functiondef(oid) ilike '%- ''accept''%' from pg_proc where proname = 'player_pack_questions' limit 1), false)
union all select 'функция всё ещё вырезает correct (0018 не потеряна)', coalesce((select pg_get_functiondef(oid) ilike '%- ''correct''%' from pg_proc where proname = 'player_pack_questions' limit 1), false);
-- все три строки должны быть true
