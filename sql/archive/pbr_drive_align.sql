-- pbr_drive_align.sql — v7.26.0
-- Align online driving with solo: wind, soft-sand surface, obstacle/bump contact,
-- and horseshoe arc +1 KM. Run ONCE in Supabase SQL Editor AFTER deploying
-- the matching frontend. Do NOT re-run pbr_skill_align.sql / steps 1–21.
--
-- Base cruise 0.56 / 180s / 130 KM unchanged.
-- New runner columns: surface_mult, contact_until, contact_mult
-- New race columns: wind_angle, wind_until
-- New RPC: public.pba_pbr_drive_sync(p_lat, p_hit)
-- cruise_rate / accrue_cruise / human_official_km / finish_cross_at gain trailing
-- optional args (defaults keep older call sites working until replaced below).


alter table pba_pbr.runners add column if not exists surface_mult numeric(6,4) not null default 1;
alter table pba_pbr.runners add column if not exists contact_until timestamptz;
alter table pba_pbr.runners add column if not exists contact_mult numeric(6,4) not null default 1;
alter table pba_pbr.races add column if not exists wind_angle double precision not null default 0;
alter table pba_pbr.races add column if not exists wind_until timestamptz;

-- Solo windInfo on a straight: factor = 1 - 0.1*cos(angle). Same for all riders (fair).
create or replace function pba_pbr.race_wind_mult(p_angle double precision)
returns numeric
language sql
immutable
as $$
  select round((numeric '1' - numeric '0.1' * cos(coalesce(p_angle, 0)))::numeric, 4);
$$;

-- Mirror js/pbr-3d.js surfaceFactor (GRIP_HALF 12 / SAND_HALF 19 → 1 / 0.91.. / 0.78).
create or replace function pba_pbr.surface_from_lat(p_lat numeric)
returns numeric
language sql
immutable
as $$
  select case
    when abs(coalesce(p_lat, 0)) <= 12 then numeric '1'
    when abs(p_lat) <= 19 then
      round((numeric '1' - ((abs(p_lat) - 12) / numeric '7') * numeric '0.09'), 4)
    else numeric '0.78'
  end;
$$;

create or replace function pba_pbr.cruise_rate(
  p_burst_until timestamptz,
  p_burst_mult numeric,
  p_pickup_until timestamptz,
  p_slow_until timestamptz,
  p_t timestamptz,
  p_surface_mult numeric default 1,
  p_contact_until timestamptz default null,
  p_contact_mult numeric default 1,
  p_wind_mult numeric default 1
) returns numeric
language sql
immutable
as $$
  select numeric '0.56'
    * case
        when p_burst_until is not null and p_t < p_burst_until
          then greatest(coalesce(p_burst_mult, 1), 1)
        else 1
      end
    * case
        when p_pickup_until is not null and p_t < p_pickup_until then numeric '1.6'
        else 1
      end
    * case
        when p_slow_until is not null and p_t < p_slow_until then numeric '0.55'
        else 1
      end
    * case
        when p_contact_until is not null and p_t < p_contact_until
          then least(greatest(coalesce(p_contact_mult, 1), numeric '0.4'), 1)
        else 1
      end
    * least(greatest(coalesce(p_surface_mult, 1), numeric '0.78'), 1)
    * least(greatest(coalesce(p_wind_mult, 1), numeric '0.9'), numeric '1.1');
$$;

create or replace function pba_pbr.accrue_cruise(
  p_motion_km numeric,
  p_motion_at timestamptz,
  p_burst_until timestamptz,
  p_burst_mult numeric,
  p_pickup_until timestamptz,
  p_slow_until timestamptz,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz,
  p_surface_mult numeric default 1,
  p_contact_until timestamptz default null,
  p_contact_mult numeric default 1,
  p_wind_mult numeric default 1
) returns numeric
language plpgsql
stable
as $$
declare
  v_from timestamptz;
  v_to timestamptz;
  v_edges timestamptz[];
  v_e timestamptz;
  v_prev timestamptz;
  v_sum numeric := coalesce(p_motion_km, 0);
