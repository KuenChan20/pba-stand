-- WARNING (v7.13): do not re-run this file after sql/pbr_online_180s_130km.sql.
-- The copies of start_race, tick, bot_km, bot_pace, and bot_finish_seconds
-- below are the historical 120-second / 60 KM rules and would put them back.
-- Current race length and goal live in sql/pbr_online_180s_130km.sql.
--
-- Idempotent upgrade for computer fill. Run once in the SQL Editor as postgres
-- AFTER sql/pbr_setup.sql is already installed. Do not re-run the full setup.
-- Does not change Realtime settings, Exposed schemas, public.results, or pba_is_school().
-- Old clients keep working: extra JSON fields are ignored, and computer names
-- already include 「 · 電腦」. Cached pages will not show the lobby toggle until
-- they load theme.js?v=22 and pbr-online.js?v=3.
-- Room codes issued after this upgrade are four decimal digits. A live room
-- never shares its code. Closed rooms may be reused. Six-character codes are rejected.

alter table pba_pbr.rooms add column if not exists bot_fill boolean not null default true;

create table if not exists pba_pbr.bots (
  race_id uuid not null references pba_pbr.races(id) on delete cascade,
  bot_no integer not null check (bot_no between 1 and 5),
  scientist_id text not null,
  display_name text not null,
  pace numeric(8,4) not null check (pace > 0),
  phase numeric(12,8) not null,
  finish_at timestamptz,
  status text not null default 'racing' check (status in ('racing', 'finished', 'time')),
  finish_seq bigint,
  frozen_km numeric(12,4),
  place integer,
  champion boolean not null default false,
  tied boolean not null default false,
  bot_id uuid not null,
  primary key (race_id, bot_no),
  unique (race_id, bot_id)
);


alter table pba_pbr.bots enable row level security;

create or replace function pba_pbr.bot_km(p_pace numeric, p_phase numeric, p_elapsed numeric)
returns numeric
language sql
immutable
as $$
  select case
    when p_elapsed is null or p_elapsed <= 0 or p_pace is null then numeric '0'
    else least(numeric '60', greatest(numeric '0', round((
      p_pace * (
        p_elapsed
        + (numeric '0.15' / (2 * pi() / 8))
          * (cos(p_phase) - cos((2 * pi() / 8) * p_elapsed + p_phase))
      )
    )::numeric, 4)))
  end;
$$;

create or replace function pba_pbr.bot_phase(p_race uuid, p_no integer)
returns numeric
language sql
immutable
as $$
  select (
    (
      ('x' || substr(md5(p_race::text || ':' || p_no::text), 1, 8))::bit(32)::bigint
      % 10000
      + 10000
    ) % 10000
  )::numeric / 10000 * (2 * pi());
$$;

create or replace function pba_pbr.bot_pace(p_no integer)
returns numeric
language sql
immutable
as $$
  select numeric '0.18' - (p_no - 1) * numeric '0.03' + (numeric '0.82' * 3 / numeric '7.5');
$$;

create or replace function pba_pbr.bot_finish_seconds(p_pace numeric, p_phase numeric)
returns numeric
language plpgsql
immutable
as $$
declare
  lo numeric := 0;
  hi numeric := 120;
  mid numeric;
  i integer;
begin
  if pba_pbr.bot_km(p_pace, p_phase, 120) < 60 then
    return null;
  end if;
  for i in 1..40 loop
    mid := (lo + hi) / 2;
    if pba_pbr.bot_km(p_pace, p_phase, mid) >= 60 then
      hi := mid;
    else
      lo := mid;
    end if;
  end loop;
  return hi;
end;
$$;

