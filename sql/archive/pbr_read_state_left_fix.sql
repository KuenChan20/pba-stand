-- v7.15.5: Commit seat drops that tick already applied during pba_pbr_state.
-- Incremental, idempotent (CREATE OR REPLACE). Replaces only
-- pba_pbr.read_state. Does NOT replace publish, state_json, tick,
-- leave_room, submit_answer_guarded, or any other function.
--
-- Teacher: run ONCE in the Supabase SQL Editor as postgres, AFTER
-- sql/pbr_stand_guarded_fix.sql (step 16). Prefer to run when nobody
-- is mid-race, but this file does not change race length, stand
-- targeting, or results-seat rules. Safe to paste again.
--
-- Do NOT re-run sql/pbr_setup.sql, sql/pbr_cleanup_stuck_races.sql,
-- sql/pbr_leave_finish_race.sql, sql/pbr_stand_nearest.sql,
-- sql/pbr_per_player_shuffle.sql, or sql/pbr_stand_guarded_fix.sql.
-- Re-running pbr_stand_nearest.sql would overwrite the guarded fix.
-- The optional idle-lobby one-shot sql/pbr_cleanup_idle_lobbies.sql
-- is separate and does not replace this function.
--
-- Applied 2026-11-26 on official PBA. Do NOT re-run (later leave_on_disconnect / presence_rate_coord supersede read_state).
--
-- Bug: pba_pbr_state -> read_state -> tick may delete this player's
-- seat (lobby idle close after 10 minutes, or dnf after the 30s
-- disconnect grace) and then publish / state_json. state_json booms
-- not_in_room because the seat is gone, so the whole transaction
-- rolls back and the seat stays. already_in_room then blocks a new
-- room, and leaveThenRetry can be fooled by that same rollback.
--
-- After tick, if this player no longer has a seat, return
-- { ok, left, closed } so the client clears local state, and do
-- not call publish / state_json as that player. Remaining seats
-- still get a state broadcast (publish as another seated user).
-- Results seats and the 30s "返回房間" window are unchanged:
-- those paths do not delete the seat before publish.
-- Public wrapper public.pba_pbr_state is unchanged (already
-- calls pba_pbr.read_state).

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
