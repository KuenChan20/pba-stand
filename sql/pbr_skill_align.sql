-- v7.19.0 Ball Run skill alignment (solo/online).
-- DEPLOY step 21.
--
-- Applied on production 2026-11-26 (Hong Kong). Do not re-run.
--
-- Idempotent: CREATE OR REPLACE, ADD COLUMN IF NOT EXISTS, CREATE TABLE IF NOT EXISTS.
--
-- Do NOT re-run steps 1–20. Especially do not re-run:
--   sql/pbr_race_archive.sql, sql/pbr_cap20.sql, sql/pbr_leave_finish_race.sql,
--   sql/pbr_stand_nearest.sql, sql/pbr_stand_guarded_fix.sql,
--   sql/pbr_online_180s_130km.sql, sql/pbr_per_player_shuffle.sql,
--   setup / bot fill / score tighten / cooldown / cleanup / shuffle /
--   read_state_left_fix.
--
-- Base race length stays 180 seconds / 130 KM / cruise 0.56 km/s.
-- This file adds live official multipliers:
--   golden correct → burst_mult 3.0 for 3.6s
--   non-golden correct → burst_mult 2.2 for 2.2s
--   stand hit → slow_until ×0.55 for 2.5s (humans + fill-bots)
--   horseshoe pickup claim → pickup_until ×1.6 for 3s
-- Instant score_answer drops baked 2.5 / 6.5; matches solo instants only.
--
-- Preserve archive hooks: archive_finished_race, capture_seat_names,
-- remember_runner_name in finalize_open_race / tick / leave_room.
-- Preserve cap=20 and bot-fill-to-6 language in state_json.
-- Preserve guarded stand human writes (race_id + user_id; runners have no id).
-- arm_stand also retargets humans + fill-bots by official KM (not scored_km).
-- Online still does NOT write public.results / pba_leaderboard_run, does not
-- count achievements, does not unlock courses. Schema pba_pbr stays unexposed.
-- Wind / draft / collision / steering stay visual-only.


-- ---------------------------------------------------------------------------
-- Columns: piecewise motion windows (humans + fill-bots).
-- ---------------------------------------------------------------------------
alter table pba_pbr.runners add column if not exists burst_until timestamptz;
alter table pba_pbr.runners add column if not exists burst_mult numeric(6,3) not null default 1;
alter table pba_pbr.runners add column if not exists pickup_until timestamptz;
alter table pba_pbr.runners add column if not exists motion_km numeric(12,4) not null default 0;
alter table pba_pbr.runners add column if not exists motion_at timestamptz;

alter table pba_pbr.bots add column if not exists slow_until timestamptz;
alter table pba_pbr.bots add column if not exists motion_km numeric(12,4) not null default 0;
alter table pba_pbr.bots add column if not exists motion_at timestamptz;

-- Per-user horseshoe claims (same world pad may be claimed by each human once).
create table if not exists pba_pbr.pickup_claims (
  race_id uuid not null references pba_pbr.races(id) on delete cascade,
  user_id uuid not null,
  boost_index integer not null check (boost_index >= 0 and boost_index < 64),
  claimed_at timestamptz not null default clock_timestamp(),
  pad_s numeric(12,4) not null,
  primary key (race_id, user_id, boost_index)
);

create index if not exists pbr_pickup_claims_race_idx
  on pba_pbr.pickup_claims (race_id);

alter table pba_pbr.pickup_claims enable row level security;
revoke all on table pba_pbr.pickup_claims from public;
do $rev_pc$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on table pba_pbr.pickup_claims from anon';
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on table pba_pbr.pickup_claims from authenticated';
  end if;
end
$rev_pc$;


-- ---------------------------------------------------------------------------
-- Motion helpers. Base cruise 0.56; windows multiply without snaps.
-- Call accrue BEFORE changing burst/pickup/slow windows and on tick.
-- ---------------------------------------------------------------------------

create or replace function pba_pbr.hash01(p_n double precision)
returns double precision
language sql
immutable
as $$
  select (sin(p_n * 127.1 + 311.7) * 43758.5453)
       - floor(sin(p_n * 127.1 + 311.7) * 43758.5453);
$$;

-- Mirrors js/race3d/course.js TOTAL_LENGTH = 824+954+1082.
create or replace function pba_pbr.track_total_length()
returns numeric
language sql
immutable
as $$
  select numeric '2860';
$$;

create or replace function pba_pbr.boost_pad_s(p_index integer)
returns numeric
language plpgsql
immutable
as $$
declare
  v_s double precision := 90;
  v_i integer := 0;
  v_total double precision := 2860;
begin
  if p_index is null or p_index < 0 then
    return null;
  end if;
  while v_s < v_total - 40 loop
    if v_i = p_index then
      return round(v_s::numeric, 4);
    end if;
    v_s := v_s + 200 + pba_pbr.hash01(v_s * 0.61) * 40;
    v_i := v_i + 1;
    if v_i > 64 then
      exit;
    end if;
  end loop;
  return null;
