-- Только изолированная база replay.sh
begin;
do $$
declare
 u uuid:=gen_random_uuid(); p uuid; g uuid; r uuid; other uuid; t uuid:=gen_random_uuid();
 k uuid:=gen_random_uuid(); q text:='q-'||gen_random_uuid(); second_team uuid;
begin
 insert into auth.users(id) values(u);
 insert into editor_roles(user_id,role) values(u,'owner');
 perform set_config('request.jwt.claim.sub',u::text,true);
 insert into packs(name) values('test') returning id into p;
 insert into game_sessions(pack_id) values(p) returning id,game_id into r,g;
 insert into game_sessions(pack_id) values(p) returning game_id into other;
 insert into teams(game_id,name) values(other,'other');
 perform set_config('request.jwt.claim.sub','',true);
 set local role anon;
 begin
   insert into question_ratings(team_id,game_id,question_ref,rating) values(t,g,q,1);
   raise exception 'anonymous insert';
 exception when insufficient_privilege then null; end;
 perform topic_action(jsonb_build_object('op','register','ticket',k,'game',g,'team',t,'name','one','color','red'));
 perform team_feedback(g,t,k,0,q,3,null);
 perform team_feedback(g,t,k,0,q,9,null);
 if (select rating from question_ratings where team_id=t and question_ref=q) is distinct from 9 then raise exception 'rating'; end if;
 begin
   perform team_feedback(g,t,gen_random_uuid(),0,q,5,null);
   raise exception using errcode='XX000',message='ticket';
 exception when raise_exception then null; end;
 perform team_feedback(g,t,k,0,'r0-comment',null,'first');
 perform team_feedback(g,t,k,0,'r0-comment',null,'new');
 if not exists(select from question_ratings where team_id=t and comment='new') then raise exception 'note'; end if;
 perform team_feedback(g,t,k,0,'r0-comment',null,'');
 if exists(select from question_ratings where team_id=t and comment is not null) then raise exception 'delete'; end if;
 set local role authenticated;
 perform set_config('request.jwt.claim.sub',u::text,true);
 begin
   perform clear_lobby(r,g,array[t]);
   raise exception using errcode='XX000',message='ratings lost';
 exception when raise_exception then null; end;
 delete from question_ratings where team_id=t;
 reset role;
 insert into topic_vault(game,rn,team,qid,cap) values(g,0,t,gen_random_uuid(),0);
 set local role authenticated;
 begin
   perform clear_lobby(r,g,array[t]);
   raise exception using errcode='XX000',message='vault lost';
 exception when raise_exception then null; end;
 reset role;
 delete from topic_vault where team=t;
 set local role authenticated;
 insert into teams(game_id,name) values(g,'new') returning id into second_team;
 begin
   perform clear_lobby(r,g,array[t]);
   raise exception using errcode='XX000',message='stale';
 exception when raise_exception then null; end;
 if clear_lobby(r,g,array[t,second_team])<>2 or not exists(select from teams where game_id=other) then raise exception 'cleanup'; end if;
 reset role;
 begin
   insert into topic_devices(team,game,ticket) values(second_team,g,k);
   raise exception using errcode='XX000',message='late registration';
 exception when raise_exception then null; end;
 set local role authenticated;
 select game_id into strict g from game_sessions where id=r and game_id<>g;
 update game_sessions set phase='finale' where id=r;
 -- Имитируем отказ записи пакета после вставки истории.
 reset role;
 create policy audit_deny on public.packs as restrictive for update using(false);
 set local role authenticated;
 begin
   perform record_final(r,g,p);
   raise exception using errcode='XX000',message='partial final';
 exception when raise_exception then null; end;
 if exists(select from pack_plays where game_id=g) then raise exception 'partial history'; end if;
 reset role;
 drop policy audit_deny on public.packs;
 set local role authenticated;
 perform record_final(r,g,p);
 perform record_final(r,g,p);
 if (select count(*) from pack_plays where game_id=g)<>1 or not exists(select from packs where id=p and status='played' and last_game_id=g) then raise exception 'history'; end if;
 perform new_room_game(r,g,(select state_rev from game_sessions where id=r));
 if not exists(select from game_sessions where id=r and game_id<>g and pack_id is null) then raise exception 'reset'; end if;
 begin
   perform record_final(r,g,p);
   raise exception using errcode='XX000',message='stale final';
 exception when raise_exception then null; end;
 update packs set status='active' where id=p;
 update game_sessions set pack_id=p where id=r;
 perform new_room_game(r,(select game_id from game_sessions where id=r),(select state_rev from game_sessions where id=r));
 if not exists(select from packs where id=p and status='active') then raise exception 'other room'; end if;
end $$;
rollback;
