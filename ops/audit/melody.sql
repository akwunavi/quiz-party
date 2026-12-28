-- Изолированная репетиция. Все данные тестовые.
begin;
do $$
declare
 u uuid:=gen_random_uuid(); g uuid; a uuid:=gen_random_uuid(); b uuid:=gen_random_uuid();
 x uuid:=gen_random_uuid(); y uuid:=gen_random_uuid(); m jsonb;
begin
 insert into auth.users(id) values(u);
 insert into editor_roles(user_id,role) values(u,'editor');
 m:=jsonb_build_object('key','0-1','stage','answering','order',jsonb_build_array(a,b),'turn',0,
   'deadline',clock_timestamp()+interval '1 minute');
 insert into game_sessions(created_by,phase,melody) values(u,'question',m) returning game_id into g;
 perform set_config('request.jwt.claim.sub','',true);
 set local role anon;
 perform topic_action(jsonb_build_object('op','register','ticket',x,'game',g,'team',a,'name','one','color','red'));
 perform topic_action(jsonb_build_object('op','register','ticket',y,'game',g,'team',b,'name','two','color','blue'));
 if team_submit(g,a,x,0,'q-mel-0-1','first') is null then raise exception 'open'; end if;
 if team_submit(g,b,y,0,'q-mel-0-1','early') is not null then raise exception 'wrong team'; end if;
 if team_submit(g,a,x,0,'q-mel-0-2','wrong') is not null then raise exception 'wrong track'; end if;
 reset role;
 update game_sessions set melody=m||jsonb_build_object('deadline',clock_timestamp()-interval '1 second') where game_id=g;
 set local role anon;
 if team_submit(g,a,x,0,'q-mel-0-1','late') is not null then raise exception 'late edit'; end if;
 if not (team_sheet(g,a,x,0)->'rows' @> '[{"answer_text":"first"}]') then raise exception 'lost answer'; end if;
 reset role;
 m:=(m-'deadline')||'{"turn":1,"stage":"passed"}'::jsonb;
 update game_sessions set melody=m where game_id=g;
 set local role anon;
 if team_submit(g,b,y,0,'q-mel-0-1','second') is null then raise exception 'listening'; end if;
 reset role;
 update game_sessions set melody=m||jsonb_build_object('deadline',clock_timestamp()) where game_id=g;
 set local role anon;
 if team_submit(g,b,y,0,'q-mel-0-1','late') is not null then raise exception 'second late edit'; end if;
 reset role;
end $$;
rollback;
select 'MELODY OK';