end;
$$;

create or replace function pba_pbr.cruise_rate(
  p_burst_until timestamptz,
  p_burst_mult numeric,
  p_pickup_until timestamptz,
  p_slow_until timestamptz,
  p_t timestamptz
) returns numeric
language sql
immutable
as $$
  select numeric '0.56'
    * case
        when p_burst_until is not null and p_t < p_burst_until
          then greatest(coalesce(p_burst_mult, 1), 1)
        else 1
      end
    * case
        when p_pickup_until is not null and p_t < p_pickup_until then numeric '1.6'
        else 1
      end
    * case
        when p_slow_until is not null and p_t < p_slow_until then numeric '0.55'
        else 1
      end;
$$;

-- Accrue cruise/motion from motion_at (or starts) to asof by walking sorted window edges.
create or replace function pba_pbr.accrue_cruise(
  p_motion_km numeric,
  p_motion_at timestamptz,
  p_burst_until timestamptz,
  p_burst_mult numeric,
  p_pickup_until timestamptz,
  p_slow_until timestamptz,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz
) returns numeric
language plpgsql
stable
as $$
declare
  v_from timestamptz;
  v_to timestamptz;
  v_edges timestamptz[];
  v_e timestamptz;
  v_prev timestamptz;
  v_sum numeric := coalesce(p_motion_km, 0);
  v_rate numeric;
  i integer;
begin
  if p_starts is null then
    return v_sum;
  end if;
  v_from := coalesce(p_motion_at, p_starts);
  if v_from < p_starts then
    v_from := p_starts;
  end if;
  v_to := least(coalesce(p_asof, clock_timestamp()), coalesce(p_ends, p_asof, clock_timestamp()));
  if v_to <= v_from then
    return round(v_sum, 4);
  end if;

  v_edges := array[v_from, v_to];
  foreach v_e in array array[p_burst_until, p_pickup_until, p_slow_until]
  loop
    if v_e is not null and v_e > v_from and v_e < v_to then
      v_edges := v_edges || v_e;
    end if;
  end loop;

  select array_agg(x order by x) into v_edges
    from (select distinct unnest(v_edges) as x) s;

  v_prev := v_edges[1];
  for i in 2..coalesce(array_length(v_edges, 1), 1) loop
    v_e := v_edges[i];
    v_rate := pba_pbr.cruise_rate(p_burst_until, p_burst_mult, p_pickup_until, p_slow_until, v_prev);
    v_sum := v_sum + v_rate * extract(epoch from (v_e - v_prev));
    v_prev := v_e;
  end loop;
  return round(v_sum, 4);
end;
$$;

-- Human official distance = scored (instant awards) + accrued cruise/motion.
create or replace function pba_pbr.human_official_km(
  p_scored numeric,
  p_frozen numeric,
  p_motion_km numeric,
  p_motion_at timestamptz,
  p_burst_until timestamptz,
  p_burst_mult numeric,
  p_pickup_until timestamptz,
  p_slow_until timestamptz,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz
) returns numeric
language sql
stable
as $$
  select case
    when p_frozen is not null then p_frozen
    when p_starts is null then least(numeric '130', coalesce(p_scored, 0))
    else least(numeric '130', round(
      coalesce(p_scored, 0)
      + pba_pbr.accrue_cruise(
          p_motion_km, p_motion_at,
          p_burst_until, p_burst_mult, p_pickup_until, p_slow_until,
          p_starts, p_ends, p_asof
        ),
      4
    ))
  end;
$$;

-- Keep 5-arg official_km as constant-cruise fallback (no live windows).
-- Live callers in this file use human_official_km / bot_official_km.
create or replace function pba_pbr.official_km(
  p_scored numeric,
  p_frozen numeric,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz
) returns numeric
language sql
stable
as $$
  select pba_pbr.human_official_km(
    p_scored, p_frozen,
    0, p_starts,
    null, 1, null, null,
    p_starts, p_ends, p_asof
  );
$$;

create or replace function pba_pbr.score_answer(
  p_combo integer,
  p_elapsed numeric,
  p_golden boolean
) returns numeric
language sql
immutable
as $$
  -- Instant awards only (solo mirror). No baked 2.5 / 6.5 burst terms.
  select numeric '1.0'
    + least(greatest(p_combo - 1, 0) * numeric '0.3', numeric '1.5')
    + case when p_elapsed <= numeric '4' then numeric '0.5' else 0 end
    + case when p_golden then numeric '4.0' else 0 end;
$$;

-- Instantaneous bot speed (derivative of classic bot_km wobble).
create or replace function pba_pbr.bot_instant_rate(p_pace numeric, p_phase numeric, p_elapsed numeric)
returns numeric
language sql
immutable
as $$
  select case
    when p_pace is null or p_elapsed is null or p_elapsed < 0 then numeric '0'
    else greatest(0, p_pace * (1 + numeric '0.15' * sin((2 * pi() / 8) * p_elapsed + coalesce(p_phase, 0))))
  end;
