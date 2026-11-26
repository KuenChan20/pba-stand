-- v7.18.0 Phase 1: durable post-race archive + teacher Records RPCs.
--
-- Teacher: run ONCE in the Supabase SQL Editor as postgres AFTER
-- sql/pbr_cap20.sql (and the leave/tick path from
-- sql/pbr_leave_finish_race.sql). Idempotent.
--
-- Applied on production 2026-11-26 (Hong Kong). Do not re-run.
--
-- Adds archive tables that do NOT FK-cascade when rooms/races are deleted
-- (~24h cleanup). Hooks archive into finalize_open_race (and remembers
-- nicknames before seat drops on leave / DNF). Teacher reads only via
-- SECURITY DEFINER RPCs gated by pba_is_teacher(); grant EXECUTE to
-- authenticated only, never anon. Payloads are nicknames only — no email,
-- no user_id.
--
-- Does NOT: feed public.results / pba_leaderboard_run, count achievements,
-- unlock courses, expose schema pba_pbr, change Realtime / login / bank,
-- add a short archive TTL, or build per-question / student「我的場次」UI.
-- Do NOT re-run setup, bot fill, score tighten, cooldown, 180s, cleanup,
-- leave_finish, nearest, shuffle, stand_guarded, read_state_left, or cap20.

-- ---------------------------------------------------------------------------
-- Nickname cache for quit/DNF seats that are dropped before finalize.
-- No FK to races/rooms so room cleanup cannot erase names.
-- ---------------------------------------------------------------------------
create table if not exists pba_pbr.race_nicknames (
  race_id uuid not null,
  user_id uuid not null,
  display_name text not null,
  captured_at timestamptz not null default clock_timestamp(),
  primary key (race_id, user_id)
);

create index if not exists pbr_race_nicknames_race_idx
  on pba_pbr.race_nicknames (race_id);

alter table pba_pbr.race_nicknames enable row level security;
revoke all on table pba_pbr.race_nicknames from public;
do $rev_nn$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on table pba_pbr.race_nicknames from anon';
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on table pba_pbr.race_nicknames from authenticated';
  end if;
end
$rev_nn$;

-- ---------------------------------------------------------------------------
-- Durable archive (no FK to live rooms/races).
-- archive_roster / submissions / snapshot_items cascade only when the
-- archive race row itself is removed — never when a live room is deleted.
-- ---------------------------------------------------------------------------
create table if not exists pba_pbr.archive_races (
  id uuid primary key default gen_random_uuid(),
  source_race_id uuid not null,
  room_code text not null,
  route_id text not null,
  topics text[] not null default '{}'::text[],
  finished_at timestamptz not null,
  human_count integer not null default 0,
  host_nickname text,
  archived_at timestamptz not null default clock_timestamp(),
  constraint archive_races_source_race_id_key unique (source_race_id)
);

create index if not exists pbr_archive_races_finished_idx
  on pba_pbr.archive_races (finished_at desc);

create table if not exists pba_pbr.archive_roster (
  archive_id uuid not null references pba_pbr.archive_races(id) on delete cascade,
  source_user_id uuid not null,
  place integer,
  nickname text not null,
  distance_km numeric(12,4) not null,
  outcome text not null,
  correct_n integer not null default 0,
  max_combo integer not null default 0,
  champion boolean not null default false,
  tied boolean not null default false,
  primary key (archive_id, source_user_id)
);

create index if not exists pbr_archive_roster_place_idx
  on pba_pbr.archive_roster (archive_id, place nulls last);

create table if not exists pba_pbr.archive_submissions (
  archive_id uuid not null references pba_pbr.archive_races(id) on delete cascade,
  source_user_id uuid not null,
  ord integer not null,
  choice integer not null,
  correct boolean not null,
  km_delta numeric(12,4) not null,
  scored_km_after numeric(12,4) not null,
  accepted_at timestamptz,
  primary key (archive_id, source_user_id, ord)
);

create table if not exists pba_pbr.archive_snapshot_items (
  archive_id uuid not null references pba_pbr.archive_races(id) on delete cascade,
  source_user_id uuid not null,
  ord integer not null,
  qid text not null,
  prompt text not null,
  options jsonb not null,
  answer_idx integer not null,
  primary key (archive_id, source_user_id, ord)
);

