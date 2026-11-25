-- WARNING (v7.13): do not re-run this file on a database that already has
-- Ball Run online. It restores the historical 120-second / 60 KM race
-- (official_km cruise 0.05, start_race, tick, submit_answer, score_answer).
-- Current duration, goal, cruise, and score live in sql/pbr_online_180s_130km.sql.
--
-- Ball Run online (PBR) — manual setup. The user runs this in the Supabase SQL Editor.
-- This file does not change Realtime Settings and does not replace public.pba_is_school().
-- Run sql/pbr_preflight.sql first. It only reads the catalog.
-- Do not add schema pba_pbr to Exposed schemas.
-- Do not put the service_role key in the browser.
-- Rollback: sql/pbr_rollback.sql
--
-- Private-channel authorization is separate from the project switch
-- "Allow public access". Leave that switch as it is. A private:true join
-- checks realtime.messages RLS whether or not public channels are also allowed.
-- Turning the switch off only rejects joins that are not private, and the
-- dashboard reconnects every Realtime client when the setting changes.
--
-- Tables live in pba_pbr, not public. Hosted public already has rooms,
-- players, matches, answers, and bot_matches; this script does not touch them.
--
-- Safer than the planning sketch: security definer functions stay in unexposed
-- schema pba_pbr. public wrappers are security invoker and only forward the call.
-- Tables have RLS on and no policies (default deny) and no grants to anon or
-- authenticated. Existing public.results / question_attempts / user_profiles
-- policies are not modified.

create extension if not exists pgcrypto;

do $chk$
begin
  if to_regprocedure('public.pba_is_school()') is null then
    raise exception 'pba_pbr setup requires existing public.pba_is_school(). Refusing to create or replace it.';
  end if;
end
$chk$;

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

create schema if not exists pba_pbr;

revoke all on schema pba_pbr from public;
grant usage on schema pba_pbr to authenticated;

do $hash$
declare
  loc text;
begin
  select n.nspname into loc
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where p.proname = 'digest'
    and pg_get_function_identity_arguments(p.oid) = 'text, text'
  limit 1;
  if loc is null then
    raise exception 'pgcrypto digest(text, text) is required';
  end if;
  execute format(
    'create or replace function pba_pbr.sha256_hex(p_text text) returns text language sql immutable set search_path = %1$I as $f$ select encode(%1$I.digest($1, ''sha256''), ''hex'') $f$',
    loc
  );
end
$hash$;

create sequence if not exists pba_pbr.event_seq;

create table if not exists pba_pbr.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  route_id text not null,
  status text not null default 'lobby'
    check (status in ('lobby', 'countdown', 'racing', 'results', 'closed')),
  host_id uuid not null,
  cap integer not null default 6 check (cap = 6),
  bot_fill boolean not null default true,
  state_seq bigint not null default 0,
  created_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp(),
  results_expires_at timestamptz,
  hard_expires_at timestamptz not null default (clock_timestamp() + interval '24 hours'),
  closed_at timestamptz
);

alter table pba_pbr.rooms add column if not exists bot_fill boolean not null default true;

do $code_key$
declare
  r record;
begin
  for r in
    select con.conname
      from pg_constraint con
      join pg_class c on c.oid = con.conrelid
      join pg_namespace n on n.oid = c.relnamespace
     where n.nspname = 'pba_pbr'
       and c.relname = 'rooms'
       and con.contype = 'u'
       and pg_get_constraintdef(con.oid) ilike '%(code)%'
  loop
    execute format('alter table pba_pbr.rooms drop constraint %I', r.conname);
  end loop;
end
$code_key$;

create unique index if not exists pba_pbr_rooms_live_code
  on pba_pbr.rooms (code)
  where status <> 'closed';

create table if not exists pba_pbr.seats (
  room_id uuid not null references pba_pbr.rooms(id) on delete cascade,
  user_id uuid not null,
  seat_no integer not null check (seat_no between 1 and 6),
  display_name text not null,
  avatar_url text,
  ready boolean not null default false,
  joined_at timestamptz not null default clock_timestamp(),
  last_seen_at timestamptz not null default clock_timestamp(),
  primary key (room_id, user_id),
  unique (room_id, seat_no)
);

create table if not exists pba_pbr.bank_uploads (
  room_id uuid not null references pba_pbr.rooms(id) on delete cascade,
  user_id uuid not null,
  canon jsonb not null,
  content_hash text not null,
  updated_at timestamptz not null default clock_timestamp(),
  primary key (room_id, user_id)
);

create table if not exists pba_pbr.races (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references pba_pbr.rooms(id) on delete cascade,
  route_id text not null,
  status text not null check (status in ('countdown', 'racing', 'results', 'closed')),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  source_hash text not null,
  snapshot_hash text not null,
  created_at timestamptz not null default clock_timestamp(),
  finished_at timestamptz
);

create table if not exists pba_pbr.snapshot_items (
  race_id uuid not null references pba_pbr.races(id) on delete cascade,
  ord integer not null check (ord >= 0),
  qid text not null,
  prompt text not null,
  options jsonb not null,
  answer_idx integer not null check (answer_idx between 0 and 3),
  primary key (race_id, ord)
);

create table if not exists pba_pbr.runners (
  race_id uuid not null references pba_pbr.races(id) on delete cascade,
  user_id uuid not null,
  seat_no integer not null check (seat_no between 1 and 6),
  scored_km numeric(12,4) not null default 0,
  frozen_km numeric(12,4),
  combo integer not null default 0,
  max_combo integer not null default 0,
  correct_n integer not null default 0,
  wrong_n integer not null default 0,
  answered_n integer not null default 0,
  next_ord integer not null default 0,
  golden_left integer not null default 3 check (golden_left between 0 and 3),
  golden_armed boolean not null default false,
  served_at timestamptz,
  lock_until timestamptz,
  status text not null default 'racing'
    check (status in ('racing', 'finished', 'time', 'dnf', 'quit')),
  finish_at timestamptz,
  finish_seq bigint,
  event_at timestamptz,
  event_seq bigint not null default 0,
  place integer,
  champion boolean not null default false,
  tied boolean not null default false,
  primary key (race_id, user_id)
);

create table if not exists pba_pbr.bots (
  race_id uuid not null references pba_pbr.races(id) on delete cascade,
  bot_no integer not null check (bot_no between 1 and 5),
  scientist_id text not null,
  display_name text not null,
  pace numeric(8,4) not null check (pace > 0),
  phase numeric(12,8) not null,
  finish_at timestamptz,
  status text not null default 'racing' check (status in ('racing', 'finished', 'time')),
  finish_seq bigint,
  frozen_km numeric(12,4),
  place integer,
  champion boolean not null default false,
  tied boolean not null default false,
  bot_id uuid not null,
  primary key (race_id, bot_no),
  unique (race_id, bot_id)
);

create table if not exists pba_pbr.submissions (
  id bigint generated always as identity primary key,
  race_id uuid not null references pba_pbr.races(id) on delete cascade,
  user_id uuid not null,
  ord integer not null,
  choice integer not null check (choice between 0 and 3),
  idem_key uuid not null,
  accepted_at timestamptz not null default clock_timestamp(),
  correct boolean not null,
  km_delta numeric(12,4) not null,
  scored_km_after numeric(12,4) not null,
  unique (race_id, user_id, idem_key),
  unique (race_id, user_id, ord)
);

create table if not exists pba_pbr.results (
  race_id uuid not null references pba_pbr.races(id) on delete cascade,
  user_id uuid not null,
  room_id uuid not null,
  route_id text not null,
  place integer,
  tied boolean not null default false,
  champion boolean not null default false,
  distance_km numeric(12,4) not null,
  correct_n integer not null,
  max_combo integer not null,
  outcome text not null,
  created_at timestamptz not null default clock_timestamp(),
  primary key (race_id, user_id)
);

create table if not exists pba_pbr.rate_hits (
  user_id uuid not null,
  action text not null,
  at timestamptz not null default clock_timestamp()
);

create index if not exists pbr_seats_user_idx on pba_pbr.seats (user_id);
create index if not exists pbr_races_room_idx on pba_pbr.races (room_id, created_at desc);
create index if not exists pbr_races_open_idx on pba_pbr.races (status, ends_at);
create index if not exists pbr_rate_idx on pba_pbr.rate_hits (user_id, action, at);
create index if not exists pbr_rooms_hard_idx on pba_pbr.rooms (hard_expires_at);

