-- 0030. Редактор после 0029. Только RPC, без изменения содержимого пакетов.
begin;
do $check$
begin
  if to_regprocedure('public.guard_game_pause()') is null then
    raise exception '0029 required';
  end if;
end $check$;

-- Обычная форма редактора. Положение, показ в игре и ручная компоновка
-- изменяются отдельно. На повтор после потери подтверждения отвечаем без записи.
create or replace function public.save_editor_question(
  p_pack_id uuid, p_round_id uuid, p_question_id uuid,
  p_expected jsonb, p_draft jsonb
) returns text
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  q public.pack_questions%rowtype;
  current_fields jsonb;
  next_service jsonb;
begin
  perform 1 from public.pack_rounds where id=p_round_id and pack_id=p_pack_id for share;
  if not found then return 'conflict'; end if;
  select * into q from public.pack_questions
    where id=p_question_id and round_id=p_round_id for update;
  if not found then return 'conflict'; end if;

  current_fields := jsonb_build_object(
    'question_text', q.question_text, 'answer', q.answer, 'media', q.media,
    'answer_note', q.answer_note, 'service', q.service - 'layout',
    'is_final_question', q.is_final_question, 'status', q.status, 'hidden', q.hidden
  );
  if current_fields = p_draft then return 'unchanged'; end if;
  if current_fields is distinct from p_expected then return 'conflict'; end if;
  if jsonb_typeof(p_draft->'question_text') is distinct from 'string'
    or jsonb_typeof(p_draft->'answer') is distinct from 'object'
    or jsonb_typeof(p_draft->'media') is distinct from 'object'
    or jsonb_typeof(p_draft->'service') is distinct from 'object'
    or coalesce(jsonb_typeof(p_draft->'answer_note'), '') not in ('string', 'null')
    or jsonb_typeof(p_draft->'is_final_question') is distinct from 'boolean'
    or coalesce(p_draft->>'status', '') not in ('draft','ready')
    or (p_draft->'hidden') is distinct from to_jsonb(q.hidden) then
    raise exception 'Invalid question fields' using errcode = '22023';
  end if;

  next_service := (p_draft->'service') - 'layout';
  if q.service ? 'layout' then
    next_service := jsonb_set(next_service, '{layout}', q.service->'layout');
  end if;
  update public.pack_questions set
    question_text = p_draft->>'question_text', media = p_draft->'media',
    answer = p_draft->'answer', answer_note = p_draft->>'answer_note',
    service = next_service, is_final_question = (p_draft->>'is_final_question')::boolean,
    status = p_draft->>'status'
  where id = p_question_id and round_id = p_round_id;
  if not found then return 'conflict'; end if;
  return 'saved';
end;
$$;
revoke all on function public.save_editor_question(uuid, uuid, uuid, jsonb, jsonb) from public, anon;
grant execute on function public.save_editor_question(uuid, uuid, uuid, jsonb, jsonb) to authenticated;

-- Блокируем обе строки в порядке UUID. Уникальность пары родитель/позиция
-- действует и внутри транзакции. Временный номер не виден другим клиентам.
create or replace function public.swap_editor_positions(
  p_kind text, p_parent_id uuid, p_first uuid, p_second uuid,
  p_first_position integer, p_second_position integer
) returns text
language plpgsql security invoker
set search_path = pg_catalog, public
as $$
declare
  a integer;
  b integer;
  temp_position integer := -1;
  locked integer;
begin
  if p_first is null or p_second is null or p_first = p_second or p_parent_id is null
     or p_first_position is null or p_second_position is null or p_first_position = p_second_position then
    return 'conflict';
  end if;
  if p_kind = 'round' then
    perform id from public.pack_rounds where pack_id=p_parent_id and id in (p_first,p_second) order by id for update;
    get diagnostics locked = row_count;
    if locked <> 2 then return 'conflict'; end if;
    select max(position) filter (where id=p_first), max(position) filter (where id=p_second)
      into a,b from public.pack_rounds where pack_id=p_parent_id and id in (p_first,p_second);
  elsif p_kind = 'question' then
    perform id from public.pack_questions where round_id=p_parent_id and id in (p_first,p_second) order by id for update;
    get diagnostics locked = row_count;
    if locked <> 2 then return 'conflict'; end if;
    select max(position) filter (where id=p_first), max(position) filter (where id=p_second)
      into a,b from public.pack_questions where round_id=p_parent_id and id in (p_first,p_second);
  else
    return 'conflict';
  end if;

  if a = p_second_position and b = p_first_position then return 'unchanged'; end if;
  if a is distinct from p_first_position or b is distinct from p_second_position then return 'conflict'; end if;
  -- Отрицательный номер мог остаться после сбоя в старом клиенте.
  if p_kind = 'round' then
    while exists(select from public.pack_rounds where pack_id=p_parent_id and position=temp_position) loop
      temp_position := temp_position - 1;
    end loop;
    update public.pack_rounds set position=temp_position where id=p_first and pack_id=p_parent_id and position=a;
    if not found then return 'conflict'; end if;
    update public.pack_rounds set position=a where id=p_second and pack_id=p_parent_id and position=b;
    if not found then raise exception 'Stale second round'; end if;
    update public.pack_rounds set position=b where id=p_first and pack_id=p_parent_id and position=temp_position;
  else
    while exists(select from public.pack_questions where round_id=p_parent_id and position=temp_position) loop
      temp_position := temp_position - 1;
    end loop;
    update public.pack_questions set position=temp_position where id=p_first and round_id=p_parent_id and position=a;
    if not found then return 'conflict'; end if;
    update public.pack_questions set position=a where id=p_second and round_id=p_parent_id and position=b;
    if not found then raise exception 'Stale second question'; end if;
    update public.pack_questions set position=b where id=p_first and round_id=p_parent_id and position=temp_position;
  end if;
  if not found then raise exception 'Stale first position'; end if;
  return 'saved';
