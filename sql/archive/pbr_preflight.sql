-- Read-only catalog checks for Ball Run online. Run in the Supabase SQL Editor as postgres.
-- Do not run pbr_setup.sql until the BEFORE column is all 'ok'.
-- This file does not read student rows, auth.users, or game tables.
-- It does not insert, update, delete, create, alter, drop, grant, or revoke.
-- It does not change Realtime Settings.
--
-- BEFORE  = state observed on rfmzuojgofcmjbestzfn before setup.
-- AFTER   = state required once sql/pbr_setup.sql has committed.
-- Run this whole file before setup, then run it again after setup.

with school as (
  select p.oid, p.prosecdef, p.provolatile, p.prosrc, p.proconfig
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public'
    and p.proname = 'pba_is_school'
    and pg_get_function_identity_arguments(p.oid) = ''
),
realtime_parent as (
  select c.relkind, c.relrowsecurity
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'realtime' and c.relname = 'messages'
),
realtime_policies as (
  select count(*)::int as n
  from pg_policy pol
  join pg_class c on c.oid = pol.polrelid
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'realtime'
),
named_policies as (
  select
    count(*) filter (where pol.polname = 'pba_pbr_realtime_recv')::int as recv,
    count(*) filter (where pol.polname = 'pba_pbr_realtime_presence')::int as presence
  from pg_policy pol
  join pg_class c on c.oid = pol.polrelid
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'realtime' and c.relname = 'messages'
),
public_tables as (
  select c.relname
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public'
    and c.relkind in ('r', 'p')
    and c.relname in ('rooms', 'players', 'matches', 'answers', 'bot_matches')
),
wrappers as (
  select count(*)::int as n
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname like 'pba\_pbr\_%' escape '\'
),
legacy as (
  select c.relname
  from pg_class c
  join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public'
    and c.relkind in ('r', 'p')
    and c.relname in ('ephy_attempts', 'ephy_quiz_results')
)
select * from (
  select 10 as ord, 'before' as phase, 'pba_is_school_exists' as check_id,
    case when exists (select 1 from school) then 'ok' else 'missing' end as observed
  union all
  select 20, 'before', 'pba_is_school_invoker_stable',
    case when exists (
      select 1 from school
      where prosecdef = false and provolatile = 's'
        and exists (
          select 1 from unnest(coalesce(proconfig, '{}'::text[])) cfg
          where cfg ~* '^search_path="?public"?$'
        )
        and prosrc ilike '%auth.jwt()%email%'
        and prosrc ilike '%@lstyoungkhl.edu.hk%'
        and prosrc not ilike '%user_metadata%'
    ) then 'ok' else 'mismatch' end
  union all
  select 30, 'before', 'pba_is_school_execute',
    case when exists (select 1 from school s
      where has_function_privilege('authenticated', s.oid, 'execute')
        and not has_function_privilege('anon', s.oid, 'execute')
    ) then 'ok' else 'mismatch' end
  union all
  select 40, 'before', 'pba_pbr_schema_absent',
    case when not exists (select 1 from pg_namespace where nspname = 'pba_pbr')
      then 'ok' else 'already_present' end
  union all
  select 50, 'before', 'pba_pbr_wrappers_absent',
    case when (select n from wrappers) = 0 then 'ok' else 'already_present' end
  union all
  select 60, 'before', 'realtime_messages_partitioned_rls',
    case when exists (select 1 from realtime_parent where relkind = 'p' and relrowsecurity)
      then 'ok' else 'mismatch' end
  union all
  select 70, 'before', 'realtime_topic_and_send',
    case when to_regprocedure('realtime.topic()') is not null
      and to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null
      then 'ok' else 'missing' end
  union all
  select 80, 'before', 'realtime_policy_count_zero',
    case when (select n from realtime_policies) = 0 then 'ok' else 'policies_exist' end
  union all
  select 90, 'before', 'public_game_tables_present',
    case when (select count(*) from public_tables) = 5 then 'ok' else 'missing_relation' end
  union all
  select 100, 'info', 'legacy_ephy_tables',
    coalesce((select string_agg(relname, ',' order by relname) from legacy), 'none')
  union all
  select 200, 'after', 'pba_pbr_schema_present',
    case when exists (select 1 from pg_namespace where nspname = 'pba_pbr')
      then 'ok' else 'missing' end
  union all
  select 210, 'after', 'pba_pbr_wrapper_count',
    case when (select n from wrappers) = 11 then 'ok' else (select n::text from wrappers) end
  union all
  select 220, 'after', 'pbr_realtime_policies',
    case when (select recv from named_policies) = 1
      and (select presence from named_policies) = 1
      and (select n from realtime_policies) = 2
      then 'ok' else 'mismatch' end
  union all
  select 230, 'after', 'school_function_unchanged',
    case when exists (
      select 1 from school
      where prosecdef = false and provolatile = 's'
        and exists (
          select 1 from unnest(coalesce(proconfig, '{}'::text[])) cfg
          where cfg ~* '^search_path="?public"?$'
        )
        and prosrc not ilike '%user_metadata%'
    ) then 'ok' else 'changed' end
  union all
  select 240, 'after', 'public_game_tables_still_present',
    case when (select count(*) from public_tables) = 5 then 'ok' else 'missing_relation' end
  union all
  select 250, 'after', 'anon_has_no_pba_pbr_table',
    case when not exists (
      select 1
      from pg_class c
      join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'pba_pbr'
        and c.relkind in ('r', 'p')
        and (
          has_table_privilege('anon', c.oid, 'select')
          or has_table_privilege('anon', c.oid, 'insert')
          or has_table_privilege('anon', c.oid, 'update')
          or has_table_privilege('anon', c.oid, 'delete')
        )
    ) then 'ok' else 'anon_grant' end
  union all
  select 300, 'upgrade', 'bot_fill_column',
    case when exists (
      select 1 from information_schema.columns
      where table_schema = 'pba_pbr' and table_name = 'rooms' and column_name = 'bot_fill'
    ) then 'ok' else 'missing' end
  union all
  select 310, 'upgrade', 'bots_table',
    case when to_regclass('pba_pbr.bots') is not null then 'ok' else 'missing' end
  union all
  select 320, 'upgrade', 'bot_fill_rpc',
    case when to_regprocedure('public.pba_pbr_bot_fill(boolean)') is not null
      and has_function_privilege('authenticated', 'public.pba_pbr_bot_fill(boolean)', 'execute')
      and not has_function_privilege('anon', 'public.pba_pbr_bot_fill(boolean)', 'execute')
      then 'ok' else 'missing' end
) checks
order by ord;
