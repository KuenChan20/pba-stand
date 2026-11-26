-- v7.17.0: raise human seat cap from 6 to 20.
-- Bot-fill target stays 6 total characters when fill is on and humans are 2–5.
-- Race length stays 180s / 130 KM / cruise 0.56. Do not re-run setup, bot fill,
-- score tighten, the 180s file, cleanup/leave/nearest/shuffle, or read_state fix.
-- Idempotent. Does not change Realtime "Allow public access" or expose pba_pbr.

do $cap20_constraints$
declare
  r record;
begin
  for r in
    select con.conname, c.relname
      from pg_constraint con
      join pg_class c on c.oid = con.conrelid
      join pg_namespace n on n.oid = c.relnamespace
     where n.nspname = 'pba_pbr'
       and c.relname in ('rooms', 'seats', 'runners')
       and con.contype = 'c'
       and (
         (c.relname = 'rooms' and pg_get_constraintdef(con.oid) ilike '%cap%')
         or (c.relname in ('seats', 'runners')
             and pg_get_constraintdef(con.oid) ilike '%seat_no%')
       )
  loop
    execute format('alter table pba_pbr.%I drop constraint %I', r.relname, r.conname);
  end loop;
end
$cap20_constraints$;

alter table pba_pbr.rooms
  alter column cap set default 20;

update pba_pbr.rooms
   set cap = 20
 where cap is distinct from 20;

alter table pba_pbr.rooms
  add constraint rooms_cap_check check (cap = 20);

alter table pba_pbr.seats
  add constraint seats_seat_no_check check (seat_no between 1 and 20);

alter table pba_pbr.runners
  add constraint runners_seat_no_check check (seat_no between 1 and 20);

