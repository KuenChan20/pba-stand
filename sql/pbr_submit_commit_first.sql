-- PBA Ball Run: lock in a scored answer before trailing tick / stand / publish.
--
-- *** DO NOT APPLY until the teacher confirms. ***
-- Official PBA project only: rfmzuojgofcmjbestzfn.
-- NEVER run on MSA (uzblgjlppsoiweecbvln).
--
-- Purpose (v7.29.4):
--   After a student taps a choice, the submissions row + runner verdict must
--   stay recorded even if a later tick / official_km follow-up / stand write /
--   publish raises. Pattern matches leave_room (delete seat first, then
--   tick/publish in a separate exception block).
--
-- What changes:
--   1) submit_answer: score + INSERT submissions + UPDATE runners first;
--      trailing tick / publish run in subtransactions so their failure cannot
--      roll back the recorded correct/wrong answer. On publish failure, return
--      state_json for the same room so the client can still applyFeedback.
--   2) submit_answer_guarded: after submit_answer returns, stand target slow,
--      cooldown writes, and re-publish run in a subtransaction; on failure
--      return the already-scored state from submit_answer.
--   3) Pass full 13-arg accrue_cruise and 15-arg human_official_km (drive-align
--      surface / contact / wind) explicitly so a future short overload cannot
--      make the correct-answer branch ambiguous again (42725).
--
-- Keeps:
--   - Play gates: stand_slowed, stumble, not_racing, bad_ord, bad_choice, …
--     still boom and do not score.
--   - Idempotent same p_idem / ord → return recorded state_json (no re-score).
--   - Drive-align scoring (instant 1+combo+quick+(golden?4:0)); stand correct
--     still grants no self scored_km / burst (v7.28.0).
--   - leave_room, tick, sweep_limited, disconnect grace SQL untouched.
--   - No new short overloads. CREATE OR REPLACE only.
--
-- Base: submit_answer from sql/pbr_stand_no_self_burst.sql (v7.28.0, applied);
--       submit_answer_guarded from sql/pbr_skill_align.sql (v7.19.0, applied).
-- Do NOT re-run steps 1–27 or any other already-applied pbr_*.sql.
-- Do NOT re-run sql/pbr_drop_short_overloads.sql / pbr_skill_align.sql.

-- ---------------------------------------------------------------------------
-- submit_answer: verdict first, then isolated tick / publish
-- ---------------------------------------------------------------------------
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
  v_wind numeric;
  v_out jsonb;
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
  v_wind := pba_pbr.race_wind_mult(v_race.wind_angle);

  if v_correct then
    v_run.combo := v_run.combo + 1;
    v_run.max_combo := greatest(v_run.max_combo, v_run.combo);
    v_run.correct_n := v_run.correct_n + 1;
    -- Accrue cruise to now before opening a new burst window (no snap).
    -- Full 13-arg form (drive-align); never call the dropped 9-arg short overload.
    v_run.motion_km := pba_pbr.accrue_cruise(
      v_run.motion_km, v_run.motion_at, v_run.burst_until, v_run.burst_mult,
      v_run.pickup_until, v_run.slow_until, v_race.starts_at, v_race.ends_at, v_now,
      coalesce(v_run.surface_mult, 1), v_run.contact_until, coalesce(v_run.contact_mult, 1),
      v_wind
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

  -- Finish on official distance (cruise + answers), not on scored_km alone.
  -- Compute before INSERT so the verdict row and runner update stay together.
  v_run.next_ord := v_run.next_ord + 1;
  if v_correct then
    v_run.served_at := v_now;
  else
    v_run.served_at := v_run.lock_until;
  end if;

  v_official := pba_pbr.human_official_km(
    v_run.scored_km, null, v_run.motion_km, v_run.motion_at,
    v_run.burst_until, v_run.burst_mult, v_run.pickup_until, v_run.slow_until,
    v_race.starts_at, v_race.ends_at, v_now,
    coalesce(v_run.surface_mult, 1), v_run.contact_until, coalesce(v_run.contact_mult, 1),
    v_wind
  );
  if v_official >= numeric '130' then
    v_run.status := 'finished';
    v_run.frozen_km := numeric '130';
    v_run.finish_at := v_now;
    v_run.finish_seq := v_seq;
  end if;
  v_run.event_at := v_now;
  v_run.event_seq := v_seq;

  insert into pba_pbr.submissions (race_id, user_id, ord, choice, idem_key, accepted_at, correct, km_delta, scored_km_after)
  values (v_race.id, v_uid, p_ord, p_choice, p_idem, v_now, v_correct, v_km, v_run.scored_km);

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

  -- Verdict is written. Trailing work must not roll it back.
  begin
    perform pba_pbr.tick(v_room, v_uid);
  exception when others then
    null;
  end;
  begin
    v_out := pba_pbr.publish(v_room, v_uid);
  exception when others then
    begin
      v_out := pba_pbr.state_json(v_room, v_uid);
    exception when others then
      v_out := jsonb_build_object(
        'ok', true,
        'server_now', v_now,
        'room', jsonb_build_object('id', v_room, 'status', 'racing'),
        'race', jsonb_build_object(
          'status', 'racing',
          'you', jsonb_build_object(
            'correct_n', v_run.correct_n,
            'combo', v_run.combo,
            'scored_km', v_run.scored_km,
            'next_ord', v_run.next_ord,
            'status', v_run.status
          )
        )
      );
    end;
  end;
  return v_out;
end;
$$;

revoke all on function pba_pbr.submit_answer(integer, integer, uuid, boolean) from public, anon;

-- ---------------------------------------------------------------------------
-- submit_answer_guarded: play gates boom; post-score stand/publish isolated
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

-- Public wrapper unchanged in behaviour; recreate so the body stays explicit.
create or replace function public.pba_pbr_submit(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.submit_answer_guarded(p_ord, p_choice, p_idem, p_arm); end; $$;

revoke all on function public.pba_pbr_submit(integer, integer, uuid, boolean) from public, anon;
grant execute on function public.pba_pbr_submit(integer, integer, uuid, boolean) to authenticated;