end;
$$;
revoke all on function public.swap_editor_positions(text,uuid,uuid,uuid,integer,integer) from public, anon;
grant execute on function public.swap_editor_positions(text,uuid,uuid,uuid,integer,integer) to authenticated;

-- Один жест перетаскивания. Сравниваем и идентификаторы, и реальные
-- позиции (после удаления раунда в нумерации возможны пропуски).
create or replace function public.move_editor_items(
  p_kind text, p_parent_id uuid, p_ids uuid[], p_positions integer[], p_from integer, p_to integer
) returns text
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  n integer := cardinality(p_ids);
  step integer := case when p_from < p_to then 1 else -1 end;
  i integer;
  pack uuid;
  actual_ids uuid[];
  actual_positions integer[];
  target_ids uuid[];
begin
  if p_kind is null or p_kind not in ('round','question')
    or n is null or n = 0 or cardinality(p_positions) is distinct from n
    or array_ndims(p_ids) <> 1 or array_ndims(p_positions) <> 1
    or array_lower(p_ids, 1) <> 1 or array_lower(p_positions, 1) <> 1
    or p_from is null or p_to is null
    or p_from < 0 or p_to < 0 or p_from >= n or p_to >= n
  then return 'conflict'; end if;

  -- Тот же порядок блокировок, что при одном обмене. Блокировка родителя
  -- также не пропускает вставку нового раунда по внешнему ключу.
  if p_kind = 'round' then
    pack := p_parent_id;
  else
    select pack_id into pack from public.pack_rounds where id = p_parent_id;
  end if;
  perform 1 from public.packs where id = pack for update;
  if not found then return 'conflict'; end if;
  if p_kind = 'round' then
    select array_agg(r.id order by r.position), array_agg(r.position order by r.position)
    into actual_ids, actual_positions
    from (select id, position from public.pack_rounds
          where pack_id = p_parent_id order by id for update) r;
  else
    perform 1 from public.pack_rounds where id = p_parent_id and pack_id = pack for update;
    if not found then return 'conflict'; end if;
    -- Дуэль и лабиринт передают только видимые треки. Не меняем позиции
    -- скрытых, но на время операции защищаем и их от смены видимости.
    select array_agg(q.id order by q.position) filter (where not q.hidden),
           array_agg(q.position order by q.position) filter (where not q.hidden)
    into actual_ids, actual_positions
    from (select id, position, hidden from public.pack_questions
          where round_id = p_parent_id order by id for update) q;
  end if;
  if actual_positions is distinct from p_positions then return 'conflict'; end if;

  -- API принимает индексы с нуля, массивы PostgreSQL начинаются с единицы.
  target_ids := p_ids;
  i := p_from + 1;
  while i <> p_to + 1 loop
    target_ids[i] := p_ids[i + step];
    i := i + step;
  end loop;
  target_ids[i] := p_ids[p_from + 1];
  if actual_ids = target_ids then return 'unchanged'; end if;
  if actual_ids is distinct from p_ids then return 'conflict'; end if;

  -- Вложенная транзакция нужна и для отказа, возвращённого текстом:
  -- простой return после второго шага сохранил бы первый обмен.
  begin
    i := p_from + 1;
    while i <> p_to + 1 loop
      if public.swap_editor_positions(
        p_kind, p_parent_id, p_ids[p_from + 1], p_ids[i + step], p_positions[i], p_positions[i + step]
      ) is distinct from 'saved' then
        raise exception 'Item order changed' using errcode = 'PZ001';
      end if;
      i := i + step;
    end loop;
    if p_kind = 'round' then
      select array_agg(id order by position), array_agg(position order by position)
      into actual_ids, actual_positions from public.pack_rounds where pack_id = p_parent_id;
    else
      select array_agg(id order by position), array_agg(position order by position)
      into actual_ids, actual_positions from public.pack_questions where round_id = p_parent_id and not hidden;
    end if;
    if actual_ids is distinct from target_ids or actual_positions is distinct from p_positions then
      raise exception 'Item order mismatch' using errcode = 'PZ001';
    end if;
  exception when sqlstate 'PZ001' or unique_violation then
    return 'conflict';
  end;
  return 'saved';
