-- 0031. Приём тайного ответа с начала озвучки «Последней темы».
-- Сохраняет права topic_action, блокировку хода, часы паузы и все операции ставок из 0029.
begin;
set local lock_timeout='3s';
do $guard$
begin
  if to_regprocedure('public.save_editor_layout(uuid,uuid,jsonb,jsonb)') is null then
    raise exception '0030 required';
  end if;
  if not exists (
    select from pg_catalog.pg_proc
    where oid=to_regprocedure('public.topic_action(jsonb)')
      and encode(sha256(convert_to(prosrc,'UTF8')),'hex') in (
        'cabfc16f3239c2935e44db0c92c925465291206efd78b33a70eba75e2c0b858d',
        'e0f3988549d35cca60321873269e8f1d855f074bb4bd1692dcba05ffdc022c06'
      )
  ) then raise exception 'Unexpected topic_action definition'; end if;
end $guard$;

create or replace function public.topic_action(p jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare
 g uuid:=(p->>'game')::uuid; r int:=(p->>'round')::int; t uuid:=(p->>'team')::uuid;
 op text:=p->>'op'; k uuid:=(p->>'ticket')::uuid; d jsonb; ph text; q uuid;
 frozen timestamptz; rec public.topic_vault; result jsonb;
begin
 -- Проверка 0024 и базовые проверки установщика требуют ровно {} без параметра.
 if op='check' then
  if p->>'capability'='answersFromRead' then return '{"answersFromRead":true}'::jsonb; end if;
  return '{}'::jsonb;
 end if;
 if op='register' then
  if t is null or k is null or nullif(trim(p->>'name'),'') is null or not exists(select 1 from public.game_sessions where game_id=g)
  then raise exception 'Проверьте комнату и имя команды'; end if;
  insert into public.teams(id,game_id,name,color,icon,last_seen_at)
  values(t,g,trim(p->>'name'),p->>'color',p->>'icon',now()) on conflict(id) do nothing;
  if found then insert into public.topic_devices(team,game,ticket) values(t,g,k);end if;
  if not exists(select 1 from public.topic_devices where team=t and game=g and ticket=k) then raise exception 'Команда уже зарегистрирована';end if;
  return (select to_jsonb(x) from public.teams x where id=t and game_id=g);
 end if;
 select melody->'wagers'->(r::text),paused_at into d,frozen from public.game_sessions
 where game_id=g and round_number=r and phase='question' for update;
 ph:=d->>'phase';
 if d is null or d->>'game' is distinct from g::text
 then raise exception 'Ход изменился. Обновите экран'; end if;
 -- Только отправка с предыдущей фазы на границе озвучки и первого отсчёта.
 -- Сам вопрос дополнительно сверяется с личной записью после проверки билета.
 if d->>'rev' is distinct from p->>'rev' and (
    op='answer' and p->>'sourcePhase'='read' and ph='answer' and d->>'extra' is null
    and jsonb_typeof(p->'qid')='string' and jsonb_typeof(p->'rev')='number'
    and d->'readRev'=p->'rev' and (d->>'rev')::bigint=(p->>'rev')::bigint+1
 ) is not true then raise exception 'Ход изменился. Обновите экран'; end if;
 if op in ('prepare','zero','review') and not coalesce(public.is_editor(),false) then raise exception 'Только ведущий'; end if;
 if op='prepare' and ph='choose' and jsonb_array_length(d->'removed')=9 then
  select value::uuid into strict q from jsonb_array_elements_text(d->'topics') where not (d->'removed' ? value);
  delete from public.topic_vault where game=g and rn=r;
  insert into public.topic_vault(game,rn,team,qid,cap,bid,ticket)
  select g,r,id,q,(p->'caps'->>id::text)::int,case when (p->'caps'->>id::text)::int=0 then 0 end,dev.ticket
  from public.teams left join public.topic_devices dev on dev.team=id and dev.game=g where game_id=g and (d->'order' ? id::text);
  if (select count(*) from public.topic_vault where game=g and rn=r)<>jsonb_array_length(d->'order')
  then raise exception 'Изменился состав команд'; end if;
  return '{}'::jsonb;
 end if;
 if op='status' then
  select jsonb_build_object('legacy',coalesce(jsonb_agg(team) filter(where ticket is null),'[]'),'ready',coalesce(jsonb_agg(team) filter(where bid is not null),'[]'),
   'sent',coalesce(jsonb_agg(team) filter(where reply is not null),'[]')) into result
  from public.topic_vault where game=g and rn=r;
  return result;
 end if;
 if op='review' and ph='checking' and extract(epoch from coalesce(frozen,clock_timestamp()))*1000 >= (d->>'deadline')::bigint then
  select jsonb_build_object('sheet',jsonb_object_agg(team,coalesce(reply,''))) into result
  from public.topic_vault where game=g and rn=r;
  return result;
 end if;
 select * into rec from public.topic_vault where game=g and rn=r and team=t;
 if not found then raise exception 'Команда не входит в раунд'; end if;
 if op='zero' and ph='bid' and rec.bid is null then
  update public.topic_vault set bid=0 where game=g and rn=r and team=t;
  return '{}'::jsonb;
 end if;
 if k is null or rec.ticket is distinct from k then raise exception 'Вернитесь на телефон команды'; end if;
 if op='bid' and ph='bid' and p->>'value' ~ '^[0-9]+$' and rec.cap>0 then
  rec.bid:=(p->>'value')::int;
 elsif op='answer'
  and ((ph='read' and d->>'extra' is null)
    or (ph='answer' and (d->>'extra' is null or d->>'extra'=t::text)
      and extract(epoch from coalesce(frozen,clock_timestamp()))*1000 < (d->>'deadline')::bigint))
  and (not (p ? 'qid') or (p->>'qid'=rec.qid::text and jsonb_array_length(d->'removed')=9
    and (d->'topics' ? rec.qid::text) and not (d->'removed' ? rec.qid::text)))
  and jsonb_typeof(p->'text')='string' and length(trim(p->>'text')) between 1 and 500 then
  rec.reply:=trim(p->>'text');
 elsif op is distinct from 'mine' or ph not in ('bid','read','answer') then
  raise exception 'Приём закрыт или действие недоступно';
 end if;
 update public.topic_vault set ticket=k,bid=rec.bid,reply=rec.reply where game=g and rn=r and team=t;
 return jsonb_build_object('cap',rec.cap,'bid',rec.bid,'reply',rec.reply);
end $$;
commit;
