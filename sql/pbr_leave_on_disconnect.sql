-- PBA Ball Run: prompt seat cleanup after disconnect (all phases).
--
-- *** DO NOT APPLY until the teacher confirms. ***
-- Official PBA project only: rfmzuojgofcmjbestzfn.
-- NEVER run on MSA (uzblgjlppsoiweecbvln).
--
-- Purpose (v7.29.3):
--   Closing / killing the tab should clear the seat promptly so the student
--   can create or join another room. Explicit leave_room (sql/pbr_leave_immediate.sql)
--   already DELETEs the seat immediately — this file does NOT replace leave_room.
--
-- What changes:
--   1) Cancel the ~30 second racing-only disconnect grace.
--   2) Use a short 5-second heartbeat window (about one client poll interval).
--      True zero-delay disconnect is impossible without a client leave beacon;
--      the client also calls pba_pbr_leave on pagehide / beforeunload.
--   3) Drop stale seats in lobby, countdown, racing, AND results — not only
--      during racing, and not by waiting for the 10-minute whole-room lobby idle
--      while other players keep refreshing rooms.updated_at.
--   4) sweep_limited also finds rooms with stale seats so a solo abandoned
--      lobby is cleared without waiting 10 minutes.
--   5) read_state commits a seat drop when tick removes this player (same
--      fix as sql/pbr_read_state_left_fix.sql), so self-poll after disconnect
--      cannot roll the DELETE back via state_json not_in_room.
--
-- Keeps:
--   - Last-real-human-leaving ends the match (finalize_open_race; bots do not
--     keep a room open).
--   - Confirmed leave_room path unchanged (still the instant seat delete).
--   - 10-minute empty-lobby idle and results_expires_at whole-room closes
--     remain as fallbacks.
--   - Drive-align tick body (human_official_km / wind / surface / contact).
--
-- Base: pba_pbr.tick from sql/pbr_drive_align.sql (v7.26.0, applied) plus
-- leave/finalize behaviour from later applied migrations.
-- Idempotent: CREATE OR REPLACE only. Does not recreate short overloads.
-- Do NOT re-run steps 1–26 or any other already-applied pbr_*.sql.