end;
$$;
revoke all on function public.move_editor_items(text, uuid, uuid[], integer[], integer, integer) from public, anon;
grant execute on function public.move_editor_items(text, uuid, uuid[], integer[], integer, integer) to authenticated;

-- Одна операция на выбранный вопрос. Перенос сохраняет id. При копировании
-- используем прочитанную на сервере строку, а не содержимое запроса клиента.
create or replace function public.transfer_editor_question(
  p_action text, p_question_id uuid, p_target_id uuid, p_position integer, p_expected jsonb
) returns uuid
language plpgsql security invoker
set search_path = pg_catalog, public
as $$
declare
  q public.pack_questions%rowtype;
  source_round public.pack_rounds%rowtype;
  target_round public.pack_rounds%rowtype;
  source_pack public.packs%rowtype;
  target_pack public.packs%rowtype;
  result uuid;
  snapshot record;
begin
  if p_action is null or p_action not in ('move','copy') or p_position is null or p_position < 0
     or public.is_editor() is not true then return null; end if;
  -- Порядок блокировки совпадает с перемещением раундов. Копирование из
  -- общедоступного банка не должно требовать права записи в источник.
  perform id from public.packs where id=(p_expected->>'target')::uuid
     or (id=(p_expected->>'source')::uuid and (p_action='move' or p_expected->>'source'<>p_expected->>'bank'))
     order by id for share;
  perform id from public.pack_rounds where id=p_target_id
     or (id=(p_expected->>'round')::uuid and (p_action='move' or p_expected->>'source'<>p_expected->>'bank'))
     order by id for share;
  if p_action='move' then
    perform id from public.pack_questions where id=p_question_id for update;
    if not found then return null; end if;
  end if;
  -- При копировании вопрос и права его владельца должны относиться к
  -- одному снимку. Выборка чужого банка только для чтения.
  select pq, sr, tr, sp, tp into snapshot
    from public.pack_questions pq
    join public.pack_rounds sr on sr.id=pq.round_id
    join public.packs sp on sp.id=sr.pack_id
    join public.pack_rounds tr on tr.id=p_target_id
    join public.packs tp on tp.id=tr.pack_id
   where pq.id=p_question_id and pq.round_id=(p_expected->>'round')::uuid
     and not pq.hidden and sp.id<>tp.id;
  if not found then return null; end if;
  q := snapshot.pq;
  source_round := snapshot.sr;
  target_round := snapshot.tr;
  source_pack := snapshot.sp;
  target_pack := snapshot.tp;
  if source_pack.id is null or target_pack.id is null
     or (source_pack.status='bank') = (target_pack.status='bank')
     or p_expected->>'bank' is distinct from (case when source_pack.status='bank' then source_pack.id else target_pack.id end)::text
     or p_expected->>'source' is distinct from source_pack.id::text
     or p_expected->>'target' is distinct from target_pack.id::text
     or p_expected->>'sourceMechanic' is distinct from source_round.mechanic
     or p_expected->>'targetMechanic' is distinct from target_round.mechanic
     or p_expected->'sourcePrivate' is distinct from to_jsonb(source_pack.is_private)
     or p_expected->'targetPrivate' is distinct from to_jsonb(target_pack.is_private)
     or (not public.is_owner() and (source_pack.is_private or target_pack.is_private))
     or (not (public.is_owner() or public.can_edit_all()) and
          (target_pack.created_by is distinct from auth.uid() or
          ((source_pack.status<>'bank' or p_action='move') and source_pack.created_by is distinct from auth.uid()))) then
    return null;
  end if;

  -- Сверка текущей позиции исключает повторную вставку из старого списка.
  -- Если обе вкладки прочитали один и тот же максимум, второй INSERT или
  -- UPDATE упрётся в уникальность позиции и откатится целиком.
  if p_position <> (select greatest(-1,coalesce(max(position),-1))+1 from public.pack_questions where round_id=p_target_id)
     then return null; end if;
  if q.id is null or (to_jsonb(q) - 'played_at') is distinct from ((p_expected->'question') - 'played_at') then
    return null;
  end if;
  if p_action='move' then
    update public.pack_questions set round_id=p_target_id, position=p_position
     where id=q.id and round_id=source_round.id and not hidden returning id into result;
  else
    insert into public.pack_questions(round_id,position,question_text,media,answer,answer_note,service,is_final_question)
     values(p_target_id,p_position,q.question_text,q.media,q.answer,q.answer_note,q.service,q.is_final_question)
     returning id into result;
  end if;
  return result;
