-- One-shot, idempotent cleanup of leftover idle Ball Run lobbies.
-- Seats in those lobbies block already_in_room after a player has already
-- gone home (for example the two leftover lobbies opened at about
-- 2026-11-26 07:04:16 and 07:04:35 HKT, codes 9619 and 5532).
--
-- This file does NOT replace any function. It does NOT re-run
-- sql/pbr_setup.sql, sql/pbr_cleanup_stuck_races.sql,
-- sql/pbr_leave_finish_race.sql, sql/pbr_stand_nearest.sql,
-- sql/pbr_per_player_shuffle.sql, sql/pbr_stand_guarded_fix.sql,
-- or any other already-applied file.
--
-- Teacher: first run the read-only preflight below (or the same checks
-- in the SQL Editor) and confirm there is no countdown / racing room you
-- want to keep. Then paste this whole file once as postgres. Safe to
-- paste again: already-closed rooms are skipped, and seat deletes are
-- no-ops when nothing matches.
--
-- Closes a room only when ALL of these are true:
--   * rooms.status is lobby (never countdown, racing, results, or closed)
--   * the room has no countdown or racing race
--   * rooms.updated_at is at least 10 minutes old (same idle window as
--     tick / sweep_limited; a lobby opened just now, or with someone
--     still in it, is left alone)
--   * no seat in the room has last_seen_at within the last 10 minutes
-- Then it deletes those seats and sets the room to closed.
-- It does not delete room rows, results, or runners, and does not
-- change any RPC.
--
-- Optional (DEPLOY step 18). Official production apply is not recorded; treat as not yet run unless confirmed. Does not change game functions.
--
-- Read-only preflight (run this by itself first; do not skip):
--
--   select r.id, r.code, r.status,
--          r.created_at at time zone 'Asia/Hong_Kong' as created_hkt,
--          r.updated_at at time zone 'Asia/Hong_Kong' as updated_hkt,
--          (select count(*) from pba_pbr.seats s where s.room_id = r.id) as seats
--     from pba_pbr.rooms r
--    where r.status = 'lobby'
--      and r.updated_at <= clock_timestamp() - interval '10 minutes'
--      and not exists (
--        select 1 from pba_pbr.races c
--         where c.room_id = r.id
--           and c.status in ('countdown', 'racing')
--      )
--      and not exists (
--        select 1 from pba_pbr.seats s
--         where s.room_id = r.id
--           and s.last_seen_at > clock_timestamp() - interval '10 minutes'
--      )
--    order by r.created_at;
--
--   -- Also look at any live countdown / racing rooms (this file will not
--   -- touch them; abort if the situation is not what you expect):
--   select r.id, r.code, r.status as room_status, c.status as race_status
--     from pba_pbr.rooms r
--     join pba_pbr.races c on c.room_id = r.id
--    where r.status in ('countdown', 'racing')
--       or c.status in ('countdown', 'racing')
--    order by r.created_at;

do $pbr_cleanup_idle_lobbies$
declare
  rec record;
  n_seats integer := 0;
  n_closed integer := 0;
  n_del integer;
begin
  for rec in
    select r.id
      from pba_pbr.rooms r
     where r.status = 'lobby'
       and r.updated_at <= clock_timestamp() - interval '10 minutes'
       and not exists (
         select 1
           from pba_pbr.races c
          where c.room_id = r.id
            and c.status in ('countdown', 'racing')
       )
       and not exists (
         select 1
           from pba_pbr.seats s
          where s.room_id = r.id
            and s.last_seen_at > clock_timestamp() - interval '10 minutes'
       )
     order by r.created_at
     for update
  loop
    delete from pba_pbr.seats where room_id = rec.id;
    get diagnostics n_del = row_count;
    n_seats := n_seats + n_del;

    update pba_pbr.rooms
       set status = 'closed',
           closed_at = coalesce(closed_at, clock_timestamp())
     where id = rec.id
       and status = 'lobby';
    if found then
      n_closed := n_closed + 1;
    end if;
  end loop;

  raise notice 'pbr_cleanup_idle_lobbies: closed % idle lobby room(s) and deleted % leftover seat(s)',
    n_closed, n_seats;
end
$pbr_cleanup_idle_lobbies$;
