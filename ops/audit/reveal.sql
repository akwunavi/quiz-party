-- Одноразовая игра. Позиции с пропусками, первый вопрос скрыт.
begin;
do $$
declare
 g uuid; t uuid:=gen_random_uuid(); k uuid:=gen_random_uuid();
 b uuid:=gen_random_uuid(); x uuid:=gen_random_uuid();
 p uuid; r uuid; q uuid; following uuid; ref text; receipt jsonb; original public.answers;
begin
 insert into packs(name) values('Три попытки') returning id into p;
 insert into pack_rounds(pack_id,position,mechanic) values(p,10,'four_pics') returning id into r;
 insert into pack_questions(round_id,position,hidden) values(r,1,true);
 insert into pack_questions(round_id,position) values(r,20) returning id into q;
 insert into pack_questions(round_id,position) values(r,40) returning id into following;
 ref:='q-'||q;
 insert into game_sessions(pack_id,phase,melody) values(p,'question',
   jsonb_build_object('rv',jsonb_build_object('qid',q,'phase',2))) returning game_id into g;
 update game_sessions set paused_at=clock_timestamp() where game_id=g;
 set local role anon;
 perform topic_action(jsonb_build_object('op','register','ticket',k,'game',g,'team',t,'name','Отправили','color','red'));
 perform topic_action(jsonb_build_object('op','register','ticket',x,'game',g,'team',b,'name','Опоздали','color','blue'));
 receipt:=team_submit(g,t,k,0,ref,'Морковь',1,true);
 if receipt->>'stake' is distinct from '2' then raise exception 'receipt phase'; end if;
 if team_submit(g,t,k,0,ref,'Морковь',1,true)->>'id' is distinct from receipt->>'id'
   then raise exception 'retry changed identity'; end if;
 reset role;
 update game_sessions set paused_at=null where game_id=g;
 update answers set is_correct=true where team_id=t;
 select * into strict original from answers where team_id=t;
 update game_sessions set question_index=1 where game_id=g;
 -- Пульт уже переключил вопрос, проектор ещё не обновил rv.
 set local role anon;
 if team_submit(g,b,x,0,ref,'Поздно',1,true) is not null then raise exception 'old rv accepted'; end if;
 reset role;
 update game_sessions set melody=jsonb_build_object('rv',jsonb_build_object('qid',following,'phase',1)) where game_id=g;
 set local role anon;
 if team_submit(g,t,k,0,ref,'Репа',1,true) is not null then raise exception 'old answer edited'; end if;
 if team_submit(g,b,x,0,ref,'Поздно',1,true) is not null then raise exception 'late insert'; end if;
 if team_submit(g,b,x,0,'q-'||following,'Новый',1,true) is null then raise exception 'next blocked'; end if;
 reset role;
 if (select count(*) from answers where game_id=g)<>2 or
    (select a from answers a where a.id=original.id) is distinct from original then raise exception 'score changed'; end if;
 update game_sessions set phase='scoreboard' where game_id=g;
 set local role anon;
 if team_submit(g,b,x,0,'q-'||following,'Правка',1,true) is not null then raise exception 'closed round'; end if;
 reset role;
 insert into pack_rounds(pack_id,position,mechanic) values(p,30,'melody');
 update game_sessions set phase='question',round_number=1,question_index=0,melody='{}' where game_id=g;
 set local role anon;
 if team_submit(g,b,x,1,ref,'Другой раунд') is not null then raise exception 'wrong round'; end if;
 if team_submit(g,b,x,1,'q-mel-1-0-bid','4') is null then raise exception 'other mechanic'; end if;
 reset role;
end $$;
rollback;
select 'REVEAL OK';
