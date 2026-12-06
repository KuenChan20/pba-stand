-- v7.15.4: Fix Stand Attack after a correct answer.
-- Incremental, idempotent (CREATE OR REPLACE). Replaces only
-- pba_pbr.submit_answer_guarded. Do NOT re-run sql/pbr_stand_nearest.sql,
-- sql/pbr_per_player_shuffle.sql, sql/pbr_cleanup_stuck_races.sql, or
-- sql/pbr_leave_finish_race.sql (those four were already applied on
-- production on 2026-11-25). Do not re-run setup, bot fill, score tighten,
-- full cooldown, or the 180s file.
--
-- Teacher: run ONCE in the Supabase SQL Editor as postgres, after the
-- four files above, and preferably when nobody is mid-race.
-- Applied 2026-11-26 on official PBA. Do NOT re-run.
--
-- Bug: pba_pbr.runners has no id column (primary key is race_id + user_id).
-- The live function still does `where id = v_target.id` after a correct
-- answer with stand_pending and a human target within 25 KM. That exception
-- rolls back the whole submit: the answer is not saved, and the client
-- shows the generic connection-failure copy.
--
-- This file keeps the current live behaviour otherwise: nearest other
-- racing human within 25 KM ahead or behind (not bots), 2.5s slow,
-- 6s stand cooldown, golden cooldown, stand broadcast (attacker+target).
-- Public wrapper public.pba_pbr_submit is unchanged (already points here).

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
          update pba_pbr.runners set slow_until = v_now + interval '2.5 seconds'
           where race_id = v_race_id and user_id = v_target.user_id;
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
