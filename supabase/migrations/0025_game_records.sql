-- Применять после 0024 до обновления клиента. Старые игры не переписываем.
begin;
set local lock_timeout='3s';

-- Две записи и статус фиксируются вместе. Повтор не меняет дату и последнюю игру.
create or replace function public.record_final(p_room uuid,p_game uuid,p_pack uuid)
returns boolean language plpgsql security invoker set search_path = pg_catalog, public as $$
begin
  if not public.is_editor() then raise exception 'Нужны права редактора'; end if;
  perform 1 from public.game_sessions where id=p_room and game_id=p_game
    and pack_id=p_pack and phase='finale' for update;
  if not found then raise exception 'Игра уже сменилась'; end if;
  insert into public.pack_plays(pack_id,game_id) values(p_pack,p_game)
    on conflict(pack_id,game_id) do nothing;
  if found then
    update public.packs set last_game_id=p_game,status='played' where id=p_pack;
    if not found then raise exception 'Пакет недоступен для записи'; end if;
  end if;
  return exists(select from public.pack_plays where pack_id=p_pack and game_id=p_game);
end $$;

drop policy if exists qr_insert on public.question_ratings;
create policy qr_insert on public.question_ratings for insert with check (public.is_editor());

-- Только устройство, зарегистрировавшее команду через 0024. Без общих прав UPDATE/DELETE.
create or replace function public.team_feedback(p_game uuid,p_team uuid,p_ticket uuid,
  p_round integer,p_ref text,p_rating integer,p_note text)
returns boolean language plpgsql security definer set search_path = pg_catalog, pg_temp as $$
declare note text:=nullif(btrim(p_note),'');
begin
  if p_round is null or p_round<0 or p_ref is null or not exists(
    select from public.topic_devices d join public.teams t on t.id=d.team and t.game_id=d.game
    join public.game_sessions s on s.game_id=d.game
    where d.team=p_team and d.game=p_game and d.ticket=p_ticket
  ) then raise exception 'Нет подтверждения команды'; end if;
  if p_ref='r'||p_round||'-comment' and p_rating is null then
    if note is null then
      delete from public.question_ratings where team_id=p_team and game_id=p_game
        and question_ref=p_ref and round_number=p_round and rating is null;
      return not exists(select from public.question_ratings where team_id=p_team and question_ref=p_ref);
    end if;
  elsif p_ref !~ '^q-[0-9a-fA-F-]{36}$' or p_rating is null or p_rating not between 1 and 10 or p_note is not null then
    raise exception 'Проверьте оценку и вопрос';
  end if;
  insert into public.question_ratings as qr(team_id,game_id,round_number,question_ref,rating,comment,updated_at)
    values(p_team,p_game,p_round,p_ref,p_rating,note,now())
    on conflict(team_id,question_ref) do update set rating=excluded.rating,comment=excluded.comment,updated_at=now()
    where qr.game_id=p_game and qr.round_number=p_round;
  return found;
end $$;

-- Завершающая запись регистрации 0024 синхронизируется с очисткой.
-- После смены игры регистрация старого устройства должна откатиться целиком.
create or replace function public.check_team_game()
returns trigger language plpgsql security invoker set search_path = pg_catalog, pg_temp as $$
begin
  perform 1 from public.game_sessions where game_id=new.game for share;
  if not found then raise exception 'Игра уже сменилась. Подключитесь заново'; end if;
  return new;
end $$;
revoke all on function public.check_team_game() from public,anon,authenticated;
drop trigger if exists check_team_game on public.topic_devices;
create trigger check_team_game before insert on public.topic_devices
  for each row execute function public.check_team_game();

-- Только пустое по результатам лобби. Пакет остаётся выбранным.
create or replace function public.clear_lobby(p_room uuid,p_game uuid,p_teams uuid[])
-- Доступ к закрытым ставкам нужен только для запрета потери данных при каскаде.
returns integer language plpgsql security definer set search_path = pg_catalog, pg_temp as $$
declare removed integer;
begin
  if not public.is_editor() or coalesce(cardinality(p_teams),0)=0 then raise exception 'Уточните состав команд'; end if;
  perform 1 from public.game_sessions where id=p_room and game_id=p_game and phase='lobby' and not (coalesce(melody,'{}') ? 'wagers')
    and (created_by=auth.uid() or public.is_owner()) for update;
  if not found then raise exception 'Проверьте лобби и права ведущего'; end if;
  perform 1 from public.teams where game_id=p_game order by id for update;
  if exists(select from public.game_sessions where game_id=p_game and id<>p_room)
    or exists(select from public.pack_plays where game_id=p_game)
    or exists(select from public.topic_vault where game=p_game or team=any(p_teams))
    or exists(select from public.question_shown where game_id=p_game)
    or exists(select from public.blitz_state where game_id=p_game)
    or exists(select from public.answers where game_id=p_game or team_id=any(p_teams))
    or exists(select from public.question_ratings where team_id=any(p_teams))
    or exists(select from public.teams where game_id=p_game and not(id=any(p_teams)))
  then raise exception 'Игра содержит результаты или состав команд изменился'; end if;
  delete from public.teams where game_id=p_game and id=any(p_teams);
  get diagnostics removed=row_count;
  if removed<>cardinality(p_teams) or exists(select from public.teams where game_id=p_game)
    then raise exception 'Состав команд изменился. Обновите список'; end if;
  update public.game_sessions set game_id=gen_random_uuid(),random_groups='[]',melody='{}'
    where id=p_room and game_id=p_game;
  if not found then raise exception 'Лобби изменилось'; end if;
  return removed;
end $$;

-- Обычная новая игра сохраняет команды и ответы. Не сбрасывать чужие пакеты.
create or replace function public.new_room_game(p_room uuid,p_game uuid,p_rev bigint)
returns boolean language plpgsql security invoker set search_path = pg_catalog, public as $$
declare s public.game_sessions;
begin
  select * into s from public.game_sessions where id=p_room and game_id=p_game and state_rev=p_rev for update;
  if not found then raise exception 'Игра изменилась. Проверьте пульт'; end if;
  if not public.is_editor() then raise exception 'Нужны права редактора'; end if;
  if s.phase='finale' and s.pack_id is not null then
    if not public.record_final(p_room,p_game,s.pack_id) then raise exception 'История не сохранена'; end if;
  end if;
  update public.game_sessions set game_id=gen_random_uuid(),pack_id=null,phase='lobby',
    round_number=0,question_index=0,timer_started_at=null,reveal=false,
    completed_rounds='[]',random_groups='[]',jeopardy_opened='[]',melody='{}' where id=p_room;
  if not found then raise exception 'Комната изменилась'; end if;
  update public.packs set status='ready' where id=s.pack_id and status='active'
    and not exists(select from public.game_sessions where pack_id=s.pack_id);
  return true;
end $$;

revoke all on function public.new_room_game(uuid,uuid,bigint),public.record_final(uuid,uuid,uuid),public.clear_lobby(uuid,uuid,uuid[]),
  public.team_feedback(uuid,uuid,uuid,integer,text,integer,text) from public,anon,authenticated;
grant execute on function public.new_room_game(uuid,uuid,bigint),public.record_final(uuid,uuid,uuid),public.clear_lobby(uuid,uuid,uuid[]) to authenticated;
grant execute on function public.team_feedback(uuid,uuid,uuid,integer,text,integer,text) to anon,authenticated;
commit;
