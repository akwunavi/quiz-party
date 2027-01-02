-- Одноразовый стенд после 0030. Два редактора открыли один снимок вопроса.
begin;
do $$
declare
  owner_id uuid := gen_random_uuid();
  editor_id uuid := gen_random_uuid();
  other_id uuid := gen_random_uuid();
  pack_id1 uuid; round_id1 uuid; question_id1 uuid;
  a jsonb := '{"question_text":"Начало","answer":{},"media":{},"answer_note":null,"service":{},"is_final_question":false,"status":"draft","hidden":false}';
  b jsonb := a || '{"question_text":"Первая правка","service":{"word1":"Лес"}}'::jsonb;
  c jsonb := b || '{"answer_note":"Вторая правка"}'::jsonb;
  r text;
begin
  insert into auth.users(id) values(owner_id),(editor_id),(other_id);
  insert into editor_roles(user_id,role,can_edit_all) values
    (owner_id,'owner',true),(editor_id,'editor',true),(other_id,'editor',false);
  insert into packs(name,created_by) values('editor-save',owner_id) returning id into pack_id1;
  insert into pack_rounds(pack_id,position,mechanic) values(pack_id1,0,'standard') returning id into round_id1;
  insert into pack_questions(round_id,position,question_text,service,played_at)
    values(round_id1,3,'Начало','{"layout":{"answer":{"x":4}}}',now()) returning id into question_id1;
  set local role anon;
  begin
    perform save_editor_question(pack_id1,round_id1,question_id1,a,b);
    raise exception 'anonymous save allowed';
  exception when insufficient_privilege then null;
  end;

  set local role authenticated;
  perform set_config('request.jwt.claim.sub',other_id::text,true);
  if save_editor_question(pack_id1,round_id1,question_id1,a,b) is distinct from 'conflict' then
    raise exception 'editor without pack rights';
  end if;
  perform set_config('request.jwt.claim.sub',editor_id::text,true);
  if save_editor_question(gen_random_uuid(),round_id1,question_id1,a,b) is distinct from 'conflict'
    or save_editor_question(pack_id1,gen_random_uuid(),question_id1,a,b) is distinct from 'conflict' then
    raise exception 'wrong parent';
  end if;
  begin
    perform save_editor_question(pack_id1,round_id1,question_id1,a,b - 'media');
    raise exception 'missing field accepted';
  exception when invalid_parameter_value then null;
  end;
  if save_editor_question(pack_id1,round_id1,question_id1,a,b) is distinct from 'saved' then
    raise exception 'editor save';
  end if;
  if save_editor_question(pack_id1,round_id1,question_id1,a,b) is distinct from 'unchanged' then
    raise exception 'retry after missing acknowledgement';
  end if;
  perform set_config('request.jwt.claim.sub',owner_id::text,true);
  if save_editor_question(pack_id1,round_id1,question_id1,a,c) is distinct from 'conflict' then
    raise exception 'stale owner edit';
  end if;
  if save_editor_question(pack_id1,round_id1,question_id1,b,c) is distinct from 'saved' then
    raise exception 'refreshed owner edit';
  end if;
  update pack_questions set hidden=true where id=question_id1;
  r := save_editor_question(pack_id1,round_id1,question_id1,c,b);
  if r is distinct from 'conflict' or not exists(
    select 1 from pack_questions where id=question_id1 and hidden and position=3 and played_at is not null
      and question_text='Первая правка' and answer_note='Вторая правка'
      and service='{"word1":"Лес","layout":{"answer":{"x":4}}}'::jsonb
  ) then raise exception 'fields overwritten'; end if;
end;
$$;
rollback;
