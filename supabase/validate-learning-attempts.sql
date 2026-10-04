-- Run in the Supabase SQL Editor as postgres AFTER supabase/learning-attempts.sql.
-- Creates two random, temporary auth.users fixtures inside one transaction.
-- Direct SQL does not request confirmation emails. No existing users are edited.
-- A successful run ends with ROLLBACK and leaves no fixtures, data, or helpers.
-- If the editor stops on an assertion error, issue ROLLBACK before further work.

begin;

create temporary table rls_test_users (
  label text primary key,
  id uuid not null default gen_random_uuid()
) on commit drop;
insert into rls_test_users (label) values ('alice'), ('bob');
grant select on rls_test_users to authenticated, anon;

insert into auth.users (
  id, aud, role, email, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at
)
select id, 'authenticated', 'authenticated',
       'rls-validation-' || id::text || '@example.invalid', now(),
       '{"provider":"email","providers":["email"]}'::jsonb,
       '{}'::jsonb, now(), now()
from rls_test_users;

create function pg_temp.rls_assert(ok boolean, description text)
returns void language plpgsql security invoker as $function$
begin
  if ok is distinct from true then
    raise exception 'RLS validation failed: %', description;
  end if;
end;
$function$;

create function pg_temp.rls_expect_denied(statement text, description text)
returns void language plpgsql security invoker as $function$
declare denied boolean := false;
begin
  begin
    execute statement;
  exception when insufficient_privilege then
    denied := true;
  end;
  perform pg_temp.rls_assert(denied, description);
end;
$function$;

grant execute on function pg_temp.rls_assert(boolean, text) to authenticated, anon;
grant execute on function pg_temp.rls_expect_denied(text, text) to authenticated, anon;

-- Rollback-only attempt-history checks with disposable random fixtures.
set local role authenticated;
select set_config('request.jwt.claims', jsonb_build_object('sub', id, 'role', 'authenticated')::text, true),
       set_config('request.jwt.claim.sub', id::text, true)
from pg_temp.rls_test_users where label = 'alice';
do $test$
declare own_id uuid := (select id from pg_temp.rls_test_users where label='alice');
other_id uuid := (select id from pg_temp.rls_test_users where label='bob');
event_id uuid := gen_random_uuid(); affected integer;
begin
 insert into public.study_attempts(id,user_id,item_key,kind,correct,occurred_at)
 values(event_id,own_id,'test:0','listening',false,now()) on conflict(id) do nothing;
 get diagnostics affected = row_count;
 perform pg_temp.rls_assert(affected=1,'own insert succeeds');
 insert into public.study_attempts(id,user_id,item_key,kind,correct,occurred_at)
 values(event_id,own_id,'test:0','listening',false,now()) on conflict(id) do nothing;
 get diagnostics affected = row_count;
 perform pg_temp.rls_assert(affected=0,'UUID retry is idempotent');
 perform pg_temp.rls_assert((select count(*)=1 from public.study_attempts),'reads only own attempt');
 perform pg_temp.rls_expect_denied(format('insert into public.study_attempts(id,user_id,item_key,kind,correct,occurred_at) values(gen_random_uuid(),%L,%L,%L,false,now())',other_id,'forbidden:0','listening'),'cross-user insert denied');
 perform pg_temp.rls_expect_denied('update public.study_attempts set correct=true','attempt updates denied');
 perform pg_temp.rls_expect_denied('delete from public.study_attempts','attempt deletions denied');
end;
$test$;
select set_config('request.jwt.claims', jsonb_build_object('sub', id, 'role', 'authenticated')::text, true),
       set_config('request.jwt.claim.sub', id::text, true)
from pg_temp.rls_test_users where label = 'bob';
do $test$
declare own_id uuid := (select id from pg_temp.rls_test_users where label='bob');
begin
 perform pg_temp.rls_assert((select count(*)=0 from public.study_attempts),'second user cannot see first user');
 insert into public.study_attempts(id,user_id,item_key,kind,correct,occurred_at)
 values(gen_random_uuid(),own_id,'test:0','listening',true,now());
 perform pg_temp.rls_assert((select count(*)=1 from public.study_attempts),'second user reads only own attempt');
end;
$test$;
reset role;
set local role anon;
select set_config('request.jwt.claims','{}',true),set_config('request.jwt.claim.sub','',true);
do $test$
begin
 perform pg_temp.rls_expect_denied('select * from public.study_attempts','anonymous reads denied');
 perform pg_temp.rls_expect_denied('insert into public.study_attempts(id,user_id,item_key,kind,correct,occurred_at) values(gen_random_uuid(),gen_random_uuid(),''test:0'',''listening'',false,now())','anonymous inserts denied');
end;
$test$;
reset role;
rollback;
select 'PASS: attempt history isolates users, denies anonymous access, and retries without duplicates. All test fixtures rolled back.' as validation_result;
