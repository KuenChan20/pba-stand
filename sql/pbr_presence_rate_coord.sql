-- PBA Ball Run: presence vs rate-limit coordination (classroom online).
--
-- *** DO NOT APPLY until the teacher confirms. ***
-- Official PBA project only: rfmzuojgofcmjbestzfn.
-- NEVER run on MSA (uzblgjlppsoiweecbvln).
--
-- Purpose (after v7.29.6 client coalesce; pair with pbr-online.js?v=44+):
--   Client now merges short-window duplicate pba_pbr_state / Realtime refreshes
--   and throttles drive_sync. This SQL is the server belt: when a student is
--   already seated, a state poll that would have been rate_limited must still
--   count as "I am here" so the 5-second disconnect cleanup does not false-clear
--   a seat during race or answering.
--
-- What changes:
--   1) pba_pbr.read_state: if the student is in a room, UPDATE seats.last_seen_at
--      first. If the state rate budget (48/min) is already full, return
--      { ok: true, presence_only: true } instead of boom('rate_limited').
--      Full sweep/tick/state_json only runs when under budget (and then records
--      a rate hit as today).
--   2) pba_pbr.drive_sync: same pattern for the drive budget (30/min) — touch
--      last_seen, then presence_only when over budget, so blocked drive sync
--      is not mistaken for disconnect. No cruise/hit writes on presence_only.
--
-- Keeps:
--   - 5-second disconnect grace from sql/pbr_leave_on_disconnect.sql (applied).
--     Do NOT restore the old ~30 second racing-only grace.
--   - Tab close / kill still uses client pagehide leave beacon (instant seat clear).
--   - Brief visibilitychange / second-app switch is not leave (client unchanged).
--   - Score, skills, submit_commit_first, leave_room, host/readyHumanCount rules.
--
-- Base: read_state body from sql/pbr_leave_on_disconnect.sql (applied 2026-12-04);
--       drive_sync body from sql/pbr_drive_align.sql (applied 2026-11-29).
-- Idempotent: CREATE OR REPLACE only. Does not recreate short overloads.
-- Do NOT re-run pbr_leave_on_disconnect.sql, pbr_submit_commit_first.sql,
-- pbr_drive_align.sql, or any other already-applied pbr_*.sql.
--
-- After teacher applies on official PBA only: note applied date in DEPLOY.md /
-- AGENTS.md and bump any leftover "not yet applied" wording.

-- ---------------------------------------------------------------------------
-- read_state: heartbeat even when state rate budget is full
-- ---------------------------------------------------------------------------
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
  v_other uuid;
  v_closed boolean := false;
  v_hits integer := 0;
begin
  v_room := pba_pbr.current_room(v_uid);

  -- Presence first: a blocked full poll must not look like a disconnect.
  if v_room is not null then
    update pba_pbr.seats
       set last_seen_at = clock_timestamp()
     where room_id = v_room and user_id = v_uid;
  end if;

  perform pg_advisory_xact_lock(hashtext(v_uid::text), hashtext('state'));
  delete from pba_pbr.rate_hits
   where user_id = v_uid and action = 'state'
     and at < clock_timestamp() - interval '1 minute';
  select count(*) into v_hits
    from pba_pbr.rate_hits
   where user_id = v_uid and action = 'state'
     and at >= clock_timestamp() - interval '1 minute';
  if v_hits >= 48 then
    if v_room is null then
      perform pba_pbr.boom('rate_limited');
    end if;
    return jsonb_build_object('ok', true, 'presence_only', true);
  end if;
  insert into pba_pbr.rate_hits(user_id, action) values (v_uid, 'state');

  -- Opportunistic only: there is no scheduled job. If nobody calls an RPC, nothing expires.
  perform pba_pbr.sweep_limited();
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  v_changed := pba_pbr.tick(v_room, v_uid);

  if not exists (
    select 1 from pba_pbr.seats
     where room_id = v_room and user_id = v_uid
  ) then
    select status = 'closed' into v_closed
      from pba_pbr.rooms
     where id = v_room;
    select s.user_id into v_other
      from pba_pbr.seats s
     where s.room_id = v_room
     order by s.seat_no, s.user_id
     limit 1;
    if v_other is not null then
      begin
        perform pba_pbr.publish(v_room, v_other);
      exception when others then
        raise warning 'pbr read_state leftover publish skipped: %', sqlerrm;
      end;
    end if;
    return jsonb_build_object(
      'ok', true,
      'left', true,
      'closed', coalesce(v_closed, false)
    );
  end if;

  if v_changed then
    return pba_pbr.publish(v_room, v_uid);
  end if;
  update pba_pbr.rooms
     set updated_at = case when status = 'lobby' then clock_timestamp() else updated_at end
   where id = v_room;
  return pba_pbr.state_json(v_room, v_uid);
