alter table public.packs add column name text, add column status text, add column updated_at timestamptz;
alter table public.pack_questions add column question_text text, add column answer_note text;
alter table public.answers add column created_at timestamptz, add column accepted_at timestamptz;
create table public.question_shown(game_id uuid,round_number int,question_ref text,shown_at timestamptz);
create table public.pack_plays(pack_id uuid,game_id uuid,played_at timestamptz);
do $fixture$
declare p uuid:=gen_random_uuid(); g uuid:=gen_random_uuid(); r uuid:=gen_random_uuid(); q uuid:=gen_random_uuid(); t uuid:=gen_random_uuid(); active uuid:=gen_random_uuid();
begin
 insert into packs(id,name,status) values (p,'Synthetic','played');
 insert into pack_rounds(id,pack_id,position,mechanic,timer_seconds) values (r,p,1,'classic',45);
 insert into pack_questions(id,round_id,position,hidden,question_text,answer,media) values
 (q,r,1,false,'Тест','{"mode":"choice","correct_choice":"A","choices":[{"key":"A","text":"Да","token":"FORBIDDEN"}],"token":"FORBIDDEN"}','{"question":["FORBIDDEN"]}'),
 (gen_random_uuid(),r,2,true,'FORBIDDEN','{}','{}');
 insert into pack_plays values (p,g,now()),(p,active,now());
 insert into game_sessions(game_id,phase) values (active,'question');
 insert into teams(id,game_id,name) values (t,g,'Изподвыподверта'),(gen_random_uuid(),active,'FORBIDDEN');
 insert into answers(team_id,game_id,round_number,question_ref,answer_text,is_correct,accepted_at)
 values(t,g,0,'q-'||q,'A',true,now()),(t,g,0,'q-maze-res-0','FORBIDDEN',false,null);
 insert into question_shown values(g,0,'q-'||q,now()),(g,0,'q-missing',now());
end $fixture$;