create or replace function pba_pbr.pick_bots(p_route text, p_count integer)
returns table (bot_no integer, scientist_id text, display_name text, pace numeric)
language sql
stable
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  with catalog(sort_no, route_id, scientist_id, zh) as (
    values
    (1, '1', '1A', '攝氏'),
    (2, '1', '1B', '焦耳'),
    (3, '1', '1C', '波義耳'),
    (4, '1', '1D', '波茲曼'),
    (5, '2', '2A', '伽利略'),
    (6, '2', '2B', '牛頓 2B'),
    (7, '2', '2C', '笛卡兒'),
    (8, '2', '2D', '牛頓 2D'),
    (9, '3', '3A', '斯涅耳'),
    (10, '3', '3B', '惠更斯'),
    (11, '3', '3C', '湯瑪士楊'),
    (12, '4', '4A', '庫倫'),
    (13, '4', '4B', '歐姆'),
    (14, '4', '4C', '安培'),
    (15, '4', '4D', '法拉第'),
    (16, '5', '5A', '居禮'),
    (17, '5', '5B', '貝克勒爾'),
    (18, '5', '5C', '愛因斯坦'),
    (19, 'E2', 'E2A', '愛因斯坦'),
    (20, 'E2', 'E2B', '波耳'),
    (21, 'E2', 'E2C', '德布羅意'),
    (22, 'E1', 'E1A', '開普勒'),
    (23, 'E1', 'E1B', '斯蒂芬'),
    (24, 'E1', 'E1C', '多普勒'),
    (25, 'E3', 'E3A', '朗伯'),
    (26, 'E3', 'E3B', '傅立葉'),
    (27, 'E3', 'E3C', '貝茲'),
    (28, 'E4', 'E4A', '赫爾姆霍茲'),
    (29, 'E4', 'E4B', '貝爾'),
    (30, 'E4', 'E4C', '倫琴')
  ), chosen as (
    select
      row_number() over (
        order by case when route_id = p_route then 0 else 1 end, sort_no
      )::integer as bot_no,
      scientist_id,
      zh
    from catalog
  )
  select bot_no, scientist_id, zh || ' · 電腦', pba_pbr.bot_pace(bot_no)
    from chosen
   where p_count > 0 and bot_no <= least(p_count, 5);
$$;

create or replace function pba_pbr.bot_uuid(p_race uuid, p_no integer)
returns uuid
language sql
immutable
as $$
  select (
    substr(h, 1, 8) || '-' || substr(h, 9, 4) || '-' || substr(h, 13, 4) || '-' ||
    substr(h, 17, 4) || '-' || substr(h, 21, 12)
  )::uuid
  from (select md5('pbr-bot:' || p_race::text || ':' || p_no::text) as h) s;
$$;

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

create or replace function pba_pbr.set_bot_fill(p_on boolean)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_host uuid;
  v_status text;
begin
  perform pba_pbr.enforce_rate('bot_fill', 12, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  select host_id, status into v_host, v_status from pba_pbr.rooms where id = v_room;
  if v_host <> v_uid then
    perform pba_pbr.boom('not_host');
  end if;
  if v_status <> 'lobby' then
    perform pba_pbr.boom('bad_phase');
  end if;
  update pba_pbr.rooms
     set bot_fill = coalesce(p_on, true),
         updated_at = clock_timestamp()
   where id = v_room;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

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

  perform pba_pbr.lock_bots(v_race, v_room);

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

  for rec in
    select b.bot_no, b.finish_at
      from pba_pbr.bots b
     where b.race_id = v_race.id
       and b.status = 'racing'
       and b.finish_at is not null
       and b.finish_at <= v_asof
     order by b.finish_at, b.bot_no
  loop
    v_seq := nextval('pba_pbr.event_seq');
    update pba_pbr.bots
       set status = 'finished',
           frozen_km = 60,
           finish_seq = v_seq
     where race_id = v_race.id and bot_no = rec.bot_no and status = 'racing';
    v_changed := true;
  end loop;

  if clock_timestamp() >= v_race.ends_at
     or (
       not exists (select 1 from pba_pbr.runners where race_id = v_race.id and status = 'racing')
       and not exists (select 1 from pba_pbr.bots where race_id = v_race.id and status = 'racing')
     ) then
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
    for rec in
      select bot_no, pace, phase
        from pba_pbr.bots
       where race_id = v_race.id and status = 'racing'
       order by bot_no
    loop
      v_km := pba_pbr.bot_km(
        rec.pace,
        rec.phase,
        extract(epoch from (v_race.ends_at - v_race.starts_at))
      );
      if v_km >= 60 then
        v_seq := nextval('pba_pbr.event_seq');
        update pba_pbr.bots
           set status = 'finished',
               frozen_km = 60,
               finish_at = coalesce(finish_at, v_race.ends_at),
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
    'distance', distance_km,
    'event_at', event_at,
    'event_seq', event_seq,
    'finish_at', finish_at,
    'finish_seq', finish_seq
  )), '[]'::jsonb)
  into v_rows
  from (
    select user_id, status, coalesce(frozen_km, scored_km) as distance_km,
           event_at, event_seq, finish_at, finish_seq
      from pba_pbr.runners
     where race_id = p_race
    union all
    select bot_id, status, coalesce(frozen_km, 0),
           finish_at, coalesce(finish_seq, 0), finish_at, finish_seq
      from pba_pbr.bots
     where race_id = p_race
  ) ranked_src;

  v_ranked := pba_pbr.rank_rows(v_rows);

  update pba_pbr.runners r
     set place = (x.item->>'place')::integer,
         tied = (x.item->>'tied')::boolean,
         champion = (x.item->>'champion')::boolean
    from jsonb_array_elements(v_ranked) x(item)
   where r.race_id = p_race
     and r.user_id = (x.item->>'user_id')::uuid;

  update pba_pbr.bots b
     set place = (x.item->>'place')::integer,
         tied = (x.item->>'tied')::boolean,
         champion = (x.item->>'champion')::boolean
    from jsonb_array_elements(v_ranked) x(item)
   where b.race_id = p_race
     and b.bot_id = (x.item->>'user_id')::uuid;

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
  v_bots jsonb := '[]'::jsonb;
  v_preview jsonb := '[]'::jsonb;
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
    where race_id = v_race.id;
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

