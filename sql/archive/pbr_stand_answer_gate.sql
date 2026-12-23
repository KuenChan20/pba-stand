-- v7.9.0: Stand Attack is armed first and fires on the next CORRECT answer.
-- Requires v7.6.0 + v7.8.0 + v7.8.1 to have been applied. Run once in Supabase.

alter table pba_pbr.runners add column if not exists stand_pending boolean not null default false;

-- state_json: expose stand_pending and the authoritative stand charge.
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
      'stand_left', coalesce((select s.stand_left from pba_pbr.seats s where s.room_id = v_room.id and s.user_id = v_uid), 0),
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

-- Arm Stand Attack: spend one charge now; the server resolves the target
-- and slow effect later, only after a correct answer.
create or replace function pba_pbr.arm_stand()
returns jsonb
language plpgsql security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_me pba_pbr.seats%rowtype;
  v_mykm numeric;
  v_now timestamptz := clock_timestamp();
begin
  perform pba_pbr.enforce_rate('stand', 8, interval '1 minute');
  if v_room is null then perform pba_pbr.boom('not_in_room'); end if;
  select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
  if v_race_id is null then perform pba_pbr.boom('race_locked'); end if;
  select * into v_me from pba_pbr.seats where room_id = v_room and user_id = v_uid;
  if not found then perform pba_pbr.boom('not_in_room'); end if;
  if v_me.stand_left <= 0 then perform pba_pbr.boom('stand_empty'); end if;
  if v_me.stand_ready_at is not null and v_now < v_me.stand_ready_at then perform pba_pbr.boom('stand_cooldown'); end if;
  select scored_km into v_mykm from pba_pbr.runners where race_id = v_race_id and user_id = v_uid;
  if v_mykm is null then perform pba_pbr.boom('race_locked'); end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid and slow_until > v_now) then
    perform pba_pbr.boom('stand_slowed');
  end if;
  if not exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id <> v_uid and status = 'racing'
                and scored_km > v_mykm and scored_km <= v_mykm + 25) then
    perform pba_pbr.boom('no_target');
  end if;

  update pba_pbr.seats
     set stand_left = stand_left - 1, stand_ready_at = v_now + interval '6 seconds'
   where id = v_me.id;
  update pba_pbr.runners set stand_pending = true
   where race_id = v_race_id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function public.pba_pbr_arm_stand()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.arm_stand(); end; $$;
revoke all on function public.pba_pbr_arm_stand() from public, anon;
grant execute on function public.pba_pbr_arm_stand() to authenticated;

-- Correct answer: fire the pending Stand Attack and recharge both skills.
-- Wrong answer: refund what was spent, clear pending, grant nothing.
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
         where race_id = v_race_id and user_id <> v_uid and status = 'racing'
           and scored_km > v_mykm and scored_km <= v_mykm + 25
         order by random() limit 1;
        if found then
          update pba_pbr.runners set slow_until = v_now + interval '2.5 seconds' where id = v_target.id;
          if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null then
            begin
              perform realtime.send(
                payload => jsonb_build_object('target', v_target.user_id::text, 'at', v_now::text),
                event => 'stand', topic => 'pbr:' || v_room::text, private => true
              );
            exception when others then raise warning 'pbr stand broadcast skipped: %', sqlerrm;
            end;
          end if;
        end if;
      end if;
      update pba_pbr.runners
         set stand_pending = false, golden_left = least(3, golden_left + 1)
       where race_id = v_race_id and user_id = v_uid;
      update pba_pbr.seats
         set stand_left = least(3, stand_left + 1), stand_recharge_at = null
       where room_id = v_room and user_id = v_uid;
      return pba_pbr.publish(v_room, v_uid);
    end if;
    if v_armed or coalesce(p_arm, false) then
      update pba_pbr.runners
         set golden_left = least(3, golden_left + 1)
       where race_id = v_race_id and user_id = v_uid;
    end if;
    if v_stand_pending then
      update pba_pbr.runners set stand_pending = false
       where race_id = v_race_id and user_id = v_uid;
      update pba_pbr.seats set stand_left = least(3, stand_left + 1)
       where room_id = v_room and user_id = v_uid;
    end if;
    return pba_pbr.publish(v_room, v_uid);
  end if;
  return v_res;
end;
$$;

create or replace function public.pba_pbr_submit(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.submit_answer_guarded(p_ord, p_choice, p_idem, p_arm); end; $$;
