select has_function_privilege('authenticated','public.new_room_game(uuid,uuid,bigint)','execute') and not has_function_privilege('anon','public.new_room_game(uuid,uuid,bigint)','execute') as reset,
  has_function_privilege('authenticated','public.record_final(uuid,uuid,uuid)','execute')
  and not has_function_privilege('anon','public.record_final(uuid,uuid,uuid)','execute') as history,
  has_function_privilege('authenticated','public.clear_lobby(uuid,uuid,uuid[])','execute')
  and not has_function_privilege('anon','public.clear_lobby(uuid,uuid,uuid[])','execute') as cleanup,
  has_function_privilege('anon','public.team_feedback(uuid,uuid,uuid,integer,text,integer,text)','execute')
  and has_function_privilege('authenticated','public.team_feedback(uuid,uuid,uuid,integer,text,integer,text)','execute') as feedback;
select exists(select from pg_trigger where tgrelid='public.topic_devices'::regclass
  and tgname='check_team_game' and tgenabled='O') as registration;
