-- Только одноразовый стенд после 0030. Принудительный сбой на втором
-- обмене ловит частичную запись, даже если вызывающий код видит conflict.
begin;
create function public.test_fail_second_round_swap() returns trigger
language plpgsql as $$
begin
  if old.position = 9 and current_setting('quiz.test_move_conflict', true) = 'on' then
    raise unique_violation using message = 'forced second swap conflict';
  end if;
  return new;
end;
$$;
create trigger test_fail_second_round_swap before update of position on public.pack_rounds
for each row execute function public.test_fail_second_round_swap();

do $$
declare
  owner_id uuid := gen_random_uuid();
  editor_id uuid := gen_random_uuid();
  other_id uuid := gen_random_uuid();
  p uuid;
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  c uuid := gen_random_uuid();
  ids uuid[] := array[a,b,c];
  pos integer[] := array[1,4,9];
  q1 uuid := gen_random_uuid();
  q2 uuid := gen_random_uuid();
  q3 uuid := gen_random_uuid();
  q4 uuid := gen_random_uuid();
  seen_ids uuid[];
  seen_pos integer[];
begin
  insert into auth.users(id) values(owner_id),(editor_id),(other_id);
  insert into editor_roles(user_id,role,can_edit_all) values
    (owner_id,'owner',true),(editor_id,'editor',true),(other_id,'editor',false);
  insert into packs(name,created_by) values('move-editor-rounds',owner_id) returning id into p;
  insert into pack_rounds(id,pack_id,position,mechanic)
    values(a,p,1,'standard'),(b,p,4,'standard'),(c,p,9,'standard');
  insert into pack_questions(id,round_id,position,hidden)
    values(q1,a,1,false),(q2,a,2,true),(q3,a,4,false),(q4,a,9,false);
  set local role anon;
  begin
    perform move_editor_items('round',p,ids,pos,0,2);
    raise exception 'anonymous reorder allowed';
  exception when insufficient_privilege then null;
  end;
  set local role authenticated;
  perform set_config('request.jwt.claim.sub',other_id::text,true);
  if move_editor_items('round',p,ids,pos,0,2) is distinct from 'conflict' then
    raise exception 'editor without pack rights';
  end if;
  perform set_config('request.jwt.claim.sub',editor_id::text,true);
  if move_editor_items('round',p,ids,pos,-1,0) is distinct from 'conflict'
    or move_editor_items('round',p,ids,pos,0,3) is distinct from 'conflict'
    or move_editor_items('round',p,ids,pos,0,null) is distinct from 'conflict'
    or move_editor_items('round',p,ids,array[1,3,9],0,2) is distinct from 'conflict'
    or move_editor_items('round',p,array[a,b],array[1,4],0,1) is distinct from 'conflict'
    or move_editor_items('round',p,array[a,b,b],pos,0,2) is distinct from 'conflict'
    or move_editor_items('round',gen_random_uuid(),ids,pos,0,2) is distinct from 'conflict'
    or move_editor_items('round',p,ids,pos,1,1) is distinct from 'unchanged'
  then raise exception 'snapshot validation'; end if;

  perform set_config('quiz.test_move_conflict','on',true);
  if move_editor_items('round',p,ids,pos,0,2) is distinct from 'conflict' then
    raise exception 'forced conflict ignored';
  end if;
  perform set_config('quiz.test_move_conflict','off',true);
  select array_agg(id order by position), array_agg(position order by position)
    into seen_ids, seen_pos from pack_rounds where pack_id=p;
  if seen_ids is distinct from ids or seen_pos is distinct from pos then
    raise exception 'partial reorder after rollback';
  end if;

  if move_editor_items('round',p,ids,pos,0,2) is distinct from 'saved' then raise exception 'move down'; end if;
  if move_editor_items('round',p,ids,pos,0,2) is distinct from 'unchanged' then raise exception 'lost ACK'; end if;
  perform set_config('request.jwt.claim.sub',owner_id::text,true);
  if move_editor_items('round',p,ids,pos,0,1) is distinct from 'conflict' then raise exception 'stale owner'; end if;
  if move_editor_items('round',p,array[b,c,a],pos,2,0) is distinct from 'saved' then raise exception 'move up'; end if;
  select array_agg(id order by position), array_agg(position order by position)
    into seen_ids, seen_pos from pack_rounds where pack_id=p;
  if seen_ids is distinct from ids or seen_pos is distinct from pos then
    raise exception 'unexpected final order';
  end if;
  if move_editor_items('unknown',a,array[q1,q3,q4],pos,2,0) is distinct from 'conflict' then
    raise exception 'unsupported type';
  end if;
  if move_editor_items('question',a,array[q1,q3,q4],pos,2,0) is distinct from 'saved' then
    raise exception 'visible tracks';
  end if;
  select array_agg(id order by position), array_agg(position order by position)
    into seen_ids, seen_pos from pack_questions where round_id=a;
  if seen_ids is distinct from array[q4,q2,q1,q3] or seen_pos is distinct from array[1,2,4,9] then
    raise exception 'hidden track moved';
  end if;
  if move_editor_items('question',a,array[q1,q3,q4],pos,2,0) is distinct from 'unchanged' then
    raise exception 'track retry';
  end if;
  update pack_questions set hidden=false where id=q2;
  if move_editor_items('question',a,array[q4,q1,q3],pos,0,2) is distinct from 'conflict' then
    raise exception 'visibility changed';
  end if;
end;
$$;
rollback;
