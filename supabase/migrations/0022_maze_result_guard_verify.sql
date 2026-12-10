-- Проверка миграции 0022 (запускать ОТДЕЛЬНО, после неё). Только чтение.
select 'trigger answers_service_guard на месте' as что, exists (select 1 from pg_trigger where tgname = 'answers_service_guard' and not tgisinternal) as ok
union all select 'функция закрывает q-maze-res-', coalesce((select pg_get_functiondef(oid) ilike '%q-maze-res-%' from pg_proc where proname = 'answers_service_guard' limit 1), false)
union all select 'функция всё ещё закрывает q-blitz (0018 не потеряна)', coalesce((select pg_get_functiondef(oid) ilike '%q-blitz%' from pg_proc where proname = 'answers_service_guard' limit 1), false);
-- все три строки должны быть true
