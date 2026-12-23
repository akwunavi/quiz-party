-- Только одноразовый стенд. Роли и заглушки зависимостей платформы.
create role anon;
create role authenticated;
create role service_role;
create schema auth;
create table auth.users(id uuid primary key, email text);
create function auth.uid() returns uuid language sql stable as $$
 select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
create schema storage;
create table storage.buckets(id text primary key,name text, public boolean);
create table storage.objects(id uuid primary key,bucket_id text);
alter table storage.objects enable row level security;
grant usage on schema auth,storage to anon,authenticated;
alter default privileges in schema public grant select,insert,update,delete on tables to anon,authenticated;
