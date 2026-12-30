-- На одноразовом кластере. Сбой второй записи имитирует оборванную операцию.
begin;
create function public.reject_editor_swap() returns trigger language plpgsql as $$
begin
  if (current_setting('quiz.test_reject',true)='on' and new.position=0)
     or (current_setting('quiz.test_reject',true)='copy' and new.question_text='B') then
    raise exception 'test swap fault' using errcode='P7501';
  end if;
  return new;
end $$;
create trigger reject_swap before insert or update on pack_questions
  for each row execute function public.reject_editor_swap();
do $$
declare
  u uuid := gen_random_uuid();
  outsider uuid := gen_random_uuid();
  private_game uuid; own_r uuid; g uuid; b uuid; r uuid; r2 uuid; rb uuid;
  q uuid; q2 uuid; copied uuid;
  stamp jsonb;
  duplicate_id uuid;
begin
  insert into auth.users(id) values(u),(outsider);
  insert into editor_roles(user_id,role,can_edit_all) values(u,'owner',true),(outsider,'editor',false);
  insert into packs(name,created_by) values('editor-game',u) returning id into g;
  insert into packs(name,created_by,status) values('editor-bank',u,'bank') returning id into b;
  insert into pack_rounds(pack_id,position,mechanic) values(g,0,'standard') returning id into r;
  insert into pack_rounds(pack_id,position,mechanic) values(g,1,'standard') returning id into r2;
  insert into pack_rounds(pack_id,position,mechanic) values(b,0,'standard') returning id into rb;
  insert into pack_questions(round_id,position,question_text,service) values(r,0,'A','{"topic":"first"}') returning id into q;
  insert into pack_questions(round_id,position,question_text) values(r,1,'B') returning id into q2;
  insert into pack_questions(round_id,position,question_text) values(r,-1,'legacy');
  insert into packs(name,created_by) values('editor-personal',outsider) returning id into private_game;
  insert into pack_rounds(pack_id,position,mechanic) values(private_game,0,'standard') returning id into own_r;
  set local role authenticated;
  perform set_config('request.jwt.claim.sub',outsider::text,true);
  if swap_editor_positions('round',g,r,r2,0,1) is distinct from 'conflict'
    or save_editor_layout(r,q,null,'{"x":1}') is distinct from 'conflict' then raise exception 'unauthorized write'; end if;
  perform set_config('request.jwt.claim.sub',u::text,true);
  if swap_editor_positions('round',g,r,rb,0,1) is distinct from 'conflict' then raise exception 'wrong parent'; end if;
  if swap_editor_positions('round',g,r,r2,0,1) is distinct from 'saved' then raise exception 'round swap'; end if;
  if swap_editor_positions('round',g,r,r2,0,1) is distinct from 'unchanged' then raise exception 'round retry'; end if;
  perform set_config('quiz.test_reject','on',true);
  begin
    perform swap_editor_positions('question',r,q,q2,0,1);
    raise exception 'fault not detected';
  exception when sqlstate 'P7501' then null;
  end;
  perform set_config('quiz.test_reject','off',true);
  if (select position from pack_questions where id=q) is distinct from 0 then raise exception 'partial swap'; end if;
  if swap_editor_positions('question',r,q,q2,0,1) is distinct from 'saved' then raise exception 'question swap'; end if;
  if swap_editor_positions('question',r,q,q2,0,2) is distinct from 'conflict' then raise exception 'stale swap'; end if;
  if save_editor_layout(r,q,null,'{"x":1}') is distinct from 'saved' then raise exception 'layout'; end if;
  if save_editor_layout(r,q,null,'{"x":2}') is distinct from 'conflict'
    or (select service from pack_questions where id=q) is distinct from '{"topic":"first","layout":{"x":1}}'::jsonb then
    raise exception 'changed service lost';
  end if;
  select jsonb_build_object('bank',b,'source',g,'target',b,'round',r,'sourceMechanic','standard',
    'targetMechanic','standard','sourcePrivate',false,'targetPrivate',false,'question',to_jsonb(pq))
    into stamp from pack_questions pq where id=q;
  perform set_config('request.jwt.claim.sub',outsider::text,true);
  if transfer_editor_question('move',q,rb,0,stamp) is not null then raise exception 'other editor'; end if;
  perform set_config('request.jwt.claim.sub',u::text,true);
  if transfer_editor_question('move',q,rb,0,stamp||'{"sourcePrivate":true}') is not null then raise exception 'changed permissions'; end if;
  copied := transfer_editor_question('copy',q,rb,0,stamp);
  if copied is null or copied=q or (select round_id from pack_questions where id=q) is distinct from r then raise exception 'copy'; end if;
  if transfer_editor_question('copy',q,rb,0,stamp) is not null then raise exception 'duplicate retry'; end if;
  update pack_questions set question_text='edited' where id=q;
  if transfer_editor_question('move',q,rb,1,stamp) is not null then raise exception 'stale copy'; end if;
  select jsonb_set(stamp,'{question}',to_jsonb(pq)) into stamp from pack_questions pq where id=q;
  if transfer_editor_question('move',q,rb,1,stamp) is distinct from q then raise exception 'move'; end if;
  if (select round_id from pack_questions where id=q) is distinct from rb then raise exception 'wrong destination'; end if;
  select jsonb_build_object('bank',b,'source',b,'target',private_game,'round',rb,'sourceMechanic','standard',
    'targetMechanic','standard','sourcePrivate',false,'targetPrivate',false,'question',to_jsonb(pq))
    into stamp from pack_questions pq where id=q;
  perform set_config('request.jwt.claim.sub',outsider::text,true);
  if transfer_editor_question('move',q,own_r,0,stamp) is not null then raise exception 'moved from shared bank'; end if;
  if transfer_editor_question('copy',q,own_r,0,stamp) is null then raise exception 'copy from shared bank'; end if;
  perform set_config('request.jwt.claim.sub',u::text,true);
  update packs set is_private=true where id=b;
  update packs set is_private=true, theme='theatre',settings='{"max_edits":2}' where id=g;
  update pack_questions set hidden=true, played_at=now() where id=q2;
  perform set_config('quiz.test_reject','copy',true);
  begin
    perform duplicate_editor_pack(g);
    raise exception 'partial copy accepted';
  exception when sqlstate 'P7501' then null;
  end;
  perform set_config('quiz.test_reject','off',true);
  if exists(select from packs where name='editor-game (копия)') then raise exception 'partial copy remained'; end if;
  duplicate_id := (duplicate_editor_pack(g)->>'id')::uuid;
  if not exists(select from packs where id=duplicate_id and is_private and theme='theatre'
                and status='draft' and settings='{"max_edits":2}'::jsonb)
     or (select count(*) from pack_rounds where pack_id=duplicate_id) <> 2
     or (select count(*) from pack_questions pq join pack_rounds pr on pr.id=pq.round_id
          where pr.pack_id=duplicate_id and pq.played_at is null) <> 2
     or not exists(select from pack_questions pq join pack_rounds pr on pr.id=pq.round_id
          where pr.pack_id=duplicate_id and pq.question_text='B' and pq.hidden)
  then raise exception 'private copy changed or incomplete'; end if;
  perform set_config('request.jwt.claim.sub',outsider::text,true);
  if duplicate_editor_pack(g) is not null then raise exception 'private copy allowed'; end if;
  if transfer_editor_question('copy',q,own_r,1,stamp) is not null then raise exception 'private bank'; end if;
end $$;
rollback;