alter table pba_pbr.rooms enable row level security;
alter table pba_pbr.seats enable row level security;
alter table pba_pbr.bank_uploads enable row level security;
alter table pba_pbr.races enable row level security;
alter table pba_pbr.snapshot_items enable row level security;
alter table pba_pbr.runners enable row level security;
alter table pba_pbr.bots enable row level security;
alter table pba_pbr.submissions enable row level security;
alter table pba_pbr.results enable row level security;
alter table pba_pbr.rate_hits enable row level security;

revoke all on all tables in schema pba_pbr from public;
revoke all on all sequences in schema pba_pbr from public;
do $rev$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on all tables in schema pba_pbr from anon';
    execute 'revoke all on all sequences in schema pba_pbr from anon';
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on all tables in schema pba_pbr from authenticated';
    execute 'revoke all on all sequences in schema pba_pbr from authenticated';
  end if;
end
$rev$;

create or replace function pba_pbr.boom(p_code text)
returns void
language plpgsql
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
begin
  raise exception 'pbr:%', p_code using errcode = 'P0001';
end;
$$;

create or replace function pba_pbr.require_user()
returns uuid
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    perform pba_pbr.boom('unauthenticated');
  end if;
  if not public.pba_is_school() then
    perform pba_pbr.boom('forbidden');
  end if;
  return v_uid;
end;
$$;

create or replace function pba_pbr.clean_name()
returns text
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  meta jsonb := coalesce(auth.jwt() -> 'user_metadata', '{}'::jsonb);
  n text := btrim(left(coalesce(meta->>'full_name', meta->>'name', meta->>'display_name', ''), 48));
begin
  if n = '' or position('@' in n) > 0 then
    return '賽手';
  end if;
  return n;
end;
$$;

create or replace function pba_pbr.clean_avatar()
returns text
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  meta jsonb := coalesce(auth.jwt() -> 'user_metadata', '{}'::jsonb);
  v text := btrim(coalesce(meta->>'avatar_url', meta->>'picture', ''));
begin
  if v = '' or length(v) > 400 or position('@' in v) > 0 or v !~ '^https://[^[:space:]"'']+$' then
    return null;
  end if;
  return v;
end;
$$;

create or replace function pba_pbr.enforce_rate(p_action text, p_limit integer, p_window interval)
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  n integer;
begin
  if v_uid is null then
    perform pba_pbr.boom('unauthenticated');
  end if;
  perform pg_advisory_xact_lock(hashtext(v_uid::text), hashtext(p_action));
  delete from pba_pbr.rate_hits
   where user_id = v_uid and action = p_action and at < clock_timestamp() - p_window;
  select count(*) into n
    from pba_pbr.rate_hits
   where user_id = v_uid and action = p_action and at >= clock_timestamp() - p_window;
  if n >= p_limit then
    perform pba_pbr.boom('rate_limited');
  end if;
  insert into pba_pbr.rate_hits(user_id, action) values (v_uid, p_action);
end;
$$;

create or replace function pba_pbr.canon_bank(p_payload jsonb)
returns jsonb
language plpgsql
immutable
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_len integer;
  v_out jsonb;
  v_dup integer;
begin
  if p_payload is null or jsonb_typeof(p_payload) <> 'object' or jsonb_typeof(p_payload -> 'questions') <> 'array' then
    perform pba_pbr.boom('bad_bank');
  end if;
  if octet_length(p_payload::text) > 500000 then
    perform pba_pbr.boom('bad_bank');
  end if;
  v_len := jsonb_array_length(p_payload -> 'questions');
  if v_len < 1 or v_len > 400 then
    perform pba_pbr.boom('bad_bank');
  end if;

  with raw as (
    select value as item
    from jsonb_array_elements(p_payload -> 'questions')
  ), norm as (
    select
      btrim(item->>'qid') as qid,
      btrim(item->>'prompt') as prompt,
      item->'options' as options,
      case
        when (item->>'answer') ~ '^[0-3]$' then (item->>'answer')::integer
        else null
      end as answer
    from raw
  )
  select
    count(*) filter (where qid is null or qid = '' or length(qid) > 80
      or prompt is null or prompt = '' or length(prompt) > 4000
      or options is null or jsonb_typeof(options) <> 'array' or jsonb_array_length(options) <> 4
      or answer is null
      or btrim(coalesce(options->>0, '')) = '' or length(options->>0) > 2000
      or btrim(coalesce(options->>1, '')) = '' or length(options->>1) > 2000
      or btrim(coalesce(options->>2, '')) = '' or length(options->>2) > 2000
      or btrim(coalesce(options->>3, '')) = '' or length(options->>3) > 2000),
    count(*) - count(distinct qid)
  into v_len, v_dup
  from norm;

  if v_len > 0 or v_dup > 0 then
    perform pba_pbr.boom('bad_bank');
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'answer', answer,
    'options', jsonb_build_array(
      btrim(options->>0), btrim(options->>1), btrim(options->>2), btrim(options->>3)
    ),
    'prompt', prompt,
    'qid', qid
  ) order by qid), '[]'::jsonb)
  into v_out
  from (
    select
      btrim(item->>'qid') as qid,
      btrim(item->>'prompt') as prompt,
      item->'options' as options,
      (item->>'answer')::integer as answer
    from jsonb_array_elements(p_payload -> 'questions') item
  ) s;

  return v_out;
end;
$$;

create or replace function pba_pbr.rank_rows(p_rows jsonb)
returns jsonb
language sql
immutable
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  with rows as (
    select *
    from jsonb_to_recordset(coalesce(p_rows, '[]'::jsonb)) as x(
      user_id uuid,
      outcome text,
      distance numeric,
      event_at timestamptz,
      event_seq bigint,
      finish_at timestamptz,
      finish_seq bigint
    )
  ), keyed as (
    select
      user_id,
      outcome,
      coalesce(distance, 0) as distance,
      case
        when outcome = 'finished' then 0
        when outcome in ('dnf', 'quit') then 2
        else 1
      end as bucket,
      case when outcome = 'finished' then coalesce(extract(epoch from finish_at), 1e15) else 0 end as fin_at,
      case when outcome = 'finished' then coalesce(finish_seq, 0) else 0 end as fin_seq,
      case when outcome = 'finished' then 0 else -coalesce(distance, 0) end as dist_key,
      case when outcome = 'finished' then 0 else coalesce(extract(epoch from event_at), 1e15) end as ev_at,
      case when outcome = 'finished' then 0 else coalesce(event_seq, 0) end as ev_seq
    from rows
  ), ranked as (
    select
      user_id,
      outcome,
      bucket,
      rank() over (order by bucket, fin_at, fin_seq, dist_key, ev_at, ev_seq) as place,
      count(*) over (partition by bucket, fin_at, fin_seq, dist_key, ev_at, ev_seq) as peers
    from keyed
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', user_id,
    'outcome', outcome,
    'place', place,
    'tied', peers > 1,
    'champion', place = 1 and bucket < 2
  )), '[]'::jsonb)
  from ranked;
$$;

create or replace function pba_pbr.official_km(
  p_scored numeric,
  p_frozen numeric,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz
) returns numeric
language sql
immutable
as $$
  select case
    when p_frozen is not null then p_frozen
    when p_starts is null then coalesce(p_scored, 0)
    else round(
      coalesce(p_scored, 0) + numeric '0.05' * greatest(
        0,
        extract(epoch from (least(coalesce(p_asof, clock_timestamp()), coalesce(p_ends, p_asof, clock_timestamp())) - p_starts))
      ),
      4
    )
  end;
$$;

create or replace function pba_pbr.latest_race(p_room uuid)
returns pba_pbr.races
language sql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  select * from pba_pbr.races
  where room_id = p_room
  order by created_at desc
  limit 1;
$$;

