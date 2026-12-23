-- v7.15.0: each human runner gets an independent question order and
-- option permutation. The room topic pool (the canon bank both ready
-- humans uploaded) stays shared. Computers in pba_pbr.bots get no deck.
--
-- Teacher: run ONCE in the Supabase SQL Editor as postgres, AFTER
-- sql/pbr_stand_nearest.sql (either order is safe — they replace
-- different functions — but run nearest first). Run only when NO race
-- is in countdown or racing. This file refuses and changes nothing if
-- one is.
--
-- Requires v7.12.0 cooldown and v7.13.0 180s / 130 KM already applied.
-- Do NOT re-run sql/pbr_setup.sql, sql/pbr_bot_fill_upgrade.sql,
-- sql/pbr_bot_fill_rollback.sql, sql/pbr_score_tighten.sql, the full
-- sql/pbr_cooldown_skills.sql, or sql/pbr_online_180s_130km.sql.
--
-- Applied 2026-11-25 on official PBA. Do NOT re-run.
--
-- Changes:
--   pba_pbr.snapshot_items
--     add user_id uuid not null
--     primary key (race_id, ord) -> (race_id, user_id, ord)
--     leftover rows with a null user_id (old shared decks from finished
--     races) are deleted so the key change can succeed. Results UI does
--     not read questions.
--   pba_pbr.shuffle_snapshot(uuid, jsonb)
--     one shuffled deck per pba_pbr.runners.user_id
--   pba_pbr.start_race()
--     v7.13.0 body from sql/pbr_online_180s_130km.sql
--     still ends_at = starts_at + 180 seconds, ready gate, bank agreement,
--     lock_bots. Inserts runners (then lock_bots) BEFORE the shuffle.
--   pba_pbr.submit_answer(integer, integer, uuid, boolean)
--     item lookup is race_id + user_id + ord. Still finishes at
--     official_km >= 130. Scoring, combo, golden, idempotency unchanged.
--   pba_pbr.state_json(uuid, uuid)
--     race.questions is the requesting user's public list
--     (qid, prompt, options, ord). Still no answer_idx.
--     stand_left subquery keeps p_uid (from sql/pbr_state_json_stand_left_p_uid.sql).
--     topics, bots, cooldowns, golden/stand ready fields stay.
--
-- CREATE OR REPLACE keeps existing grants. Signatures are unchanged
-- except snapshot_items' primary key.

-- Refuse while anyone is in countdown or racing, then retarget the deck key.
do $pbr_shuffle_guard$
begin
  if exists (
    select 1 from pba_pbr.races
     where status in ('countdown', 'racing')
  ) then
    raise exception 'pbr_per_player_shuffle: a race is countdown or racing; run when nobody is racing';
  end if;
end
$pbr_shuffle_guard$;

alter table pba_pbr.snapshot_items add column if not exists user_id uuid;

-- Old shared decks have a null user_id. Finished races do not show questions.
delete from pba_pbr.snapshot_items where user_id is null;

do $pbr_shuffle_key$
declare
  v_con text;
begin
  for v_con in
    select conname
      from pg_constraint
     where conrelid = 'pba_pbr.snapshot_items'::regclass
       and contype = 'p'
  loop
    execute format('alter table pba_pbr.snapshot_items drop constraint %I', v_con);
  end loop;
end
$pbr_shuffle_key$;

alter table pba_pbr.snapshot_items alter column user_id set not null;

do $pbr_shuffle_pk$
begin
  if not exists (
    select 1 from pg_constraint
     where conrelid = 'pba_pbr.snapshot_items'::regclass
       and contype = 'p'
  ) then
    alter table pba_pbr.snapshot_items
      add constraint snapshot_items_pkey primary key (race_id, user_id, ord);
  end if;
end
$pbr_shuffle_pk$;


create or replace function pba_pbr.shuffle_snapshot(p_race uuid, p_canon jsonb)
returns text
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_base jsonb[];
  v_qs jsonb[];
  v_item jsonb;
  v_opts jsonb;
  v_perm integer[];
  v_old integer;
  v_new integer;
  i integer;
  j integer;
  n integer;
  u integer;
  tmp jsonb;
  tmpi integer;
  v_ord integer;
  v_public jsonb;
  v_users uuid[];
  v_uid uuid;
