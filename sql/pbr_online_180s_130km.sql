-- Ball Run online: 180 seconds / 130 KM. Hand-run in the Supabase SQL Editor.
-- NOT applied by this commit. Do not run it during a live race.
-- Run it before publishing the matching client (pbr-logic.js / pbr-online.js).
-- Until this file is applied, production start_race is still 120 seconds / 60 KM.
--
-- Do not re-run sql/pbr_setup.sql, sql/pbr_bot_fill_upgrade.sql,
-- sql/pbr_bot_fill_rollback.sql, or sql/pbr_score_tighten.sql afterwards.
-- Those files still contain the historical 120s / 60 KM functions or the old score.
-- This script does not change login, the question bank, Realtime, or Exposed schemas.
-- Steering, obstacles, wind, and draft stay visual on the client. This file does
-- not make them authoritative.
--
-- Already-started races keep the ends_at and bot pace written at their start.
-- official_km, score_answer, and tick change for every later call, so apply this
-- when no room is racing.
--
-- MAPPING (matches solo intent: base cruise plus answering; solo app.js is unchanged)
--   duration          180 seconds          (start_race ends_at = starts_at + 180s)
--   goal              130 KM               (first official arrival is champion)
--   cruise / drift    0.56 km/s            (was 0.05). Same number as solo RUN_PLAYER_BASE_SPEED.
--   unanswered        0.56 * 180 = 100.8 KM (does not finish; gap to the line is 29.2 KM)
--   score_answer(combo, elapsed_seconds, golden) =
--       2.5
--       + least(greatest(combo - 1, 0) * 0.3, 1.5)
--       + (elapsed <= 4 ? 0.5 : 0)
--       + (golden ? 6.5 : 0)
--   Worked examples:
--       plain (combo 1, slow)            2.5
--       quick (combo 1, <=4s)            3.0
--       max combo + quick                4.5
--       max combo + quick + golden       11.0
--   Twelve plain answers are 30 KM, so a player who never rushes finishes just
--   as the 180s clock expires (100.8 + 30). One max answer is 11 KM, about
--   8% of the race, not an instant finish. At 60s the cruise is only 33.6 KM,
--   so the player still needs 96.4 KM of grants.
--
-- Why these grants (solo instant + burst, folded into the existing discrete score):
--   Solo instant is +1, combo +0.3 per step capped at +1.5, quick <=4s +0.5, golden +4.
--   Solo also bursts: normal 2.2s at 2.2x, golden 3.6s at 3.0x. Extra distance
--   above the 0.56 cruise is
--       normal  0.56 * (2.2 - 1) * 2.2 = 1.4784 KM  ~ 1.5
--       golden  0.56 * (3.0 - 1) * 3.6 = 4.032 KM   ~ 4.0
--   Base 2.5 = solo instant 1 + normal burst 1.5.
--   Golden 6.5 = solo instant +4 + (golden burst 4.0 - normal burst 1.5).
--   Quick window is 4 seconds and +0.5, matching solo. Online used to be
--   6 seconds and +1 because cruise was 0.05 and the answer grant was the
--   whole race. The burst is now inside the 2.5, so the old +1 would double-count.
--
-- Finish: tick and submit_answer freeze the line at exactly 130 KM.
--   tick still back-dates a cruise crossing to
--       starts_at + (130 - scored_km) / 0.56
--   while scored_km is still under 130.
--   submit_answer finishes at clock_timestamp() when official_km >= 130.
--   The old submit check was scored_km >= 60, which would now finish a player
--   who has only 60 KM of answer grants (official distance about 60 + cruise),
--   short of 130. That check is gone.
--   DNF still cannot be champion. The clock runs until everyone has finished
--   or 180 seconds elapse. Online results stay in the room.
--
-- official_km caps the live (non-frozen) value at 130. A stored frozen_km is
-- returned as stored, so an older row is not rewritten by the function.
--
-- Bots do not answer. Their old pace was tuned so bot 1 just cleared 60 KM in
-- 120 seconds (about 0.508 km/s). Pace is multiplied by
--   (130/180) / (60/120) = 13/9
-- so bot 1 still arrives near the horn (about 0.734 km/s, ~177 s) and bot 5
-- stays near a silent human (about 0.560 km/s, ~101 KM). The wobble formula
-- is unchanged. bot_km caps at 130. bot_finish_seconds searches 0..180.
--
-- state_json is not replaced here. It already calls official_km and bot_km.
-- Stand range stays a 25 KM gap on scored_km. While two humans are both racing,
-- official_km differs only by scored_km, because cruise is the shared clock.
--
-- Replaces: official_km, score_answer, bot_km, bot_pace, bot_finish_seconds,
-- start_race (the computer-fill definition), tick (the computer-fill definition),
-- submit_answer (the setup definition, finish check only besides the new variable).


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
    when p_starts is null then least(numeric '130', coalesce(p_scored, 0))
    else least(numeric '130', round(
      coalesce(p_scored, 0) + numeric '0.56' * greatest(
        0,
        extract(epoch from (least(coalesce(p_asof, clock_timestamp()), coalesce(p_ends, p_asof, clock_timestamp())) - p_starts))
      ),
      4
    ))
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
  select numeric '2.5'
    + least(greatest(p_combo - 1, 0) * numeric '0.3', numeric '1.5')
    + case when p_elapsed <= numeric '4' then numeric '0.5' else 0 end
    + case when p_golden then numeric '6.5' else 0 end;
