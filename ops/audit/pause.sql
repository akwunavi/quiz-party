-- Синтетические комнаты. Запускать через replay.sh в одноразовом кластере.
begin;
do $$
declare g uuid; t uuid:=gen_random_uuid(); k uuid:=gen_random_uuid(); rev bigint;
begin
 insert into game_sessions(phase) values('question') returning game_id into g;
 perform topic_action(jsonb_build_object('op','register','ticket',k,'game',g,'team',t,'name','one','color','red'));
 insert into blitz_state(game_id,round_number,state) values(g,0,'{"current":{"shownAt":123}}');
 update game_sessions set paused_at='2001-01-01',pause_ms=999 where game_id=g returning state_rev into rev;
 if not exists(select from game_sessions where game_id=g and paused_at>=statement_timestamp() and pause_ms=0)
 then raise exception 'paused using client clock'; end if;
 begin
  update blitz_state set state='{}' where game_id=g;
  raise exception 'blitz changed during pause';
 exception when sqlstate 'QP001' then null; end;
 if team_submit(g,t,k,0,'q-one','paused') is null then raise exception 'blocked during pause'; end if;
 begin
  update game_sessions set question_index=3 where game_id=g;
  raise exception 'advanced during pause';
 exception when sqlstate 'QP001' then null; end;
 perform pg_sleep(0.03);
 update game_sessions set paused_at=null where game_id=g and state_rev=rev;
 if not found or (select (state#>>'{current,shownAt}')::bigint from blitz_state where game_id=g)<=123
 then raise exception 'resume failed'; end if;
 update game_sessions set paused_at=now() where game_id=g and state_rev=rev;
 if found then raise exception 'stale console won'; end if;
 update blitz_state set state='{"current":{"shownAt":123,"pausedAt":223,"verdict":"no"}}' where game_id=g;
 update game_sessions set paused_at=clock_timestamp() where game_id=g;
 perform pg_sleep(0.03);
 update game_sessions set paused_at=null where game_id=g;
 if not exists(select from blitz_state where game_id=g
   and (state#>>'{current,pausedAt}')::bigint >= 243
   and (state#>>'{current,pausedAt}')::bigint-(state#>>'{current,shownAt}')::bigint=100
   and state#>>'{current,verdict}'='no')
 then raise exception 'blitz verdict window lost'; end if;
 begin
  update blitz_state set state='{"__pauseMs":0,"current":{"shownAt":123}}' where game_id=g;
  raise exception 'stale blitz write accepted';
 exception when sqlstate 'QP001' then null; end;
 update blitz_state set state=state||jsonb_build_object('__pauseMs',
   (select pause_ms from game_sessions where game_id=g)) where game_id=g;
 if exists(select from blitz_state where game_id=g and state ? '__pauseMs')
 then raise exception 'blitz transport marker persisted'; end if;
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

do $$
declare s public.game_sessions%rowtype; t timestamptz:=now()-interval '10 seconds'; g uuid;
begin
 insert into game_sessions(phase,timer_started_at) values ('question',t) returning game_id into g;
 update game_sessions set melody=jsonb_build_object(
   'deadline', t, 'bidOpensAt',t,'remoteTiming',jsonb_build_object('hold',jsonb_build_object('started',t)),
   'spy',jsonb_build_object('game',g,'round',0,'start',100,'deadline',200,'openedAt',57),
   'wagers',jsonb_build_object('0',jsonb_build_object('game',g,'deadline',1000)))
   where game_id=g;
 update game_sessions set paused_at=now() where game_id=g;
 perform pg_sleep(0.06);
 update game_sessions set paused_at=null,timer_started_at=t,melody='{}' where game_id=g returning * into s;
 if not coalesce(s.pause_ms >= 50 and s.timer_started_at=t+s.pause_ms*interval '1 millisecond'
  and (s.melody->>'deadline')::timestamptz=s.timer_started_at
  and (s.melody->>'bidOpensAt')::timestamptz=t
  and (s.melody#>>'{remoteTiming,hold,started}')::timestamptz=s.timer_started_at
  and (s.melody#>>'{spy,deadline}')::bigint=200+s.pause_ms
  and (s.melody#>>'{spy,start}')::bigint=100+s.pause_ms
  and (s.melody#>>'{spy,openedAt}')::bigint=57
  and (s.melody#>>'{wagers,0,deadline}')::bigint=1000+s.pause_ms,false)
 then raise exception 'incorrect deadline after stale resume'; end if;
end $$;


-- Открытая ставка сохраняется, а начало гонки не открывает её повторно.
do $$
declare
 g uuid:=gen_random_uuid(); t uuid:=gen_random_uuid(); k uuid:=gen_random_uuid();
 stamp timestamptz:=now()-interval '10 seconds'; s game_sessions%rowtype;
 before_ms bigint; history jsonb:='{"prior":{"stage":"done","seed":44}}';
begin
 insert into game_sessions(game_id,phase,melody) values(g,'question','{"race":{"stage":"betting"}}');
 update game_sessions set paused_at=now() where game_id=g;
 set local role anon;
 perform topic_action(jsonb_build_object('op','register','ticket',k,'game',g,'team',t,'name','one','color','red'));
 if team_submit(g,t,k,0,'q-race-0','3') is null then raise exception 'open bet lost'; end if;
 reset role;
 update game_sessions set paused_at=null where game_id=g returning pause_ms into before_ms;
 update game_sessions set melody=jsonb_build_object(
   'race',jsonb_build_object('game',g,'round',0,'stage','running','seed',78,'D',42,
        'startedAt',stamp,'preparingAt',stamp-interval '4 seconds','arenaId','night'),
   'raceDone',history,'rv',jsonb_build_object('startedAt',stamp),
   'duel',jsonb_build_object('deadline',stamp,'snippet',jsonb_build_object('status','playing','until',3500)),
   'maze',jsonb_build_object('cur',jsonb_build_object('deadline',stamp,'nextAt',stamp),
                             'snippet',jsonb_build_object('status','playing','until',2500))) where game_id=g;
 update game_sessions set paused_at=now() where game_id=g;
 set local role anon;
 if team_submit(g,t,k,0,'q-race-0','2') is not null then raise exception 'race reopened'; end if;
 reset role;
 perform pg_sleep(0.02);
 update game_sessions set paused_at=null where game_id=g returning * into s;
 stamp:=stamp+(s.pause_ms-before_ms)*interval '1 millisecond';
 if not coalesce(s.pause_ms>before_ms and s.melody->'raceDone'=history
   and (s.melody#>>'{race,startedAt}')::timestamptz=stamp
   and (s.melody#>>'{race,preparingAt}')::timestamptz=stamp-interval '4 seconds'
   and s.melody->'race' @> '{"seed":78,"D":42,"arenaId":"night","stage":"running"}'
   and (s.melody#>>'{rv,startedAt}')::timestamptz=stamp
   and (s.melody#>>'{duel,deadline}')::timestamptz=stamp
   and (s.melody#>>'{maze,cur,nextAt}')::timestamptz=stamp
   and (s.melody#>>'{duel,snippet,until}')::bigint=3500+s.pause_ms-before_ms
   and (s.melody#>>'{maze,snippet,until}')::bigint=2500+s.pause_ms-before_ms,false)
 then raise exception 'nested clocks not synchronized'; end if;
 update game_sessions set round_number=1,
   melody=jsonb_build_object('race',s.melody->'race','raceDone',history,
     'maze',jsonb_build_object('game',gen_random_uuid(),'cur',s.melody#>'{maze,cur}'),
     'duel',jsonb_build_object('round',0,'deadline',stamp),
     'remoteTiming',jsonb_build_object('hold',jsonb_build_object('started','bad timestamp')))
   where game_id=g returning * into s;
 update game_sessions set paused_at=now() where game_id=g;
 perform pg_sleep(0.02);
 update game_sessions set paused_at=null where game_id=g;
 if (select melody from game_sessions where game_id=g) is distinct from s.melody
 then raise exception 'changed clocks of other rounds'; end if;
end $$;

-- Мелодия. Используем уже остановленные часы, чтобы не зависеть от скорости машины.
do $$
declare
 g uuid:=gen_random_uuid(); a uuid:=gen_random_uuid(); b uuid:=gen_random_uuid();
 x uuid:=gen_random_uuid(); y uuid:=gen_random_uuid(); h timestamptz:=now()-interval '2 minutes';
 m jsonb; s game_sessions%rowtype; ans jsonb; stage_name text; remaining int;
begin
 m:=jsonb_build_object('key','0-1','stage','answering','order',jsonb_build_array(a,b),'turn',0,
    'deadline',h+interval '30 seconds');
 insert into game_sessions(game_id,phase,paused_at,melody) values(g,'question',h,m);
 set local role anon;
 perform topic_action(jsonb_build_object('op','register','ticket',x,'game',g,'team',a,'name','one','color','red'));
 perform topic_action(jsonb_build_object('op','register','ticket',y,'game',g,'team',b,'name','two','color','blue'));
 ans:=team_submit(g,a,x,0,'q-mel-0-1','during');
 if ans is null or (ans->>'accepted_at')::timestamptz < now() then raise exception 'frozen receipt'; end if;
 if team_submit(g,b,y,0,'q-mel-0-1','wrong team') is not null
   or team_submit(g,a,x,0,'q-mel-0-2','wrong track') is not null
 then raise exception '0028 team/track protection lost'; end if;
 reset role;
 update game_sessions set paused_at=null where game_id=g returning * into s;
 if (s.melody->>'deadline')::timestamptz is distinct from
     (m->>'deadline')::timestamptz + s.pause_ms*interval '1 millisecond'
 then raise exception 'melody resume'; end if;
 set local role anon;
 if team_submit(g,a,x,0,'q-mel-0-1','resumed') is null then raise exception 'early cutoff'; end if;
 reset role;
 -- Уже истёкший срок не открывается заново. Проверяем и вторую команду.
 foreach stage_name in array array['answering','passed'] loop
   foreach remaining in array array[-1,0,20] loop
     g:=gen_random_uuid(); a:=gen_random_uuid();
     insert into game_sessions(game_id,phase,paused_at,melody) values(g,'question',h,
       m||jsonb_build_object('order',jsonb_build_array(b,a),'turn',1,'stage',stage_name,
                             'deadline',h+make_interval(secs=>remaining)));
     set local role anon;
     perform topic_action(jsonb_build_object('op','register','ticket',x,'game',g,'team',a,'name','a','color','green'));
     if (team_submit(g,a,x,0,'q-mel-0-1','during') is not null) <> (remaining>0)
     then raise exception 'cutoff during pause % %',stage_name,remaining; end if;
     reset role;
     update game_sessions set paused_at=null where game_id=g;
     set local role anon;
     if (team_submit(g,a,x,0,'q-mel-0-1','after') is not null) <> (remaining>0)
     then raise exception 'cutoff after pause % %',stage_name,remaining; end if;
     reset role;
   end loop;
 end loop;
 -- Отложенный старт аукциона переносится вместе с окончанием.
 g:=gen_random_uuid();
 insert into game_sessions(game_id,phase,paused_at,melody) values(g,'question',h,
    m||jsonb_build_object('stage','bidding','bidOpensAt',h+interval '5 seconds'));
 update game_sessions set paused_at=null where game_id=g returning * into s;
 if (s.melody->>'bidOpensAt')::timestamptz is distinct from h+interval '5 seconds'+s.pause_ms*interval '1 millisecond'
 then raise exception 'bid opened too early'; end if;
end $$;

-- Тайные ставки и ответы принимаются по своей фазе и собственному дедлайну.
do $$
declare g uuid:=gen_random_uuid(); t uuid:=gen_random_uuid(); k uuid:=gen_random_uuid();
 h timestamptz:=now()-interval '2 minutes'; req jsonb; d jsonb;
begin
 req:=jsonb_build_object('ticket',k,'game',g,'team',t,'round',0,'rev',1);
 d:=jsonb_build_object('game',g,'rev',1,'phase','bid','deadline',floor(extract(epoch from h)*1000)+30000);
 insert into game_sessions(game_id,phase,paused_at,melody) values(g,'question',h,
   jsonb_build_object('wagers',jsonb_build_object('0',d)));
 perform topic_action(req||'{"op":"register","name":"one","color":"red"}');
 insert into topic_vault(game,rn,team,qid,cap,ticket) values(g,0,t,gen_random_uuid(),20,k);
 set local role anon;
 if (topic_action(req||'{"op":"bid","value":"7"}')->>'bid')::int is distinct from 7
 then raise exception 'missing wager'; end if;
 reset role;
 update game_sessions set paused_at=null where game_id=g;
 update game_sessions set melody=jsonb_set(melody,'{wagers,0,phase}','"answer"') where game_id=g;
 update game_sessions set paused_at=now() where game_id=g;
 set local role anon;
 if topic_action(req||'{"op":"answer","text":"ok"}')->>'reply' is distinct from 'ok'
 then raise exception 'missing wager answer'; end if;
 reset role;
end $$;
rollback;
select 'PAUSE OK';
