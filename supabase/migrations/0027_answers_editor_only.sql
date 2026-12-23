-- Только после перехода телефонов на 0026. Старые клиенты потеряют доступ.
begin;
set local lock_timeout='3s';
do $$ begin
  if to_regprocedure('public.team_submit(uuid,uuid,uuid,int,text,text,numeric,boolean)') is null
    or to_regprocedure('public.team_sheet(uuid,uuid,uuid,int,boolean)') is null then
    raise exception 'Сначала установите 0026';
  end if;
end $$;
alter table public.answers enable row level security;
drop policy if exists answers_editor_only on public.answers;
create policy answers_editor_only on public.answers as restrictive for all to anon,authenticated
  using (public.is_editor()) with check (public.is_editor());
drop policy if exists teams_editor_update on public.teams;
create policy teams_editor_update on public.teams as restrictive for update to anon,authenticated
  using (public.is_editor()) with check (public.is_editor());
commit;
