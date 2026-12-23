-- WARNING (v7.13): this rollback restores the pre-bot 120-second / 60 KM
-- start_race and tick. Do not run it to undo sql/pbr_online_180s_130km.sql.
--
-- Removes computer fill. Restores the race functions from before this upgrade.
-- Does not drop pba_pbr, public wrappers other than pba_pbr_bot_fill,
-- Realtime policies, public.results, or pba_is_school().

drop function if exists public.pba_pbr_bot_fill(boolean);
drop function if exists pba_pbr.set_bot_fill(boolean);
drop function if exists pba_pbr.lock_bots(uuid, uuid);
drop function if exists pba_pbr.pick_bots(text, integer);
drop function if exists pba_pbr.bot_finish_seconds(numeric, numeric);
drop function if exists pba_pbr.bot_km(numeric, numeric, numeric);
drop function if exists pba_pbr.bot_phase(uuid, integer);
drop function if exists pba_pbr.bot_pace(integer);
drop function if exists pba_pbr.bot_uuid(uuid, integer);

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
  values (v_room, v_route, 'countdown', v_start, v_start + interval '120 seconds', v_hash, 'pending')
  returning id into v_race;

  v_snap := pba_pbr.shuffle_snapshot(v_race, v_canon);
  update pba_pbr.races set snapshot_hash = v_snap where id = v_race;

  insert into pba_pbr.runners (race_id, user_id, seat_no, served_at, event_at, event_seq, status)
  select v_race, s.user_id, s.seat_no, v_start, v_start, 0, 'racing'
    from pba_pbr.seats s
   where s.room_id = v_room;

  update pba_pbr.seats set last_seen_at = clock_timestamp() where room_id = v_room;
  update pba_pbr.rooms set status = 'countdown', updated_at = clock_timestamp() where id = v_room;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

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
           v_race.starts_at + ((numeric '60' - r.scored_km) / numeric '0.05') * interval '1 second' as cross_at
      from pba_pbr.runners r
     where r.race_id = v_race.id
       and r.status = 'racing'
       and r.scored_km < 60
       and pba_pbr.official_km(r.scored_km, null, v_race.starts_at, v_race.ends_at, v_asof) >= 60
     order by 4, r.seat_no
  loop
    v_cross := rec.cross_at;
    if v_cross <= v_race.ends_at then
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.runners
         set status = 'finished',
             frozen_km = 60,
             finish_at = v_cross,
             finish_seq = v_seq,
             event_at = v_cross,
             event_seq = v_seq
       where race_id = v_race.id and user_id = rec.user_id and status = 'racing';
      v_changed := true;
    end if;
  end loop;

  if clock_timestamp() >= v_race.ends_at
     or not exists (select 1 from pba_pbr.runners where race_id = v_race.id and status = 'racing') then
    for rec in
      select user_id, scored_km
        from pba_pbr.runners
       where race_id = v_race.id and status = 'racing'
       order by user_id
    loop
      v_km := pba_pbr.official_km(rec.scored_km, null, v_race.starts_at, v_race.ends_at, v_race.ends_at);
      if v_km >= 60 then
        v_seq := nextval('pba_pbr.event_seq');
        update pba_pbr.runners
           set status = 'finished',
               frozen_km = 60,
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

create or replace function pba_pbr.apply_ranking(p_race uuid)
returns void
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_rows jsonb;
  v_ranked jsonb;
  v_room uuid;
  v_route text;
