-- PBA Ball Run: make confirmed leave immediately clear the seat.
-- 已於 2026-12-02（香港時間）在正式 PBA 庫 rfmzuojgofcmjbestzfn 執行（先刪 11 引數 human_official_km，再套用本檔）。Do not re-run.
--
-- Purpose (P0): 成功撤退／主動離開必須即時清座。若 tick/publish 在 leave
-- 交易內拋錯，整個 leave 會回滾，座位不會清掉，客戶端會見到
-- 「你仍在另一個房間。請先離開。」。
--
-- This migration keeps the 30s accidental-disconnect grace in tick(); it only
-- makes leave_room robust by isolating non-critical tick/publish failures after
-- the seat has been deleted and the runner marked quit.
--
-- Last human leave: try tick() first (existing finish-then-close path).
-- If tick fails, fall back to the already-live pba_pbr.finalize_open_race()
-- from sql/pbr_results_achv.sql (v7.27.0 / step 23) so the race still settles
-- (ranking, results, archive, public.results export) before the room closes.
-- This file does NOT replace finalize_open_race or tick.
-- If both tick and finalize fail, the seat stays deleted and the room still
-- closes; the leave itself is not rolled back.
--
-- Base: pba_pbr.leave_room as in sql/pbr_skill_align.sql (v7.19.0, applied).
-- Idempotent: CREATE OR REPLACE.
-- Do NOT re-run steps 1–24 or any other pbr_*.sql.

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
  v_name text;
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
    select display_name into v_name
      from pba_pbr.seats
     where room_id = v_room and user_id = v_uid;
    perform pba_pbr.remember_runner_name(v_race, v_uid, v_name);
    v_seq := nextval('pba_pbr.event_seq');
    update pba_pbr.runners r
       set status = 'quit',
           frozen_km = pba_pbr.human_official_km(
             r.scored_km, r.frozen_km, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             c.starts_at, c.ends_at, clock_timestamp()
           ),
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
      begin
        perform pba_pbr.tick(v_room, null);
      exception when others then
        -- Seat is already gone; do not roll back the confirmed leave.
        -- Tick's work is aborted with this subtransaction; still settle the race.
        begin
          perform pba_pbr.finalize_open_race(v_race);
        exception when others then
          null;
        end;
      end;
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

  begin
    perform pba_pbr.tick(v_room, null);
  exception when others then
    null;
  end;
  begin
    perform pba_pbr.publish(
      v_room,
      (select user_id from pba_pbr.seats where room_id = v_room order by seat_no limit 1)
    );
  exception when others then
    null;
  end;
  return jsonb_build_object('ok', true, 'left', true);
end;
$$;

revoke all on function pba_pbr.leave_room() from public, anon;
-- leave_room stays reachable only via existing public wrappers.
