begin;
do $$
declare
 p uuid; g uuid; h uuid; a uuid:=gen_random_uuid(); b uuid:=gen_random_uuid();
 x uuid:=gen_random_uuid(); y uuid:=gen_random_uuid();
begin
 insert into packs(name) values('fixture') returning id into p;
 insert into game_sessions(pack_id) values(p) returning game_id into g;
 insert into game_sessions(pack_id) values(p) returning game_id into h;
 set local role anon;
 perform topic_action(jsonb_build_object('op','register','ticket',x,'game',g,'team',a,'name','one','color','red'));
 perform topic_action(jsonb_build_object('op','register','ticket',y,'game',g,'team',b,'name','two','color','blue'));
 perform team_feedback(g,a,x,0,'q-11111111-1111-4111-8111-111111111111',2,null);
 perform team_feedback(g,b,y,0,'q-11111111-1111-4111-8111-111111111111',7,null);
 begin
  perform team_feedback(g,b,x,0,'q-11111111-1111-4111-8111-111111111111',5,null);
  raise exception using errcode='XX000',message='team boundary';
 exception when raise_exception then if sqlerrm <> 'Нет подтверждения команды' then raise; end if; end;
 begin
  perform team_feedback(h,a,x,0,'q-11111111-1111-4111-8111-111111111111',5,null);
  raise exception using errcode='XX000',message='game boundary';
 exception when raise_exception then if sqlerrm <> 'Нет подтверждения команды' then raise; end if; end;
 reset role;
 if (select rating from question_ratings where team_id=a) is distinct from 2 or
    (select rating from question_ratings where team_id=b) is distinct from 7 then raise exception 'feedback changed'; end if;
end $$;
rollback;
select 'TEAM PASS';
begin;
do $$
declare
 u uuid:=gen_random_uuid(); v uuid:=gen_random_uuid(); room uuid; g uuid; t uuid;
begin
 insert into auth.users(id) values(u),(v);
 insert into editor_roles(user_id,role) values(u,'editor'),(v,'editor');
 insert into game_sessions(created_by) values(u) returning id,game_id into room,g;
 insert into teams(game_id,name) values(g,'fixture') returning id into t;
 set local role authenticated;
 perform set_config('request.jwt.claim.sub',v::text,true);
 begin
  perform clear_lobby(room,g,array[t]);
  raise exception using errcode='XX000',message='editor boundary';
 exception when raise_exception then if sqlerrm <> 'Проверьте лобби и права ведущего' then raise; end if; end;
 perform set_config('request.jwt.claim.sub',u::text,true);
 if clear_lobby(room,g,array[t]) is distinct from 1 then raise exception 'creator'; end if;
end $$;
rollback;
select 'HOST PASS';