end;
$$;
revoke all on function public.transfer_editor_question(text,uuid,uuid,integer,jsonb) from public, anon;
grant execute on function public.transfer_editor_question(text,uuid,uuid,integer,jsonb) to authenticated;

-- Компоновка также меняет service. Сверяем только её собственный снимок,
-- остальные поля читаем из заблокированной строки и не перезаписываем.
create or replace function public.save_editor_layout(
  p_round_id uuid, p_question_id uuid, p_expected jsonb, p_draft jsonb
) returns text
language plpgsql security invoker
set search_path = pg_catalog, public
as $$
declare
  current_service jsonb;
  current_layout jsonb;
begin
  select service into current_service from public.pack_questions
    where id=p_question_id and round_id=p_round_id for update;
  if not found then return 'conflict'; end if;
  current_layout := nullif(current_service->'layout','null'::jsonb);
  p_draft := nullif(p_draft,'null'::jsonb);
  if current_layout is not distinct from p_draft then return 'unchanged'; end if;
  if current_layout is distinct from nullif(p_expected,'null'::jsonb) then return 'conflict'; end if;
  if p_draft is not null and jsonb_typeof(p_draft)<>'object' then
    raise exception 'Invalid layout' using errcode = '22023';
  end if;
  update public.pack_questions set service = case
    when p_draft is null then current_service - 'layout'
    else jsonb_set(current_service,'{layout}',p_draft) end
    where id=p_question_id and round_id=p_round_id;
  if not found then return 'conflict'; end if;
  return 'saved';
end;
$$;
revoke all on function public.save_editor_layout(uuid,uuid,jsonb,jsonb) from public, anon;
grant execute on function public.save_editor_layout(uuid,uuid,jsonb,jsonb) to authenticated;

-- Дублирование не зависит от лимита строк PostgREST. Читаем исходные
-- данные одним снимком. При любой ошибке весь новый пакет откатывается.
create or replace function public.duplicate_editor_pack(p_pack_id uuid) returns jsonb
language plpgsql security invoker
set search_path = pg_catalog, public
as $$
declare
  src record;
  result public.packs%rowtype;
  r public.pack_rounds%rowtype;
  new_round uuid;
  inserted integer;
  total integer := 0;
begin
  if public.is_editor() is not true then return null; end if;
  select p.name, p.theme, p.settings, p.is_private,
    array(select pr from public.pack_rounds pr where pr.pack_id=p.id order by pr.position) as rounds,
    array(select pq from public.pack_questions pq join public.pack_rounds pr on pr.id=pq.round_id
            where pr.pack_id=p.id order by pr.position,pq.position) as questions
    into src from public.packs p
    where p.id=p_pack_id and p.status<>'bank' and (not p.is_private or public.is_owner());
  if not found then return null; end if;
  insert into public.packs(name,theme,settings,is_private,created_by)
    values (src.name || ' (копия)',src.theme,src.settings,src.is_private,auth.uid())
    returning * into result;
  if not found then raise exception 'Missing copy'; end if;
  foreach r in array src.rounds loop
    insert into public.pack_rounds(pack_id,position,mechanic,title_lines,rules,rules_audio,timer_seconds,
                                   settings,off_scoreboard,answers_reveal,meta_line_override,status)
    values(result.id,r.position,r.mechanic,r.title_lines,r.rules,r.rules_audio,r.timer_seconds,
           r.settings,r.off_scoreboard,r.answers_reveal,r.meta_line_override,r.status)
    returning id into new_round;
    if not found then raise exception 'Missing round'; end if;
    insert into public.pack_questions(round_id,position,question_text,media,answer,answer_note,service,
                                     is_final_question,status,hidden)
      select new_round,q.position,q.question_text,q.media,q.answer,q.answer_note,q.service,
             q.is_final_question,q.status,q.hidden
        from unnest(src.questions) as q where q.round_id=r.id;
    get diagnostics inserted = row_count;
    total := total + inserted;
  end loop;
  if total <> cardinality(src.questions) then raise exception 'Incomplete copy'; end if;
  return to_jsonb(result);
end;
$$;
revoke all on function public.duplicate_editor_pack(uuid) from public, anon;
grant execute on function public.duplicate_editor_pack(uuid) to authenticated;

notify pgrst, 'reload schema';
commit;