$$;

-- Classic bot_km kept for unslowed bots (motion_at is null).
create or replace function pba_pbr.bot_km(p_pace numeric, p_phase numeric, p_elapsed numeric)
returns numeric
language sql
immutable
as $$
  select case
    when p_elapsed is null or p_elapsed <= 0 or p_pace is null then numeric '0'
    else least(numeric '130', greatest(numeric '0', round((
      p_pace * (
        p_elapsed
        + (numeric '0.15' / (2 * pi() / 8))
          * (cos(p_phase) - cos((2 * pi() / 8) * p_elapsed + p_phase))
      )
    )::numeric, 4)))
  end;
$$;

create or replace function pba_pbr.accrue_bot_motion(
  p_motion_km numeric,
  p_motion_at timestamptz,
  p_slow_until timestamptz,
  p_pace numeric,
  p_phase numeric,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz
) returns numeric
language plpgsql
stable
as $$
declare
  v_from timestamptz;
  v_to timestamptz;
  v_edges timestamptz[];
  v_e timestamptz;
  v_prev timestamptz;
  v_sum numeric := coalesce(p_motion_km, 0);
  v_elapsed numeric;
  v_rate numeric;
  v_mult numeric;
  i integer;
  v_seg_end timestamptz;
  v_cursor timestamptz;
  v_step interval := interval '0.25 seconds';
  v_next timestamptz;
begin
  if p_starts is null then
    return v_sum;
  end if;
  v_from := coalesce(p_motion_at, p_starts);
  if v_from < p_starts then v_from := p_starts; end if;
  v_to := least(coalesce(p_asof, clock_timestamp()), coalesce(p_ends, p_asof, clock_timestamp()));
  if v_to <= v_from then
    return round(v_sum, 4);
  end if;

  -- Piecewise over slow edges; inside each piece integrate bot_instant_rate * mult
  -- with 0.25s steps (wobble period is 8s; 0.25 is plenty).
  v_edges := array[v_from, v_to];
  if p_slow_until is not null and p_slow_until > v_from and p_slow_until < v_to then
    v_edges := v_edges || p_slow_until;
  end if;
  select array_agg(x order by x) into v_edges
    from (select distinct unnest(v_edges) as x) s;

  v_prev := v_edges[1];
  for i in 2..coalesce(array_length(v_edges, 1), 1) loop
    v_seg_end := v_edges[i];
    v_mult := case when p_slow_until is not null and v_prev < p_slow_until then numeric '0.55' else 1 end;
    v_cursor := v_prev;
    while v_cursor < v_seg_end loop
      v_next := least(v_cursor + v_step, v_seg_end);
      v_elapsed := extract(epoch from (v_cursor - p_starts));
      v_rate := pba_pbr.bot_instant_rate(p_pace, p_phase, v_elapsed) * v_mult;
      v_sum := v_sum + v_rate * extract(epoch from (v_next - v_cursor));
      v_cursor := v_next;
    end loop;
    v_prev := v_seg_end;
  end loop;
  return round(least(numeric '130', greatest(0, v_sum)), 4);
end;
$$;

create or replace function pba_pbr.bot_official_km(
  p_frozen numeric,
  p_motion_km numeric,
  p_motion_at timestamptz,
  p_slow_until timestamptz,
  p_pace numeric,
  p_phase numeric,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz
) returns numeric
language plpgsql
stable
as $$
declare
  v_elapsed numeric;
begin
  if p_frozen is not null then
    return p_frozen;
  end if;
  if p_starts is null then
    return 0;
  end if;
  -- Unslowed bots with no motion anchor keep the classic closed-form path.
  if p_motion_at is null and (p_slow_until is null or p_slow_until <= coalesce(p_asof, clock_timestamp())) then
    v_elapsed := extract(epoch from (
      least(coalesce(p_asof, clock_timestamp()), coalesce(p_ends, p_asof, clock_timestamp())) - p_starts
    ));
    return pba_pbr.bot_km(p_pace, p_phase, v_elapsed);
  end if;
  return pba_pbr.accrue_bot_motion(
    p_motion_km, p_motion_at, p_slow_until, p_pace, p_phase, p_starts, p_ends, p_asof
  );
end;
$$;

-- Walk window edges to find when scored + motion reaches 130. No constant-0.56 assumption.
create or replace function pba_pbr.finish_cross_at(
  p_scored numeric,
  p_motion_km numeric,
  p_motion_at timestamptz,
  p_burst_until timestamptz,
  p_burst_mult numeric,
  p_pickup_until timestamptz,
  p_slow_until timestamptz,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz
) returns timestamptz
language plpgsql
stable
as $$
declare
  v_from timestamptz;
  v_limit timestamptz;
  v_have numeric;
  v_need numeric;
  v_edges timestamptz[];
  v_e timestamptz;
  v_prev timestamptz;
  v_rate numeric;
  v_seg numeric;
  v_extra interval;
  i integer;
  v_far timestamptz;