begin
  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', user_id,
    'outcome', status,
    'distance', coalesce(frozen_km, scored_km),
    'event_at', event_at,
    'event_seq', event_seq,
    'finish_at', finish_at,
    'finish_seq', finish_seq
  )), '[]'::jsonb)
  into v_rows
  from pba_pbr.runners
  where race_id = p_race;

  v_ranked := pba_pbr.rank_rows(v_rows);

  update pba_pbr.runners r
     set place = (x.item->>'place')::integer,
         tied = (x.item->>'tied')::boolean,
         champion = (x.item->>'champion')::boolean
    from jsonb_array_elements(v_ranked) x(item)
   where r.race_id = p_race
     and r.user_id = (x.item->>'user_id')::uuid;

  select room_id, route_id into v_room, v_route from pba_pbr.races where id = p_race;

  insert into pba_pbr.results (race_id, user_id, room_id, route_id, place, tied, champion, distance_km, correct_n, max_combo, outcome)
  select p_race, r.user_id, v_room, v_route, r.place, r.tied, r.champion,
         coalesce(r.frozen_km, r.scored_km), r.correct_n, r.max_combo, r.status
    from pba_pbr.runners r
   where r.race_id = p_race
  on conflict (race_id, user_id) do update
    set place = excluded.place,
        tied = excluded.tied,
        champion = excluded.champion,
        distance_km = excluded.distance_km,
        correct_n = excluded.correct_n,
        max_combo = excluded.max_combo,
        outcome = excluded.outcome;
end;
$$;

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
    where race_id = v_race.id;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', s.user_id,
    'seat_no', s.seat_no,
    'display_name', s.display_name,
    'avatar_url', s.avatar_url,
    'ready', s.ready,
    'self', s.user_id = p_uid,
    'host', s.user_id = v_room.host_id
  ) order by s.seat_no), '[]'::jsonb)
  into v_seats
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
      'last_seen_at', s.last_seen_at
    ) order by r.seat_no), '[]'::jsonb)
    into v_runners
    from pba_pbr.runners r
    left join pba_pbr.seats s on s.room_id = p_room and s.user_id = r.user_id
    where r.race_id = v_race.id;

    select jsonb_build_object(
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'wrong_n', r.wrong_n,
      'golden_left', r.golden_left,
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
      'status', v_room.status,
      'host_id', v_room.host_id,
      'cap', 6,
      'seat_count', jsonb_array_length(v_seats),
      'you_host', v_room.host_id = p_uid,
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


drop table if exists pba_pbr.bots;
alter table pba_pbr.rooms drop column if exists bot_fill;

create or replace function pba_pbr.create_room(p_route text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_alpha text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  v_room uuid;
  i integer;
  attempt integer;
begin
  perform pba_pbr.sweep_limited();
  perform pba_pbr.enforce_rate('create', 5, interval '10 minutes');
  if not pba_pbr.route_ok(p_route) then
    perform pba_pbr.boom('bad_route');
  end if;
  perform pba_pbr.assert_single_room(v_uid, null);

  for attempt in 1..8 loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(v_alpha, 1 + floor(random() * 32)::integer, 1);
    end loop;
    exit when not exists (select 1 from pba_pbr.rooms where code = v_code);
  end loop;
  if exists (select 1 from pba_pbr.rooms where code = v_code) then
    perform pba_pbr.boom('code_exhausted');
  end if;

  insert into pba_pbr.rooms (code, route_id, status, host_id)
  values (v_code, p_route, 'lobby', v_uid)
  returning id into v_room;

  insert into pba_pbr.seats (room_id, user_id, seat_no, display_name, avatar_url, ready)
  values (v_room, v_uid, 1, pba_pbr.clean_name(), pba_pbr.clean_avatar(), false);

  return pba_pbr.publish(v_room, v_uid);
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
  v_code text := upper(btrim(coalesce(p_code, '')));
  v_room uuid;
  v_status text;
  v_seat integer;
  v_existing integer;
begin
  perform pba_pbr.sweep_limited();
  perform pba_pbr.enforce_rate('join', 10, interval '1 minute');
  if v_code !~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$' then
    perform pba_pbr.boom('bad_code');
  end if;

  select id, status into v_room, v_status
    from pba_pbr.rooms
   where code = v_code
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
    from generate_series(1, 6) as s(n)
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

drop index if exists pba_pbr.pba_pbr_rooms_live_code;
alter table pba_pbr.rooms drop constraint if exists rooms_code_key;
alter table pba_pbr.rooms add constraint rooms_code_key unique (code);
