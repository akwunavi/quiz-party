-- Одноразовые данные. Прогоняется только из replay.sh.
insert into packs(name) values ('fixture') returning id as pack \gset
insert into pack_rounds(pack_id,position,mechanic,timer_seconds) values (:'pack',1,'four_pics',10) returning id as round1 \gset
insert into pack_rounds(pack_id,position,mechanic,timer_seconds) values (:'pack',2,'sprint',120) returning id as round2 \gset
insert into pack_questions(round_id,position,answer) values (:'round1',0,'{"mode":"free_text","correct":"test","accept":["test"]}') returning id as q1 \gset
insert into pack_questions(round_id,position) values (:'round2',0) returning id as q2 \gset
insert into game_sessions(pack_id,phase,melody) values (:'pack','question',jsonb_build_object('rv',jsonb_build_object('qid',:'q1'::text,'phase',3))) returning game_id as g \gset
insert into game_sessions(pack_id) values (:'pack') returning game_id as g2 \gset
insert into teams(game_id,name) values (:'g','fixture') returning id as team \gset
insert into teams(game_id,name) values (:'g2','fixture');
set role anon;
insert into answers(team_id,game_id,round_number,question_ref,answer_text) values (:'team',:'g',0,'q-'||:'q1','test');
select 1/((count(*)=1 and bool_and(stake=3 and accepted_at is not null))::int) as accepted from answers \gset
select 1/((jsonb_array_length(player_pack_questions(:'pack'))=2 and
  not ((player_pack_questions(:'pack')->0->'answer') ?| array['correct','accept']))::int) as filtered \gset
reset role;
update game_sessions set melody=jsonb_set(melody,'{rv,phase}','"review"') where game_id=:'g';
set role anon;
update answers set answer_text='late' where team_id=:'team';
select 1/((answer_text='test')::int) as unchanged from answers where team_id=:'team' \gset
reset role;
update game_sessions set round_number=1, melody='{}', timer_started_at=now()-interval '121 seconds' where game_id=:'g';
set role anon;
do $$
begin
  insert into answers(team_id,game_id,round_number,question_ref,answer_text)
    select t.id,t.game_id,1,'q-'||q.id,'late' from teams t join game_sessions s using(game_id)
    cross join (select player_pack_questions(pack_id)->1->>'id' as id from game_sessions where round_number=1) q where s.round_number=1;
  raise exception 'expected QS001';
exception when sqlstate 'QS001' then null;
end $$;
reset role;
update game_sessions set timer_started_at=now() where game_id=:'g';
set role anon;
insert into answers(team_id,game_id,round_number,question_ref,answer_text) values (:'team',:'g',1,'q-'||:'q2','test');
reset role;
select 1/((count(*)=2)::int) as total from answers \gset
insert into pack_plays(pack_id,game_id) values (:'pack',:'g');
insert into question_shown(game_id,round_number,question_ref) values (:'g',0,'q-'||:'q1');
insert into blitz_state(game_id,round_number) values (:'g',2);
insert into question_ratings(game_id,team_id,question_ref,rating) values (:'g',:'team','q-'||:'q1',5);
insert into topic_devices(team,game,ticket) values (:'team',:'g',gen_random_uuid());
insert into topic_vault(game,rn,team,qid,cap,bid) values (:'g',3,:'team',:'q1',100,10);
begin;
delete from answers where game_id=:'g';
delete from teams where game_id=:'g';
select 'cleanup', (select count(*) from answers),(select count(*) from teams),
 (select count(*) from question_ratings),(select count(*) from topic_devices),(select count(*) from topic_vault),
 (select count(*) from pack_plays),(select count(*) from question_shown),(select count(*) from blitz_state);
rollback;
