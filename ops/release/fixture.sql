create role anon;
create role authenticated;
create function is_editor() returns bool language sql as $$select false$$;
create table teams(id uuid primary key,name text,color text,icon text,last_seen_at timestamptz,game_id uuid);
create table answers(team_id uuid,game_id uuid,round_number int,question_ref text,answer_text text,
 stake numeric,is_correct bool,updated_at timestamptz,unique(team_id,question_ref));
create table game_sessions(game_id uuid,phase text,round_number int,melody jsonb,pack_id uuid,timer_started_at timestamptz);
create table packs(id uuid,is_private bool);
create table pack_rounds(id uuid,pack_id uuid,mechanic text,position int,timer_seconds int);
create table pack_questions(id uuid,position int,hidden bool,round_id uuid,answer jsonb,media jsonb);
create function answers_service_guard() returns trigger language plpgsql as $$begin /* q-blitz */ return new; end$$;
create trigger answers_service_guard before insert on answers for each row execute function answers_service_guard();
create trigger game_sessions_state_rev before update on game_sessions for each row execute function answers_service_guard();
insert into teams(id,name) values(gen_random_uuid(),'fixture');
