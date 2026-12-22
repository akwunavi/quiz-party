-- Только проверка структуры. Не читает записи игр или ставки.
select
 to_regprocedure('public.topic_action(jsonb)') is not null as rpc,
 has_function_privilege('anon','public.topic_action(jsonb)','EXECUTE') as player_rpc,
 not has_table_privilege('anon','public.topic_vault','SELECT') and
 not has_table_privilege('authenticated','public.topic_vault','SELECT') as vault_private,
 not has_table_privilege('anon','public.topic_devices','SELECT') and
 not has_table_privilege('authenticated','public.topic_devices','SELECT') as devices_private,
 exists(select from pg_trigger where tgrelid='public.game_sessions'::regclass
   and tgname='topic_transition' and tgenabled='O') as finale,
 exists(select from pg_trigger where tgrelid='public.answers'::regclass
   and tgname='topic_protect_reply' and tgenabled='O') as protected_replies,
 public.topic_action('{"op":"check"}')='{}'::jsonb as ready;
