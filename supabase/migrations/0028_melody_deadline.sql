-- После 0027. Меняется только приём командных ответов через team_submit.
-- Для отката восстановить определение team_submit из 0026, сохранив права.
begin;
set local lock_timeout='3s';
do $guard$
begin
  if to_regprocedure('public.team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean)') is null
    or exists (
      select from (values ('answers','answers_editor_only','ALL'), ('teams','teams_editor_update','UPDATE')) as t(tab,pol,cmd)
      where not exists (
        select from pg_catalog.pg_policies p
        join pg_catalog.pg_class c on c.oid = to_regclass('public.' || t.tab)
        where p.schemaname='public' and p.tablename=t.tab and c.relrowsecurity
          and p.policyname=t.pol and p.permissive='RESTRICTIVE'
          and p.cmd=t.cmd and p.roles @> array['anon','authenticated']::name[]
      )
    )
  then raise exception 'Сначала установите 0026 и 0027'; end if;
end $guard$;
create or replace function public.team_submit(g uuid,t uuid,k uuid,r int,ref text,reply text,
  points numeric default null, set_points boolean default false)
returns jsonb language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
declare saved public.answers; session_row public.game_sessions; m jsonb;
begin
  perform public.require_device(g,t,k);
  select * into session_row from public.game_sessions where game_id=g and round_number=r for share;
  if not found or ref is null or reply is null or ref !~ '^q-' then return null; end if;
  if ref like 'q-mel-%' and ref not like '%-bid' then
    m := session_row.melody;
    if session_row.phase is distinct from 'question'
      or ref is distinct from ('q-mel-' || (m->>'key'))
      or (m->'order'->>coalesce((m->>'turn')::int,0)) is distinct from t::text
      or m->>'answerClosed' = 'true'
      or coalesce(m->>'stage','') not in ('snippet','answering','passed')
    then return null; end if;
    -- Первый отрывок и полное прослушивание второй команды предшествуют таймеру.
    if (m->>'stage' = 'answering' or (m->>'stage' = 'passed' and m->>'deadline' is not null))
      and (m->>'deadline' is null or clock_timestamp() >= (m->>'deadline')::timestamptz)
    then return null; end if;
  end if;
  -- Не перезаписывать ставку при правке только текста. Остальные ограничения
  -- на вердикт, время, фазы и служебные строки сохраняют триггеры 0012–0024.
  insert into public.answers as a(game_id,team_id,round_number,question_ref,answer_text,stake)
    values(g,t,r,ref,reply,case when set_points then points end)
    on conflict(team_id,question_ref) do update set answer_text=excluded.answer_text,
      stake=case when set_points then excluded.stake else a.stake end,updated_at=clock_timestamp()
    where a.game_id=g and a.round_number=r
    returning * into saved;
  if not found then return null; end if;
  return to_jsonb(saved);
end $$;
commit;
