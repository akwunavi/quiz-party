-- Only after 0027. All clients read the same persistent pause marker.
begin;
set local lock_timeout='3s';
do $$ begin
 if not exists(select from pg_policies where schemaname='public' and tablename='answers'
               and policyname='answers_editor_only') then raise exception '0027 required'; end if;
end $$;
alter table public.game_sessions add column if not exists paused_at timestamptz;

alter table public.game_sessions add column if not exists pause_ms bigint not null default 0;

create or replace function public.guard_game_pause() returns trigger
language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
declare g uuid; paused timestamptz; delta bigint; duration interval;
        m jsonb; path text[]; field text; r text;
begin
 if tg_table_name='game_sessions' then
   new.pause_ms := old.pause_ms;
   if old.paused_at is not null then
     if new.paused_at is not null or
       (to_jsonb(new)-array['updated_at','state_rev','paused_at','timer_started_at','melody'])
       is distinct from
       (to_jsonb(old)-array['updated_at','state_rev','paused_at','timer_started_at','melody'])
     then raise exception using errcode='QP001', message='Game paused'; end if;
     -- Derive every deadline from the locked row, including time spent waiting for the write.
     delta := greatest(0,floor(extract(epoch from clock_timestamp()-old.paused_at)*1000)::bigint);
     duration := delta * interval '1 millisecond';
     new.pause_ms := old.pause_ms + delta;
     new.timer_started_at := old.timer_started_at + duration;
     m := old.melody;
     r := old.round_number::text;
     foreach field in array array['deadline','bidOpensAt','rv.startedAt','duel.deadline',
         'race.startedAt','race.preparingAt','maze.cur.deadline','maze.cur.pauseUntil',
         'maze.cur.previewUntil','maze.cur.nextAt'] loop
       path := string_to_array(field,'.');
       if nullif(m#>>path,'') is null then continue; end if;
       if field='bidOpensAt' and (m#>>path)::timestamptz <= old.paused_at then continue; end if;
       m := jsonb_set(m,path,to_jsonb((m#>>path)::timestamptz + duration));
     end loop;
     if (m#>>'{remoteTiming,hold,started}')::timestamptz = old.timer_started_at then
       m := jsonb_set(m,'{remoteTiming,hold,started}',to_jsonb(new.timer_started_at));
     end if;
     if m#>>array['wagers',r,'game'] = old.game_id::text then
       path := array['wagers',r,'deadline'];
       if (m#>>path)::bigint > 0 then m := jsonb_set(m,path,to_jsonb((m#>>path)::bigint+delta)); end if;
     end if;
     if m#>>'{spy,game}' = old.game_id::text and m#>>'{spy,round}' = r then
       foreach field in array array['start','deadline'] loop
         path := array['spy',field];
         if (m#>>path)::bigint > 0 then m := jsonb_set(m,path,to_jsonb((m#>>path)::bigint+delta)); end if;
       end loop;
     end if;
     new.melody := m;
   elsif new.paused_at is not null then
     new.paused_at:=clock_timestamp();
   end if;
   return new;
 end if;
 g:=new.game_id;
 select paused_at,pause_ms into paused,delta from public.game_sessions where game_id=g for share;
 if new.state ? '__pauseMs' then
   if (new.state->>'__pauseMs')::bigint is distinct from delta then
     raise exception using errcode='QP001', message='Stale blitz write';
   end if;
   new.state:=new.state-'__pauseMs';
 end if;
 if paused is not null then raise exception using errcode='QP001', message='Game paused'; end if;
 return new;
end $$;
revoke all on function public.guard_game_pause() from public,anon,authenticated;

create or replace function public.resume_blitz_clock() returns trigger
language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
declare delta bigint:=new.pause_ms-old.pause_ms;
begin
 -- Keep the team's elapsed time and the remaining verdict window unchanged.
 update public.blitz_state set state=jsonb_set(state,'{current}',
     (state->'current') || jsonb_build_object('shownAt',(state#>>'{current,shownAt}')::bigint+delta)
     || case when state#>>'{current,pausedAt}' ~ '^[0-9]{1,15}$'
          then jsonb_build_object('pausedAt',(state#>>'{current,pausedAt}')::bigint+delta)
          else '{}'::jsonb end),updated_at=clock_timestamp()
 where game_id=new.game_id and round_number=new.round_number
   and state#>>'{current,shownAt}' ~ '^[0-9]{1,15}$';
 return new;
end $$;
revoke all on function public.resume_blitz_clock() from public,anon,authenticated;

drop trigger if exists game_pause_guard on public.game_sessions;
create trigger game_pause_guard before update on public.game_sessions
 for each row execute function public.guard_game_pause();
drop trigger if exists game_pause_resume on public.game_sessions;
create trigger game_pause_resume after update on public.game_sessions
 for each row when(old.paused_at is not null and new.paused_at is null)
 execute function public.resume_blitz_clock();
drop trigger if exists game_pause_guard on public.blitz_state;
create trigger game_pause_guard before insert or update on public.blitz_state
 for each row execute function public.guard_game_pause();

-- Preserve 0023 and 0024 validation. Only the time used for cutoffs changes.
create or replace function public.answers_sprint_guard() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  s public.game_sessions%rowtype;
  r public.pack_rounds%rowtype;
  timing jsonb;
  override jsonb;
  seconds integer;
begin
  if new.question_ref !~ '^q-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' then return new; end if;
  select pr.* into r from public.pack_questions q
    join public.pack_rounds pr on pr.id = q.round_id
    where q.id = substr(new.question_ref, 3)::uuid and pr.mechanic = 'sprint';
  if not found or public.is_editor() then return new; end if;
  if exists (select 1 from pg_roles where (rolsuper or rolbypassrls)
    and rolname = case when current_setting('role') = 'none' then session_user::text else current_setting('role') end)
  then return new; end if;

  select * into s from public.game_sessions where game_id = new.game_id and pack_id = r.pack_id for share;
  -- packLoader сортирует по position, а номер в сессии отсчитывается с нуля.
  if not found or s.phase <> 'question' or s.round_number <> new.round_number
     or s.round_number <> (select count(*) from public.pack_rounds where pack_id = r.pack_id and position < r.position)
  then raise exception using errcode = 'QS001', message = 'Спринт закрыт'; end if;
  if s.timer_started_at is null then return new; end if;

  seconds := r.timer_seconds;
  timing := s.melody -> 'remoteTiming';
  if timing ->> 'game' = s.game_id::text then
    -- Сравниваем момент, а не строку часового пояса. Неверный формат
    -- настройки не должен нарушить запись ответа.
    override := timing -> 'rounds' -> (r.id::text);
    if timing #>> '{hold,id}' = r.id::text then
      begin
        if (timing #>> '{hold,started}')::timestamptz = s.timer_started_at then
          override := timing #> '{hold,values}';
        end if;
      exception when data_exception then null;
      end;
    end if;
    if jsonb_typeof(override -> 'timer_seconds') = 'number' and
       override ->> 'timer_seconds' ~ '^[0-9]{1,3}$' then
      if (override ->> 'timer_seconds')::integer between 5 and 600 then
        seconds := (override ->> 'timer_seconds')::integer;
      end if;
    end if;
  end if;
  if coalesce(s.paused_at,statement_timestamp()) >= s.timer_started_at + make_interval(secs => seconds) then
    raise exception using errcode = 'QS001', message = 'Время на ответ истекло';
  end if;
  return new;
end;
$$;
create or replace function public.topic_action(p jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare
 g uuid:=(p->>'game')::uuid; r int:=(p->>'round')::int; t uuid:=(p->>'team')::uuid;
 op text:=p->>'op'; k uuid:=(p->>'ticket')::uuid; d jsonb; ph text; q uuid;
 frozen timestamptz; rec public.topic_vault; result jsonb;
begin
 if op='check' then return '{}'::jsonb;end if;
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
 if d is null or d->>'game' is distinct from g::text or d->>'rev' is distinct from p->>'rev'
 then raise exception 'Ход изменился. Обновите экран'; end if;
 ph:=d->>'phase';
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
 elsif op='answer' and ph='answer' and (d->>'extra' is null or d->>'extra'=t::text)
  and length(trim(p->>'text')) between 1 and 500 and extract(epoch from coalesce(frozen,clock_timestamp()))*1000 < (d->>'deadline')::bigint then
  rec.reply:=trim(p->>'text');
 elsif op is distinct from 'mine' or ph not in ('bid','read','answer') then
  raise exception 'Приём закрыт или действие недоступно';
 end if;
 update public.topic_vault set ticket=k,bid=rec.bid,reply=rec.reply where game=g and rn=r and team=t;
 return jsonb_build_object('cap',rec.cap,'bid',rec.bid,'reply',rec.reply);
end $$;
notify pgrst,'reload schema';
commit;