-- ---------------------------------------------------------------------------
-- tick: short disconnect grace in every open phase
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
  v_grace interval := interval '5 seconds';
  v_cut timestamptz;
  v_next uuid;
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

  -- Heartbeat: any open-phase poll refreshes this actor's last_seen.
  if p_actor is not null then
    update pba_pbr.seats
       set last_seen_at = clock_timestamp()
     where room_id = p_room and user_id = p_actor;
  end if;

  v_cut := clock_timestamp() - v_grace;

  -- Prompt stale-seat cleanup in lobby / countdown / racing / results.
  for rec in
    select s.user_id, s.last_seen_at, s.display_name
      from pba_pbr.seats s
     where s.room_id = p_room
       and s.last_seen_at <= v_cut
       and s.user_id is distinct from p_actor
     order by s.user_id
  loop
    if v_race.id is not null and v_race.status in ('countdown', 'racing') then
      perform pba_pbr.remember_runner_name(v_race.id, rec.user_id, rec.display_name);
      if exists (
        select 1 from pba_pbr.runners r
         where r.race_id = v_race.id
           and r.user_id = rec.user_id
           and r.status = 'racing'
      ) then
        v_seq := nextval('pba_pbr.event_seq');
        update pba_pbr.runners r
           set status = 'dnf',
               frozen_km = pba_pbr.human_official_km(
                 r.scored_km, null, r.motion_km, r.motion_at,
                 r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
                 v_race.starts_at, v_race.ends_at,
                 least(clock_timestamp(), rec.last_seen_at + v_grace),
                 coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
                 pba_pbr.race_wind_mult(v_race.wind_angle)
               ),
               event_at = least(clock_timestamp(), rec.last_seen_at + v_grace),
               event_seq = v_seq
         where r.race_id = v_race.id
           and r.user_id = rec.user_id
           and r.status = 'racing';
      end if;
    end if;
    delete from pba_pbr.seats
     where room_id = p_room and user_id = rec.user_id;
    v_changed := true;
  end loop;
  -- Actor always heartbeats first (above), so a laggy self-poll cannot
  -- DNF itself. Stale peers are dropped here; solo abandoned seats are
  -- cleared by sweep_limited or by another player's RPC.

  if v_changed then
    if v_room.host_id is not null
       and not exists (
         select 1 from pba_pbr.seats
          where room_id = p_room and user_id = v_room.host_id
       ) then
      select user_id into v_next
        from pba_pbr.seats
       where room_id = p_room
       order by seat_no
       limit 1;
      update pba_pbr.rooms set host_id = v_next where id = p_room;
      v_room.host_id := v_next;
    end if;

    v_has_seat := exists (select 1 from pba_pbr.seats where room_id = p_room);
    if not v_has_seat then
      if v_race.id is not null and v_race.status in ('countdown', 'racing') then
        perform pba_pbr.finalize_open_race(v_race.id);
        v_race.status := 'results';
      elsif v_race.id is not null and v_race.status = 'results' then
        perform pba_pbr.archive_finished_race(v_race.id);
      end if;
      update pba_pbr.rooms
         set status = 'closed', closed_at = coalesce(closed_at, clock_timestamp())
       where id = p_room and status <> 'closed';
      return true;
    end if;

    if v_race.id is not null and v_race.status in ('countdown', 'racing') then
      v_humans_racing := exists (
        select 1 from pba_pbr.runners
         where race_id = v_race.id and status = 'racing'
      );
      if not v_humans_racing then
        perform pba_pbr.finalize_open_race(v_race.id);
        v_race.status := 'results';
        select * into v_room from pba_pbr.rooms where id = p_room;
      end if;
    end if;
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

  -- v7.26.0: shared race wind, same 18s cadence as solo.
  if v_race.wind_until is null or clock_timestamp() >= v_race.wind_until then
    update pba_pbr.races
       set wind_angle = random() * 2 * pi(),
           wind_until = clock_timestamp() + interval '18 seconds'
     where id = v_race.id
     returning wind_angle, wind_until into v_race.wind_angle, v_race.wind_until;
  end if;

  v_asof := least(clock_timestamp(), v_race.ends_at);
  -- Accrue motion windows before finish checks so burst/pickup/slow are flushed.
  update pba_pbr.runners r
     set motion_km = pba_pbr.accrue_cruise(
           r.motion_km, r.motion_at, r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
           v_race.starts_at, v_race.ends_at, v_asof,
           coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
           pba_pbr.race_wind_mult(v_race.wind_angle)
         ),
         motion_at = v_asof
   where r.race_id = v_race.id and r.status = 'racing';

  for rec in
    select r.user_id, r.seat_no,
           pba_pbr.finish_cross_at(
             r.scored_km, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             v_race.starts_at, v_race.ends_at, v_asof,
             coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
             pba_pbr.race_wind_mult(v_race.wind_angle)
           ) as cross_at
      from pba_pbr.runners r
     where r.race_id = v_race.id
       and r.status = 'racing'
       and pba_pbr.human_official_km(
             r.scored_km, null, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             v_race.starts_at, v_race.ends_at, v_asof,
             coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
             pba_pbr.race_wind_mult(v_race.wind_angle)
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

revoke all on function pba_pbr.tick(uuid, uuid) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- sweep_limited: also tick rooms that still hold a stale seat
-- ---------------------------------------------------------------------------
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
  -- Prompt disconnect cleanup when nobody in that room is polling.
  for rec in
    select distinct s.room_id as id
      from pba_pbr.seats s
      join pba_pbr.rooms r on r.id = s.room_id
     where r.status <> 'closed'
       and s.last_seen_at <= clock_timestamp() - interval '5 seconds'
     order by 1
     limit 8
  loop
    perform pba_pbr.tick(rec.id, null);
  end loop;
  delete from pba_pbr.rooms where hard_expires_at <= clock_timestamp() and status = 'closed';
end;
$$;

revoke all on function pba_pbr.sweep_limited() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- read_state: commit seat drops that tick applied for this player
-- (same behaviour as sql/pbr_read_state_left_fix.sql; include here so this
-- migration is self-contained and reviewable.)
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