begin
  if p_starts is null then
    return null;
  end if;
  v_have := coalesce(p_scored, 0) + pba_pbr.accrue_cruise(
    p_motion_km, p_motion_at, p_burst_until, p_burst_mult, p_pickup_until, p_slow_until,
    p_starts, p_ends, coalesce(p_motion_at, p_starts)
  );
  -- Distance already at/over line at motion_at.
  if v_have >= numeric '130' then
    return coalesce(p_motion_at, p_starts);
  end if;

  v_from := coalesce(p_motion_at, p_starts);
  if v_from < p_starts then v_from := p_starts; end if;
  v_limit := least(coalesce(p_asof, p_ends, clock_timestamp()), coalesce(p_ends, p_asof, clock_timestamp()));
  -- Look a bit past asof up to ends_at so tick can back-date the crossing.
  v_far := coalesce(p_ends, v_limit);
  if v_far < v_from then
    return null;
  end if;

  v_edges := array[v_from, v_far];
  foreach v_e in array array[p_burst_until, p_pickup_until, p_slow_until]
  loop
    if v_e is not null and v_e > v_from and v_e < v_far then
      v_edges := v_edges || v_e;
    end if;
  end loop;
  select array_agg(x order by x) into v_edges
    from (select distinct unnest(v_edges) as x) s;

  v_prev := v_edges[1];
  v_need := numeric '130' - v_have;
  for i in 2..coalesce(array_length(v_edges, 1), 1) loop
    v_e := v_edges[i];
    v_rate := pba_pbr.cruise_rate(p_burst_until, p_burst_mult, p_pickup_until, p_slow_until, v_prev);
    if v_rate <= 0 then
      v_prev := v_e;
      continue;
    end if;
    v_seg := v_rate * extract(epoch from (v_e - v_prev));
    if v_seg >= v_need then
      v_extra := (v_need / v_rate) * interval '1 second';
      return v_prev + v_extra;
    end if;
    v_need := v_need - v_seg;
    v_have := v_have + v_seg;
    v_prev := v_e;
  end loop;
  return null;
end;
$$;