-- lock_bots: fill target stays 6 (unchanged). Recreate so the live definition
-- is explicit in this migration; human seats 6–20 add no bots.
create or replace function pba_pbr.lock_bots(p_race uuid, p_room uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_fill boolean;
  v_route text;
  v_humans integer;
  v_start timestamptz;
  v_need integer;
begin
  if exists (select 1 from pba_pbr.bots where race_id = p_race) then
    return;
  end if;
  select bot_fill, route_id into v_fill, v_route from pba_pbr.rooms where id = p_room;
  select count(*) into v_humans from pba_pbr.seats where room_id = p_room;
  if not coalesce(v_fill, true) or v_humans < 2 or v_humans >= 6 then
    return;
  end if;
  v_need := 6 - v_humans;
  select starts_at into v_start from pba_pbr.races where id = p_race;
  insert into pba_pbr.bots (
    race_id, bot_no, scientist_id, display_name, pace, phase, finish_at, status, bot_id
  )
  select
    p_race,
    b.bot_no,
    b.scientist_id,
    b.display_name,
    b.pace,
    pba_pbr.bot_phase(p_race, b.bot_no),
    case
      when pba_pbr.bot_finish_seconds(b.pace, pba_pbr.bot_phase(p_race, b.bot_no)) is null then null
      else v_start + pba_pbr.bot_finish_seconds(b.pace, pba_pbr.bot_phase(p_race, b.bot_no)) * interval '1 second'
    end,
    'racing',
    pba_pbr.bot_uuid(p_race, b.bot_no)
  from pba_pbr.pick_bots(v_route, v_need) b;
end;
$$;

create or replace function pba_pbr.join_room(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_code text := btrim(coalesce(p_code, ''));
  v_room uuid;
  v_status text;
  v_seat integer;
  v_existing integer;
begin
  perform pba_pbr.sweep_limited();
  perform pba_pbr.enforce_rate('join', 10, interval '1 minute');
  if v_code !~ '^[0-9]{4}$' then
    perform pba_pbr.boom('bad_code');
  end if;

  select id, status into v_room, v_status
    from pba_pbr.rooms
   where code = v_code
     and status <> 'closed'
   for update;
  if not found or v_status = 'closed' then
    perform pba_pbr.boom('not_found');
  end if;
  perform pba_pbr.tick(v_room, null);
  select status into v_status from pba_pbr.rooms where id = v_room;
  if v_status <> 'lobby' then
    perform pba_pbr.boom('race_locked');
  end if;

  select seat_no into v_existing
    from pba_pbr.seats
   where room_id = v_room and user_id = v_uid;
  if found then
    update pba_pbr.seats
       set last_seen_at = clock_timestamp(),
           display_name = pba_pbr.clean_name(),
           avatar_url = pba_pbr.clean_avatar()
     where room_id = v_room and user_id = v_uid;
    return pba_pbr.publish(v_room, v_uid);
  end if;

  perform pba_pbr.assert_single_room(v_uid, v_room);

  select s.n into v_seat
    from generate_series(1, 20) as s(n)
   where not exists (
     select 1 from pba_pbr.seats where room_id = v_room and seat_no = s.n
   )
   order by s.n
   limit 1;
  if v_seat is null then
    perform pba_pbr.boom('room_full');
  end if;

  insert into pba_pbr.seats (room_id, user_id, seat_no, display_name, avatar_url, ready)
  values (v_room, v_uid, v_seat, pba_pbr.clean_name(), pba_pbr.clean_avatar(), false);

  return pba_pbr.publish(v_room, v_uid);
exception
  when unique_violation then
    perform pba_pbr.boom('room_full');
end;
$$;

-- state_json: human cap 20 in room.cap; lobby bot preview still fills only
-- up to 6 total when bot_fill and humans < 6. Bot virtual seats stay 6+bot_no.
-- Based on the per-player shuffle definition (user_id filter + topics/sids).
create or replace function pba_pbr.state_json(p_room uuid, p_uid uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_room pba_pbr.rooms%rowtype;
  v_race pba_pbr.races%rowtype;
  v_questions jsonb := '[]'::jsonb;
  v_seats jsonb;
  v_runners jsonb;
  v_bots jsonb := '[]'::jsonb;
  v_humans integer := 0;
  v_you jsonb;
  v_now timestamptz := clock_timestamp();
begin
  select * into v_room from pba_pbr.rooms where id = p_room;
  if not found then
    perform pba_pbr.boom('not_found');
  end if;
  if not exists (select 1 from pba_pbr.seats where room_id = p_room and user_id = p_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;

  select * into v_race from pba_pbr.races
   where room_id = p_room
   order by created_at desc
   limit 1;

  if v_race.id is not null and v_race.status in ('countdown', 'racing', 'results') then
    select coalesce(jsonb_agg(jsonb_build_object(
      'ord', ord,
      'qid', qid,
      'prompt', prompt,
      'options', options
    ) order by ord), '[]'::jsonb)
    into v_questions
    from pba_pbr.snapshot_items
    where race_id = v_race.id
      and user_id = p_uid;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', s.user_id,
    'seat_no', s.seat_no,
    'display_name', s.display_name,
    'avatar_url', s.avatar_url,
    'ready', s.ready,
    'self', s.user_id = p_uid,
    'host', s.user_id = v_room.host_id,
    'bot', false
  ) order by s.seat_no), '[]'::jsonb),
  count(*)
  into v_seats, v_humans
  from pba_pbr.seats s
  where s.room_id = p_room;

  if v_race.id is not null then
    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', r.user_id,
      'seat_no', r.seat_no,
      'display_name', s.display_name,
      'avatar_url', s.avatar_url,
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied,
      'self', r.user_id = p_uid,
      'bot', false,
      'last_seen_at', s.last_seen_at
    ) order by r.seat_no), '[]'::jsonb)
    into v_runners
    from pba_pbr.runners r
    left join pba_pbr.seats s on s.room_id = p_room and s.user_id = r.user_id
    where r.race_id = v_race.id;

    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', null,
      'seat_no', 6 + b.bot_no,
      'display_name', b.display_name,
      'avatar_url', null,
      'scored_km', 0,
      'distance_km', case
        when b.status <> 'racing' then coalesce(b.frozen_km, 0)
        else pba_pbr.bot_km(
          b.pace,
          b.phase,
          extract(epoch from (least(v_now, v_race.ends_at) - v_race.starts_at))
        )
      end,
      'combo', 0,
      'max_combo', 0,
      'correct_n', 0,
      'status', b.status,
      'place', b.place,
      'champion', b.champion,
      'tied', b.tied,
      'self', false,
      'bot', true,
      'pace', b.pace,
      'phase', b.phase,
      'scientist_id', b.scientist_id
    ) order by b.bot_no), '[]'::jsonb)
    into v_bots
    from pba_pbr.bots b
    where b.race_id = v_race.id;
    v_runners := coalesce(v_runners, '[]'::jsonb) || v_bots;

    select jsonb_build_object(
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'wrong_n', r.wrong_n,
      'golden_left', r.golden_left,
      'stand_left', coalesce((select s.stand_left from pba_pbr.seats s where s.room_id = v_room.id and s.user_id = p_uid), 0),
      'golden_ready_at', r.golden_ready_at,
      'stand_ready_at', r.stand_ready_at,
      'stand_pending', coalesce(r.stand_pending, false),
      'golden_armed', r.golden_armed,
      'next_ord', r.next_ord,
      'lock_until', r.lock_until,
      'served_at', r.served_at,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied
    )
    into v_you
    from pba_pbr.runners r
    where r.race_id = v_race.id and r.user_id = p_uid;
  end if;

  return jsonb_build_object(
    'ok', true,
    'seq', v_room.state_seq,
    'server_now', v_now,
    'room', jsonb_build_object(
      'id', v_room.id,
      'code', v_room.code,
      'route_id', v_room.route_id,
      'sids', coalesce(v_room.sids, '{}'::text[]),
      'topics', coalesce(v_room.topics, '{}'::text[]),
      'status', v_room.status,
      'host_id', v_room.host_id,
      'cap', coalesce(v_room.cap, 20),
      'seat_count', jsonb_array_length(v_seats),
      'you_host', v_room.host_id = p_uid,
      'bot_fill', v_room.bot_fill,
      'human_count', v_humans,
      'computers', case
        when v_room.status = 'lobby' and v_room.bot_fill and v_humans < 6 then (
          select coalesce(jsonb_agg(jsonb_build_object(
            'bot', true,
            'bot_no', b.bot_no,
            'scientist_id', b.scientist_id,
            'display_name', b.display_name
          ) order by b.bot_no), '[]'::jsonb)
          from pba_pbr.pick_bots(v_room.route_id, 6 - v_humans) b
        )
        else '[]'::jsonb
      end,
      'results_expires_at', v_room.results_expires_at
    ),
    'seats', v_seats,
    'race', case when v_race.id is null then null else jsonb_build_object(
      'id', v_race.id,
      'status', v_race.status,
      'starts_at', v_race.starts_at,
      'ends_at', v_race.ends_at,
      'source_hash', v_race.source_hash,
      'snapshot_hash', v_race.snapshot_hash,
      'questions', v_questions,
      'you', v_you,
      'runners', v_runners
    ) end
  );
end;
$$;
