-- v7.15.0: Stand Attack targets the nearest other human within 25 KM,
-- ahead or behind. Bots (pba_pbr.bots) are not targets.
--
-- Teacher: run ONCE in the Supabase SQL Editor as postgres, when nobody
-- is mid-race. Requires v7.12.0 cooldown (sql/pbr_cooldown_skills.sql)
-- and v7.13.0 180s / 130 KM (sql/pbr_online_180s_130km.sql) already applied.
-- Do NOT re-run sql/pbr_setup.sql, sql/pbr_bot_fill_upgrade.sql,
-- sql/pbr_bot_fill_rollback.sql, sql/pbr_score_tighten.sql, or the full
-- sql/pbr_cooldown_skills.sql. Do not re-run sql/pbr_online_180s_130km.sql.
--
-- Applied 2026-11-25 on official PBA. Do NOT re-run — would overwrite later guarded-stand fixes.
--
-- Replaces only:
--   pba_pbr.arm_stand()
--   pba_pbr.submit_answer_guarded(integer, integer, uuid, boolean)
-- Copied from sql/pbr_cooldown_skills.sql and patched at the target
-- predicate. Cooldowns, stand_pending, the 2.5s slow, and the stand
-- broadcast (attacker + target) are unchanged. boom('no_target') stays;
-- the client text no longer says 前方.
-- Human seats stay 1–6. Race length stays 180 seconds / 130 KM.

create or replace function pba_pbr.arm_stand()
returns jsonb
language plpgsql security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_now timestamptz := clock_timestamp();
  v_mykm numeric;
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
  select scored_km into v_mykm from pba_pbr.runners where race_id = v_race_id and user_id = v_uid;
  if v_mykm is null then perform pba_pbr.boom('race_locked'); end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid and slow_until > v_now) then
    perform pba_pbr.boom('stand_slowed');
  end if;
  -- v7.15.0: any other racing human within 25 KM, ahead or behind. Not bots.
  if not exists (select 1 from pba_pbr.runners
              where race_id = v_race_id
                and user_id is not null
                and user_id <> v_uid
                and status = 'racing'
                and abs(scored_km - v_mykm) <= 25) then
    perform pba_pbr.boom('no_target');
  end if;
  update pba_pbr.runners set stand_pending = true
   where race_id = v_race_id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.submit_answer_guarded(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security definer set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_before integer;
  v_after integer;
  v_armed boolean := false;
  v_stand_pending boolean := false;
  v_mykm numeric;
  v_target pba_pbr.runners%rowtype;
  v_now timestamptz := clock_timestamp();
  v_res jsonb;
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
        select scored_km into v_mykm from pba_pbr.runners
         where race_id = v_race_id and user_id = v_uid;
        select * into v_target from pba_pbr.runners
         where race_id = v_race_id
           and user_id is not null
           and user_id <> v_uid
           and status = 'racing'
           and abs(scored_km - v_mykm) <= 25
         order by abs(scored_km - v_mykm) asc, seat_no asc, user_id asc
         limit 1;
        if found then
          update pba_pbr.runners set slow_until = v_now + interval '2.5 seconds' where id = v_target.id;
          if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null then
            begin
              perform realtime.send(
                payload => jsonb_build_object(
                  'attacker', v_uid::text,
                  'target', v_target.user_id::text,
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
