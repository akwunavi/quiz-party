-- Только временное окружение.
select 'same_index_keys', indrelid::regclass, indkey, count(*) from pg_index
where indrelid in(select oid from pg_class where relnamespace='public'::regnamespace)
group by indrelid,indkey having count(*)>1;
select 'rls_off',relname from pg_class where relnamespace='public'::regnamespace and relkind='r' and not relrowsecurity;
select 'fk_without_leading_index',conrelid::regclass,conname from pg_constraint c
where c.contype='f' and c.connamespace='public'::regnamespace
and not exists (select from pg_index where indrelid=c.conrelid and indkey[0]=c.conkey[1] and indisvalid);
select 'definer_without_path',proname from pg_proc where pronamespace='public'::regnamespace and prosecdef
 and not exists(select from unnest(proconfig) x where x like 'search_path=%');
begin;
insert into teams(name,game_id)
select 'sample-'||i,g from (select gen_random_uuid() g from generate_series(1,100)) games cross join generate_series(1,24) i;
insert into answers(team_id,game_id,round_number,question_ref,answer_text)
select id,game_id,0,'sample-'||i,'sample' from teams cross join generate_series(1,20) i where name like 'sample-%';
analyze teams;
analyze answers;
select game_id as game,id as team from teams where name like 'sample-%' limit 1 \gset
set local role anon;
explain (analyze,summary, costs off,timing off)
select * from answers where game_id=:'game' and round_number=0 order by created_at,id limit 1000;
explain (analyze,summary,costs off,timing off)
select * from answers where game_id=:'game' and round_number=0 and team_id=:'team';
rollback;
