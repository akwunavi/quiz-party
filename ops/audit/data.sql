-- Контроль целостности только на синтетической базе.
select format('select %L, count(*), encode(sha256(convert_to(coalesce(string_agg(to_jsonb(rowdata)::text,chr(10) order by to_jsonb(rowdata)::text),''''),''UTF8'')),''hex'') from %I.%I rowdata',tablename,schemaname,tablename)
from pg_tables where schemaname in ('public','storage','auth') order by 1
\gexec