create or replace function public.pba_pbr_bot_fill(p_on boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.set_bot_fill(p_on); end; $$;


revoke all on table pba_pbr.bots from public;
do $rev$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on table pba_pbr.bots from anon';
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on table pba_pbr.bots from authenticated';
  end if;
end
$rev$;

revoke all on function pba_pbr.bot_km(numeric, numeric, numeric) from public;
revoke all on function pba_pbr.bot_phase(uuid, integer) from public;
revoke all on function pba_pbr.bot_pace(integer) from public;
revoke all on function pba_pbr.bot_finish_seconds(numeric, numeric) from public;
revoke all on function pba_pbr.pick_bots(text, integer) from public;
revoke all on function pba_pbr.bot_uuid(uuid, integer) from public;
revoke all on function pba_pbr.lock_bots(uuid, uuid) from public;
revoke all on function pba_pbr.set_bot_fill(boolean) from public;
revoke all on function public.pba_pbr_bot_fill(boolean) from public;
do $rev$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on function pba_pbr.set_bot_fill(boolean) from anon';
    execute 'revoke all on function public.pba_pbr_bot_fill(boolean) from anon';
  end if;
end
$rev$;
grant execute on function pba_pbr.set_bot_fill(boolean) to authenticated;
grant execute on function public.pba_pbr_bot_fill(boolean) to authenticated;


-- Four-digit room codes. Live rooms keep a unique code. Closed rooms may share
-- a code so a finished number can be issued again. A still-open room is never overwritten.
do $code_key$
declare
  r record;
begin
  for r in
    select con.conname
      from pg_constraint con
      join pg_class c on c.oid = con.conrelid
      join pg_namespace n on n.oid = c.relnamespace
     where n.nspname = 'pba_pbr'
       and c.relname = 'rooms'
       and con.contype = 'u'
       and pg_get_constraintdef(con.oid) ilike '%(code)%'
  loop
    execute format('alter table pba_pbr.rooms drop constraint %I', r.conname);
  end loop;
end
$code_key$;

create unique index if not exists pba_pbr_rooms_live_code
  on pba_pbr.rooms (code)
  where status <> 'closed';

create or replace function pba_pbr.create_room(p_route text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_code text;
  v_room uuid;
  attempt integer;
begin
  perform pba_pbr.sweep_limited();
  perform pba_pbr.enforce_rate('create', 5, interval '10 minutes');
  if not pba_pbr.route_ok(p_route) then
    perform pba_pbr.boom('bad_route');
  end if;
  perform pba_pbr.assert_single_room(v_uid, null);

  for attempt in 1..48 loop
    v_code := lpad((floor(random() * 10000))::integer::text, 4, '0');
    if exists (
      select 1 from pba_pbr.rooms
       where code = v_code and status <> 'closed'
    ) then
      continue;
    end if;
    begin
      insert into pba_pbr.rooms (code, route_id, status, host_id)
      values (v_code, p_route, 'lobby', v_uid)
      returning id into v_room;
      exit;
    exception when unique_violation then
      v_room := null;
    end;
  end loop;

  if v_room is null then
    select lpad(s.n::text, 4, '0') into v_code
      from generate_series(0, 9999) as s(n)
     where not exists (
       select 1 from pba_pbr.rooms r
        where r.code = lpad(s.n::text, 4, '0')
          and r.status <> 'closed'
     )
     order by random()
     limit 1;
    if v_code is null then
      perform pba_pbr.boom('code_exhausted');
    end if;
    begin
      insert into pba_pbr.rooms (code, route_id, status, host_id)
      values (v_code, p_route, 'lobby', v_uid)
      returning id into v_room;
    exception when unique_violation then
      perform pba_pbr.boom('code_exhausted');
    end;
  end if;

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

