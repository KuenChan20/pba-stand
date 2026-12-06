-- v7.15.2: One-shot, idempotent cleanup of leftover Ball Run races and seats.
-- Self-contained (defines pba_pbr.finalize_open_race) so it can run BEFORE
-- sql/pbr_leave_finish_race.sql, which replaces the same helper and then
-- tick / leave_room / sweep_limited.
--
-- Teacher: run ONCE in the Supabase SQL Editor as postgres. Prefer to run
-- this when nobody is mid-countdown or mid-race that you still want to keep.
-- This file does NOT finalize a race that is still countdown/racing if the
-- room is open, ends_at is still in the future, AND at least one human seat
-- remains. It will finalize:
--   * races whose room is already closed
--   * races whose ends_at has passed
--   * countdown/racing races with no human seats left
-- Then it drops leftover seats that would block already_in_room:
--   * any seat in a closed room
--   * seats whose runner on the room's latest race is already dnf or quit
-- It does NOT delete pba_pbr.results (apply_ranking only upserts).
--
-- Requires v7.13.0 180s / 130 KM already applied.
-- Do NOT re-run setup, bot fill, score tighten, full cooldown, or the 180s file.
-- Do not run sql/pbr_stand_nearest.sql or sql/pbr_per_player_shuffle.sql until
-- after this cleanup (and, ideally, the leave/tick fix).
--
-- Applied 2026-11-25 on official PBA. Do NOT re-run (later leave/tick files supersede finalize_open_race). Safe to paste again only as a no-op on already-finished races: finished races are skipped,
-- seat deletes are no-ops when nothing matches.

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

do $pbr_cleanup_stuck$
declare
  rec record;
  n_races integer := 0;
  n_closed integer := 0;
  n_closed_seats integer := 0;
  n_dnf_seats integer := 0;
begin
  for rec in
    select c.id as race_id, c.room_id
      from pba_pbr.races c
      join pba_pbr.rooms r on r.id = c.room_id
     where c.status in ('countdown', 'racing')
       and (
         r.status = 'closed'
         or (c.ends_at is not null and c.ends_at <= clock_timestamp())
         or not exists (select 1 from pba_pbr.seats s where s.room_id = c.room_id)
       )
  loop
    if pba_pbr.finalize_open_race(rec.race_id) then
      n_races := n_races + 1;
    end if;
    update pba_pbr.rooms
       set status = 'closed',
           closed_at = coalesce(closed_at, clock_timestamp())
     where id = rec.room_id
       and status <> 'closed'
       and not exists (select 1 from pba_pbr.seats s where s.room_id = rec.room_id);
    if found then
      n_closed := n_closed + 1;
    end if;
  end loop;

  delete from pba_pbr.seats s
   using pba_pbr.rooms r
   where s.room_id = r.id
     and r.status = 'closed';
  get diagnostics n_closed_seats = row_count;

  delete from pba_pbr.seats s
   using pba_pbr.runners u
   where u.user_id = s.user_id
     and u.status in ('dnf', 'quit')
     and u.race_id = (
       select c.id
         from pba_pbr.races c
        where c.room_id = s.room_id
        order by c.created_at desc
        limit 1
     );
  get diagnostics n_dnf_seats = row_count;

  raise notice 'pbr_cleanup_stuck_races: finalized % race(s); closed % empty room(s); deleted % closed-room seat(s) and % dnf/quit seat(s)', n_races, n_closed, n_closed_seats, n_dnf_seats;
end
$pbr_cleanup_stuck$;
