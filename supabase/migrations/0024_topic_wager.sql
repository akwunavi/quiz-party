-- «Последняя тема». Применяется отдельно от 0023. Ставки в целых десятых.
begin;
create or replace function public.player_pack_questions(p_pack_id uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(
    (case when r.mechanic='wager' then to_jsonb(q)||jsonb_build_object('question_text','','media','{}'::jsonb) else to_jsonb(q) end)
      || jsonb_build_object(
           'answer', (q.answer - 'correct' - 'display' - 'correct_choice' - 'correct_order' - 'correct_pairs' - 'accept'),
           'media', case when r.mechanic='wager' then '{}'::jsonb else q.media - 'answer' end,
           'answer_note', null)
    order by q.position), '[]'::jsonb)
  from pack_questions q
  join pack_rounds r on r.id = q.round_id
  join packs p on p.id = r.pack_id
  where r.pack_id = p_pack_id
    and q.hidden = false
    and (not p.is_private or p.id in (select pack_id from game_sessions where pack_id is not null));
$$;

create table if not exists public.topic_devices(
 team uuid primary key references public.teams(id) on delete cascade, game uuid not null, ticket uuid not null
);
alter table public.topic_devices enable row level security;
revoke all on public.topic_devices from public,anon,authenticated;

create table if not exists public.topic_vault(
 game uuid not null, rn int not null, team uuid not null references public.teams(id) on delete cascade,
 qid uuid not null, cap int not null check(cap>=0), bid int check(bid between 0 and cap),
 ticket uuid, reply text, primary key(game,rn,team)
);
alter table public.topic_vault enable row level security;
revoke all on public.topic_vault from public,anon,authenticated;

create or replace function public.topic_action(p jsonb) returns jsonb
language plpgsql security definer set search_path = public, pg_temp as $$
declare
 g uuid:=(p->>'game')::uuid; r int:=(p->>'round')::int; t uuid:=(p->>'team')::uuid;
 op text:=p->>'op'; k uuid:=(p->>'ticket')::uuid; d jsonb; ph text; q uuid;
 rec public.topic_vault; result jsonb;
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
 select melody->'wagers'->(r::text) into d from public.game_sessions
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
 if op='review' and ph='checking' and extract(epoch from clock_timestamp())*1000 >= (d->>'deadline')::bigint then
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
  and length(trim(p->>'text')) between 1 and 500 and extract(epoch from clock_timestamp())*1000 < (d->>'deadline')::bigint then
  rec.reply:=trim(p->>'text');
 elsif op is distinct from 'mine' or ph not in ('bid','read','answer') then
  raise exception 'Приём закрыт или действие недоступно';
 end if;
 update public.topic_vault set ticket=k,bid=rec.bid,reply=rec.reply where game=g and rn=r and team=t;
 return jsonb_build_object('cap',rec.cap,'bid',rec.bid,'reply',rec.reply);
end $$;
revoke all on function public.topic_action(jsonb) from public;
grant execute on function public.topic_action(jsonb) to anon,authenticated;

-- После приёма только редактор вправе заносить и исправлять оценку.
create or replace function public.topic_protect_reply() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
begin
 if coalesce(public.is_editor(),false) then return new; end if;
 if exists(select 1 from public.topic_vault v where
  (v.team=new.team_id and new.question_ref='q-'||v.qid)
  or (tg_op='UPDATE' and v.team=old.team_id and old.question_ref='q-'||v.qid))
 then raise exception 'Ответы этого раунда принимаются через пульт игры';end if;
 return new;
end $$;
drop trigger if exists topic_protect_reply on public.answers;
create trigger topic_protect_reply before insert or update on public.answers
 for each row execute function public.topic_protect_reply();

create or replace function public.topic_transition() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare d jsonb:=new.melody->'wagers'->(new.round_number::text);
begin
 if new.phase='question' and d->>'game'=new.game_id::text and d->>'phase'='read'
 and (select count(*) from public.topic_vault where game=new.game_id and rn=new.round_number and bid is not null)
 <> jsonb_array_length(d->'order') then raise exception 'Нужны ставки всех команд'; end if;
 if new.phase='finale' and old.phase is distinct from 'finale' then
  if exists(select 1 from jsonb_each(new.melody->'wagers') w
   where w.value->>'game'=new.game_id::text and w.value->>'phase' not in ('choose','closed'))
   then raise exception 'Завершите тайные ставки и проверку ответов'; end if;
  insert into public.answers(team_id,game_id,round_number,question_ref,answer_text,stake)
   select v.team,v.game,v.rn,'q-paper-wager-'||v.rn,'Последняя тема',
    case when a.is_correct then v.bid/10.0 else -v.bid/10.0 end
   from public.topic_vault v join public.answers a on a.game_id=v.game and a.team_id=v.team
    and a.round_number=v.rn and a.question_ref='q-'||v.qid
   where v.game=new.game_id and new.melody->'wagers'->(v.rn::text)->>'phase'='closed'
   on conflict(team_id,question_ref) do update set stake=excluded.stake,game_id=excluded.game_id,updated_at=now();
 end if;
 return new;
end $$;
drop trigger if exists topic_transition on public.game_sessions;
create trigger topic_transition after update on public.game_sessions for each row
when (new.melody ? 'wagers') execute function public.topic_transition();
commit;
