-- Проверка записи с телефона без реальных данных.
begin;
do $$
declare
 g uuid; t uuid:=gen_random_uuid(); k uuid:=gen_random_uuid();
 p uuid; r uuid; q uuid; ref text; scenario text;
begin
 insert into packs(name) values('Тест сборки') returning id into p;
 insert into pack_rounds(pack_id,position,mechanic,timer_seconds) values(p,10,'anagram',30) returning id into r;
 insert into pack_questions(round_id,position,hidden) values(r,1,true);
 insert into pack_questions(round_id,position) values(r,10) returning id into q;
 insert into pack_questions(round_id,position) values(r,30);
 ref:='q-'||q;
 insert into game_sessions(pack_id,phase,timer_started_at) values(p,'question',clock_timestamp()) returning game_id into g;
 update game_sessions set paused_at=clock_timestamp() where game_id=g;
 set local role anon;
 perform topic_action(jsonb_build_object('op','register','ticket',k,'game',g,'team',t,'name','Одна','color','red'));
 if team_submit(g,t,k,0,ref,'Принят') is null then raise exception 'paused write'; end if;
 reset role;
 update game_sessions set paused_at=null where game_id=g;
 foreach scenario in array array['expired','reveal','next','waiting'] loop
   update game_sessions set question_index=case when scenario='next' then 1 else 0 end,
     reveal=(scenario='reveal'),timer_started_at=case when scenario='waiting' then null
     when scenario='expired' then clock_timestamp()-interval '31 seconds' else clock_timestamp() end where game_id=g;
   set local role anon;
   begin
     perform team_submit(g,t,k,0,ref,'Опоздали');
     raise exception 'accepted %', scenario;
   exception when sqlstate 'QS001' then null;
   end;
   reset role;
 end loop;
 if (select answer_text from answers where team_id=t and question_ref=ref) is distinct from 'Принят'
 then raise exception 'changed accepted answer'; end if;
end $$;
rollback;
