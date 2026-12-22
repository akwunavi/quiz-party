-- Только чтение. Ожидается true.
select exists (select 1 from pg_trigger where tgrelid = 'public.answers'::regclass
  and tgname = 'answers_sprint_guard' and not tgisinternal and tgenabled in ('O','A')
  and tgfoid = 'public.answers_sprint_guard()'::regprocedure) as ok;
