-- v7.6.0: host-picked scientists (across topics) + stand attack.
-- Run once in Supabase Dashboard SQL Editor. Additive only; existing data untouched.

alter table pba_pbr.rooms add column if not exists sids text[];
alter table pba_pbr.seats add column if not exists stand_left integer not null default 2;
alter table pba_pbr.seats add column if not exists stand_ready_at timestamptz;
alter table pba_pbr.seats add column if not exists stand_recharge_at timestamptz;
alter table pba_pbr.runners add column if not exists slow_until timestamptz;

-- Host creates a room with an explicit scientist list (2-10, unique, simple ids).
-- p_route remains a real zone id (the first picked scientist's zone) so all
-- existing validations and bot picking keep working; sids drives the bank.
create or replace function pba_pbr.create_room(p_route text, p_sids text[])
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
begin
  if p_sids is null or cardinality(p_sids) < 2 or cardinality(p_sids) > 10
     or exists (select 1 from unnest(p_sids) s where s is null or s !~ '^[A-Za-z0-9]+$')
     or (select count(distinct s) from unnest(p_sids) s) <> cardinality(p_sids) then
    perform pba_pbr.boom('bad_sids');
  end if;
  perform pba_pbr.create_room(p_route);
  select id into v_room from pba_pbr.rooms
   where host_id = v_uid and status = 'lobby'
   order by created_at desc limit 1;
  update pba_pbr.rooms set sids = p_sids where id = v_room;
  return pba_pbr.state_json(v_room, v_uid);
end;
$$;

create or replace function public.pba_pbr_create_room(p_route text, p_sids text[])
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.create_room(p_route, p_sids); end; $$;
revoke all on function public.pba_pbr_create_room(text, text[]) from public, anon;
grant execute on function public.pba_pbr_create_room(text, text[]) to authenticated;

-- room.sids is now part of the state payload.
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
      'sids', coalesce(v_room.sids, '{}'::text[]),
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

-- Stand attack: server-authoritative charge, cooldown and target selection.
-- A slowed runner cannot answer or arm Golden Spin for 2.5 s, and clients
-- freeze their displayed distance while slow_until is in the future.
create or replace function pba_pbr.stand_attack()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_me pba_pbr.seats%rowtype;
  v_mykm numeric;
  v_target pba_pbr.runners%rowtype;
  v_now timestamptz := clock_timestamp();
begin
  perform pba_pbr.enforce_rate('stand', 8, interval '1 minute');
  if v_room is null then perform pba_pbr.boom('not_in_room'); end if;
  select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
  if v_race_id is null then perform pba_pbr.boom('race_locked'); end if;
  select * into v_me from pba_pbr.seats where room_id = v_room and user_id = v_uid;
  if not found then perform pba_pbr.boom('not_in_room'); end if;

  if v_me.stand_left < 3 and v_me.stand_recharge_at is not null and v_now >= v_me.stand_recharge_at then
    update pba_pbr.seats
       set stand_left = least(3, stand_left + 1),
           stand_recharge_at = case when least(3, stand_left + 1) < 3 then v_now + interval '25 seconds' else null end
     where id = v_me.id;
    select * into v_me from pba_pbr.seats where id = v_me.id;
  end if;
  if v_me.stand_left <= 0 then perform pba_pbr.boom('stand_empty'); end if;
  if v_me.stand_ready_at is not null and v_now < v_me.stand_ready_at then perform pba_pbr.boom('stand_cooldown'); end if;

  select scored_km into v_mykm from pba_pbr.runners where race_id = v_race_id and user_id = v_uid;
  if v_mykm is null then perform pba_pbr.boom('race_locked'); end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid and slow_until > v_now) then
    perform pba_pbr.boom('stand_slowed');
  end if;

  select * into v_target from pba_pbr.runners
   where race_id = v_race_id and user_id <> v_uid and status = 'racing'
     and scored_km > v_mykm and scored_km <= v_mykm + 25
   order by random() limit 1;
  if not found then perform pba_pbr.boom('no_target'); end if;

  update pba_pbr.seats
     set stand_left = stand_left - 1,
         stand_ready_at = v_now + interval '6 seconds',
         stand_recharge_at = case when stand_left - 1 = 0 then v_now + interval '25 seconds' else stand_recharge_at end
   where id = v_me.id;
  update pba_pbr.runners set slow_until = v_now + interval '2.5 seconds' where id = v_target.id;

  if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null then
    begin
      perform realtime.send(
        payload => jsonb_build_object('target', v_target.user_id::text, 'at', v_now::text),
        event => 'stand',
        topic => 'pbr:' || v_room::text,
        private => true
      );
    exception when others then raise warning 'pbr stand broadcast skipped: %', sqlerrm;
    end;
  end if;
  return pba_pbr.read_state();
end;
$$;

create or replace function public.pba_pbr_stand_attack()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.stand_attack(); end; $$;
revoke all on function public.pba_pbr_stand_attack() from public, anon;
grant execute on function public.pba_pbr_stand_attack() to authenticated;

-- Slowed runners cannot answer or arm Golden Spin. Guards wrap the existing
-- authoritative functions; the scoring logic itself is unchanged.
create or replace function pba_pbr.submit_answer_guarded(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security definer set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
begin
  if v_room is not null then
    select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
    if v_race_id is not null and exists (
      select 1 from pba_pbr.runners
       where race_id = v_race_id and user_id = v_uid and slow_until > clock_timestamp()
    ) then perform pba_pbr.boom('stand_slowed'); end if;
  end if;
  return pba_pbr.submit_answer(p_ord, p_choice, p_idem, p_arm);
end;
$$;

create or replace function pba_pbr.arm_golden_guarded()
returns jsonb language plpgsql security definer set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
begin
  if v_room is not null then
    select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
    if v_race_id is not null and exists (
      select 1 from pba_pbr.runners
       where race_id = v_race_id and user_id = v_uid and slow_until > clock_timestamp()
    ) then perform pba_pbr.boom('stand_slowed'); end if;
  end if;
  return pba_pbr.arm_golden();
end;
$$;

create or replace function public.pba_pbr_submit(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.submit_answer_guarded(p_ord, p_choice, p_idem, p_arm); end; $$;

create or replace function public.pba_pbr_arm()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.arm_golden_guarded(); end; $$;