create or replace function pba_pbr.apply_ranking(p_race uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_rows jsonb;
  v_ranked jsonb;
  v_room uuid;
  v_route text;
begin
  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', user_id,
    'outcome', status,
    'distance', distance_km,
    'event_at', event_at,
    'event_seq', event_seq,
    'finish_at', finish_at,
    'finish_seq', finish_seq
  )), '[]'::jsonb)
  into v_rows
  from (
    select user_id, status, coalesce(frozen_km, scored_km) as distance_km,
           event_at, event_seq, finish_at, finish_seq
      from pba_pbr.runners
     where race_id = p_race
    union all
    select bot_id, status, coalesce(frozen_km, 0),
           finish_at, coalesce(finish_seq, 0), finish_at, finish_seq
      from pba_pbr.bots
     where race_id = p_race
  ) ranked_src;

  v_ranked := pba_pbr.rank_rows(v_rows);

  update pba_pbr.runners r
     set place = (x.item->>'place')::integer,
         tied = (x.item->>'tied')::boolean,
         champion = (x.item->>'champion')::boolean
    from jsonb_array_elements(v_ranked) x(item)
   where r.race_id = p_race
     and r.user_id = (x.item->>'user_id')::uuid;

  update pba_pbr.bots b
     set place = (x.item->>'place')::integer,
         tied = (x.item->>'tied')::boolean,
         champion = (x.item->>'champion')::boolean
    from jsonb_array_elements(v_ranked) x(item)
   where b.race_id = p_race
     and b.bot_id = (x.item->>'user_id')::uuid;

  select room_id, route_id into v_room, v_route from pba_pbr.races where id = p_race;

  insert into pba_pbr.results (race_id, user_id, room_id, route_id, place, tied, champion, distance_km, correct_n, max_combo, outcome)
  select p_race, r.user_id, v_room, v_route, r.place, r.tied, r.champion,
         coalesce(r.frozen_km, r.scored_km), r.correct_n, r.max_combo, r.status
    from pba_pbr.runners r
   where r.race_id = p_race
  on conflict (race_id, user_id) do update
    set place = excluded.place,
        tied = excluded.tied,
        champion = excluded.champion,
        distance_km = excluded.distance_km,
        correct_n = excluded.correct_n,
        max_combo = excluded.max_combo,
        outcome = excluded.outcome;
end;
$$;

create or replace function pba_pbr.tick(p_room uuid, p_actor uuid)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_room pba_pbr.rooms%rowtype;
  v_race pba_pbr.races%rowtype;
  v_changed boolean := false;
  rec record;
  v_seq bigint;
  v_cross timestamptz;
  v_asof timestamptz;
  v_km numeric;
begin
  select * into v_room from pba_pbr.rooms where id = p_room for update;
  if not found then
    return false;
  end if;

  if v_room.hard_expires_at <= clock_timestamp() then
    update pba_pbr.rooms
       set status = 'closed', closed_at = coalesce(closed_at, clock_timestamp())
     where id = p_room and status <> 'closed';
    delete from pba_pbr.seats where room_id = p_room;
    return true;
  end if;

  if v_room.status = 'closed' then
    delete from pba_pbr.seats where room_id = p_room;
    return false;
  end if;

  if v_room.status = 'lobby' and v_room.updated_at <= clock_timestamp() - interval '10 minutes' then
    update pba_pbr.rooms
       set status = 'closed', closed_at = clock_timestamp()
     where id = p_room;
    delete from pba_pbr.seats where room_id = p_room;
    return true;
  end if;

  if v_room.status = 'results'
     and v_room.results_expires_at is not null
     and v_room.results_expires_at <= clock_timestamp() then
    update pba_pbr.rooms
       set status = 'closed', closed_at = clock_timestamp()
     where id = p_room;
    delete from pba_pbr.seats where room_id = p_room;
    return true;
  end if;

  select * into v_race from pba_pbr.races
   where room_id = p_room
   order by created_at desc
   limit 1
   for update;

  if not found then
    return false;
  end if;

  if v_race.status = 'countdown' and clock_timestamp() >= v_race.starts_at then
    update pba_pbr.races set status = 'racing' where id = v_race.id;
    update pba_pbr.rooms set status = 'racing' where id = p_room;
    v_race.status := 'racing';
    v_changed := true;
  end if;

  if v_race.status <> 'racing' then
    return v_changed;
  end if;

  perform 1 from pba_pbr.runners where race_id = v_race.id order by user_id for update;

  if p_actor is not null then
    if exists (
      select 1
        from pba_pbr.runners r
        join pba_pbr.seats s on s.user_id = r.user_id and s.room_id = p_room
       where r.race_id = v_race.id
         and r.user_id = p_actor
         and r.status = 'racing'
         and s.last_seen_at <= clock_timestamp() - interval '30 seconds'
    ) then
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.runners r
         set status = 'dnf',
             frozen_km = pba_pbr.official_km(r.scored_km, null, v_race.starts_at, v_race.ends_at, s.last_seen_at + interval '30 seconds'),
             event_at = s.last_seen_at + interval '30 seconds',
             event_seq = v_seq
        from pba_pbr.seats s
       where r.race_id = v_race.id
         and r.user_id = p_actor
         and s.room_id = p_room
         and s.user_id = r.user_id
         and r.status = 'racing';
      v_changed := true;
    else
      update pba_pbr.seats
         set last_seen_at = clock_timestamp()
       where room_id = p_room and user_id = p_actor;
    end if;
  end if;

  for rec in
    select r.user_id, s.last_seen_at
      from pba_pbr.runners r
      join pba_pbr.seats s on s.user_id = r.user_id and s.room_id = p_room
     where r.race_id = v_race.id
       and r.status = 'racing'
       and r.user_id is distinct from p_actor
       and s.last_seen_at <= clock_timestamp() - interval '30 seconds'
     order by r.user_id
  loop
    v_seq := nextval('pba_pbr.event_seq');
    update pba_pbr.runners
       set status = 'dnf',
           frozen_km = pba_pbr.official_km(scored_km, null, v_race.starts_at, v_race.ends_at, rec.last_seen_at + interval '30 seconds'),
           event_at = rec.last_seen_at + interval '30 seconds',
           event_seq = v_seq
     where race_id = v_race.id and user_id = rec.user_id and status = 'racing';
    v_changed := true;
  end loop;

  v_asof := least(clock_timestamp(), v_race.ends_at);
  for rec in
    select r.user_id, r.scored_km, r.seat_no,
           v_race.starts_at + ((numeric '60' - r.scored_km) / numeric '0.05') * interval '1 second' as cross_at
      from pba_pbr.runners r
     where r.race_id = v_race.id
       and r.status = 'racing'
       and r.scored_km < 60
       and pba_pbr.official_km(r.scored_km, null, v_race.starts_at, v_race.ends_at, v_asof) >= 60
     order by 4, r.seat_no
  loop
    v_cross := rec.cross_at;
    if v_cross <= v_race.ends_at then
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.runners
         set status = 'finished',
             frozen_km = 60,
             finish_at = v_cross,
             finish_seq = v_seq,
             event_at = v_cross,
             event_seq = v_seq
       where race_id = v_race.id and user_id = rec.user_id and status = 'racing';
      v_changed := true;
    end if;
  end loop;

  for rec in
    select b.bot_no, b.finish_at
      from pba_pbr.bots b
     where b.race_id = v_race.id
       and b.status = 'racing'
       and b.finish_at is not null
       and b.finish_at <= v_asof
     order by b.finish_at, b.bot_no
  loop
    v_seq := nextval('pba_pbr.event_seq');
    update pba_pbr.bots
       set status = 'finished',
           frozen_km = 60,
           finish_seq = v_seq
     where race_id = v_race.id and bot_no = rec.bot_no and status = 'racing';
    v_changed := true;
  end loop;

  if clock_timestamp() >= v_race.ends_at
     or (
       not exists (select 1 from pba_pbr.runners where race_id = v_race.id and status = 'racing')
       and not exists (select 1 from pba_pbr.bots where race_id = v_race.id and status = 'racing')
     ) then
    for rec in
      select user_id, scored_km
        from pba_pbr.runners
       where race_id = v_race.id and status = 'racing'
       order by user_id
    loop
      v_km := pba_pbr.official_km(rec.scored_km, null, v_race.starts_at, v_race.ends_at, v_race.ends_at);
      if v_km >= 60 then
        v_seq := nextval('pba_pbr.event_seq');
        update pba_pbr.runners
           set status = 'finished',
               frozen_km = 60,
               finish_at = v_race.ends_at,
               finish_seq = v_seq,
               event_at = v_race.ends_at,
               event_seq = v_seq
         where race_id = v_race.id and user_id = rec.user_id;
      else
        update pba_pbr.runners
           set status = 'time',
               frozen_km = v_km,
               event_at = coalesce(event_at, v_race.starts_at)
         where race_id = v_race.id and user_id = rec.user_id;
      end if;
    end loop;
    for rec in
      select bot_no, pace, phase
        from pba_pbr.bots
       where race_id = v_race.id and status = 'racing'
       order by bot_no
    loop
      v_km := pba_pbr.bot_km(
        rec.pace,
        rec.phase,
        extract(epoch from (v_race.ends_at - v_race.starts_at))
      );
      if v_km >= 60 then
        v_seq := nextval('pba_pbr.event_seq');
        update pba_pbr.bots
           set status = 'finished',
               frozen_km = 60,
               finish_at = coalesce(finish_at, v_race.ends_at),
               finish_seq = v_seq
         where race_id = v_race.id and bot_no = rec.bot_no and status = 'racing';
      else
        update pba_pbr.bots
           set status = 'time',
               frozen_km = v_km
         where race_id = v_race.id and bot_no = rec.bot_no and status = 'racing';
      end if;
    end loop;
    perform pba_pbr.apply_ranking(v_race.id);
    update pba_pbr.races
       set status = 'results', finished_at = coalesce(finished_at, clock_timestamp())
     where id = v_race.id;
    update pba_pbr.rooms
       set status = 'results',
           results_expires_at = coalesce(results_expires_at, clock_timestamp() + interval '15 minutes')
     where id = p_room;
    v_changed := true;
  end if;

  return v_changed;