begin
  delete from pba_pbr.snapshot_items where race_id = p_race;

  select coalesce(array_agg(elem order by elem->>'qid'), '{}')
    into v_base
    from jsonb_array_elements(p_canon) elem;
  n := coalesce(array_length(v_base, 1), 0);
  if n < 1 then
    perform pba_pbr.boom('bad_bank');
  end if;

  select coalesce(array_agg(r.user_id order by r.seat_no, r.user_id), '{}')
    into v_users
    from pba_pbr.runners r
   where r.race_id = p_race
     and r.user_id is not null;
  if coalesce(array_length(v_users, 1), 0) < 1 then
    perform pba_pbr.boom('bad_phase');
  end if;

  for u in 1..array_length(v_users, 1) loop
    v_uid := v_users[u];
    v_qs := v_base;
    for i in reverse n .. 2 loop
      j := 1 + floor(random() * i)::integer;
      tmp := v_qs[i];
      v_qs[i] := v_qs[j];
      v_qs[j] := tmp;
    end loop;

    v_ord := 0;
    for i in 1..n loop
      v_item := v_qs[i];
      v_perm := array[0, 1, 2, 3];
      for j in reverse 4 .. 2 loop
        tmpi := 1 + floor(random() * j)::integer;
        v_new := v_perm[j];
        v_perm[j] := v_perm[tmpi];
        v_perm[tmpi] := v_new;
      end loop;
      v_opts := jsonb_build_array(
        v_item #>> array['options', v_perm[1]::text],
        v_item #>> array['options', v_perm[2]::text],
        v_item #>> array['options', v_perm[3]::text],
        v_item #>> array['options', v_perm[4]::text]
      );
      v_old := (v_item->>'answer')::integer;
      v_new := 0;
      for j in 1..4 loop
        if v_perm[j] = v_old then
          v_new := j - 1;
        end if;
      end loop;
      insert into pba_pbr.snapshot_items (race_id, user_id, ord, qid, prompt, options, answer_idx)
      values (p_race, v_uid, v_ord, v_item->>'qid', v_item->>'prompt', v_opts, v_new);
      v_ord := v_ord + 1;
    end loop;
  end loop;

  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', user_id,
    'options', options,
    'ord', ord,
    'prompt', prompt,
    'qid', qid
  ) order by user_id, ord), '[]'::jsonb)
  into v_public
  from pba_pbr.snapshot_items
  where race_id = p_race;
  return pba_pbr.sha256_hex(v_public::text);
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
  values (v_room, v_route, 'countdown', v_start, v_start + interval '180 seconds', v_hash, 'pending')
  returning id into v_race;

  insert into pba_pbr.runners (race_id, user_id, seat_no, served_at, event_at, event_seq, status)
  select v_race, s.user_id, s.seat_no, v_start, v_start, 0, 'racing'
    from pba_pbr.seats s
   where s.room_id = v_room;

  perform pba_pbr.lock_bots(v_race, v_room);

  -- Runners exist first so each human gets an independent deck.
  v_snap := pba_pbr.shuffle_snapshot(v_race, v_canon);
  update pba_pbr.races set snapshot_hash = v_snap where id = v_race;

  update pba_pbr.seats set last_seen_at = clock_timestamp() where room_id = v_room;
  update pba_pbr.rooms set status = 'countdown', updated_at = clock_timestamp() where id = v_room;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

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
    v_km := pba_pbr.score_answer(v_run.combo, v_elapsed, v_was_golden);
    v_run.scored_km := v_run.scored_km + v_km;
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
  v_official := pba_pbr.official_km(v_run.scored_km, null, v_race.starts_at, v_race.ends_at, v_now);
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
         event_seq = v_run.event_seq
   where race_id = v_race.id and user_id = v_uid;

  perform pba_pbr.tick(v_room, v_uid);
  return pba_pbr.publish(v_room, v_uid);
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
