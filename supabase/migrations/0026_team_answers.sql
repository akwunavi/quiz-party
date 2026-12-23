-- Переходная версия API. Прямой доступ закрывает 0027 после замены клиентов.
begin;
set local lock_timeout='3s';

create table if not exists public.team_transfers (
  team uuid primary key references public.teams(id) on delete cascade,
  game uuid not null, digest bytea unique not null, expires timestamptz not null,
  claimed uuid
);
alter table public.team_transfers enable row level security;
revoke all on public.team_transfers from public,anon,authenticated;

create or replace function public.issue_transfer(g uuid,t uuid) returns text
language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
declare code text:=left(replace(gen_random_uuid()::text,'-',''),12);
begin
  perform 1 from public.game_sessions s join public.teams a on a.game_id=s.game_id
    where s.game_id=g and a.id=t and public.is_editor()
      and (s.created_by=auth.uid() or public.is_owner()) for share of s,a;
  if not found then raise insufficient_privilege using message='Нужен создатель комнаты'; end if;
  insert into public.team_transfers(team,game,digest,expires)
  values(t,g,sha256(convert_to(code,'UTF8')),clock_timestamp()+interval '2 minutes')
  on conflict(team) do update set digest=excluded.digest,expires=excluded.expires,
    game=excluded.game,claimed=null;
  return code;
end $$;

create or replace function public.claim_transfer(g uuid,code text,k uuid) returns jsonb
language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
declare a public.teams; transfer public.team_transfers;
begin
  perform 1 from public.game_sessions where game_id=g for share;
  if not found or k is null then raise insufficient_privilege; end if;
  select * into transfer from public.team_transfers
    where game=g and digest=sha256(convert_to(code,'UTF8')) for update;
  if not found or transfer.expires<=clock_timestamp()
     or (transfer.claimed is not null and transfer.claimed<>k)
  then raise insufficient_privilege using message='Код недействителен'; end if;
  select * into strict a from public.teams where id=transfer.team and game_id=g for share;
  -- Повтор после потери HTTP-ответа разрешён только тому же новому телефону.
  insert into public.topic_devices(team,game,ticket) values(a.id,g,k)
    on conflict(team) do update set ticket=k where topic_devices.game=g;
  if not found then raise insufficient_privilege; end if;
  update public.topic_vault set ticket=k where team=a.id and game=g;
  update public.team_transfers set claimed=k where team=a.id;
  return to_jsonb(a);
end $$;

create or replace function public.require_device(g uuid,t uuid,k uuid) returns void
language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
begin
  perform 1 from public.game_sessions s
    join public.topic_devices d on d.game=s.game_id
    join public.teams a on a.id=d.team and a.game_id=d.game
    where d.game=g and d.team=t and d.ticket=k for share of s,d;
  if not found then raise exception using errcode='QT403',message='Нет подтверждения устройства'; end if;
end $$;

create or replace function public.team_presence(g uuid,t uuid,k uuid) returns void
language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
begin
  perform public.require_device(g,t,k);
  update public.teams set last_seen_at=clock_timestamp() where id=t and game_id=g;
end $$;
revoke all on function public.team_presence(uuid,uuid,uuid) from public;
grant execute on function public.team_presence(uuid,uuid,uuid) to anon,authenticated;

create or replace function public.team_sheet(g uuid,t uuid,k uuid,r int, race boolean default false)
returns jsonb language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
declare counts int[];
begin
  perform public.require_device(g,t,k);
  if race then
    counts:=array(select count(a.id)::int from generate_series(1,5) dog
      left join public.answers a on a.game_id=g and a.round_number=r
       and a.question_ref='q-race-'||r and a.answer_text=dog::text
      group by dog order by dog);
  end if;
  return jsonb_build_object('counts',counts,'rows',coalesce((
    select jsonb_agg(a order by a.id) from public.answers a
    where a.team_id=t and a.game_id=g and a.round_number=r),'[]'::jsonb));
end $$;

create or replace function public.team_submit(g uuid,t uuid,k uuid,r int,ref text,reply text,
  points numeric default null, set_points boolean default false)
returns jsonb language plpgsql security definer set search_path=pg_catalog,pg_temp as $$
declare saved public.answers; session_row public.game_sessions;
begin
  perform public.require_device(g,t,k);
  select * into session_row from public.game_sessions where game_id=g and round_number=r;
  if not found or ref is null or reply is null or ref !~ '^q-' then return null; end if;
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

revoke all on function public.require_device(uuid,uuid,uuid),
 public.issue_transfer(uuid,uuid),public.claim_transfer(uuid,text,uuid),
 public.team_sheet(uuid,uuid,uuid,int,boolean),
 public.team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean) from public,anon,authenticated;
grant execute on function public.issue_transfer(uuid,uuid) to authenticated;
grant execute on function public.claim_transfer(uuid,text,uuid),
 public.team_sheet(uuid,uuid,uuid,int,boolean),
 public.team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean) to anon,authenticated;
notify pgrst,'reload schema';
commit;