begin
  if p_starts is null then
    return round(v_sum, 4);
  end if;
  v_from := coalesce(p_motion_at, p_starts);
  if v_from < p_starts then v_from := p_starts; end if;
  v_to := p_asof;
  if p_ends is not null and v_to > p_ends then v_to := p_ends; end if;
  if not (v_to > v_from) then
    return round(v_sum, 4);
  end if;
  v_edges := array[v_from, v_to];
  foreach v_e in array array[p_burst_until, p_pickup_until, p_slow_until, p_contact_until]
  loop
    if v_e is not null and v_e > v_from and v_e < v_to then
      v_edges := v_edges || v_e;
    end if;
  end loop;
  select array_agg(e order by e) into v_edges
    from (select distinct unnest(v_edges) as e) s;
  v_prev := v_edges[1];
  for i in 2..coalesce(array_length(v_edges, 1), 1) loop
    v_e := v_edges[i];
    v_sum := v_sum + pba_pbr.cruise_rate(
      p_burst_until, p_burst_mult, p_pickup_until, p_slow_until, v_prev,
      p_surface_mult, p_contact_until, p_contact_mult, p_wind_mult
    ) * extract(epoch from (v_e - v_prev));
    v_prev := v_e;
  end loop;
  return round(v_sum, 4);
end;
$$;

create or replace function pba_pbr.human_official_km(
  p_scored numeric,
  p_frozen numeric,
  p_motion_km numeric,
  p_motion_at timestamptz,
  p_burst_until timestamptz,
  p_burst_mult numeric,
  p_pickup_until timestamptz,
  p_slow_until timestamptz,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz,
  p_surface_mult numeric default 1,
  p_contact_until timestamptz default null,
  p_contact_mult numeric default 1,
  p_wind_mult numeric default 1
) returns numeric
language sql
stable
as $$
  select case
    when p_frozen is not null then p_frozen
    when p_starts is null then least(numeric '130', coalesce(p_scored, 0))
    else least(numeric '130', round(
      coalesce(p_scored, 0)
      + pba_pbr.accrue_cruise(
          p_motion_km, p_motion_at,
          p_burst_until, p_burst_mult, p_pickup_until, p_slow_until,
          p_starts, p_ends, p_asof,
          p_surface_mult, p_contact_until, p_contact_mult, p_wind_mult
        ),
      4
    ))
  end;
$$;


create or replace function pba_pbr.finish_cross_at(
  p_scored numeric,
  p_motion_km numeric,
  p_motion_at timestamptz,
  p_burst_until timestamptz,
  p_burst_mult numeric,
  p_pickup_until timestamptz,
  p_slow_until timestamptz,
  p_starts timestamptz,
  p_ends timestamptz,
  p_asof timestamptz,
  p_surface_mult numeric default 1,
  p_contact_until timestamptz default null,
  p_contact_mult numeric default 1,
  p_wind_mult numeric default 1
) returns timestamptz
language plpgsql
stable
as $$
declare
  v_from timestamptz;
  v_limit timestamptz;
  v_have numeric;
  v_need numeric;
  v_edges timestamptz[];
  v_e timestamptz;
  v_prev timestamptz;
  v_rate numeric;
  v_seg numeric;
  v_extra interval;
  i integer;
  v_far timestamptz;
begin
  if p_starts is null then
    return null;
  end if;
  v_have := coalesce(p_scored, 0) + pba_pbr.accrue_cruise(
    p_motion_km, p_motion_at, p_burst_until, p_burst_mult, p_pickup_until, p_slow_until,
    p_starts, p_ends, coalesce(p_motion_at, p_starts)
  );
  -- Distance already at/over line at motion_at.
  if v_have >= numeric '130' then
    return coalesce(p_motion_at, p_starts);
  end if;

  v_from := coalesce(p_motion_at, p_starts);
  if v_from < p_starts then v_from := p_starts; end if;
  v_limit := least(coalesce(p_asof, p_ends, clock_timestamp()), coalesce(p_ends, p_asof, clock_timestamp()));
  -- Look a bit past asof up to ends_at so tick can back-date the crossing.
  v_far := coalesce(p_ends, v_limit);
  if v_far < v_from then
    return null;
  end if;

  v_edges := array[v_from, v_far];
  foreach v_e in array array[p_burst_until, p_pickup_until, p_slow_until, p_contact_until]
  loop
    if v_e is not null and v_e > v_from and v_e < v_far then
      v_edges := v_edges || v_e;
    end if;
  end loop;
  select array_agg(x order by x) into v_edges
    from (select distinct unnest(v_edges) as x) s;

  v_prev := v_edges[1];
  v_need := numeric '130' - v_have;
  for i in 2..coalesce(array_length(v_edges, 1), 1) loop
    v_e := v_edges[i];
    v_rate := pba_pbr.cruise_rate(p_burst_until, p_burst_mult, p_pickup_until, p_slow_until, v_prev,
      p_surface_mult, p_contact_until, p_contact_mult, p_wind_mult);
    if v_rate <= 0 then
      v_prev := v_e;
      continue;
    end if;
    v_seg := v_rate * extract(epoch from (v_e - v_prev));
    if v_seg >= v_need then
      v_extra := (v_need / v_rate) * interval '1 second';
      return v_prev + v_extra;
    end if;
    v_need := v_need - v_seg;
    v_have := v_have + v_seg;
    v_prev := v_e;
  end loop;
  return null;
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
  v_humans_racing boolean;
  v_has_seat boolean;
  v_name text;