end;
$$;

revoke all on function pba_pbr.read_state() from public, anon;
-- Public wrapper public.pba_pbr_state is unchanged (already calls read_state).

-- ---------------------------------------------------------------------------
-- drive_sync: presence ack when drive rate budget is full
-- ---------------------------------------------------------------------------
create or replace function pba_pbr.drive_sync(p_lat numeric default 0, p_hit text default null)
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
  v_surf numeric;
  v_wind numeric;
  v_hit text := lower(coalesce(p_hit, ''));
  v_hits integer := 0;
begin
  v_room := pba_pbr.current_room(v_uid);
  if v_room is not null then
    update pba_pbr.seats
       set last_seen_at = clock_timestamp()
     where room_id = v_room and user_id = v_uid;
  end if;

  perform pg_advisory_xact_lock(hashtext(v_uid::text), hashtext('drive'));
  delete from pba_pbr.rate_hits
   where user_id = v_uid and action = 'drive'
     and at < clock_timestamp() - interval '1 minute';
  select count(*) into v_hits
    from pba_pbr.rate_hits
   where user_id = v_uid and action = 'drive'
     and at >= clock_timestamp() - interval '1 minute';
  if v_hits >= 30 then
    if v_room is null then
      perform pba_pbr.boom('rate_limited');
    end if;
    return jsonb_build_object('ok', true, 'presence_only', true);
  end if;
  insert into pba_pbr.rate_hits(user_id, action) values (v_uid, 'drive');

  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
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

  v_surf := pba_pbr.surface_from_lat(greatest(least(coalesce(p_lat, 0), 30), -30));
  v_wind := pba_pbr.race_wind_mult(v_race.wind_angle);

  -- Accrue with previous surface/contact, then install the new surface (and optional hit).
  update pba_pbr.runners
     set motion_km = pba_pbr.accrue_cruise(
           motion_km, motion_at, burst_until, burst_mult, pickup_until, slow_until,
           v_race.starts_at, v_race.ends_at, v_now,
           coalesce(surface_mult, 1), contact_until, coalesce(contact_mult, 1), v_wind
         ),
         motion_at = v_now,
         surface_mult = v_surf
   where race_id = v_race.id and user_id = v_uid;

  if v_hit = 'prop' then
    update pba_pbr.runners
       set contact_until = greatest(coalesce(contact_until, v_now), v_now + interval '800 milliseconds'),
           contact_mult = numeric '0.55'
     where race_id = v_race.id and user_id = v_uid;
  elsif v_hit = 'bump' then
    update pba_pbr.runners
       set contact_until = greatest(coalesce(contact_until, v_now), v_now + interval '300 milliseconds'),
           contact_mult = least(coalesce(contact_mult, 1), numeric '0.9')
     where race_id = v_race.id and user_id = v_uid
       and (contact_until is null or contact_until <= v_now or contact_mult > 0.9);
  end if;

  return pba_pbr.publish(v_room, v_uid);
end;
$$;

revoke all on function pba_pbr.drive_sync(numeric, text) from public, anon;
grant execute on function pba_pbr.drive_sync(numeric, text) to authenticated;

-- public.pba_pbr_drive_sync wrapper unchanged (already selects pba_pbr.drive_sync).
