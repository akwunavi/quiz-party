-- После 0028. Меняется только приём бланка команды. Оценки ведущего и данные не меняются.
begin;
set local lock_timeout='3s';
do $$ begin
  if to_regprocedure('public.guard_game_pause()') is null or
     to_regprocedure('public.team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean)') is null or
     not exists(select from pg_policies where schemaname='public' and tablename='answers'
                and policyname='answers_editor_only') then raise exception '0028 required'; end if;
end $$;

create or replace function public.team_submit(g uuid,t uuid,k uuid,r int,ref text,reply text,
  points numeric default null, set_points boolean default false)
returns jsonb language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
declare saved public.answers; session_row public.game_sessions; active_round public.pack_rounds;
begin
  perform public.require_device(g,t,k);
  select * into session_row from public.game_sessions where game_id=g and round_number=r;
  if not found or ref is null or reply is null or ref !~ '^q-' then return null; end if;
  if r < 0 then return null; end if;
  -- require_device держит FOR SHARE на сессии до конца транзакции.
  -- Пульт меняет индекс раньше проектора. Нужны оба подтверждения вопроса.
  select * into active_round from public.pack_rounds
    where pack_id=session_row.pack_id order by position offset session_row.round_number limit 1;
  if active_round.mechanic='four_pics' then
    if session_row.phase is distinct from 'question'
      or session_row.question_index is null or session_row.question_index < 0
      or session_row.melody #>> '{rv,qid}' is distinct from substr(ref,3)
      or coalesce(session_row.melody #>> '{rv,phase}','') not in ('1','2','3')
    then return null; end if;
    if ref is distinct from (select 'q-'||q.id from public.pack_questions q
          where q.round_id=active_round.id and q.hidden=false
          order by q.position offset session_row.question_index limit 1)
    then return null; end if;
  elsif ref ~ '^q-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' then
    -- Старый ответ не переносим в другой раунд даже с новым номером.
    if exists(select from public.pack_questions q join public.pack_rounds pr on pr.id=q.round_id
              where q.id=substr(ref,3)::uuid and pr.mechanic='four_pics')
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