begin
  select * into v_room from pba_pbr.rooms where id = p_room for update;
  if not found then
    return false;
  end if;

  select * into v_race from pba_pbr.races
   where room_id = p_room
   order by created_at desc
   limit 1
   for update;

  v_has_seat := exists (select 1 from pba_pbr.seats where room_id = p_room);

  -- Settle an abandoned or timed-out race before any early room-closed return.
  if v_race.id is not null and v_race.status in ('countdown', 'racing') then
    v_humans_racing := exists (
      select 1 from pba_pbr.runners
       where race_id = v_race.id and status = 'racing'
    );

    if v_race.status = 'countdown'
       and (not v_has_seat or not v_humans_racing) then
      perform pba_pbr.finalize_open_race(v_race.id);
      v_changed := true;
      v_race.status := 'results';
    elsif v_race.status = 'countdown' and clock_timestamp() >= v_race.starts_at then
      update pba_pbr.races set status = 'racing' where id = v_race.id;
      if v_room.status <> 'closed' then
        update pba_pbr.rooms set status = 'racing' where id = p_room;
        v_room.status := 'racing';
      end if;
      v_race.status := 'racing';
      v_changed := true;
    end if;
  end if;

  if v_room.hard_expires_at <= clock_timestamp() then
    if v_race.id is not null and v_race.status in ('countdown', 'racing') then
      perform pba_pbr.finalize_open_race(v_race.id);
      v_changed := true;
    elsif v_race.id is not null and v_race.status = 'results' then
      perform pba_pbr.archive_finished_race(v_race.id);
    end if;
    update pba_pbr.rooms
       set status = 'closed', closed_at = coalesce(closed_at, clock_timestamp())
     where id = p_room and status <> 'closed';
    delete from pba_pbr.seats where room_id = p_room;
    return true;
  end if;

  if v_room.status = 'closed' then
    if v_race.id is not null and v_race.status in ('countdown', 'racing') then
      perform pba_pbr.finalize_open_race(v_race.id);
      v_changed := true;
    elsif v_race.id is not null and v_race.status = 'results' then
      perform pba_pbr.archive_finished_race(v_race.id);
    end if;
    delete from pba_pbr.seats where room_id = p_room;
    return v_changed;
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
    if v_race.id is not null then
      perform pba_pbr.archive_finished_race(v_race.id);
    end if;
    update pba_pbr.rooms
       set status = 'closed', closed_at = clock_timestamp()
     where id = p_room;
    delete from pba_pbr.seats where room_id = p_room;
    return true;
  end if;

  if v_race.id is null or v_race.status = 'results' or v_race.status = 'closed' then
    if v_race.id is not null and v_race.status = 'results' then
      perform pba_pbr.archive_finished_race(v_race.id);
    end if;
    return v_changed;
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
      select display_name into v_name
        from pba_pbr.seats
       where room_id = p_room and user_id = p_actor;
      perform pba_pbr.remember_runner_name(v_race.id, p_actor, v_name);
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.runners r
         set status = 'dnf',
             frozen_km = pba_pbr.human_official_km(
               r.scored_km, null, r.motion_km, r.motion_at,
               r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
               v_race.starts_at, v_race.ends_at, s.last_seen_at + interval '30 seconds',
               coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
               pba_pbr.race_wind_mult(v_race.wind_angle)
             ),
             event_at = s.last_seen_at + interval '30 seconds',
             event_seq = v_seq
        from pba_pbr.seats s
       where r.race_id = v_race.id
         and r.user_id = p_actor
         and s.room_id = p_room
         and s.user_id = r.user_id
         and r.status = 'racing';
      delete from pba_pbr.seats
       where room_id = p_room and user_id = p_actor;
      v_changed := true;
    else
      update pba_pbr.seats
         set last_seen_at = clock_timestamp()
       where room_id = p_room and user_id = p_actor;
    end if;
  end if;

  for rec in
    select r.user_id, s.last_seen_at, s.display_name
      from pba_pbr.runners r
      join pba_pbr.seats s on s.user_id = r.user_id and s.room_id = p_room
     where r.race_id = v_race.id
       and r.status = 'racing'
       and r.user_id is distinct from p_actor
       and s.last_seen_at <= clock_timestamp() - interval '30 seconds'
     order by r.user_id
  loop
    perform pba_pbr.remember_runner_name(v_race.id, rec.user_id, rec.display_name);
    v_seq := nextval('pba_pbr.event_seq');
    update pba_pbr.runners r
       set status = 'dnf',
           frozen_km = pba_pbr.human_official_km(
             r.scored_km, null, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             v_race.starts_at, v_race.ends_at, rec.last_seen_at + interval '30 seconds',
             coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
             pba_pbr.race_wind_mult(v_race.wind_angle)
           ),
           event_at = rec.last_seen_at + interval '30 seconds',
           event_seq = v_seq
     where r.race_id = v_race.id and r.user_id = rec.user_id and r.status = 'racing';
    delete from pba_pbr.seats
     where room_id = p_room and user_id = rec.user_id;
    v_changed := true;
  end loop;


  -- v7.26.0: shared race wind, same 18s cadence as solo.
  if v_race.wind_until is null or clock_timestamp() >= v_race.wind_until then
    update pba_pbr.races
       set wind_angle = random() * 2 * pi(),
           wind_until = clock_timestamp() + interval '18 seconds'
     where id = v_race.id
     returning wind_angle, wind_until into v_race.wind_angle, v_race.wind_until;
  end if;

  v_asof := least(clock_timestamp(), v_race.ends_at);
  -- Accrue motion windows before finish checks so burst/pickup/slow are flushed.
  update pba_pbr.runners r
     set motion_km = pba_pbr.accrue_cruise(
           r.motion_km, r.motion_at, r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
           v_race.starts_at, v_race.ends_at, v_asof,
           coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
           pba_pbr.race_wind_mult(v_race.wind_angle)
         ),
         motion_at = v_asof
   where r.race_id = v_race.id and r.status = 'racing';

  for rec in
    select r.user_id, r.seat_no,
           pba_pbr.finish_cross_at(
             r.scored_km, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             v_race.starts_at, v_race.ends_at, v_asof,
             coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
             pba_pbr.race_wind_mult(v_race.wind_angle)
           ) as cross_at
      from pba_pbr.runners r
     where r.race_id = v_race.id
       and r.status = 'racing'
       and pba_pbr.human_official_km(
             r.scored_km, null, r.motion_km, r.motion_at,
             r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
             v_race.starts_at, v_race.ends_at, v_asof,
             coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
             pba_pbr.race_wind_mult(v_race.wind_angle)
           ) >= 130
     order by 3 nulls last, r.seat_no
  loop
    v_cross := coalesce(rec.cross_at, v_asof);
    if v_cross <= v_race.ends_at then
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.runners
         set status = 'finished',
             frozen_km = 130,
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
       and (
         (b.finish_at is not null and b.finish_at <= v_asof)
         or pba_pbr.bot_official_km(
              null, b.motion_km, b.motion_at, b.slow_until,
              b.pace, b.phase, v_race.starts_at, v_race.ends_at, v_asof
            ) >= 130
       )
     order by coalesce(b.finish_at, v_asof), b.bot_no
  loop
    v_seq := nextval('pba_pbr.event_seq');
    update pba_pbr.bots
       set status = 'finished',
           frozen_km = 130,
           finish_at = coalesce(finish_at, v_asof),
           finish_seq = v_seq
     where race_id = v_race.id and bot_no = rec.bot_no and status = 'racing';
    v_changed := true;
  end loop;

  v_has_seat := exists (select 1 from pba_pbr.seats where room_id = p_room);
  v_humans_racing := exists (
    select 1 from pba_pbr.runners
     where race_id = v_race.id and status = 'racing'
  );

  -- Time up, or every human has left / finished / dnf / quit (bots do not
  -- keep the race open), or nobody remains racing at all.
  if clock_timestamp() >= v_race.ends_at
     or not v_has_seat
     or not v_humans_racing
     or (
       not exists (select 1 from pba_pbr.runners where race_id = v_race.id and status = 'racing')
       and not exists (select 1 from pba_pbr.bots where race_id = v_race.id and status = 'racing')
     ) then
    if pba_pbr.finalize_open_race(v_race.id) then
      v_changed := true;
    end if;
  end if;

  return v_changed;