alter table pba_pbr.archive_races enable row level security;
alter table pba_pbr.archive_roster enable row level security;
alter table pba_pbr.archive_submissions enable row level security;
alter table pba_pbr.archive_snapshot_items enable row level security;

revoke all on table pba_pbr.archive_races from public;
revoke all on table pba_pbr.archive_roster from public;
revoke all on table pba_pbr.archive_submissions from public;
revoke all on table pba_pbr.archive_snapshot_items from public;
do $rev_arch$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on table pba_pbr.archive_races from anon';
    execute 'revoke all on table pba_pbr.archive_roster from anon';
    execute 'revoke all on table pba_pbr.archive_submissions from anon';
    execute 'revoke all on table pba_pbr.archive_snapshot_items from anon';
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on table pba_pbr.archive_races from authenticated';
    execute 'revoke all on table pba_pbr.archive_roster from authenticated';
    execute 'revoke all on table pba_pbr.archive_submissions from authenticated';
    execute 'revoke all on table pba_pbr.archive_snapshot_items from authenticated';
  end if;
end
$rev_arch$;

-- ---------------------------------------------------------------------------
-- Helpers: remember seat nicknames before drop; archive a finished race.
-- ---------------------------------------------------------------------------
create or replace function pba_pbr.remember_runner_name(p_race uuid, p_uid uuid, p_name text)
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_name text := left(btrim(coalesce(p_name, '')), 48);
begin
  if p_race is null or p_uid is null then
    return;
  end if;
  if v_name = '' then
    v_name := '未命名';
  end if;
  insert into pba_pbr.race_nicknames (race_id, user_id, display_name)
  values (p_race, p_uid, v_name)
  on conflict (race_id, user_id) do update
    set display_name = excluded.display_name,
        captured_at = clock_timestamp();
end;
$$;

revoke all on function pba_pbr.remember_runner_name(uuid, uuid, text) from public, anon, authenticated;

