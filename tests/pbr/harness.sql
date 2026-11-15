-- LOCAL TEST ONLY. Refuses to run if a Supabase admin role exists.
-- Never point this file at the school project.

do $guard$
begin
  if exists (select 1 from pg_roles where rolname in ('supabase_admin', 'supabase_auth_admin')) then
    raise exception 'refusing to run the PBR test harness on a Supabase project';
  end if;
end
$guard$;

create schema if not exists auth;

create or replace function auth.uid()
returns uuid
language sql
stable
as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
$$;

create or replace function auth.jwt()
returns jsonb
language sql
stable
as $$
  select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb;
$$;

create or replace function public.pba_is_school()
returns boolean
language sql
stable
set search_path = public
as $$
  select coalesce(lower(auth.jwt() ->> 'email') like '%@lstyoungkhl.edu.hk', false);
$$;

create table if not exists public.results (
  id integer primary key
);

create table if not exists public.pbr_sentinel (
  id integer primary key,
  note text not null
);

insert into public.pbr_sentinel (id, note)
values (1, 'solo-results-untouched')
on conflict (id) do nothing;

-- Local stand-in for Supabase Realtime. Not the hosted Realtime service.
-- Production setup does not create this schema; it only attaches policies when
-- the real realtime.messages table is already present.
create schema if not exists realtime;

create table if not exists realtime.messages (
  id bigint generated always as identity primary key,
  topic text,
  extension text,
  event text,
  payload jsonb,
  private boolean
);

alter table realtime.messages enable row level security;

create or replace function realtime.topic()
returns text
language sql
stable
as $$
  select nullif(current_setting('pbr.test_topic', true), '');
$$;

do $roles$
begin
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
end
$roles$;

grant usage on schema realtime to authenticated;
grant select, insert on realtime.messages to authenticated;
grant usage, select on sequence realtime.messages_id_seq to authenticated;
grant execute on function realtime.topic() to authenticated;
revoke all on realtime.messages from anon;
