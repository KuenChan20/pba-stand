-- v7.15.2: Last human to leave finishes the race (bots do not hold the
-- room open), and tick still settles a countdown/racing race even when
-- the room is already closed. After the 30s disconnect grace, a DNF
-- runner's seat is dropped so they can open or join another room.
--
-- Teacher: run ONCE in the Supabase SQL Editor as postgres, AFTER
-- sql/pbr_cleanup_stuck_races.sql, and when you are ready to change
-- leave/tick behaviour. Requires v7.13.0 180s / 130 KM
-- (sql/pbr_online_180s_130km.sql) already applied.
-- Do NOT re-run sql/pbr_setup.sql, sql/pbr_bot_fill_upgrade.sql,
-- sql/pbr_bot_fill_rollback.sql, sql/pbr_score_tighten.sql, the full
-- sql/pbr_cooldown_skills.sql, or sql/pbr_online_180s_130km.sql.
-- Do not run sql/pbr_stand_nearest.sql or sql/pbr_per_player_shuffle.sql
-- until this file and the cleanup file have been applied (cleanup first).
--
-- Applied 2026-11-25 on official PBA. Do NOT re-run.
--
-- Replaces / adds:
--   pba_pbr.finalize_open_race(uuid)   -- new helper, also defined in the cleanup file
--   pba_pbr.tick(uuid, uuid)           -- from sql/pbr_online_180s_130km.sql, patched
--   pba_pbr.leave_room()               -- from sql/pbr_setup.sql, patched
--   pba_pbr.sweep_limited()            -- also ticks abandoned countdown / closed-room races
-- Public wrappers and grants are unchanged (CREATE OR REPLACE).
-- Race length stays 180 seconds / 130 KM / cruise 0.56. Human cap stays 1–6.
--
-- Behaviour:
--   * Bots are not seats. The last human leave closes the room AND finishes
--     the race (including mid-countdown). Host transfer still happens when
--     another human remains.
--   * tick settles countdown/racing even if the room is already closed.
--   * Disconnect grace stays 30 seconds (the seat stays, so 返回房間 still works).
--     After tick marks dnf, that seat is deleted so already_in_room no
--     longer blocks a new room. already_in_room itself is unchanged:
--     it already ignores closed rooms; we drop the leftover seat instead
--     of letting one account sit in two rooms.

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
  if v_race.status not in ('countdown', 'racing') then
    return false;
  end if;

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

  return true;
end;
$$;

revoke all on function pba_pbr.finalize_open_race(uuid) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- tick: keep the v7.13.0 180s / 130 KM body, but settle an open race even
-- when the room is already closed, finish when no human is still racing
-- (bots do not keep a race alive), and drop DNF seats after the 30s grace.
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
    update pba_pbr.rooms
       set status = 'closed', closed_at = clock_timestamp()
     where id = p_room;
    delete from pba_pbr.seats where room_id = p_room;
    return true;
  end if;

  if v_race.id is null or v_race.status = 'results' or v_race.status = 'closed' then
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
-- leave_room: mark quit, drop the seat, finish the race if that was the last
-- human (countdown included), THEN close the empty room. Host is transferred
-- only when another human remains.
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
    select c.room_id
      from pba_pbr.races c
      join pba_pbr.rooms r on r.id = c.room_id
     where c.status in ('countdown', 'racing')
       and (
         (c.ends_at is not null and c.ends_at <= clock_timestamp())
         or r.status = 'closed'
         or not exists (select 1 from pba_pbr.seats s where s.room_id = c.room_id)
       )
     order by c.ends_at nulls first
     limit 8
  loop
    perform pba_pbr.tick(rec.room_id, null);
  end loop;
  delete from pba_pbr.rooms where hard_expires_at <= clock_timestamp() and status = 'closed';
end;
$$;
