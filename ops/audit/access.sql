-- Одноразовые команды после 0027. Все изменения откатываются.
begin;
do $$
declare
 v uuid:=gen_random_uuid(); u uuid:=gen_random_uuid(); g uuid; h uuid; a uuid:=gen_random_uuid(); b uuid:=gen_random_uuid();
 x uuid:=gen_random_uuid(); y uuid:=gen_random_uuid(); z uuid:=gen_random_uuid();
 code text; receipt jsonb; sheet jsonb; n int;
begin
 insert into auth.users(id) values(u),(v);
 insert into editor_roles(user_id,role) values(u,'editor'),(v,'editor');
 insert into game_sessions(created_by,phase,melody) values(u,'question','{"race":{"stage":"betting"}}') returning game_id into g;
 insert into game_sessions(created_by) values(u) returning game_id into h;
 perform set_config('request.jwt.claim.sub','',true);
 set local role anon;
 perform topic_action(jsonb_build_object('op','register','ticket',x,'game',g,'team',a,'name','one','color','red'));
 perform topic_action(jsonb_build_object('op','register','ticket',y,'game',g,'team',b,'name','two','color','blue'));
 perform team_presence(g,a,x);
 receipt:=team_submit(g,a,x,0,'q-one','first',3,true);
 if receipt is null then raise exception 'missing receipt'; end if;
 if team_submit(g,a,x,0,'q-one','second')->>'id' is distinct from receipt->>'id' then raise exception 'retry'; end if;
 perform team_submit(g,b,y,0,'q-one','other');
 if team_submit(g,a,x,0,'q-paper-0','service') is not null then raise exception 'service'; end if;
 if team_submit(g,a,x,1,'q-two','future') is not null then raise exception 'round'; end if;
 if exists(select from answers where game_id=g) then raise exception 'read'; end if;
 begin
  insert into answers(game_id,team_id,round_number,question_ref) values(g,a,0,'q-direct');
  raise exception 'direct';
 exception when insufficient_privilege then null; end;
 begin
  perform team_submit(g,b,x,0,'q-one','foreign');
  raise exception 'team';
 exception when sqlstate 'QT403' then null; end;
 begin
  perform team_sheet(h,a,x,0);
  raise exception 'game';
 exception when sqlstate 'QT403' then null; end;
 perform team_submit(g,a,x,0,'q-race-0','4');
 perform team_submit(g,b,y,0,'q-race-0','4');
 sheet:=team_sheet(g,a,x,0,true);
 if sheet->'counts' is distinct from '[0,0,0,2,0]'::jsonb or jsonb_array_length(sheet->'rows')<>2
   or not (sheet->'rows' @> '[{"answer_text":"second","stake":3}]')
   or exists(select from jsonb_array_elements(sheet->'rows') elem where elem->>'team_id'<>a::text)
 then raise exception 'sheet'; end if;
 reset role;
 insert into topic_vault(game,rn,team,qid,cap,bid,reply,ticket)
 values(g,0,a,gen_random_uuid(),10,5,'reply',x);
 set local role authenticated;
 perform set_config('request.jwt.claim.sub',v::text,true);
 begin
  perform issue_transfer(g,a);
  raise exception 'other host';
 exception when insufficient_privilege then null; end;
 perform set_config('request.jwt.claim.sub',u::text,true);
 update answers set is_correct=true where id=(receipt->>'id')::uuid;
 get diagnostics n=row_count;
 if n<>1 or (select count(*) from answers where game_id=g)<>4 then raise exception 'editor'; end if;
 code:=issue_transfer(g,a);
 reset role;
 update team_transfers set expires=clock_timestamp()-interval '1 second' where team=a;
 set local role anon;
 begin
  perform claim_transfer(g,code,z);
  raise exception 'expired';
 exception when insufficient_privilege then null; end;
 set local role authenticated;
 code:=issue_transfer(g,a);
 perform set_config('request.jwt.claim.sub','',true);
 set local role anon;
 if claim_transfer(g,code,z)->>'id' is distinct from a::text then raise exception 'claim'; end if;
 perform claim_transfer(g,code,z);
 perform team_presence(g,a,z);
 begin
  perform claim_transfer(g,code,x);
  raise exception 'reuse';
 exception when insufficient_privilege then null; end;
 begin
  perform team_sheet(g,a,x,0);
  raise exception 'old phone';
 exception when sqlstate 'QT403' then null; end;
 if not (team_sheet(g,a,z,0)->'rows' @> '[{"answer_text":"second","is_correct":true}]') then raise exception 'recovery'; end if;
 begin
  perform team_submit(g,a,x,0,'q-one','stale');
  raise exception 'revoked writer';
 exception when sqlstate 'QT403' then null; end;
 reset role;
 if not exists(select from topic_vault where game=g and team=a and ticket=z and bid=5 and reply='reply')
 then raise exception 'vault'; end if;
end $$;
rollback;
select 'TEAM ACCESS OK';