end;
$$;

create or replace function pba_pbr.emit_state(p_room uuid, p_payload jsonb)
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
begin
  if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is null then
    return;
  end if;
  begin
    perform realtime.send(
      payload => p_payload,
      event => 'state',
      topic => 'pbr:' || p_room::text,
      private => true
    );
  exception when others then
    raise warning 'pbr realtime.send skipped: %', sqlerrm;
  end;
end;
$$;

create or replace function pba_pbr.state_json(p_room uuid, p_uid uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_room pba_pbr.rooms%rowtype;
  v_race pba_pbr.races%rowtype;
  v_questions jsonb := '[]'::jsonb;
  v_seats jsonb;
  v_runners jsonb;
  v_bots jsonb := '[]'::jsonb;
  v_preview jsonb := '[]'::jsonb;
  v_humans integer := 0;
  v_you jsonb;
  v_now timestamptz := clock_timestamp();
begin
  select * into v_room from pba_pbr.rooms where id = p_room;
  if not found then
    perform pba_pbr.boom('not_found');
  end if;
  if not exists (select 1 from pba_pbr.seats where room_id = p_room and user_id = p_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;

  select * into v_race from pba_pbr.races
   where room_id = p_room
   order by created_at desc
   limit 1;

  if v_race.id is not null and v_race.status in ('countdown', 'racing', 'results') then
    select coalesce(jsonb_agg(jsonb_build_object(
      'ord', ord,
      'qid', qid,
      'prompt', prompt,
      'options', options
    ) order by ord), '[]'::jsonb)
    into v_questions
    from pba_pbr.snapshot_items
    where race_id = v_race.id;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', s.user_id,
    'seat_no', s.seat_no,
    'display_name', s.display_name,
    'avatar_url', s.avatar_url,
    'ready', s.ready,
    'self', s.user_id = p_uid,
    'host', s.user_id = v_room.host_id,
    'bot', false
  ) order by s.seat_no), '[]'::jsonb),
  count(*)
  into v_seats, v_humans
  from pba_pbr.seats s
  where s.room_id = p_room;

  if v_race.id is not null then
    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', r.user_id,
      'seat_no', r.seat_no,
      'display_name', s.display_name,
      'avatar_url', s.avatar_url,
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied,
      'self', r.user_id = p_uid,
      'bot', false,
      'last_seen_at', s.last_seen_at
    ) order by r.seat_no), '[]'::jsonb)
    into v_runners
    from pba_pbr.runners r
    left join pba_pbr.seats s on s.room_id = p_room and s.user_id = r.user_id
    where r.race_id = v_race.id;

    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', null,
      'seat_no', 6 + b.bot_no,
      'display_name', b.display_name,
      'avatar_url', null,
      'scored_km', 0,
      'distance_km', case
        when b.status <> 'racing' then coalesce(b.frozen_km, 0)
        else pba_pbr.bot_km(
          b.pace,
          b.phase,
          extract(epoch from (least(v_now, v_race.ends_at) - v_race.starts_at))
        )
      end,
      'combo', 0,
      'max_combo', 0,
      'correct_n', 0,
      'status', b.status,
      'place', b.place,
      'champion', b.champion,
      'tied', b.tied,
      'self', false,
      'bot', true,
      'pace', b.pace,
      'phase', b.phase,
      'scientist_id', b.scientist_id
    ) order by b.bot_no), '[]'::jsonb)
    into v_bots
    from pba_pbr.bots b
    where b.race_id = v_race.id;
    v_runners := coalesce(v_runners, '[]'::jsonb) || v_bots;

    select jsonb_build_object(
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'wrong_n', r.wrong_n,
      'golden_left', r.golden_left,
      'golden_armed', r.golden_armed,
      'next_ord', r.next_ord,
      'lock_until', r.lock_until,
      'served_at', r.served_at,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied
    )
    into v_you
    from pba_pbr.runners r
    where r.race_id = v_race.id and r.user_id = p_uid;
  end if;

  return jsonb_build_object(
    'ok', true,
    'seq', v_room.state_seq,
    'server_now', v_now,
    'room', jsonb_build_object(
      'id', v_room.id,
      'code', v_room.code,
      'route_id', v_room.route_id,
      'status', v_room.status,
      'host_id', v_room.host_id,
      'cap', 6,
      'seat_count', jsonb_array_length(v_seats),
      'you_host', v_room.host_id = p_uid,
      'bot_fill', v_room.bot_fill,
      'human_count', v_humans,
      'computers', case
        when v_room.status = 'lobby' and v_room.bot_fill and v_humans < 6 then (
          select coalesce(jsonb_agg(jsonb_build_object(
            'bot', true,
            'bot_no', b.bot_no,
            'scientist_id', b.scientist_id,
            'display_name', b.display_name
          ) order by b.bot_no), '[]'::jsonb)
          from pba_pbr.pick_bots(v_room.route_id, 6 - v_humans) b
        )
        else '[]'::jsonb
      end,
      'results_expires_at', v_room.results_expires_at
    ),
    'seats', v_seats,
    'race', case when v_race.id is null then null else jsonb_build_object(
      'id', v_race.id,
      'status', v_race.status,
      'starts_at', v_race.starts_at,
      'ends_at', v_race.ends_at,
      'source_hash', v_race.source_hash,
      'snapshot_hash', v_race.snapshot_hash,
      'questions', v_questions,
      'you', v_you,
      'runners', v_runners
    ) end
  );
end;
$$;

