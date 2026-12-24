-- Расширяем установленную в 0028 проверку времени, сохраняя триггер и его права.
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
    where q.id = substr(new.question_ref, 3)::uuid and pr.mechanic in ('sprint', 'anagram');
  if not found or public.is_editor() then return new; end if;
  if exists (select 1 from pg_roles where (rolsuper or rolbypassrls)
    and rolname = case when current_setting('role') = 'none' then session_user::text else current_setting('role') end)
  then return new; end if;

  select * into s from public.game_sessions where game_id = new.game_id and pack_id = r.pack_id for share;
  -- packLoader сортирует по position, а номер в сессии отсчитывается с нуля.
  if not found or s.phase <> 'question' or s.round_number <> new.round_number
     or s.round_number <> (select count(*) from public.pack_rounds where pack_id = r.pack_id and position < r.position)
  then raise exception using errcode = 'QS001', message = 'Время на ответ истекло'; end if;
  -- Спринт допускает ответы во время чтения. В Скрэмбле открыт
  -- только текущий видимый вопрос между стартом и раскрытием.
  if r.mechanic = 'anagram' then
    if s.reveal or s.timer_started_at is null or s.question_index is null or s.question_index < 0
       or new.question_ref is distinct from (
         select 'q-' || q.id from public.pack_questions q
          where q.round_id = r.id and not q.hidden
          order by q.position offset greatest(s.question_index, 0) limit 1
       )
    then raise exception using errcode = 'QS001', message = 'Время на ответ истекло'; end if;
  end if;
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