end;
$$;

revoke all on function pba_pbr.tick(uuid, uuid) from public, anon, authenticated;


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
      'distance_km', pba_pbr.human_official_km(
        r.scored_km, r.frozen_km, r.motion_km, r.motion_at,
        r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
        v_race.starts_at, v_race.ends_at, v_now,
        coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
        pba_pbr.race_wind_mult(v_race.wind_angle)
      ),
      'motion_km', r.motion_km,
      'motion_at', r.motion_at,
      'burst_until', r.burst_until,
      'burst_mult', coalesce(r.burst_mult, 1),
      'pickup_until', r.pickup_until,
      'slow_until', r.slow_until,
      'surface_mult', coalesce(r.surface_mult, 1),
      'contact_until', r.contact_until,
      'contact_mult', coalesce(r.contact_mult, 1),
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
      'bot_no', b.bot_no,
      'bot_id', b.bot_id,
      'display_name', b.display_name,
      'avatar_url', null,
      'scored_km', 0,
      'distance_km', case
        when b.status <> 'racing' then coalesce(b.frozen_km, 0)
        else pba_pbr.bot_official_km(
          null, b.motion_km, b.motion_at, b.slow_until,
          b.pace, b.phase, v_race.starts_at, v_race.ends_at, v_now
        )
      end,
      'motion_km', b.motion_km,
      'motion_at', b.motion_at,
      'slow_until', b.slow_until,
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
      'distance_km', pba_pbr.human_official_km(
        r.scored_km, r.frozen_km, r.motion_km, r.motion_at,
        r.burst_until, r.burst_mult, r.pickup_until, r.slow_until,
        v_race.starts_at, v_race.ends_at, v_now,
        coalesce(r.surface_mult, 1), r.contact_until, coalesce(r.contact_mult, 1),
        pba_pbr.race_wind_mult(v_race.wind_angle)
      ),
      'motion_km', r.motion_km,
      'motion_at', r.motion_at,
      'burst_until', r.burst_until,
      'burst_mult', coalesce(r.burst_mult, 1),
      'pickup_until', r.pickup_until,
      'slow_until', r.slow_until,
      'surface_mult', coalesce(r.surface_mult, 1),
      'contact_until', r.contact_until,
      'contact_mult', coalesce(r.contact_mult, 1),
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
      'wind_angle', v_race.wind_angle,
      'wind_until', v_race.wind_until,
      'source_hash', v_race.source_hash,
      'snapshot_hash', v_race.snapshot_hash,
      'questions', v_questions,
      'you', v_you,
      'runners', v_runners
    ) end
  );