-- ---------------------------------------------------------------------------
-- Replaced live bodies (copied from archive / cap20 / shuffle / stand_guarded,
-- then patched for motion windows, bot stand targets, and finish integration).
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
    select user_id, scored_km, motion_km, motion_at, burst_until, burst_mult, pickup_until, slow_until
      from pba_pbr.runners
     where race_id = v_race.id and status = 'racing'
     order by user_id
  loop
    v_km := pba_pbr.human_official_km(
      rec.scored_km, null, rec.motion_km, rec.motion_at,
      rec.burst_until, rec.burst_mult, rec.pickup_until, rec.slow_until,
      v_race.starts_at, v_race.ends_at, v_asof
    );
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
    select bot_no, pace, phase, finish_at, frozen_km, motion_km, motion_at, slow_until
      from pba_pbr.bots
     where race_id = v_race.id and status = 'racing'
     order by bot_no
  loop
    v_km := pba_pbr.bot_official_km(
      null, rec.motion_km, rec.motion_at, rec.slow_until,
      rec.pace, rec.phase, v_race.starts_at, v_race.ends_at, v_asof
    );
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
             frozen_km = pba_pbr.human_official_km(
               r.scored_km, null, r.motion_km, r.motion_at,
               r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
               v_race.starts_at, v_race.ends_at, s.last_seen_at + interval '30 seconds'
             ),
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
    update pba_pbr.runners r
       set status = 'dnf',
           frozen_km = pba_pbr.human_official_km(
             r.scored_km, null, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             v_race.starts_at, v_race.ends_at, rec.last_seen_at + interval '30 seconds'
           ),
           event_at = rec.last_seen_at + interval '30 seconds',
           event_seq = v_seq
     where r.race_id = v_race.id and r.user_id = rec.user_id and r.status = 'racing';
    delete from pba_pbr.seats
     where room_id = p_room and user_id = rec.user_id;
    v_changed := true;
  end loop;

  v_asof := least(clock_timestamp(), v_race.ends_at);
  -- Accrue motion windows before finish checks so burst/pickup/slow are flushed.
  update pba_pbr.runners r
     set motion_km = pba_pbr.accrue_cruise(
           r.motion_km, r.motion_at, r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
           v_race.starts_at, v_race.ends_at, v_asof
         ),
         motion_at = v_asof
   where r.race_id = v_race.id and r.status = 'racing';

  for rec in
    select r.user_id, r.seat_no,
           pba_pbr.finish_cross_at(
             r.scored_km, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             v_race.starts_at, v_race.ends_at, v_asof
           ) as cross_at
      from pba_pbr.runners r
     where r.race_id = v_race.id
       and r.status = 'racing'
       and pba_pbr.human_official_km(
             r.scored_km, null, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             v_race.starts_at, v_race.ends_at, v_asof
           ) >= 130
     order by 3 nulls last, r.seat_no
  loop
    v_cross := coalesce(rec.cross_at, v_asof);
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
       and (
         (b.finish_at is not null and b.finish_at <= v_asof)
         or pba_pbr.bot_official_km(
              null, b.motion_km, b.motion_at, b.slow_until,
              b.pace, b.phase, v_race.starts_at, v_race.ends_at, v_asof
            ) >= 130
       )
     order by coalesce(b.finish_at, v_asof), b.bot_no
  loop
    v_seq := nextval('pba_pbr.event_seq');
    update pba_pbr.bots
       set status = 'finished',
           frozen_km = 130,
           finish_at = coalesce(finish_at, v_asof),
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
           frozen_km = pba_pbr.human_official_km(
             r.scored_km, r.frozen_km, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             c.starts_at, c.ends_at, clock_timestamp()
           ),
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
    where race_id = v_race.id
      and user_id = p_uid;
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
      'distance_km', pba_pbr.human_official_km(
        r.scored_km, r.frozen_km, r.motion_km, r.motion_at,
        r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
        v_race.starts_at, v_race.ends_at, v_now
      ),
      'motion_km', r.motion_km,
      'motion_at', r.motion_at,
      'burst_until', r.burst_until,
      'burst_mult', coalesce(r.burst_mult, 1),
      'pickup_until', r.pickup_until,
      'slow_until', r.slow_until,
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
      'bot_no', b.bot_no,
      'bot_id', b.bot_id,
      'display_name', b.display_name,
      'avatar_url', null,
      'scored_km', 0,
      'distance_km', case
        when b.status <> 'racing' then coalesce(b.frozen_km, 0)
        else pba_pbr.bot_official_km(
          null, b.motion_km, b.motion_at, b.slow_until,
          b.pace, b.phase, v_race.starts_at, v_race.ends_at, v_now
        )
      end,
      'motion_km', b.motion_km,
      'motion_at', b.motion_at,
      'slow_until', b.slow_until,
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
      'distance_km', pba_pbr.human_official_km(
        r.scored_km, r.frozen_km, r.motion_km, r.motion_at,
        r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
        v_race.starts_at, v_race.ends_at, v_now
      ),
      'motion_km', r.motion_km,
      'motion_at', r.motion_at,
      'burst_until', r.burst_until,
      'burst_mult', coalesce(r.burst_mult, 1),
      'pickup_until', r.pickup_until,
      'slow_until', r.slow_until,
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'wrong_n', r.wrong_n,
      'golden_left', r.golden_left,
      'stand_left', coalesce((select s.stand_left from pba_pbr.seats s where s.room_id = v_room.id and s.user_id = p_uid), 0),
      'golden_ready_at', r.golden_ready_at,
      'stand_ready_at', r.stand_ready_at,
      'stand_pending', coalesce(r.stand_pending, false),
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
      'sids', coalesce(v_room.sids, '{}'::text[]),
      'topics', coalesce(v_room.topics, '{}'::text[]),
      'status', v_room.status,
      'host_id', v_room.host_id,
      'cap', coalesce(v_room.cap, 20),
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
  v_official numeric;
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

  select count(*) into v_count from pba_pbr.snapshot_items
   where race_id = v_race.id and user_id = v_uid;
  if v_count < 1 or p_ord < 0 then
    perform pba_pbr.boom('bad_ord');
  end if;
  select answer_idx into v_answer
    from pba_pbr.snapshot_items
   where race_id = v_race.id
     and user_id = v_uid
     and ord = (p_ord % v_count);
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
    -- Accrue cruise to now before opening a new burst window (no snap).
    v_run.motion_km := pba_pbr.accrue_cruise(
      v_run.motion_km, v_run.motion_at, v_run.burst_until, v_run.burst_mult,
      v_run.pickup_until, v_run.slow_until, v_race.starts_at, v_race.ends_at, v_now
    );
    v_run.motion_at := v_now;
    v_km := pba_pbr.score_answer(v_run.combo, v_elapsed, v_was_golden);
    v_run.scored_km := v_run.scored_km + v_km;
    if v_was_golden then
      v_run.burst_mult := numeric '3.0';
      v_run.burst_until := v_now + interval '3.6 seconds';
    else
      v_run.burst_mult := numeric '2.2';
      v_run.burst_until := v_now + interval '2.2 seconds';
    end if;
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

  -- next_ord is the monotonic attempt. This runner's deck repeats with modulo.
  v_run.next_ord := v_run.next_ord + 1;
  if v_correct then
    v_run.served_at := v_now;
  else
    v_run.served_at := v_run.lock_until;
  end if;

  -- Finish on official distance (cruise + answers), not on scored_km alone.
  -- With cruise 0.56, scored_km is only the answer grant. Cap the line at 130.
  v_official := pba_pbr.human_official_km(
    v_run.scored_km, null, v_run.motion_km, v_run.motion_at,
    v_run.burst_until, v_run.burst_mult, v_run.pickup_until, v_run.slow_until,
    v_race.starts_at, v_race.ends_at, v_now
  );
  if v_official >= numeric '130' then
    v_run.status := 'finished';
    v_run.frozen_km := numeric '130';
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
         event_seq = v_run.event_seq,
         motion_km = v_run.motion_km,
         motion_at = v_run.motion_at,
         burst_until = v_run.burst_until,
         burst_mult = coalesce(v_run.burst_mult, 1),
         pickup_until = v_run.pickup_until,
         slow_until = v_run.slow_until
   where race_id = v_race.id and user_id = v_uid;

  perform pba_pbr.tick(v_room, v_uid);
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

