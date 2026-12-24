begin;
do $$
declare g uuid; t uuid:=gen_random_uuid(); k uuid:=gen_random_uuid(); rev bigint;
begin
 insert into game_sessions(phase) values('question') returning game_id into g;
 perform topic_action(jsonb_build_object('op','register','ticket',k,'game',g,'team',t,'name','one','color','red'));
 insert into blitz_state(game_id,round_number,state) values(g,0,'{"current":{"shownAt":123}}');
 update game_sessions set paused_at=clock_timestamp() where game_id=g returning state_rev into rev;
 if team_submit(g,t,k,0,'q-one','paused') is null then raise exception 'blocked during pause'; end if;
 begin
  update game_sessions set question_index=3 where game_id=g;
  raise exception 'advanced during pause';
 exception when sqlstate 'QP001' then null; end;
 perform pg_sleep(0.03);
 update game_sessions set paused_at=null where game_id=g and state_rev=rev;
 if not found or (select (state#>>'{current,shownAt}')::bigint from blitz_state where game_id=g)<=123
 then raise exception 'resume failed'; end if;
 update blitz_state set state='{"current":{"shownAt":123,"pausedAt":223,"verdict":"no"}}' where game_id=g;
 update game_sessions set paused_at=clock_timestamp() where game_id=g;
 perform pg_sleep(0.03);
 update game_sessions set paused_at=null where game_id=g;
 if not exists(select from blitz_state where game_id=g
   and (state#>>'{current,pausedAt}')::bigint >= 243
   and (state#>>'{current,pausedAt}')::bigint-(state#>>'{current,shownAt}')::bigint=100
   and state#>>'{current,verdict}'='no')
 then raise exception 'blitz verdict window lost'; end if;
 if team_submit(g,t,k,0,'q-one','resumed') is null then raise exception 'answer lost'; end if;
end $$;
insert into packs(name) values ('pause') returning id as p \gset
insert into pack_rounds(pack_id,position,mechanic,timer_seconds) values (:'p',0,'sprint',5) returning id as r \gset
insert into pack_questions(round_id,position) values (:'r',0) returning id as q \gset
insert into game_sessions(pack_id,phase,timer_started_at,paused_at)
 values (:'p','question',now()-interval '25 seconds',now()-interval '23 seconds') returning game_id as g \gset
select gen_random_uuid() as t,gen_random_uuid() as k \gset
set local role anon;
select topic_action(jsonb_build_object('op','register','ticket',:'k','game',:'g','team',:'t','name','A','color','red')) is not null as registered \gset
select 1/((team_submit(:'g',:'t',:'k',0,'q-'||:'q','still open') is not null)::int) as accepted \gset
reset role;
rollback;
select 'PAUSE OK';
