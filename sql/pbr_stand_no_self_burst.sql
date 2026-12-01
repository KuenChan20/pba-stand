-- pbr_stand_no_self_burst.sql — v7.28.0
-- Stand correct answers: no self scored_km surge, no live burst.
-- Rival slow stays in submit_answer_guarded. Run ONCE after step 23.
-- Do NOT re-run steps 1–23. Cruise 0.56 / 180s / 130 KM unchanged.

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
  v_was_stand boolean;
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
  v_was_stand := coalesce(v_run.stand_pending, false);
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
    if v_was_stand then
      -- Stand = rival slow only (guarded). No self KM / no self burst.
      v_km := 0;
    else
      v_km := pba_pbr.score_answer(v_run.combo, v_elapsed, v_was_golden);
      v_run.scored_km := v_run.scored_km + v_km;
      if v_was_golden then
        v_run.burst_mult := numeric '3.0';
        v_run.burst_until := v_now + interval '3.6 seconds';
      else
        v_run.burst_mult := numeric '2.2';
        v_run.burst_until := v_now + interval '2.2 seconds';
      end if;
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

revoke all on function pba_pbr.submit_answer(integer, integer, uuid, boolean) from public, anon;