-- v7.19.0: arm if any racing human or fill-bot is within 25 official KM
-- (ahead or behind). Range uses human_official_km / bot_official_km, not scored_km.
create or replace function pba_pbr.arm_stand()
returns jsonb
language plpgsql security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_race pba_pbr.races%rowtype;
  v_now timestamptz := clock_timestamp();
  v_mykm numeric;
  v_ok boolean := false;
begin
  perform pba_pbr.enforce_rate('stand', 8, interval '1 minute');
  if v_room is null then perform pba_pbr.boom('not_in_room'); end if;
  select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
  if v_race_id is null then perform pba_pbr.boom('race_locked'); end if;
  if not exists (select 1 from pba_pbr.seats where room_id = v_room and user_id = v_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid
                and (coalesce(stand_pending, false)
                     or (stand_ready_at is not null and v_now < stand_ready_at))) then
    perform pba_pbr.boom('stand_cooldown');
  end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid and slow_until > v_now) then
    perform pba_pbr.boom('stand_slowed');
  end if;
  select * into v_race from pba_pbr.races where id = v_race_id;
  if v_race.id is null then perform pba_pbr.boom('race_locked'); end if;
  select pba_pbr.human_official_km(
           scored_km, frozen_km, motion_km, motion_at,
           burst_until, burst_mult, pickup_until, slow_until,
           v_race.starts_at, v_race.ends_at, v_now
         )
    into v_mykm
    from pba_pbr.runners
   where race_id = v_race_id and user_id = v_uid;
  if v_mykm is null then perform pba_pbr.boom('race_locked'); end if;

  if exists (
    select 1 from pba_pbr.runners r
     where r.race_id = v_race_id
       and r.user_id is not null
       and r.user_id <> v_uid
       and r.status = 'racing'
       and abs(
         pba_pbr.human_official_km(
           r.scored_km, r.frozen_km, r.motion_km, r.motion_at,
           r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
           v_race.starts_at, v_race.ends_at, v_now
         ) - v_mykm
       ) <= 25
  ) then
    v_ok := true;
  elsif exists (
    select 1 from pba_pbr.bots b
     where b.race_id = v_race_id
       and b.status = 'racing'
       and abs(
         pba_pbr.bot_official_km(
           b.frozen_km, b.motion_km, b.motion_at, b.slow_until,
           b.pace, b.phase, v_race.starts_at, v_race.ends_at, v_now
         ) - v_mykm
       ) <= 25
  ) then
    v_ok := true;
  end if;
  if not v_ok then perform pba_pbr.boom('no_target'); end if;

  update pba_pbr.runners set stand_pending = true
   where race_id = v_race_id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

revoke all on function pba_pbr.arm_stand() from public, anon;