$$;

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

create or replace function pba_pbr.bot_pace(p_no integer)
returns numeric
language sql
immutable
as $$
  -- Historical pace (bot 1 ~ 0.508 km/s, just finishes 60 KM in 120 s)
  -- times 13/9, which is (130/180) / (60/120).
  select (
    numeric '0.18' - (p_no - 1) * numeric '0.03' + (numeric '0.82' * 3 / numeric '7.5')
  ) * numeric '13' / numeric '9';
$$;

create or replace function pba_pbr.bot_finish_seconds(p_pace numeric, p_phase numeric)
returns numeric
language plpgsql
immutable
as $$
declare
  lo numeric := 0;
  hi numeric := 180;
  mid numeric;
  i integer;
begin
  if pba_pbr.bot_km(p_pace, p_phase, 180) < 130 then
    return null;
  end if;
  for i in 1..40 loop
    mid := (lo + hi) / 2;
    if pba_pbr.bot_km(p_pace, p_phase, mid) >= 130 then
      hi := mid;
    else
      lo := mid;
    end if;
  end loop;
  return hi;
end;
$$;

-- start_race: computer-fill body, ends_at is now starts_at + 180 seconds.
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
  values (v_room, v_route, 'countdown', v_start, v_start + interval '180 seconds', v_hash, 'pending')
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

-- tick: computer-fill body. Goal 130, cruise 0.56. Disconnect grace and results TTL unchanged.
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
      if v_km >= 130 then
        v_seq := nextval('pba_pbr.event_seq');
        update pba_pbr.runners
           set status = 'finished',
               frozen_km = 130,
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
      if v_km >= 130 then
        v_seq := nextval('pba_pbr.event_seq');
        update pba_pbr.bots
           set status = 'finished',
               frozen_km = 130,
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

-- submit_answer: same body as sql/pbr_setup.sql except the finish check uses official_km >= 130.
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

  -- Finish on official distance (cruise + answers), not on scored_km alone.
  -- With cruise 0.56, scored_km is only the answer grant. Cap the line at 130.
  v_official := pba_pbr.official_km(v_run.scored_km, null, v_race.starts_at, v_race.ends_at, v_now);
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
         event_seq = v_run.event_seq
   where race_id = v_race.id and user_id = v_uid;

  perform pba_pbr.tick(v_room, v_uid);
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

