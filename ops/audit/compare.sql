BEGIN READ ONLY;
SET LOCAL statement_timeout='10s';
SET LOCAL search_path=pg_catalog,public;
WITH t AS (
 SELECT oid,relname,relrowsecurity,relforcerowsecurity FROM pg_class
 WHERE relnamespace='public'::regnamespace AND relkind IN ('r','p')
), parts(kind,definition) AS (
 SELECT 'tables',row(relname,relrowsecurity,relforcerowsecurity)::text FROM t
 UNION ALL SELECT 'cols',row(relname,attname,format_type(atttypid,atttypmod),attnotnull,attidentity,attgenerated)::text FROM t JOIN pg_attribute ON attrelid=t.oid WHERE attnum>0 AND NOT attisdropped
 UNION ALL SELECT 'defaults',row(relname,attname,pg_get_expr(adbin,adrelid))::text FROM t JOIN pg_attrdef ON adrelid=t.oid JOIN pg_attribute ON attrelid=t.oid AND attnum=adnum
 UNION ALL SELECT 'constraints',row(relname,pg_get_constraintdef(c.oid),convalidated)::text FROM t JOIN pg_constraint c ON conrelid=t.oid
 UNION ALL SELECT 'indexes',row(relname,pg_get_indexdef(indexrelid),indisvalid,indisready)::text FROM t JOIN pg_index ON indrelid=t.oid
 UNION ALL SELECT 'triggers',row(pg_get_triggerdef(g.oid),tgenabled)::text FROM t JOIN pg_trigger g ON tgrelid=t.oid WHERE NOT tgisinternal
 UNION ALL SELECT 'policies',row(tablename,policyname,permissive,roles,cmd,qual,with_check)::text FROM pg_policies WHERE schemaname='public'
 UNION ALL SELECT 'functions',pg_get_functiondef(p.oid) FROM pg_proc p WHERE pronamespace='public'::regnamespace AND prokind='f' AND NOT EXISTS(SELECT FROM pg_depend WHERE classid='pg_proc'::regclass AND objid=p.oid AND deptype='e')
 UNION ALL SELECT 'grants',row(relname,r,a,has_table_privilege(r,t.oid,a))::text FROM t CROSS JOIN unnest(ARRAY['anon','authenticated']) r CROSS JOIN unnest(ARRAY['SELECT','UPDATE','INSERT','DELETE']) a
)
SELECT kind,count(*),left(encode(sha256(convert_to(string_agg(definition,chr(10) ORDER BY definition COLLATE "C"),'UTF8')),'hex'),24) FROM parts GROUP BY kind ORDER BY kind;
ROLLBACK;