create or replace function pba_pbr.broadcast_payload(p_room uuid, p_uid uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_state jsonb := pba_pbr.state_json(p_room, p_uid);
begin
  if v_state ? 'race' and jsonb_typeof(v_state -> 'race') = 'object' then
    v_state := jsonb_set(v_state, '{race,questions}', '[]'::jsonb, true);
  end if;
  return v_state - 'ok';
end;
$$;

create or replace function pba_pbr.publish(p_room uuid, p_uid uuid)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_seq bigint;
  v_state jsonb;
begin
  update pba_pbr.rooms
     set state_seq = state_seq + 1,
         updated_at = clock_timestamp()
   where id = p_room
  returning state_seq into v_seq;
  v_state := pba_pbr.state_json(p_room, p_uid);
  perform pba_pbr.emit_state(p_room, jsonb_build_object(
    'seq', v_seq,
    'phase', v_state #>> '{room,status}',
    'server_now', v_state -> 'server_now',
    'room', v_state -> 'room',
    'runners', coalesce(v_state #> '{race,runners}', '[]'::jsonb),
    'seats', coalesce(v_state -> 'seats', '[]'::jsonb)
  ));
  return v_state;
end;
$$;

create or replace function pba_pbr.current_room(p_uid uuid)
returns uuid
language sql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  select s.room_id
    from pba_pbr.seats s
    join pba_pbr.rooms r on r.id = s.room_id
   where s.user_id = p_uid
     and r.status <> 'closed'
   limit 1;
$$;

create or replace function pba_pbr.assert_single_room(p_uid uuid, p_room uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
begin
  if exists (
    select 1
      from pba_pbr.seats s
      join pba_pbr.rooms r on r.id = s.room_id
     where s.user_id = p_uid
       and r.status <> 'closed'
       and s.room_id is distinct from p_room
  ) then
    perform pba_pbr.boom('already_in_room');
  end if;
end;
$$;

create or replace function pba_pbr.route_ok(p_route text)
returns boolean
language sql
immutable
as $$
  select p_route in ('1', '2', '3', '4', '5', 'E1', 'E2', 'E3', 'E4');
$$;

create or replace function pba_pbr.sweep_limited()
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  rec record;
begin
  for rec in
    select id from pba_pbr.rooms
     where hard_expires_at <= clock_timestamp()
        or (status = 'lobby' and updated_at <= clock_timestamp() - interval '10 minutes')
        or (status = 'results' and results_expires_at is not null and results_expires_at <= clock_timestamp())
     order by hard_expires_at
     limit 8
  loop
    perform pba_pbr.tick(rec.id, null);
  end loop;
  for rec in
    select room_id from pba_pbr.races
     where status = 'racing' and ends_at <= clock_timestamp()
     limit 8
  loop
    perform pba_pbr.tick(rec.room_id, null);
  end loop;
  delete from pba_pbr.rooms where hard_expires_at <= clock_timestamp() and status = 'closed';
end;
$$;

create or replace function pba_pbr.create_room(p_route text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_code text;
  v_room uuid;
  attempt integer;
begin
  perform pba_pbr.sweep_limited();
  perform pba_pbr.enforce_rate('create', 5, interval '10 minutes');
  if not pba_pbr.route_ok(p_route) then
    perform pba_pbr.boom('bad_route');
  end if;
  perform pba_pbr.assert_single_room(v_uid, null);

  for attempt in 1..48 loop
    v_code := lpad((floor(random() * 10000))::integer::text, 4, '0');
    if exists (
      select 1 from pba_pbr.rooms
       where code = v_code and status <> 'closed'
    ) then
      continue;
    end if;
    begin
      insert into pba_pbr.rooms (code, route_id, status, host_id)
      values (v_code, p_route, 'lobby', v_uid)
      returning id into v_room;
      exit;
    exception when unique_violation then
      v_room := null;
    end;
  end loop;

  if v_room is null then
    select lpad(s.n::text, 4, '0') into v_code
      from generate_series(0, 9999) as s(n)
     where not exists (
       select 1 from pba_pbr.rooms r
        where r.code = lpad(s.n::text, 4, '0')
          and r.status <> 'closed'
     )
     order by random()
     limit 1;
    if v_code is null then
      perform pba_pbr.boom('code_exhausted');
    end if;
    begin
      insert into pba_pbr.rooms (code, route_id, status, host_id)
      values (v_code, p_route, 'lobby', v_uid)
      returning id into v_room;
    exception when unique_violation then
      perform pba_pbr.boom('code_exhausted');
    end;
  end if;

  insert into pba_pbr.seats (room_id, user_id, seat_no, display_name, avatar_url, ready)
  values (v_room, v_uid, 1, pba_pbr.clean_name(), pba_pbr.clean_avatar(), false);

  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.join_room(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_code text := btrim(coalesce(p_code, ''));
  v_room uuid;
  v_status text;
  v_seat integer;
  v_existing integer;
begin
  perform pba_pbr.sweep_limited();
  perform pba_pbr.enforce_rate('join', 10, interval '1 minute');
  if v_code !~ '^[0-9]{4}$' then
    perform pba_pbr.boom('bad_code');
  end if;

  select id, status into v_room, v_status
    from pba_pbr.rooms
   where code = v_code
     and status <> 'closed'
   for update;
  if not found or v_status = 'closed' then
    perform pba_pbr.boom('not_found');
  end if;
  perform pba_pbr.tick(v_room, null);
  select status into v_status from pba_pbr.rooms where id = v_room;
  if v_status <> 'lobby' then
    perform pba_pbr.boom('race_locked');
  end if;

  select seat_no into v_existing
    from pba_pbr.seats
   where room_id = v_room and user_id = v_uid;
  if found then
    update pba_pbr.seats
       set last_seen_at = clock_timestamp(),
           display_name = pba_pbr.clean_name(),
           avatar_url = pba_pbr.clean_avatar()
     where room_id = v_room and user_id = v_uid;
    return pba_pbr.publish(v_room, v_uid);
  end if;

  perform pba_pbr.assert_single_room(v_uid, v_room);

  select s.n into v_seat
    from generate_series(1, 6) as s(n)
   where not exists (
     select 1 from pba_pbr.seats where room_id = v_room and seat_no = s.n
   )
   order by s.n
   limit 1;
  if v_seat is null then
    perform pba_pbr.boom('room_full');
  end if;

  insert into pba_pbr.seats (room_id, user_id, seat_no, display_name, avatar_url, ready)
  values (v_room, v_uid, v_seat, pba_pbr.clean_name(), pba_pbr.clean_avatar(), false);

  return pba_pbr.publish(v_room, v_uid);
exception
  when unique_violation then
    perform pba_pbr.boom('room_full');
end;
$$;

create or replace function pba_pbr.leave_room()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_status text;
  v_race uuid;
  v_seq bigint;
  v_host uuid;
  v_next uuid;
begin
  perform pba_pbr.enforce_rate('leave', 10, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    return jsonb_build_object('ok', true, 'left', true);
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  perform pba_pbr.tick(v_room, v_uid);
  select status, host_id into v_status, v_host from pba_pbr.rooms where id = v_room;

  select id into v_race from pba_pbr.races
   where room_id = v_room and status = 'racing'
   order by created_at desc
   limit 1;
  if v_race is not null then
    v_seq := nextval('pba_pbr.event_seq');
    update pba_pbr.runners r
       set status = 'quit',
           frozen_km = pba_pbr.official_km(r.scored_km, r.frozen_km, c.starts_at, c.ends_at, clock_timestamp()),
           event_at = clock_timestamp(),
           event_seq = v_seq
      from pba_pbr.races c
     where r.race_id = v_race
       and c.id = v_race
       and r.user_id = v_uid
       and r.status = 'racing';
  end if;

  delete from pba_pbr.seats where room_id = v_room and user_id = v_uid;

  if not exists (select 1 from pba_pbr.seats where room_id = v_room) then
    update pba_pbr.rooms
       set status = 'closed', closed_at = clock_timestamp()
     where id = v_room;
    if v_race is not null then
      perform pba_pbr.tick(v_room, null);
    end if;
    return jsonb_build_object('ok', true, 'left', true, 'closed', true);
  end if;

  if v_host = v_uid then
    select user_id into v_next
      from pba_pbr.seats
     where room_id = v_room
     order by seat_no
     limit 1;
    update pba_pbr.rooms set host_id = v_next where id = v_room;
  end if;

  perform pba_pbr.tick(v_room, null);
  perform pba_pbr.publish(
    v_room,
    (select user_id from pba_pbr.seats where room_id = v_room order by seat_no limit 1)
  );
  return jsonb_build_object('ok', true, 'left', true);
end;
$$;

create or replace function pba_pbr.upload_bank(p_payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_status text;
  v_canon jsonb;
begin
  perform pba_pbr.enforce_rate('upload', 6, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  select status into v_status from pba_pbr.rooms where id = v_room;
  if v_status <> 'lobby' then
    perform pba_pbr.boom('race_locked');
  end if;
  v_canon := pba_pbr.canon_bank(p_payload);
  insert into pba_pbr.bank_uploads (room_id, user_id, canon, content_hash)
  values (v_room, v_uid, v_canon, pba_pbr.sha256_hex(v_canon::text))
  on conflict (room_id, user_id) do update
    set canon = excluded.canon,
        content_hash = excluded.content_hash,
        updated_at = clock_timestamp();
  update pba_pbr.rooms set updated_at = clock_timestamp() where id = v_room;
  return pba_pbr.state_json(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.set_ready(p_ready boolean)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_status text;
begin
  perform pba_pbr.enforce_rate('ready', 30, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  select status into v_status from pba_pbr.rooms where id = v_room;
  if v_status <> 'lobby' then
    perform pba_pbr.boom('race_locked');
  end if;
  update pba_pbr.seats
     set ready = coalesce(p_ready, false),
         last_seen_at = clock_timestamp()
   where room_id = v_room and user_id = v_uid;
  update pba_pbr.rooms set updated_at = clock_timestamp() where id = v_room;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.shuffle_snapshot(p_race uuid, p_canon jsonb)
returns text
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_qs jsonb[];
  v_item jsonb;
  v_opts jsonb;
  v_perm integer[];
  v_old integer;
  v_new integer;
  i integer;
  j integer;
  n integer;
  tmp jsonb;
  tmpi integer;
  v_ord integer := 0;
  v_public jsonb;
begin
  select coalesce(array_agg(elem order by elem->>'qid'), '{}')
    into v_qs
    from jsonb_array_elements(p_canon) elem;
  n := coalesce(array_length(v_qs, 1), 0);
  if n < 1 then
    perform pba_pbr.boom('bad_bank');
  end if;
  for i in reverse n .. 2 loop
    j := 1 + floor(random() * i)::integer;
    tmp := v_qs[i];
    v_qs[i] := v_qs[j];
    v_qs[j] := tmp;
  end loop;

  for i in 1..n loop
    v_item := v_qs[i];
    v_perm := array[0, 1, 2, 3];
    for j in reverse 4 .. 2 loop
      tmpi := 1 + floor(random() * j)::integer;
      v_new := v_perm[j];
      v_perm[j] := v_perm[tmpi];
      v_perm[tmpi] := v_new;
    end loop;
    v_opts := jsonb_build_array(
      v_item #>> array['options', v_perm[1]::text],
      v_item #>> array['options', v_perm[2]::text],
      v_item #>> array['options', v_perm[3]::text],
      v_item #>> array['options', v_perm[4]::text]
    );
    v_old := (v_item->>'answer')::integer;
    v_new := 0;
    for j in 1..4 loop
      if v_perm[j] = v_old then
        v_new := j - 1;
      end if;
    end loop;
    insert into pba_pbr.snapshot_items (race_id, ord, qid, prompt, options, answer_idx)
    values (p_race, v_ord, v_item->>'qid', v_item->>'prompt', v_opts, v_new);
    v_ord := v_ord + 1;
  end loop;

  select coalesce(jsonb_agg(jsonb_build_object(
    'options', options,
    'ord', ord,
    'prompt', prompt,
    'qid', qid
  ) order by ord), '[]'::jsonb)
  into v_public
  from pba_pbr.snapshot_items
  where race_id = p_race;
  return pba_pbr.sha256_hex(v_public::text);
end;
$$;

create or replace function pba_pbr.bot_km(p_pace numeric, p_phase numeric, p_elapsed numeric)
returns numeric
language sql
immutable
as $$
  select case
    when p_elapsed is null or p_elapsed <= 0 or p_pace is null then numeric '0'
    else least(numeric '60', greatest(numeric '0', round((
      p_pace * (
        p_elapsed
        + (numeric '0.15' / (2 * pi() / 8))
          * (cos(p_phase) - cos((2 * pi() / 8) * p_elapsed + p_phase))
      )
    )::numeric, 4)))
  end;
$$;

create or replace function pba_pbr.bot_phase(p_race uuid, p_no integer)
returns numeric
language sql
immutable
as $$
  select (
    (
      ('x' || substr(md5(p_race::text || ':' || p_no::text), 1, 8))::bit(32)::bigint
      % 10000
      + 10000
    ) % 10000
  )::numeric / 10000 * (2 * pi());
$$;

create or replace function pba_pbr.bot_pace(p_no integer)
returns numeric
language sql
immutable
as $$
  select numeric '0.18' - (p_no - 1) * numeric '0.03' + (numeric '0.82' * 3 / numeric '7.5');
$$;

create or replace function pba_pbr.bot_finish_seconds(p_pace numeric, p_phase numeric)
returns numeric
language plpgsql
immutable
as $$
declare
  lo numeric := 0;
  hi numeric := 120;
  mid numeric;
  i integer;
begin
  if pba_pbr.bot_km(p_pace, p_phase, 120) < 60 then
    return null;
  end if;
  for i in 1..40 loop
    mid := (lo + hi) / 2;
    if pba_pbr.bot_km(p_pace, p_phase, mid) >= 60 then
      hi := mid;
    else
      lo := mid;
    end if;
  end loop;
  return hi;
end;
$$;

create or replace function pba_pbr.pick_bots(p_route text, p_count integer)
returns table (bot_no integer, scientist_id text, display_name text, pace numeric)
language sql
stable
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  with catalog(sort_no, route_id, scientist_id, zh) as (
    values
    (1, '1', '1A', '攝氏'),
    (2, '1', '1B', '焦耳'),
    (3, '1', '1C', '波義耳'),
    (4, '1', '1D', '波茲曼'),
    (5, '2', '2A', '伽利略'),
    (6, '2', '2B', '牛頓 2B'),
    (7, '2', '2C', '笛卡兒'),
    (8, '2', '2D', '牛頓 2D'),
    (9, '3', '3A', '斯涅耳'),
    (10, '3', '3B', '惠更斯'),
    (11, '3', '3C', '湯瑪士楊'),
    (12, '4', '4A', '庫倫'),
    (13, '4', '4B', '歐姆'),
    (14, '4', '4C', '安培'),
    (15, '4', '4D', '法拉第'),
    (16, '5', '5A', '居禮'),
    (17, '5', '5B', '貝克勒爾'),
    (18, '5', '5C', '愛因斯坦'),
    (19, 'E2', 'E2A', '愛因斯坦'),
    (20, 'E2', 'E2B', '波耳'),
    (21, 'E2', 'E2C', '德布羅意'),
    (22, 'E1', 'E1A', '開普勒'),
    (23, 'E1', 'E1B', '斯蒂芬'),
    (24, 'E1', 'E1C', '多普勒'),
    (25, 'E3', 'E3A', '朗伯'),
    (26, 'E3', 'E3B', '傅立葉'),
    (27, 'E3', 'E3C', '貝茲'),
    (28, 'E4', 'E4A', '赫爾姆霍茲'),
    (29, 'E4', 'E4B', '貝爾'),
    (30, 'E4', 'E4C', '倫琴')
  ), chosen as (
    select
      row_number() over (
        order by case when route_id = p_route then 0 else 1 end, sort_no
      )::integer as bot_no,
      scientist_id,
      zh
    from catalog
  )
  select bot_no, scientist_id, zh || ' · 電腦', pba_pbr.bot_pace(bot_no)
    from chosen
   where p_count > 0 and bot_no <= least(p_count, 5);
$$;

create or replace function pba_pbr.bot_uuid(p_race uuid, p_no integer)
returns uuid
language sql
immutable
as $$
  select (
    substr(h, 1, 8) || '-' || substr(h, 9, 4) || '-' || substr(h, 13, 4) || '-' ||
    substr(h, 17, 4) || '-' || substr(h, 21, 12)
  )::uuid
  from (select md5('pbr-bot:' || p_race::text || ':' || p_no::text) as h) s;
$$;

create or replace function pba_pbr.lock_bots(p_race uuid, p_room uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_fill boolean;
  v_route text;
  v_humans integer;
  v_start timestamptz;
  v_need integer;
begin
  if exists (select 1 from pba_pbr.bots where race_id = p_race) then
    return;
  end if;
  select bot_fill, route_id into v_fill, v_route from pba_pbr.rooms where id = p_room;
  select count(*) into v_humans from pba_pbr.seats where room_id = p_room;
  if not coalesce(v_fill, true) or v_humans < 2 or v_humans >= 6 then
    return;
  end if;
  v_need := 6 - v_humans;
  select starts_at into v_start from pba_pbr.races where id = p_race;
  insert into pba_pbr.bots (
    race_id, bot_no, scientist_id, display_name, pace, phase, finish_at, status, bot_id
  )
  select
    p_race,
    b.bot_no,
    b.scientist_id,
    b.display_name,
    b.pace,
    pba_pbr.bot_phase(p_race, b.bot_no),
    case
      when pba_pbr.bot_finish_seconds(b.pace, pba_pbr.bot_phase(p_race, b.bot_no)) is null then null
      else v_start + pba_pbr.bot_finish_seconds(b.pace, pba_pbr.bot_phase(p_race, b.bot_no)) * interval '1 second'
    end,
    'racing',
    pba_pbr.bot_uuid(p_race, b.bot_no)
  from pba_pbr.pick_bots(v_route, v_need) b;
end;
$$;

create or replace function pba_pbr.set_bot_fill(p_on boolean)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_host uuid;
  v_status text;
begin
  perform pba_pbr.enforce_rate('bot_fill', 12, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  select host_id, status into v_host, v_status from pba_pbr.rooms where id = v_room;
  if v_host <> v_uid then
    perform pba_pbr.boom('not_host');
  end if;
  if v_status <> 'lobby' then
    perform pba_pbr.boom('bad_phase');
  end if;
  update pba_pbr.rooms
     set bot_fill = coalesce(p_on, true),
         updated_at = clock_timestamp()
   where id = v_room;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;


create or replace function pba_pbr.start_race()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_host uuid;
  v_ready integer;
  v_distinct integer;
  v_missing integer;
  v_canon jsonb;
  v_hash text;
  v_snap text;
  v_race uuid;
  v_route text;
  v_start timestamptz;
begin
  perform pba_pbr.enforce_rate('start', 6, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  select host_id, route_id into v_host, v_route from pba_pbr.rooms where id = v_room and status = 'lobby';
  if not found then
    perform pba_pbr.boom('bad_phase');
  end if;
  if v_host <> v_uid then
    perform pba_pbr.boom('not_host');
  end if;

  update pba_pbr.seats set ready = true, last_seen_at = clock_timestamp()
   where room_id = v_room and user_id = v_uid;

  select count(*) into v_ready from pba_pbr.seats where room_id = v_room and ready;
  if v_ready < 2 then
    perform pba_pbr.boom('need_two');
  end if;

  select count(*) into v_missing
    from pba_pbr.seats s
   where s.room_id = v_room
     and s.ready
     and not exists (
       select 1 from pba_pbr.bank_uploads b
        where b.room_id = v_room and b.user_id = s.user_id
     );
  if v_missing > 0 then
    perform pba_pbr.boom('bank_missing');
  end if;

  select count(distinct b.canon), min(b.canon::text)::jsonb, min(b.content_hash)
    into v_distinct, v_canon, v_hash
    from pba_pbr.bank_uploads b
    join pba_pbr.seats s on s.room_id = b.room_id and s.user_id = b.user_id
   where b.room_id = v_room and s.ready;
  if v_distinct <> 1 or v_hash is distinct from pba_pbr.sha256_hex(v_canon::text) then
    perform pba_pbr.boom('bank_mismatch');
  end if;

  delete from pba_pbr.seats where room_id = v_room and not ready;
  select count(*) into v_ready from pba_pbr.seats where room_id = v_room;
  if v_ready < 2 then
    perform pba_pbr.boom('need_two');
  end if;

  v_start := clock_timestamp() + interval '3 seconds';
  insert into pba_pbr.races (room_id, route_id, status, starts_at, ends_at, source_hash, snapshot_hash)
  values (v_room, v_route, 'countdown', v_start, v_start + interval '120 seconds', v_hash, 'pending')
  returning id into v_race;

  v_snap := pba_pbr.shuffle_snapshot(v_race, v_canon);
  update pba_pbr.races set snapshot_hash = v_snap where id = v_race;

  insert into pba_pbr.runners (race_id, user_id, seat_no, served_at, event_at, event_seq, status)
  select v_race, s.user_id, s.seat_no, v_start, v_start, 0, 'racing'
    from pba_pbr.seats s
   where s.room_id = v_room;

  perform pba_pbr.lock_bots(v_race, v_room);

  update pba_pbr.seats set last_seen_at = clock_timestamp() where room_id = v_room;
  update pba_pbr.rooms set status = 'countdown', updated_at = clock_timestamp() where id = v_room;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.score_answer(
  p_combo integer,
  p_elapsed numeric,
  p_golden boolean
) returns numeric
language sql
immutable
as $$
  select numeric '2'
    + least(greatest(p_combo - 1, 0) * numeric '1', numeric '4')
    + case when p_elapsed <= numeric '6' then numeric '1' else 0 end
    + case when p_golden then numeric '4' else 0 end;
$$;

create or replace function pba_pbr.arm_golden()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_race pba_pbr.races%rowtype;
  v_run pba_pbr.runners%rowtype;
begin
  perform pba_pbr.enforce_rate('arm', 10, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  perform pba_pbr.tick(v_room, v_uid);
  select * into v_race from pba_pbr.races
   where room_id = v_room and status = 'racing'
   order by created_at desc limit 1;
  if not found then
    perform pba_pbr.boom('not_racing');
  end if;
  select * into v_run from pba_pbr.runners
   where race_id = v_race.id and user_id = v_uid
   for update;
  if v_run.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;
  if v_run.lock_until is not null and clock_timestamp() < v_run.lock_until then
    perform pba_pbr.boom('stumble');
  end if;
  if v_run.golden_armed then
    return pba_pbr.state_json(v_room, v_uid);
  end if;
  if v_run.golden_left <= 0 then
    perform pba_pbr.boom('no_golden');
  end if;
  update pba_pbr.runners
     set golden_left = golden_left - 1,
         golden_armed = true
   where race_id = v_race.id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.submit_answer(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_race pba_pbr.races%rowtype;
  v_run pba_pbr.runners%rowtype;
  v_answer integer;
  v_count integer;
  v_correct boolean;
  v_elapsed numeric;
  v_km numeric := 0;
  v_seq bigint;
  v_now timestamptz := clock_timestamp();
  v_was_golden boolean;
begin
  perform pba_pbr.enforce_rate('submit', 40, interval '1 minute');
  if p_idem is null then
    perform pba_pbr.boom('bad_idem');
  end if;
  if p_choice is null or p_choice < 0 or p_choice > 3 then
    perform pba_pbr.boom('bad_choice');
  end if;
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  perform pba_pbr.tick(v_room, v_uid);

  select * into v_race from pba_pbr.races
   where room_id = v_room
   order by created_at desc
   limit 1
   for update;
  if not found or v_race.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;

  select * into v_run from pba_pbr.runners
   where race_id = v_race.id and user_id = v_uid
   for update;
  if not found or v_run.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;

  if exists (
    select 1 from pba_pbr.submissions
     where race_id = v_race.id and user_id = v_uid and (idem_key = p_idem or ord = p_ord)
  ) or p_ord is distinct from v_run.next_ord then
    if exists (
      select 1 from pba_pbr.submissions
       where race_id = v_race.id and user_id = v_uid and (idem_key = p_idem or ord = p_ord)
    ) then
      return pba_pbr.state_json(v_room, v_uid);
    end if;
    perform pba_pbr.boom('bad_ord');
  end if;

  if v_run.lock_until is not null and v_now < v_run.lock_until then
    perform pba_pbr.boom('stumble');
  end if;

  select count(*) into v_count from pba_pbr.snapshot_items where race_id = v_race.id;
  if v_count < 1 or p_ord < 0 then
    perform pba_pbr.boom('bad_ord');
  end if;
  select answer_idx into v_answer
    from pba_pbr.snapshot_items
   where race_id = v_race.id and ord = (p_ord % v_count);
  if not found then
    perform pba_pbr.boom('bad_ord');
  end if;

  if coalesce(p_arm, false) and not v_run.golden_armed then
    if v_run.golden_left <= 0 then
      perform pba_pbr.boom('no_golden');
    end if;
    v_run.golden_left := v_run.golden_left - 1;
    v_run.golden_armed := true;
  end if;

  v_was_golden := v_run.golden_armed;
  v_correct := p_choice = v_answer;
  v_elapsed := extract(epoch from (v_now - coalesce(v_run.served_at, v_race.starts_at)));

  if v_correct then
    v_run.combo := v_run.combo + 1;
    v_run.max_combo := greatest(v_run.max_combo, v_run.combo);
    v_run.correct_n := v_run.correct_n + 1;
    v_km := pba_pbr.score_answer(v_run.combo, v_elapsed, v_was_golden);
    v_run.scored_km := v_run.scored_km + v_km;
  else
    v_run.wrong_n := v_run.wrong_n + 1;
    v_run.combo := 0;
    v_run.lock_until := v_now + interval '2 seconds';
    v_km := 0;
  end if;
  v_run.golden_armed := false;
  v_run.answered_n := v_run.answered_n + 1;
  v_seq := nextval('pba_pbr.event_seq');

  insert into pba_pbr.submissions (race_id, user_id, ord, choice, idem_key, accepted_at, correct, km_delta, scored_km_after)
  values (v_race.id, v_uid, p_ord, p_choice, p_idem, v_now, v_correct, v_km, v_run.scored_km);

  -- next_ord is the monotonic attempt. The shared snapshot repeats with modulo.
  v_run.next_ord := v_run.next_ord + 1;
  if v_correct then
    v_run.served_at := v_now;
  else
    v_run.served_at := v_run.lock_until;
  end if;

  if v_run.scored_km >= 60 then
    v_run.status := 'finished';
    v_run.frozen_km := v_run.scored_km;
    v_run.finish_at := v_now;
    v_run.finish_seq := v_seq;
  end if;
  v_run.event_at := v_now;
  v_run.event_seq := v_seq;

  update pba_pbr.runners
     set scored_km = v_run.scored_km,
         frozen_km = v_run.frozen_km,
         combo = v_run.combo,
         max_combo = v_run.max_combo,
         correct_n = v_run.correct_n,
         wrong_n = v_run.wrong_n,
         answered_n = v_run.answered_n,
         next_ord = v_run.next_ord,
         golden_left = v_run.golden_left,
         golden_armed = false,
         served_at = v_run.served_at,
         lock_until = v_run.lock_until,
         status = v_run.status,
         finish_at = v_run.finish_at,
         finish_seq = v_run.finish_seq,
         event_at = v_run.event_at,
         event_seq = v_run.event_seq
   where race_id = v_race.id and user_id = v_uid;

  perform pba_pbr.tick(v_room, v_uid);
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.read_state()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_changed boolean;
begin
  perform pba_pbr.enforce_rate('state', 48, interval '1 minute');
  -- Opportunistic only: there is no scheduled job. If nobody calls an RPC, nothing expires.
  perform pba_pbr.sweep_limited();
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  v_changed := pba_pbr.tick(v_room, v_uid);
  if v_changed then
    return pba_pbr.publish(v_room, v_uid);
  end if;
  update pba_pbr.rooms
     set updated_at = case when status = 'lobby' then clock_timestamp() else updated_at end
   where id = v_room;
  return pba_pbr.state_json(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.rematch()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_host uuid;
  v_status text;
begin
  perform pba_pbr.enforce_rate('rematch', 6, interval '10 minutes');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  perform pba_pbr.tick(v_room, v_uid);
  select host_id, status into v_host, v_status from pba_pbr.rooms where id = v_room;
  if v_host <> v_uid then
    perform pba_pbr.boom('not_host');
  end if;
  if v_status <> 'results' then
    perform pba_pbr.boom('bad_phase');
  end if;
  delete from pba_pbr.bank_uploads where room_id = v_room;
  update pba_pbr.seats set ready = false, last_seen_at = clock_timestamp() where room_id = v_room;
  update pba_pbr.rooms
     set status = 'lobby',
         updated_at = clock_timestamp(),
         results_expires_at = null
   where id = v_room;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.dismiss_room()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_host uuid;
begin
  perform pba_pbr.enforce_rate('dismiss', 6, interval '10 minutes');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id, host_id into v_room, v_host from pba_pbr.rooms where id = v_room for update;
  if v_host <> v_uid then
    perform pba_pbr.boom('not_host');
  end if;
  update pba_pbr.rooms
     set status = 'closed', closed_at = clock_timestamp()
   where id = v_room;
  delete from pba_pbr.seats where room_id = v_room;
  return jsonb_build_object('ok', true, 'closed', true);
end;
$$;

create or replace function pba_pbr.is_realtime_member(p_topic text)
returns boolean
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_id uuid;
begin
  if auth.uid() is null or p_topic is null or p_topic !~ '^pbr:[0-9a-fA-F-]{36}$' then
    return false;
  end if;
  v_id := split_part(p_topic, ':', 2)::uuid;
  return exists (
    select 1 from pba_pbr.seats s
     where s.room_id = v_id and s.user_id = auth.uid()
  );
exception when others then
  return false;
end;
$$;

create or replace function pba_pbr.realtime_can_read(p_extension text, p_topic text)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  select coalesce(p_extension in ('broadcast', 'presence'), false)
     and pba_pbr.is_realtime_member(p_topic);
$$;

create or replace function pba_pbr.realtime_can_write(p_extension text, p_topic text)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  -- Clients may publish presence only. Broadcast state is written by realtime.send inside definer functions.
  select p_extension is not distinct from 'presence'
     and pba_pbr.is_realtime_member(p_topic);
$$;

-- Public security-invoker wrappers. PostgREST exposes only these.
create or replace function public.pba_pbr_create_room(p_route text)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.create_room(p_route); end; $$;

create or replace function public.pba_pbr_join(p_code text)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.join_room(p_code); end; $$;

create or replace function public.pba_pbr_leave()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.leave_room(); end; $$;

create or replace function public.pba_pbr_upload_bank(p_payload jsonb)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.upload_bank(p_payload); end; $$;

create or replace function public.pba_pbr_ready(p_ready boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.set_ready(p_ready); end; $$;

create or replace function public.pba_pbr_start()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.start_race(); end; $$;

create or replace function public.pba_pbr_arm()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.arm_golden(); end; $$;

create or replace function public.pba_pbr_submit(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.submit_answer(p_ord, p_choice, p_idem, p_arm); end; $$;

create or replace function public.pba_pbr_state()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.read_state(); end; $$;

create or replace function public.pba_pbr_rematch()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.rematch(); end; $$;

create or replace function public.pba_pbr_dismiss()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.dismiss_room(); end; $$;

create or replace function public.pba_pbr_bot_fill(p_on boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.set_bot_fill(p_on); end; $$;

revoke all on all functions in schema pba_pbr from public;
do $rev$
declare
  r record;
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on all functions in schema pba_pbr from anon';
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on all functions in schema pba_pbr from authenticated';
  end if;
  for r in
    select p.oid::regprocedure as sig
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname like 'pba\_pbr\_%'
  loop
    execute format('revoke all on function %s from public', r.sig);
    if exists (select 1 from pg_roles where rolname = 'anon') then
      execute format('revoke all on function %s from anon', r.sig);
    end if;
  end loop;
end
$rev$;

grant execute on function
  pba_pbr.create_room(text),
  pba_pbr.join_room(text),
  pba_pbr.leave_room(),
  pba_pbr.upload_bank(jsonb),
  pba_pbr.set_ready(boolean),
  pba_pbr.start_race(),
  pba_pbr.arm_golden(),
  pba_pbr.submit_answer(integer, integer, uuid, boolean),
  pba_pbr.read_state(),
  pba_pbr.rematch(),
  pba_pbr.dismiss_room(),
  pba_pbr.set_bot_fill(boolean),
  pba_pbr.is_realtime_member(text),
  pba_pbr.realtime_can_read(text, text),
  pba_pbr.realtime_can_write(text, text)
to authenticated;

grant execute on function
  public.pba_pbr_create_room(text),
  public.pba_pbr_join(text),
  public.pba_pbr_leave(),
  public.pba_pbr_upload_bank(jsonb),
  public.pba_pbr_ready(boolean),
  public.pba_pbr_start(),
  public.pba_pbr_arm(),
  public.pba_pbr_submit(integer, integer, uuid, boolean),
  public.pba_pbr_state(),
  public.pba_pbr_rematch(),
  public.pba_pbr_dismiss(),
  public.pba_pbr_bot_fill(boolean)
to authenticated;

-- Additive Realtime policies. They are installed only when realtime.messages already exists
-- (hosted Supabase, or the local test fixture). This script does not create the Realtime
-- service and does not change the project-wide "Allow public access" switch.
do $rt$
begin
  if to_regclass('realtime.messages') is null or to_regprocedure('realtime.topic()') is null then
    raise notice 'realtime.messages or realtime.topic() is absent; private-channel policies were not installed';
    return;
  end if;
  execute 'drop policy if exists pba_pbr_realtime_recv on realtime.messages';
  execute 'drop policy if exists pba_pbr_realtime_presence on realtime.messages';
  execute $pol$
    create policy pba_pbr_realtime_recv
    on realtime.messages
    for select
    to authenticated
    using ((select pba_pbr.realtime_can_read(realtime.messages.extension, (select realtime.topic()))))
  $pol$;
  execute $pol$
    create policy pba_pbr_realtime_presence
    on realtime.messages
    for insert
    to authenticated
    with check ((select pba_pbr.realtime_can_write(realtime.messages.extension, (select realtime.topic()))))
  $pol$;
end
$rt$;
