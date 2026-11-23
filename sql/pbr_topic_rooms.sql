-- v7.11.0: online rooms can be created by scientist topic (2-10 topics).
-- Run once in Supabase Dashboard SQL Editor. Additive only; existing rooms untouched.
-- Requires v7.6.0 + v7.8.0 + v7.8.1 + v7.9.0 to have been applied.

alter table pba_pbr.rooms add column if not exists topics text[];

-- New room creation path: host picks 2-10 topics; sids is the unique scientist
-- list derived from those topics, topics drives the uploaded question bank.
create or replace function pba_pbr.create_topic_room(p_route text, p_sids text[], p_topics text[])
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
begin
  if p_sids is null or cardinality(p_sids) < 1 or cardinality(p_sids) > 10
     or exists (select 1 from unnest(p_sids) s where s is null or s !~ '^[A-Za-z0-9]+$')
     or (select count(distinct s) from unnest(p_sids) s) <> cardinality(p_sids) then
    perform pba_pbr.boom('bad_sids');
  end if;
  if p_topics is null or cardinality(p_topics) < 2 or cardinality(p_topics) > 10
     or exists (select 1 from unnest(p_topics) t where t is null or t !~ '^[A-Za-z0-9]+-[0-9]+$')
     or (select count(distinct t) from unnest(p_topics) t) <> cardinality(p_topics) then
    perform pba_pbr.boom('bad_topics');
  end if;
  if exists (
    select 1 from unnest(p_topics) t
     where split_part(t, '-', 1) not in (select unnest(p_sids))
  ) or exists (
    select 1 from unnest(p_sids) s
     where not exists (
       select 1 from unnest(p_topics) t where split_part(t, '-', 1) = s
     )
  ) then
    perform pba_pbr.boom('bad_topics');
  end if;
  perform pba_pbr.create_room(p_route);
  select id into v_room from pba_pbr.rooms
   where host_id = v_uid and status = 'lobby'
   order by created_at desc limit 1;
  update pba_pbr.rooms set sids = p_sids, topics = p_topics where id = v_room;
  return pba_pbr.state_json(v_room, v_uid);
end;
$$;

create or replace function public.pba_pbr_create_topic_room(p_route text, p_sids text[], p_topics text[])
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.create_topic_room(p_route, p_sids, p_topics); end; $$;
revoke all on function public.pba_pbr_create_topic_room(text, text[], text[]) from public, anon;
grant execute on function public.pba_pbr_create_topic_room(text, text[], text[]) to authenticated;

-- state_json: expose room.topics so every client reconstructs the same bank.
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
      'topics', coalesce(v_room.topics, '{}'::text[]),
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
