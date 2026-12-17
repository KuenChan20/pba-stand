-- PBA Ball Run: online stability, higher skill rate limits & ahead-first stand targeting.
--
-- Run ONCE in the official PBA Supabase SQL Editor (project rfmzuojgofcmjbestzfn).
-- NEVER run on MSA (uzblgjlppsoiweecbvln).
-- Do NOT re-run older pbr_*.sql files.
--
-- What changes (CREATE OR REPLACE FUNCTION only):
--   1) pba_pbr.tick & pba_pbr.sweep_limited: relax disconnect grace from 5s to 15s
--      so brief classroom Wi-Fi hiccups or iPad app switches do not false-kick seats.
--   2) pba_pbr.arm_golden: raise rate limit 10/min -> 24/min and refresh seats.last_seen_at.
--   3) pba_pbr.arm_stand: raise rate limit 8/min -> 16/min, refresh seats.last_seen_at,
--      call tick(), return not_racing instead of race_locked, and use 15-arg human_official_km.
--   4) pba_pbr.submit_answer_guarded: prefer nearest racing target AHEAD within 25 KM;
--      fall back to nearest BEHIND within 25 KM when nobody is ahead.

-- ---------------------------------------------------------------------------
-- 1) tick: 15-second disconnect grace in every open phase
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
  v_grace interval := interval '15 seconds';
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
-- 2) sweep_limited: 15-second stale-seat threshold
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
  for rec in
    select distinct s.room_id as id
      from pba_pbr.seats s
      join pba_pbr.rooms r on r.id = s.room_id
     where r.status <> 'closed'
       and s.last_seen_at <= clock_timestamp() - interval '15 seconds'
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
-- 3) arm_golden: 24/min rate limit + seat heartbeat
-- ---------------------------------------------------------------------------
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
  v_now timestamptz := clock_timestamp();
begin
  perform pba_pbr.enforce_rate('arm', 24, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  update pba_pbr.seats
     set last_seen_at = v_now
   where room_id = v_room and user_id = v_uid;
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
  if v_run.lock_until is not null and v_now < v_run.lock_until then
    perform pba_pbr.boom('stumble');
  end if;
  if v_run.golden_armed then
    return pba_pbr.state_json(v_room, v_uid);
  end if;
  if v_run.golden_ready_at is not null and v_now < v_run.golden_ready_at then
    perform pba_pbr.boom('golden_cooldown');
  end if;
  update pba_pbr.runners
     set golden_armed = true
   where race_id = v_race.id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

revoke all on function pba_pbr.arm_golden() from public, anon;


-- ---------------------------------------------------------------------------
-- 4) arm_stand: 16/min rate limit, heartbeat + tick, not_racing, 15-arg official_km
-- ---------------------------------------------------------------------------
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
  v_wind numeric;
  v_ok boolean := false;
begin
  perform pba_pbr.enforce_rate('stand', 16, interval '1 minute');
  if v_room is null then perform pba_pbr.boom('not_in_room'); end if;
  update pba_pbr.seats
     set last_seen_at = v_now
   where room_id = v_room and user_id = v_uid;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  perform pba_pbr.tick(v_room, v_uid);
  if not exists (select 1 from pba_pbr.seats where room_id = v_room and user_id = v_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
  if v_race_id is null then perform pba_pbr.boom('not_racing'); end if;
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
  if v_race.id is null then perform pba_pbr.boom('not_racing'); end if;
  v_wind := pba_pbr.race_wind_mult(v_race.wind_angle);
  select pba_pbr.human_official_km(
           scored_km, frozen_km, motion_km, motion_at,
           burst_until, burst_mult, pickup_until, slow_until,
           v_race.starts_at, v_race.ends_at, v_now,
           coalesce(surface_mult, 1), contact_until, coalesce(contact_mult, 1),
           v_wind
         )
    into v_mykm
    from pba_pbr.runners
   where race_id = v_race_id and user_id = v_uid and status = 'racing';
  if v_mykm is null then perform pba_pbr.boom('not_racing'); end if;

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
           v_race.starts_at, v_race.ends_at, v_now,
           coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
           v_wind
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


-- ---------------------------------------------------------------------------
-- 5) submit_answer_guarded: prefer nearest racing target AHEAD within 25 KM
-- ---------------------------------------------------------------------------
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
  v_best_ahead boolean := false;
  v_is_ahead boolean;
  v_gap numeric;
  v_tkm numeric;
  v_kind text := null;
  v_target_uid uuid;
  v_bot_no integer;
  v_bot_id uuid;
  v_wind numeric;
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

  -- Scoring + submissions commit path lives inside submit_answer.
  v_res := pba_pbr.submit_answer(p_ord, p_choice, p_idem, p_arm);

  if v_race_id is null then
    return v_res;
  end if;

  -- Stand slow / cooldown / re-publish are best-effort after the verdict.
  begin
    select coalesce(correct_n, 0) into v_after from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
    if v_after > v_before then
      if v_stand_pending then
        select * into v_race_row from pba_pbr.races where id = v_race_id;
        v_wind := pba_pbr.race_wind_mult(v_race_row.wind_angle);
        select pba_pbr.human_official_km(
                 scored_km, frozen_km, motion_km, motion_at,
                 burst_until, burst_mult, pickup_until, slow_until,
                 v_race_row.starts_at, v_race_row.ends_at, v_now,
                 coalesce(surface_mult, 1), contact_until, coalesce(contact_mult, 1),
                 v_wind
               )
          into v_mykm
          from pba_pbr.runners
         where race_id = v_race_id and user_id = v_uid;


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
            v_race_row.starts_at, v_race_row.ends_at, v_now,
            coalesce(v_target.surface_mult, 1), v_target.contact_until, coalesce(v_target.contact_mult, 1),
            v_wind
          );
          v_gap := abs(v_tkm - v_mykm);
          v_is_ahead := v_tkm > v_mykm;
          if v_gap <= 25 and (
            v_best_gap is null
            or (v_is_ahead and not v_best_ahead)
            or (v_is_ahead = v_best_ahead and (v_gap < v_best_gap or (v_gap = v_best_gap and v_kind = 'bot')))
          ) then
            v_best_gap := v_gap;
            v_best_ahead := v_is_ahead;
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
          v_is_ahead := v_tkm > v_mykm;
          if v_gap <= 25 and (
            v_best_gap is null
            or (v_is_ahead and not v_best_ahead)
            or (v_is_ahead = v_best_ahead and v_gap < v_best_gap)
          ) then
            v_best_gap := v_gap;
            v_best_ahead := v_is_ahead;
            v_target_uid := null;
            v_kind := 'bot';
            v_bot_no := v_bot.bot_no;
            v_bot_id := v_bot.bot_id;
          end if;
        end loop;


        if v_kind = 'human' and v_target_uid is not null then
          update pba_pbr.runners
             set motion_km = pba_pbr.accrue_cruise(
                   motion_km, motion_at, burst_until, burst_mult, pickup_until, slow_until,
                   v_race_row.starts_at, v_race_row.ends_at, v_now,
                   coalesce(surface_mult, 1), contact_until, coalesce(contact_mult, 1),
                   v_wind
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
  exception when others then
    -- Answer already recorded inside submit_answer; do not abort the RPC.
    return v_res;
  end;
end;
$$;

revoke all on function pba_pbr.submit_answer_guarded(integer, integer, uuid, boolean) from public, anon;