end;
$$;

revoke all on function pba_pbr.state_json(uuid, uuid) from public, anon;


create or replace function pba_pbr.drive_sync(p_lat numeric default 0, p_hit text default null)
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
  v_now timestamptz := clock_timestamp();
  v_surf numeric;
  v_wind numeric;
  v_hit text := lower(coalesce(p_hit, ''));
begin
  perform pba_pbr.enforce_rate('drive', 30, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  perform pba_pbr.tick(v_room, v_uid);

  select * into v_race from pba_pbr.races
   where room_id = v_room order by created_at desc limit 1 for update;
  if not found or v_race.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;

  select * into v_run from pba_pbr.runners
   where race_id = v_race.id and user_id = v_uid for update;
  if not found or v_run.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;

  v_surf := pba_pbr.surface_from_lat(greatest(least(coalesce(p_lat, 0), 30), -30));
  v_wind := pba_pbr.race_wind_mult(v_race.wind_angle);

  -- Accrue with previous surface/contact, then install the new surface (and optional hit).
  update pba_pbr.runners
     set motion_km = pba_pbr.accrue_cruise(
           motion_km, motion_at, burst_until, burst_mult, pickup_until, slow_until,
           v_race.starts_at, v_race.ends_at, v_now,
           coalesce(surface_mult, 1), contact_until, coalesce(contact_mult, 1), v_wind
         ),
         motion_at = v_now,
         surface_mult = v_surf
   where race_id = v_race.id and user_id = v_uid;

  if v_hit = 'prop' then
    update pba_pbr.runners
       set contact_until = greatest(coalesce(contact_until, v_now), v_now + interval '800 milliseconds'),
           contact_mult = numeric '0.55'
     where race_id = v_race.id and user_id = v_uid;
  elsif v_hit = 'bump' then
    update pba_pbr.runners
       set contact_until = greatest(coalesce(contact_until, v_now), v_now + interval '300 milliseconds'),
           contact_mult = least(coalesce(contact_mult, 1), numeric '0.9')
     where race_id = v_race.id and user_id = v_uid
       and (contact_until is null or contact_until <= v_now or contact_mult > 0.9);
  end if;

  return pba_pbr.publish(v_room, v_uid);
end;
$$;

revoke all on function pba_pbr.drive_sync(numeric, text) from public, anon;
grant execute on function pba_pbr.drive_sync(numeric, text) to authenticated;

create or replace function public.pba_pbr_drive_sync(p_lat numeric default 0, p_hit text default null)
returns jsonb
language sql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  select pba_pbr.drive_sync(p_lat, p_hit);
$$;

revoke all on function public.pba_pbr_drive_sync(numeric, text) from public, anon;
grant execute on function public.pba_pbr_drive_sync(numeric, text) to authenticated;

create or replace function pba_pbr.claim_pickup(p_boost_index integer, p_track_s numeric default null)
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
  v_now timestamptz := clock_timestamp();
  v_pad_s numeric;
  v_km numeric;
  v_track numeric;
  v_slack numeric := 120; -- track meters; < min pad spacing (~200). Covers +4 KM official jump (~88 m) vs 3D glide.
begin
  perform pba_pbr.enforce_rate('pickup', 12, interval '1 minute');
  if p_boost_index is null or p_boost_index < 0 or p_boost_index > 32 then
    perform pba_pbr.boom('bad_pickup');
  end if;
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  perform pba_pbr.tick(v_room, v_uid);

  select * into v_race from pba_pbr.races
   where room_id = v_room order by created_at desc limit 1 for update;
  if not found or v_race.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;

  select * into v_run from pba_pbr.runners
   where race_id = v_race.id and user_id = v_uid for update;
  if not found or v_run.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;

  -- One pending boost at a time (reject if pickup_until still in the future).
  if v_run.pickup_until is not null and v_run.pickup_until > v_now then
    perform pba_pbr.boom('pickup_active');
  end if;

  -- Cannot claim the same pad twice for the same user in the same race.
  if exists (
    select 1 from pba_pbr.pickup_claims
     where race_id = v_race.id and user_id = v_uid and boost_index = p_boost_index
  ) then
    perform pba_pbr.boom('pickup_claimed');
  end if;

  v_pad_s := pba_pbr.boost_pad_s(p_boost_index);
  if v_pad_s is null then
    perform pba_pbr.boom('bad_pickup');
  end if;

  v_km := pba_pbr.human_official_km(
    v_run.scored_km, v_run.frozen_km, v_run.motion_km, v_run.motion_at,
    v_run.burst_until, v_run.burst_mult, v_run.pickup_until, v_run.slow_until,
    v_race.starts_at, v_race.ends_at, v_now,
    coalesce(v_run.surface_mult, 1), v_run.contact_until, coalesce(v_run.contact_mult, 1),
    pba_pbr.race_wind_mult(v_race.wind_angle)
  );
  -- Official KM mapped the same way as kmToS (linear over TOTAL_LENGTH).
  -- Do not let a client-supplied p_track_s bypass this check.
  v_track := (v_km / numeric '130') * pba_pbr.track_total_length();
  if abs(v_track - v_pad_s) > v_slack then
    perform pba_pbr.boom('pickup_far');
  end if;

  insert into pba_pbr.pickup_claims (race_id, user_id, boost_index, claimed_at, pad_s)
  values (v_race.id, v_uid, p_boost_index, v_now, v_pad_s);

  -- Accrue before opening pickup window.
  update pba_pbr.runners
     set motion_km = pba_pbr.accrue_cruise(
           motion_km, motion_at, burst_until, burst_mult, pickup_until, slow_until,
           v_race.starts_at, v_race.ends_at, v_now,
           coalesce(surface_mult, 1), contact_until, coalesce(contact_mult, 1),
           pba_pbr.race_wind_mult(v_race.wind_angle)
         ),
         motion_at = v_now,
         pickup_until = v_now + interval '3 seconds'
   where race_id = v_race.id and user_id = v_uid;

  -- Solo arc clear: 4 groups × 2 pads. When both pads in a group are claimed → +1 scored_km.
  if (p_boost_index % 2 = 1) and exists (
    select 1 from pba_pbr.pickup_claims
     where race_id = v_race.id and user_id = v_uid and boost_index = p_boost_index - 1
  ) then
    update pba_pbr.runners
       set scored_km = least(numeric '130', scored_km + 1)
     where race_id = v_race.id and user_id = v_uid;
  elsif (p_boost_index % 2 = 0) and exists (
    select 1 from pba_pbr.pickup_claims
     where race_id = v_race.id and user_id = v_uid and boost_index = p_boost_index + 1
  ) then
    update pba_pbr.runners
       set scored_km = least(numeric '130', scored_km + 1)
     where race_id = v_race.id and user_id = v_uid;
  end if;

  return pba_pbr.publish(v_room, v_uid);
end;
$$;

revoke all on function pba_pbr.claim_pickup(integer, numeric) from public, anon;
grant execute on function pba_pbr.claim_pickup(integer, numeric) to authenticated;

create or replace function public.pba_pbr_claim_pickup(p_boost_index integer, p_track_s numeric default null)
returns jsonb
language sql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
  select pba_pbr.claim_pickup(p_boost_index, p_track_s);
$$;

revoke all on function public.pba_pbr_claim_pickup(integer, numeric) from public, anon;
grant execute on function public.pba_pbr_claim_pickup(integer, numeric) to authenticated;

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
  v_correct := p_choice = v_answer;
  v_elapsed := extract(epoch from (v_now - coalesce(v_run.served_at, v_race.starts_at)));

  if v_correct then
    v_run.combo := v_run.combo + 1;
    v_run.max_combo := greatest(v_run.max_combo, v_run.combo);
    v_run.correct_n := v_run.correct_n + 1;
    -- Accrue cruise to now before opening a new burst window (no snap).
    v_run.motion_km := pba_pbr.accrue_cruise(
      v_run.motion_km, v_run.motion_at, v_run.burst_until, v_run.burst_mult,
      v_run.pickup_until, v_run.slow_until, v_race.starts_at, v_race.ends_at, v_now
    );
    v_run.motion_at := v_now;
    v_km := pba_pbr.score_answer(v_run.combo, v_elapsed, v_was_golden);
    v_run.scored_km := v_run.scored_km + v_km;
    if v_was_golden then
      v_run.burst_mult := numeric '3.0';
      v_run.burst_until := v_now + interval '3.6 seconds';
    else
      v_run.burst_mult := numeric '2.2';
      v_run.burst_until := v_now + interval '2.2 seconds';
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

  insert into pba_pbr.submissions (race_id, user_id, ord, choice, idem_key, accepted_at, correct, km_delta, scored_km_after)
  values (v_race.id, v_uid, p_ord, p_choice, p_idem, v_now, v_correct, v_km, v_run.scored_km);

  -- next_ord is the monotonic attempt. This runner's deck repeats with modulo.
  v_run.next_ord := v_run.next_ord + 1;
  if v_correct then
    v_run.served_at := v_now;
  else
    v_run.served_at := v_run.lock_until;
  end if;

  -- Finish on official distance (cruise + answers), not on scored_km alone.
  -- With cruise 0.56, scored_km is only the answer grant. Cap the line at 130.
  v_official := pba_pbr.human_official_km(
    v_run.scored_km, null, v_run.motion_km, v_run.motion_at,
    v_run.burst_until, v_run.burst_mult, v_run.pickup_until, v_run.slow_until,
    v_race.starts_at, v_race.ends_at, v_now
  );
  if v_official >= numeric '130' then
    v_run.status := 'finished';
    v_run.frozen_km := numeric '130';
    v_run.finish_at := v_now;
    v_run.finish_seq := v_seq;
  end if;
  v_run.event_at := v_now;
  v_run.event_seq := v_seq;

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

  perform pba_pbr.tick(v_room, v_uid);
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

revoke all on function pba_pbr.submit_answer(integer, integer, uuid, boolean) from public, anon;
