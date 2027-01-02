-- Только одноразовый стенд replay.sh. Проверяем RPC от лица телефона.
begin;
do $$
declare
 g uuid; t uuid:=gen_random_uuid(); k uuid:=gen_random_uuid(); q uuid:=gen_random_uuid();
 removed jsonb; d jsonb; req jsonb; bad jsonb; receipt jsonb; rejected boolean;
begin
 if has_table_privilege('anon','public.topic_vault','SELECT')
   or has_table_privilege('authenticated','public.topic_vault','SELECT')
   or not has_function_privilege('authenticated','public.topic_action(jsonb)','EXECUTE')
 then raise exception 'topic privileges'; end if;
 set local role anon;
 if topic_action('{"op":"check"}') is distinct from '{}'::jsonb
   or topic_action('{"op":"check","capability":"unknown"}') is distinct from '{}'::jsonb
   or topic_action('{"op":"check","capability":"answersFromRead"}') is distinct from '{"answersFromRead":true}'::jsonb
 then raise exception 'topic capability'; end if;
 reset role;
 select jsonb_agg(gen_random_uuid()) into removed from generate_series(1,9);
 insert into game_sessions(phase) values('question') returning game_id into g;
 req:=jsonb_build_object('game',g,'team',t,'ticket',k,'round',0,'rev',5);
 perform topic_action(req||'{"op":"register","name":"one","color":"red"}');
 insert into topic_vault(game,rn,team,qid,cap,bid,ticket) values(g,0,t,q,70,35,k);
 d:=jsonb_build_object('game',g,'round',0,'rev',5,'phase','read','deadline',0,
   'order',jsonb_build_array(t),'topics',removed||jsonb_build_array(q),'removed',removed);
 update game_sessions set melody=jsonb_build_object('wagers',jsonb_build_object('0',d)) where game_id=g;
 req:=req||jsonb_build_object('op','answer','qid',q,'sourcePhase','read','text',' Кот ');
 set local role anon;
 receipt:=topic_action(req);
 if receipt->>'reply' is distinct from 'Кот' or receipt->>'bid' is distinct from '35'
 then raise exception 'read receipt'; end if;
 if topic_action(req||'{"op":"status"}') is distinct from
   jsonb_build_object('legacy','[]'::jsonb,'ready',jsonb_build_array(t),'sent',jsonb_build_array(t))
 then raise exception 'public status'; end if;
 reset role;

 d:=d||jsonb_build_object('phase','answer','rev',6,'readRev',5,
   'deadline',floor(extract(epoch from clock_timestamp())*1000)+60000);
 update game_sessions set melody=jsonb_set(melody,'{wagers,0}',d) where game_id=g;
 set local role anon;
 if topic_action(req||'{"text":"Кит"}')->>'reply' is distinct from 'Кит'
 then raise exception 'read to answer'; end if;
 for bad in select value from jsonb_array_elements(jsonb_build_array(
    req-'qid', req-'sourcePhase', req||'{"rev":4}', req||'{"op":"mine"}',
    req||'{"op":"status"}', req||'{"op":"bid","value":12}', req||'{"sourcePhase":"answer"}',
    req||jsonb_build_object('qid',removed->>0), req||jsonb_build_object('ticket',gen_random_uuid()),
    req||jsonb_build_object('team',gen_random_uuid()), req||'{"round":1}',
    req||'{"rev":6,"text":" "}', req||jsonb_build_object('rev',6,'text',repeat('x',501))
 )) loop
   rejected:=false;
   begin perform topic_action(bad);
   exception when raise_exception then rejected:=true; end;
   if not rejected then raise exception 'accepted stale or invalid request'; end if;
 end loop;
 if topic_action(req||'{"op":"mine","rev":6}')->>'reply' is distinct from 'Кит'
 then raise exception 'answer lost'; end if;
 reset role;

 for bad in select value from jsonb_array_elements(jsonb_build_array(
   d-'readRev', d||jsonb_build_object('extra',t), d||'{"deadline":0}', d||'{"rev":7}',
   d||'{"phase":"checking"}'
 )) loop
   update game_sessions set melody=jsonb_set(melody,'{wagers,0}',bad) where game_id=g;
   set local role anon;
   rejected:=false;
   begin perform topic_action(req);
   exception when raise_exception then rejected:=true; end;
   reset role;
   if not rejected then raise exception 'accepted answer after turn or deadline'; end if;
 end loop;
 if not exists(select from topic_vault where game=g and team=t and bid=35 and reply='Кит')
   or exists(select from answers where game_id=g)
 then raise exception 'private result changed'; end if;
end $$;
rollback;
select 'TOPIC ANSWERS OK';