create or replace function pba_pbr.capture_seat_names(p_room uuid, p_race uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  rec record;
begin
  if p_room is null or p_race is null then
    return;
  end if;
  for rec in
    select user_id, display_name
      from pba_pbr.seats
     where room_id = p_room
  loop
    perform pba_pbr.remember_runner_name(p_race, rec.user_id, rec.display_name);
  end loop;
end;
$$;

revoke all on function pba_pbr.capture_seat_names(uuid, uuid) from public, anon, authenticated;

create or replace function pba_pbr.archive_finished_race(p_race uuid)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_race pba_pbr.races%rowtype;
  v_room pba_pbr.rooms%rowtype;
  v_archive_id uuid;
  v_host_nick text;
  v_humans integer := 0;
  v_has_user boolean;
begin
  if p_race is null then
    return null;
  end if;

  select * into v_race from pba_pbr.races where id = p_race;
  if not found then
    -- Live race row may already be gone; still allow refresh from existing archive.
    select id into v_archive_id
      from pba_pbr.archive_races
     where source_race_id = p_race;
    return v_archive_id;
  end if;

  if v_race.status is distinct from 'results' then
    return null;
  end if;

  select * into v_room from pba_pbr.rooms where id = v_race.room_id;

  perform pba_pbr.capture_seat_names(v_race.room_id, v_race.id);

  select count(*)::integer into v_humans
    from pba_pbr.results
   where race_id = v_race.id;

  select n.display_name into v_host_nick
    from pba_pbr.race_nicknames n
   where n.race_id = v_race.id
     and v_room.host_id is not null
     and n.user_id = v_room.host_id
   limit 1;
  if v_host_nick is null and v_room.host_id is not null then
    select s.display_name into v_host_nick
      from pba_pbr.seats s
     where s.room_id = v_race.room_id and s.user_id = v_room.host_id
     limit 1;
  end if;

  insert into pba_pbr.archive_races (
    source_race_id, room_code, route_id, topics, finished_at, human_count, host_nickname
  ) values (
    v_race.id,
    coalesce(v_room.code, '----'),
    coalesce(v_race.route_id, coalesce(v_room.route_id, '')),
    coalesce(v_room.topics, '{}'::text[]),
    coalesce(v_race.finished_at, clock_timestamp()),
    coalesce(v_humans, 0),
    nullif(btrim(coalesce(v_host_nick, '')), '')
  )
  on conflict (source_race_id) do update
    set room_code = excluded.room_code,
        route_id = excluded.route_id,
        topics = excluded.topics,
        finished_at = excluded.finished_at,
        human_count = excluded.human_count,
        host_nickname = coalesce(excluded.host_nickname, archive_races.host_nickname),
        archived_at = clock_timestamp()
  returning id into v_archive_id;

  delete from pba_pbr.archive_roster where archive_id = v_archive_id;

  insert into pba_pbr.archive_roster (
    archive_id, source_user_id, place, nickname, distance_km, outcome,
    correct_n, max_combo, champion, tied
  )
  select
    v_archive_id,
    r.user_id,
    r.place,
    left(coalesce(
      nullif(btrim(n.display_name), ''),
      nullif(btrim(s.display_name), ''),
      '未命名'
    ), 48),
    r.distance_km,
    r.outcome,
    coalesce(r.correct_n, 0),
    coalesce(r.max_combo, 0),
    coalesce(r.champion, false),
    coalesce(r.tied, false)
  from pba_pbr.results r
  left join pba_pbr.race_nicknames n
    on n.race_id = r.race_id and n.user_id = r.user_id
  left join pba_pbr.seats s
    on s.room_id = r.room_id and s.user_id = r.user_id
  where r.race_id = v_race.id;

  -- Prefer copying live submissions / snapshots when still present (Phase 2).
  -- Older races with no snapshots still succeed with summary + nicknames.
  delete from pba_pbr.archive_submissions where archive_id = v_archive_id;
  insert into pba_pbr.archive_submissions (
    archive_id, source_user_id, ord, choice, correct, km_delta, scored_km_after, accepted_at
  )
  select
    v_archive_id, sub.user_id, sub.ord, sub.choice, sub.correct,
    sub.km_delta, sub.scored_km_after, sub.accepted_at
  from pba_pbr.submissions sub
  where sub.race_id = v_race.id;

  select exists (
    select 1
      from information_schema.columns
     where table_schema = 'pba_pbr'
       and table_name = 'snapshot_items'
       and column_name = 'user_id'
  ) into v_has_user;

  delete from pba_pbr.archive_snapshot_items where archive_id = v_archive_id;
  if v_has_user then
    insert into pba_pbr.archive_snapshot_items (
      archive_id, source_user_id, ord, qid, prompt, options, answer_idx
    )
    select
      v_archive_id, si.user_id, si.ord, si.qid, si.prompt, si.options, si.answer_idx
    from pba_pbr.snapshot_items si
    where si.race_id = v_race.id
      and si.user_id is not null;
  end if;

  return v_archive_id;
end;
$$;

revoke all on function pba_pbr.archive_finished_race(uuid) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- finalize_open_race: current leave_finish body + nickname capture + archive.
-- ---------------------------------------------------------------------------
create or replace function pba_pbr.finalize_open_race(p_race uuid)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_race pba_pbr.races%rowtype;
  rec record;
  v_seq bigint;
  v_km numeric;
  v_asof timestamptz;
  v_elapsed numeric;
  v_at timestamptz;
begin
  if p_race is null then
    return false;
  end if;
  select * into v_race from pba_pbr.races where id = p_race for update;
  if not found then
    return false;
  end if;

  -- Idempotent safety: if already in results, still try to archive once.
  if v_race.status = 'results' then
    perform pba_pbr.archive_finished_race(v_race.id);
    return false;
  end if;

  if v_race.status not in ('countdown', 'racing') then
    return false;
  end if;

  perform pba_pbr.capture_seat_names(v_race.room_id, v_race.id);

  v_asof := least(clock_timestamp(), coalesce(v_race.ends_at, clock_timestamp()));
  v_at := v_asof;

  for rec in
    select user_id, scored_km
      from pba_pbr.runners
     where race_id = v_race.id and status = 'racing'
     order by user_id
  loop
    v_km := pba_pbr.official_km(rec.scored_km, null, v_race.starts_at, v_race.ends_at, v_asof);
    if v_km >= numeric '130' then
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.runners
         set status = 'finished',
             frozen_km = 130,
             finish_at = v_at,
             finish_seq = v_seq,
             event_at = v_at,
             event_seq = v_seq
       where race_id = v_race.id and user_id = rec.user_id and status = 'racing';
    else
      update pba_pbr.runners
         set status = 'time',
             frozen_km = v_km,
             event_at = coalesce(event_at, v_race.starts_at)
       where race_id = v_race.id and user_id = rec.user_id and status = 'racing';
    end if;
  end loop;

  v_elapsed := extract(epoch from (v_asof - v_race.starts_at));
  if v_elapsed is null or v_elapsed < 0 then
    v_elapsed := 0;
  end if;

  for rec in
    select bot_no, pace, phase, finish_at
      from pba_pbr.bots
     where race_id = v_race.id and status = 'racing'
     order by bot_no
  loop
    v_km := pba_pbr.bot_km(rec.pace, rec.phase, v_elapsed);
    if (rec.finish_at is not null and rec.finish_at <= v_asof) or v_km >= numeric '130' then
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.bots
         set status = 'finished',
             frozen_km = 130,
             finish_at = coalesce(finish_at, v_asof),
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
     set status = 'results',
         finished_at = coalesce(finished_at, clock_timestamp())
   where id = v_race.id
     and status in ('countdown', 'racing');

  -- Never reopen a closed room. If seats remain, park it on the results page.
  update pba_pbr.rooms
     set status = 'results',
         results_expires_at = coalesce(results_expires_at, clock_timestamp() + interval '15 minutes')
   where id = v_race.room_id
     and status in ('lobby', 'countdown', 'racing');

  perform pba_pbr.archive_finished_race(v_race.id);

  return true;
end;
$$;

revoke all on function pba_pbr.finalize_open_race(uuid) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- tick: leave_finish body + remember names before DNF seat drops.
-- ---------------------------------------------------------------------------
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
  v_humans_racing boolean;
  v_has_seat boolean;
  v_name text;
begin
  select * into v_room from pba_pbr.rooms where id = p_room for update;
  if not found then
    return false;
  end if;

  select * into v_race from pba_pbr.races
   where room_id = p_room
   order by created_at desc
   limit 1
   for update;

  v_has_seat := exists (select 1 from pba_pbr.seats where room_id = p_room);

  -- Settle an abandoned or timed-out race before any early room-closed return.
  if v_race.id is not null and v_race.status in ('countdown', 'racing') then
    v_humans_racing := exists (
      select 1 from pba_pbr.runners
       where race_id = v_race.id and status = 'racing'
    );

    if v_race.status = 'countdown'
       and (not v_has_seat or not v_humans_racing) then
      perform pba_pbr.finalize_open_race(v_race.id);
      v_changed := true;
      v_race.status := 'results';
    elsif v_race.status = 'countdown' and clock_timestamp() >= v_race.starts_at then
      update pba_pbr.races set status = 'racing' where id = v_race.id;
      if v_room.status <> 'closed' then
        update pba_pbr.rooms set status = 'racing' where id = p_room;
        v_room.status := 'racing';
      end if;
      v_race.status := 'racing';
      v_changed := true;
    end if;
  end if;

  if v_room.hard_expires_at <= clock_timestamp() then
    if v_race.id is not null and v_race.status in ('countdown', 'racing') then
      perform pba_pbr.finalize_open_race(v_race.id);
      v_changed := true;
    elsif v_race.id is not null and v_race.status = 'results' then
      perform pba_pbr.archive_finished_race(v_race.id);
    end if;
    update pba_pbr.rooms
       set status = 'closed', closed_at = coalesce(closed_at, clock_timestamp())
     where id = p_room and status <> 'closed';
    delete from pba_pbr.seats where room_id = p_room;
    return true;
  end if;

  if v_room.status = 'closed' then
    if v_race.id is not null and v_race.status in ('countdown', 'racing') then
      perform pba_pbr.finalize_open_race(v_race.id);
      v_changed := true;
    elsif v_race.id is not null and v_race.status = 'results' then
      perform pba_pbr.archive_finished_race(v_race.id);
    end if;
    delete from pba_pbr.seats where room_id = p_room;
    return v_changed;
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
    if v_race.id is not null then
      perform pba_pbr.archive_finished_race(v_race.id);
    end if;
    update pba_pbr.rooms
       set status = 'closed', closed_at = clock_timestamp()
     where id = p_room;
    delete from pba_pbr.seats where room_id = p_room;
    return true;
  end if;

  if v_race.id is null or v_race.status = 'results' or v_race.status = 'closed' then
    if v_race.id is not null and v_race.status = 'results' then
      perform pba_pbr.archive_finished_race(v_race.id);
    end if;
    return v_changed;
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
      select display_name into v_name
        from pba_pbr.seats
       where room_id = p_room and user_id = p_actor;
      perform pba_pbr.remember_runner_name(v_race.id, p_actor, v_name);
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
      delete from pba_pbr.seats
       where room_id = p_room and user_id = p_actor;
      v_changed := true;
    else
      update pba_pbr.seats
         set last_seen_at = clock_timestamp()
       where room_id = p_room and user_id = p_actor;
    end if;
  end if;

  for rec in
    select r.user_id, s.last_seen_at, s.display_name
      from pba_pbr.runners r
      join pba_pbr.seats s on s.user_id = r.user_id and s.room_id = p_room
     where r.race_id = v_race.id
       and r.status = 'racing'
       and r.user_id is distinct from p_actor
       and s.last_seen_at <= clock_timestamp() - interval '30 seconds'
     order by r.user_id
  loop
    perform pba_pbr.remember_runner_name(v_race.id, rec.user_id, rec.display_name);
    v_seq := nextval('pba_pbr.event_seq');
    update pba_pbr.runners
       set status = 'dnf',
           frozen_km = pba_pbr.official_km(scored_km, null, v_race.starts_at, v_race.ends_at, rec.last_seen_at + interval '30 seconds'),
           event_at = rec.last_seen_at + interval '30 seconds',
           event_seq = v_seq
     where race_id = v_race.id and user_id = rec.user_id and status = 'racing';
    delete from pba_pbr.seats
     where room_id = p_room and user_id = rec.user_id;
    v_changed := true;
  end loop;

  v_asof := least(clock_timestamp(), v_race.ends_at);
  for rec in
    select r.user_id, r.scored_km, r.seat_no,
           v_race.starts_at + ((numeric '130' - r.scored_km) / numeric '0.56') * interval '1 second' as cross_at
      from pba_pbr.runners r
     where r.race_id = v_race.id
       and r.status = 'racing'
       and r.scored_km < 130
       and pba_pbr.official_km(r.scored_km, null, v_race.starts_at, v_race.ends_at, v_asof) >= 130
     order by 4, r.seat_no
  loop
    v_cross := rec.cross_at;
    if v_cross <= v_race.ends_at then
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.runners
         set status = 'finished',
             frozen_km = 130,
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
           frozen_km = 130,
           finish_seq = v_seq
     where race_id = v_race.id and bot_no = rec.bot_no and status = 'racing';
    v_changed := true;
  end loop;

  v_has_seat := exists (select 1 from pba_pbr.seats where room_id = p_room);
  v_humans_racing := exists (
    select 1 from pba_pbr.runners
     where race_id = v_race.id and status = 'racing'
  );

  -- Time up, or every human has left / finished / dnf / quit (bots do not
  -- keep the race open), or nobody remains racing at all.
  if clock_timestamp() >= v_race.ends_at
     or not v_has_seat
     or not v_humans_racing
     or (
       not exists (select 1 from pba_pbr.runners where race_id = v_race.id and status = 'racing')
       and not exists (select 1 from pba_pbr.bots where race_id = v_race.id and status = 'racing')
     ) then
    if pba_pbr.finalize_open_race(v_race.id) then
      v_changed := true;
    end if;
  end if;

  return v_changed;
end;
$$;

-- ---------------------------------------------------------------------------
-- leave_room: remember nickname before seat drop, then leave_finish behaviour.
-- ---------------------------------------------------------------------------
create or replace function pba_pbr.leave_room()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_race uuid;
  v_seq bigint;
  v_host uuid;
  v_next uuid;
  v_name text;
begin
  perform pba_pbr.enforce_rate('leave', 10, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    return jsonb_build_object('ok', true, 'left', true);
  end if;
  select id, host_id into v_room, v_host
    from pba_pbr.rooms where id = v_room for update;

  -- Mark quit and drop the seat first so a stale last_seen cannot DNF the
  -- player who is explicitly leaving, and so already_in_room is clear
  -- as soon as leave returns.
  select id into v_race from pba_pbr.races
   where room_id = v_room and status in ('countdown', 'racing')
   order by created_at desc
   limit 1;
  if v_race is not null then
    select display_name into v_name
      from pba_pbr.seats
     where room_id = v_room and user_id = v_uid;
    perform pba_pbr.remember_runner_name(v_race, v_uid, v_name);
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
    -- Finish first (bots do not count as occupants), then close.
    if v_race is not null then
      perform pba_pbr.tick(v_room, null);
    end if;
    update pba_pbr.rooms
       set status = 'closed', closed_at = coalesce(closed_at, clock_timestamp())
     where id = v_room and status <> 'closed';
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

-- ---------------------------------------------------------------------------
-- Teacher RPCs (nicknames only — never email or user_id).
-- ---------------------------------------------------------------------------
create or replace function pba_pbr.teacher_races()
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_out jsonb;
begin
  if auth.uid() is null or not public.pba_is_teacher() then
    raise exception 'pbr: teacher_only' using errcode = '42501';
  end if;

  select coalesce(jsonb_agg(row_to_json(x)::jsonb order by x.finished_at desc), '[]'::jsonb)
    into v_out
  from (
    select
      a.id as archive_id,
      a.room_code,
      a.finished_at,
      a.route_id,
      a.topics,
      a.human_count,
      a.host_nickname
      -- intentionally no email / user_id
    from pba_pbr.archive_races a
    order by a.finished_at desc
    limit 500
  ) x;

  return v_out;
end;
$$;

create or replace function pba_pbr.teacher_race_roster(p_archive_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_out jsonb;
begin
  if auth.uid() is null or not public.pba_is_teacher() then
    raise exception 'pbr: teacher_only' using errcode = '42501';
  end if;
  if p_archive_id is null then
    return '[]'::jsonb;
  end if;
  if not exists (select 1 from pba_pbr.archive_races where id = p_archive_id) then
    return '[]'::jsonb;
  end if;

  select coalesce(jsonb_agg(row_to_json(x)::jsonb order by x.place nulls last, x.nickname), '[]'::jsonb)
    into v_out
  from (
    select
      r.place,
      r.nickname,
      r.distance_km,
      r.outcome,
      r.correct_n,
      r.max_combo,
      r.champion,
      r.tied
      -- intentionally no email / user_id / source_user_id
    from pba_pbr.archive_roster r
    where r.archive_id = p_archive_id
    order by r.place nulls last, r.nickname
  ) x;

  return v_out;
end;
$$;

revoke all on function pba_pbr.teacher_races() from public, anon, authenticated;
revoke all on function pba_pbr.teacher_race_roster(uuid) from public, anon, authenticated;

create or replace function public.pba_pbr_teacher_races()
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public, pg_temp
as $$
begin
  return pba_pbr.teacher_races();
end;
$$;

create or replace function public.pba_pbr_teacher_race_roster(p_archive_id uuid)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public, pg_temp
as $$
begin
  return pba_pbr.teacher_race_roster(p_archive_id);
end;
$$;

revoke all on function public.pba_pbr_teacher_races() from public, anon;
revoke all on function public.pba_pbr_teacher_race_roster(uuid) from public, anon;
grant execute on function public.pba_pbr_teacher_races() to authenticated;
grant execute on function public.pba_pbr_teacher_race_roster(uuid) to authenticated;
-- Invoker wrappers need EXECUTE on the schema functions too
-- (same pattern as public.pba_pbr_leave → pba_pbr.leave_room).
grant execute on function pba_pbr.teacher_races() to authenticated;
grant execute on function pba_pbr.teacher_race_roster(uuid) to authenticated;
