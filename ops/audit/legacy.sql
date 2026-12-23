insert into packs(name) values ('old');
insert into teams(name,game_id) values ('old',gen_random_uuid());
insert into answers(team_id,game_id,round_number,question_ref,answer_text,updated_at)
 select id,game_id,0,'legacy','fixture','2025-01-01T10:00:00Z' from teams;