create or replace function pba_pbr.submit_answer_guarded(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security definer set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_race_row pba_pbr.races%rowtype;
  v_before integer;
  v_after integer;
  v_armed boolean := false;
  v_stand_pending boolean := false;
  v_mykm numeric;
  v_target pba_pbr.runners%rowtype;
  v_bot record;
  v_now timestamptz := clock_timestamp();
  v_res jsonb;
  v_best_gap numeric := null;
  v_gap numeric;
  v_tkm numeric;
  v_kind text := null;
  v_target_uid uuid;
  v_bot_no integer;
  v_bot_id uuid;
begin
  if v_room is not null then
    select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
    if v_race_id is not null and exists (
      select 1 from pba_pbr.runners
       where race_id = v_race_id and user_id = v_uid and slow_until > v_now
    ) then perform pba_pbr.boom('stand_slowed'); end if;
  end if;
  if v_race_id is not null then
    select coalesce(correct_n, 0), coalesce(golden_armed, false), coalesce(stand_pending, false)
      into v_before, v_armed, v_stand_pending from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
  end if;
  v_res := pba_pbr.submit_answer(p_ord, p_choice, p_idem, p_arm);
  if v_race_id is not null then
    select coalesce(correct_n, 0) into v_after from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
    if v_after > v_before then
      if v_stand_pending then
        select * into v_race_row from pba_pbr.races where id = v_race_id;
        select pba_pbr.human_official_km(
                 scored_km, frozen_km, motion_km, motion_at,
                 burst_until, burst_mult, pickup_until, slow_until,
                 v_race_row.starts_at, v_race_row.ends_at, v_now
               )
          into v_mykm
          from pba_pbr.runners
         where race_id = v_race_id and user_id = v_uid;

        -- Nearest target by official/display KM (ahead or behind), humans + fill-bots.
        for v_target in
          select * from pba_pbr.runners
           where race_id = v_race_id
             and user_id is not null
             and user_id <> v_uid
             and status = 'racing'
        loop
          v_tkm := pba_pbr.human_official_km(
            v_target.scored_km, v_target.frozen_km, v_target.motion_km, v_target.motion_at,
            v_target.burst_until, v_target.burst_mult, v_target.pickup_until, v_target.slow_until,
            v_race_row.starts_at, v_race_row.ends_at, v_now
          );
          v_gap := abs(v_tkm - v_mykm);
          if v_gap <= 25 and (v_best_gap is null or v_gap < v_best_gap
             or (v_gap = v_best_gap and v_kind = 'bot')) then
            v_best_gap := v_gap;
            v_target_uid := v_target.user_id;
            v_kind := 'human';
            v_bot_no := null;
            v_bot_id := null;
          end if;
        end loop;

        for v_bot in
          select bot_no, bot_id, pace, phase, motion_km, motion_at, slow_until, frozen_km
            from pba_pbr.bots
           where race_id = v_race_id and status = 'racing'
        loop
          v_tkm := pba_pbr.bot_official_km(
            null, v_bot.motion_km, v_bot.motion_at, v_bot.slow_until,
            v_bot.pace, v_bot.phase, v_race_row.starts_at, v_race_row.ends_at, v_now
          );
          v_gap := abs(v_tkm - v_mykm);
          if v_gap <= 25 and (v_best_gap is null or v_gap < v_best_gap) then
            v_best_gap := v_gap;
            v_target_uid := null;
            v_kind := 'bot';
            v_bot_no := v_bot.bot_no;
            v_bot_id := v_bot.bot_id;
          end if;
        end loop;

        if v_kind = 'human' and v_target_uid is not null then
          -- Guarded human write: race_id + user_id (runners have no id column).
          update pba_pbr.runners
             set motion_km = pba_pbr.accrue_cruise(
                   motion_km, motion_at, burst_until, burst_mult, pickup_until, slow_until,
                   v_race_row.starts_at, v_race_row.ends_at, v_now
                 ),
                 motion_at = v_now,
                 slow_until = v_now + interval '2.5 seconds'
           where race_id = v_race_id and user_id = v_target_uid;
          if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null then
            begin
              perform realtime.send(
                payload => jsonb_build_object(
                  'attacker', v_uid::text,
                  'target', v_target_uid::text,
                  'target_kind', 'human',
                  'at', v_now::text
                ),
                event => 'stand', topic => 'pbr:' || v_room::text, private => true
              );
            exception when others then raise warning 'pbr stand broadcast skipped: %', sqlerrm;
            end;
          end if;
        elsif v_kind = 'bot' and v_bot_no is not null then
          -- Bot key is race_id + bot_no (never a non-existent id).
          update pba_pbr.bots b
             set motion_km = pba_pbr.bot_official_km(
                   null, b.motion_km, b.motion_at, b.slow_until,
                   b.pace, b.phase, v_race_row.starts_at, v_race_row.ends_at, v_now
                 ),
                 motion_at = v_now,
                 slow_until = v_now + interval '2.5 seconds',
                 finish_at = null
           where b.race_id = v_race_id and b.bot_no = v_bot_no;
          if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null then
            begin
              perform realtime.send(
                payload => jsonb_build_object(
                  'attacker', v_uid::text,
                  'target', null,
                  'target_kind', 'bot',
                  'target_bot_no', v_bot_no,
                  'target_bot_id', v_bot_id::text,
                  'at', v_now::text
                ),
                event => 'stand', topic => 'pbr:' || v_room::text, private => true
              );
            exception when others then raise warning 'pbr stand broadcast skipped: %', sqlerrm;
            end;
          end if;
        end if;
      end if;
      update pba_pbr.runners
         set stand_pending = false,
             stand_ready_at = case when v_stand_pending then v_now + interval '6 seconds' else stand_ready_at end,
             golden_ready_at = case when v_armed then v_now + interval '3 seconds' else golden_ready_at end
       where race_id = v_race_id and user_id = v_uid;
      return pba_pbr.publish(v_room, v_uid);
    end if;
    /* Wrong answer: no effect, only the cooldown. */
    update pba_pbr.runners
       set stand_pending = false,
           stand_ready_at = case when v_stand_pending then v_now + interval '6 seconds' else stand_ready_at end,
           golden_ready_at = case when v_armed then v_now + interval '5 seconds' else golden_ready_at end
     where race_id = v_race_id and user_id = v_uid;
    return pba_pbr.publish(v_room, v_uid);
  end if;
  return v_res;
end;
$$;


-- ---------------------------------------------------------------------------
-- Horseshoe pickup claim (guarded, rate-limited). Personal per user; same world
-- pad may be claimed by another human. One active pickup_until window.
-- Proximity: client Δs < 2.2 / Δlat < 1.3; server recomputes pad s from the same
-- hash01 / TOTAL_LENGTH loop and requires official track progress near that pad.
-- ---------------------------------------------------------------------------
create or replace function pba_pbr.claim_pickup(p_boost_index integer, p_track_s numeric default null)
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
  v_now timestamptz := clock_timestamp();
  v_pad_s numeric;
  v_km numeric;
  v_track numeric;
  v_slack numeric := 120; -- track meters; < min pad spacing (~200). Covers +4 KM official jump (~88 m) vs 3D glide.
begin
  perform pba_pbr.enforce_rate('pickup', 12, interval '1 minute');
  if p_boost_index is null or p_boost_index < 0 or p_boost_index > 32 then
    perform pba_pbr.boom('bad_pickup');
  end if;
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  perform pba_pbr.tick(v_room, v_uid);

  select * into v_race from pba_pbr.races
   where room_id = v_room order by created_at desc limit 1 for update;
  if not found or v_race.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;

  select * into v_run from pba_pbr.runners
   where race_id = v_race.id and user_id = v_uid for update;
  if not found or v_run.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;

  -- One pending boost at a time (reject if pickup_until still in the future).
  if v_run.pickup_until is not null and v_run.pickup_until > v_now then
    perform pba_pbr.boom('pickup_active');
  end if;

  -- Cannot claim the same pad twice for the same user in the same race.
  if exists (
    select 1 from pba_pbr.pickup_claims
     where race_id = v_race.id and user_id = v_uid and boost_index = p_boost_index
  ) then
    perform pba_pbr.boom('pickup_claimed');
  end if;

  v_pad_s := pba_pbr.boost_pad_s(p_boost_index);
  if v_pad_s is null then
    perform pba_pbr.boom('bad_pickup');
  end if;

  v_km := pba_pbr.human_official_km(
    v_run.scored_km, v_run.frozen_km, v_run.motion_km, v_run.motion_at,
    v_run.burst_until, v_run.burst_mult, v_run.pickup_until, v_run.slow_until,
    v_race.starts_at, v_race.ends_at, v_now
  );
  -- Official KM mapped the same way as kmToS (linear over TOTAL_LENGTH).
  -- Do not let a client-supplied p_track_s bypass this check.
  v_track := (v_km / numeric '130') * pba_pbr.track_total_length();
  if abs(v_track - v_pad_s) > v_slack then
    perform pba_pbr.boom('pickup_far');
  end if;

  insert into pba_pbr.pickup_claims (race_id, user_id, boost_index, claimed_at, pad_s)
  values (v_race.id, v_uid, p_boost_index, v_now, v_pad_s);

  -- Accrue before opening pickup window.
  update pba_pbr.runners
     set motion_km = pba_pbr.accrue_cruise(
           motion_km, motion_at, burst_until, burst_mult, pickup_until, slow_until,
           v_race.starts_at, v_race.ends_at, v_now
         ),
         motion_at = v_now,
         pickup_until = v_now + interval '3 seconds'
   where race_id = v_race.id and user_id = v_uid;

  return pba_pbr.publish(v_room, v_uid);
end;
$$;

revoke all on function pba_pbr.claim_pickup(integer, numeric) from public, anon;
grant execute on function pba_pbr.claim_pickup(integer, numeric) to authenticated;

create or replace function public.pba_pbr_claim_pickup(p_boost_index integer, p_track_s numeric default null)
returns jsonb
language sql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  select pba_pbr.claim_pickup(p_boost_index, p_track_s);
$$;

revoke all on function public.pba_pbr_claim_pickup(integer, numeric) from public, anon;
grant execute on function public.pba_pbr_claim_pickup(integer, numeric) to authenticated;


revoke all on function pba_pbr.finalize_open_race(uuid) from public, anon, authenticated;
revoke all on function pba_pbr.tick(uuid, uuid) from public, anon, authenticated;
revoke all on function pba_pbr.leave_room() from public, anon;
-- leave_room / submit stay reachable only via existing public wrappers.
revoke all on function pba_pbr.submit_answer_guarded(integer, integer, uuid, boolean) from public, anon;
revoke all on function pba_pbr.submit_answer(integer, integer, uuid, boolean) from public, anon;
revoke all on function pba_pbr.state_json(uuid, uuid) from public, anon;

