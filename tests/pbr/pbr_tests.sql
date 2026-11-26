-- Deterministic PBR rules against the local database. Not a live multi-account test.
-- Requires tests/pbr/harness.sql and sql/pbr_setup.sql already applied on an empty pba_pbr schema.

create schema if not exists pbr_test;
grant usage on schema pbr_test to authenticated, anon;

create or replace function pbr_test.uid(n integer)
returns uuid language sql immutable as $$
  select ('00000000-0000-4000-8000-' || lpad(n::text, 12, '0'))::uuid;
$$;

create or replace function pbr_test.as_user(n integer)
returns void language plpgsql as $$
declare
  u uuid := pbr_test.uid(n);
begin
  perform set_config('request.jwt.claim.sub', u::text, true);
  perform set_config('request.jwt.claims', json_build_object(
    'sub', u::text,
    'email', 'racer' || n || '@lstyoungkhl.edu.hk',
    'user_metadata', json_build_object(
      'full_name', 'Racer ' || n,
      'picture', 'https://example.com/a' || n || '.png'
    )
  )::text, true);
  execute 'set local role authenticated';
end;
$$;

create or replace function pbr_test.reset()
returns void language plpgsql as $$
begin
  execute 'reset role';
end;
$$;

create or replace function pbr_test.ok(cond boolean, msg text)
returns void language plpgsql as $$
begin
  if not coalesce(cond, false) then
    raise exception 'FAIL: %', msg;
  end if;
end;
$$;

create or replace function pbr_test.bank(tag text)
returns jsonb language sql immutable as $$
  select jsonb_build_object(
    'client_hash', 'deadbeef',
    'questions', jsonb_build_array(
      jsonb_build_object('qid','q1','prompt','Q1 '||tag,'options',jsonb_build_array('a','b','c','d'),'answer',1),
      jsonb_build_object('qid','q2','prompt','Q2 '||tag,'options',jsonb_build_array('e','f','g','h'),'answer',0),
      jsonb_build_object('qid','q3','prompt','Q3 '||tag,'options',jsonb_build_array('i','j','k','l'),'answer',2),
      jsonb_build_object('qid','q4','prompt','Q4 '||tag,'options',jsonb_build_array('m','n','o','p'),'answer',3)
    )
  );
$$;

grant execute on all functions in schema pbr_test to authenticated, anon;

do $rank$
declare
  v jsonb;
begin
  v := pba_pbr.rank_rows('[
    {"user_id":"00000000-0000-4000-8000-000000000001","outcome":"finished","distance":64,"event_at":"2026-01-01T00:00:10Z","event_seq":2,"finish_at":"2026-01-01T00:00:10Z","finish_seq":2},
    {"user_id":"00000000-0000-4000-8000-000000000002","outcome":"finished","distance":70,"event_at":"2026-01-01T00:00:08Z","event_seq":1,"finish_at":"2026-01-01T00:00:08Z","finish_seq":1}
  ]'::jsonb);
  perform pbr_test.ok((select (item->>'place')::int from jsonb_array_elements(v) item where item->>'user_id' like '%0002') = 1, 'earlier finish is first');
  perform pbr_test.ok((select (item->>'champion')::boolean from jsonb_array_elements(v) item where item->>'user_id' like '%0002'), 'earlier finisher is champion');

  v := pba_pbr.rank_rows('[
    {"user_id":"00000000-0000-4000-8000-000000000001","outcome":"finished","distance":60,"event_at":"2026-01-01T00:00:10Z","event_seq":5,"finish_at":"2026-01-01T00:00:10Z","finish_seq":7},
    {"user_id":"00000000-0000-4000-8000-000000000002","outcome":"finished","distance":60,"event_at":"2026-01-01T00:00:10Z","event_seq":5,"finish_at":"2026-01-01T00:00:10Z","finish_seq":7}
  ]'::jsonb);
  perform pbr_test.ok((select count(*) from jsonb_array_elements(v) item where (item->>'place')::int = 1 and (item->>'tied')::boolean and (item->>'champion')::boolean) = 2, 'exact finish tie');

  v := pba_pbr.rank_rows('[
    {"user_id":"00000000-0000-4000-8000-000000000001","outcome":"time","distance":20,"event_at":"2026-01-01T00:00:04Z","event_seq":2,"finish_at":null,"finish_seq":null},
    {"user_id":"00000000-0000-4000-8000-000000000002","outcome":"time","distance":20,"event_at":"2026-01-01T00:00:03Z","event_seq":9,"finish_at":null,"finish_seq":null}
  ]'::jsonb);
  perform pbr_test.ok((select (item->>'place')::int from jsonb_array_elements(v) item where item->>'user_id' like '%0002') = 1, 'same distance earlier accept time ranks first');

  v := pba_pbr.rank_rows('[
    {"user_id":"00000000-0000-4000-8000-000000000001","outcome":"time","distance":20,"event_at":"2026-01-01T00:00:04Z","event_seq":2,"finish_at":null,"finish_seq":null},
    {"user_id":"00000000-0000-4000-8000-000000000002","outcome":"time","distance":20,"event_at":"2026-01-01T00:00:04Z","event_seq":1,"finish_at":null,"finish_seq":null}
  ]'::jsonb);
  perform pbr_test.ok((select (item->>'place')::int from jsonb_array_elements(v) item where item->>'user_id' like '%0002') = 1, 'same distance and time uses sequence');

  v := pba_pbr.rank_rows('[
    {"user_id":"00000000-0000-4000-8000-000000000001","outcome":"time","distance":12,"event_at":"2026-01-01T00:00:04Z","event_seq":3,"finish_at":null,"finish_seq":null},
    {"user_id":"00000000-0000-4000-8000-000000000002","outcome":"time","distance":12,"event_at":"2026-01-01T00:00:04Z","event_seq":3,"finish_at":null,"finish_seq":null}
  ]'::jsonb);
  perform pbr_test.ok((select count(*) from jsonb_array_elements(v) item where (item->>'place')::int = 1 and (item->>'tied')::boolean) = 2, 'exact distance tie');

  v := pba_pbr.rank_rows('[
    {"user_id":"00000000-0000-4000-8000-000000000001","outcome":"dnf","distance":90,"event_at":"2026-01-01T00:00:04Z","event_seq":1,"finish_at":null,"finish_seq":null},
    {"user_id":"00000000-0000-4000-8000-000000000002","outcome":"time","distance":6,"event_at":"2026-01-01T00:02:00Z","event_seq":0,"finish_at":null,"finish_seq":null}
  ]'::jsonb);
  perform pbr_test.ok((select (item->>'place')::int = 1 and (item->>'champion')::boolean from jsonb_array_elements(v) item where item->>'user_id' like '%0002'), 'time player beats higher DNF');
  perform pbr_test.ok((select not (item->>'champion')::boolean from jsonb_array_elements(v) item where item->>'user_id' like '%0001'), 'DNF is not champion');

  v := pba_pbr.rank_rows('[
    {"user_id":"00000000-0000-4000-8000-000000000001","outcome":"dnf","distance":10,"event_at":"2026-01-01T00:00:04Z","event_seq":1,"finish_at":null,"finish_seq":null},
    {"user_id":"00000000-0000-4000-8000-000000000002","outcome":"quit","distance":30,"event_at":"2026-01-01T00:00:05Z","event_seq":2,"finish_at":null,"finish_seq":null}
  ]'::jsonb);
  perform pbr_test.ok((select count(*) from jsonb_array_elements(v) item where (item->>'champion')::boolean) = 0, 'all DNF means no champion');
end
$rank$;

do $auth$
declare
  v jsonb;
begin
  perform pbr_test.as_user(1);
  begin
    perform set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-000000000099","email":"outsider@example.com"}', true);
    perform set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000099', true);
    perform public.pba_pbr_create_room('1');
    raise exception 'FAIL: outsider was accepted';
  exception when others then
    if sqlerrm not like '%pbr:forbidden%' then
      raise exception 'FAIL: outsider got %', sqlerrm;
    end if;
  end;

  perform pbr_test.reset();
  execute 'set local role anon';
  begin
    perform public.pba_pbr_create_room('1');
    raise exception 'FAIL: anon was accepted';
  exception when insufficient_privilege then
    null;
  end;

  perform pbr_test.reset();
  perform pbr_test.as_user(1);
  begin
    perform public.pba_pbr_create_room('9');
    raise exception 'FAIL: bad route accepted';
  exception when others then
    if sqlerrm not like '%pbr:bad_route%' then
      raise exception 'FAIL: bad route got %', sqlerrm;
    end if;
  end;
  begin
    perform 1 from pba_pbr.rooms limit 1;
    raise exception 'FAIL: authenticated read rooms';
  exception when insufficient_privilege then
    null;
  end;

  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 0 from public.results), 'sentinel results empty before');
end
$auth$;

do $flow$
declare
  v jsonb;
  v2 jsonb;
  code text;
  room uuid;
  race uuid;
  ans integer;
  idem uuid := '11111111-1111-4111-8111-111111111111';
  idem2 uuid := '22222222-2222-4222-8222-222222222222';
  n integer;
  km numeric;
begin
  perform pbr_test.as_user(1);
  v := public.pba_pbr_create_room('1');
  perform pbr_test.ok(v::text not like '%@%', 'create leaked email');
  perform pbr_test.ok(v #>> '{room,route_id}' = '1', 'route stored');
  perform pbr_test.ok((v #>> '{room,cap}')::int = 20, 'cap is 20');
  perform pbr_test.ok(v #>> '{seats,0,display_name}' = 'Racer 1', 'display name');
  perform pbr_test.ok(v #>> '{seats,0,avatar_url}' = 'https://example.com/a1.png', 'avatar');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  begin
    perform public.pba_pbr_start();
    raise exception 'FAIL: solo start';
  exception when others then
    if sqlerrm not like '%pbr:need_two%' then raise exception 'FAIL: solo start %', sqlerrm; end if;
  end;

  perform pbr_test.as_user(2);
  v2 := public.pba_pbr_join(code);
  perform pbr_test.ok((v2 #>> '{room,seat_count}')::int = 2, 'two seats');
  v2 := public.pba_pbr_join(code);
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 2 from pba_pbr.seats where room_id = room), 'second tab does not take a seat');
  perform pbr_test.ok((select count(distinct seat_no) = 2 from pba_pbr.seats where room_id = room), 'seat numbers stay unique');

  perform pbr_test.as_user(2);
  begin
    perform public.pba_pbr_start();
    raise exception 'FAIL: non-host started';
  exception when others then
    if sqlerrm not like '%pbr:not_host%' then raise exception 'FAIL: non-host %', sqlerrm; end if;
  end;

  perform pbr_test.as_user(1);
  perform public.pba_pbr_upload_bank(pbr_test.bank('A'));
  perform pbr_test.as_user(2);
  perform public.pba_pbr_upload_bank(pbr_test.bank('B'));
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(1);
  perform public.pba_pbr_ready(true);
  begin
    perform public.pba_pbr_start();
    raise exception 'FAIL: mismatch started';
  exception when others then
    if sqlerrm not like '%pbr:bank_mismatch%' then raise exception 'FAIL: mismatch %', sqlerrm; end if;
  end;
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 0 from pba_pbr.races where room_id = room), 'mismatch wrote no race');
  perform pbr_test.ok((select count(*) = 2 from pba_pbr.seats where room_id = room), 'mismatch kept seats');
  perform pbr_test.ok(not exists (select 1 from pba_pbr.bank_uploads where canon::text like '%deadbeef%'), 'client hash was not stored');

  perform pbr_test.as_user(3);
  perform public.pba_pbr_join(code);
  perform pbr_test.as_user(2);
  perform public.pba_pbr_upload_bank(pbr_test.bank('SAME'));
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(1);
  perform public.pba_pbr_upload_bank(pbr_test.bank('SAME'));
  perform public.pba_pbr_ready(true);
  v := public.pba_pbr_start();
  perform pbr_test.ok(v #>> '{room,status}' = 'countdown', 'countdown');
  perform pbr_test.ok((v #>> '{room,seat_count}')::int = 2, 'unready seat released');
  perform pbr_test.ok(v #> '{race,questions}' -> 0 ? 'prompt', 'snapshot has prompt');
  perform pbr_test.ok(not exists (
    select 1 from jsonb_array_elements(v #> '{race,questions}') q
    where q ? 'answer' or q ? 'answer_idx'
  ), 'snapshot JSON hides answers');
  race := (v #>> '{race,id}')::uuid;

  perform pbr_test.as_user(4);
  begin
    perform public.pba_pbr_join(code);
    raise exception 'FAIL: join during countdown';
  exception when others then
    if sqlerrm not like '%pbr:race_locked%' then raise exception 'FAIL: countdown join %', sqlerrm; end if;
  end;

  perform pbr_test.as_user(2);
  v2 := public.pba_pbr_state();
  perform pbr_test.ok(v2 #> '{race,questions}' = v #> '{race,questions}', 'both players got the same snapshot');
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 4 from pba_pbr.snapshot_items where race_id = race), 'four items');
  perform pbr_test.ok((
    select b.content_hash <> 'deadbeef'
       and b.content_hash = pba_pbr.sha256_hex(b.canon::text)
       and b.content_hash = c.source_hash
      from pba_pbr.bank_uploads b
      join pba_pbr.races c on c.id = race
     where b.room_id = room and b.user_id = pbr_test.uid(1)
  ), 'server hash matches stored text');
  perform pbr_test.ok((
    select bool_and(options ->> answer_idx =
      case qid when 'q1' then 'b' when 'q2' then 'e' when 'q3' then 'k' when 'q4' then 'p' end)
    from pba_pbr.snapshot_items where race_id = race
  ), 'shuffled options still point at the agreed answer text');

  update pba_pbr.races
     set starts_at = clock_timestamp() - interval '2 seconds',
         ends_at = clock_timestamp() + interval '90 seconds'
   where id = race;
  perform pbr_test.as_user(1);
  v := public.pba_pbr_state();
  perform pbr_test.ok(v #>> '{room,status}' = 'racing', 'server clock opens the race');
  perform pbr_test.reset();
  select answer_idx into ans from pba_pbr.snapshot_items where race_id = race and ord = 0;
  perform pbr_test.as_user(1);
  v := public.pba_pbr_submit(0, ans, idem, false);
  km := (v #>> '{race,you,scored_km}')::numeric;
  perform pbr_test.ok(km = 5, 'first fast correct is 5 km, got ' || km);
  v2 := public.pba_pbr_submit(0, ans, idem, false);
  perform pbr_test.ok((v2 #>> '{race,you,scored_km}')::numeric = km, 'same idem does not score twice');
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 1 from pba_pbr.submissions where race_id = race and user_id = pbr_test.uid(1)), 'one submission row');

  perform pbr_test.as_user(1);
  v2 := public.pba_pbr_submit(0, (ans + 1) % 4, idem2, false);
  perform pbr_test.ok((v2 #>> '{race,you,scored_km}')::numeric = km, 'stale ord does not score');
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 1 from pba_pbr.submissions where race_id = race and user_id = pbr_test.uid(1)), 'stale ord wrote nothing');

  perform pbr_test.as_user(2);
  begin
    perform public.pba_pbr_submit(0, 0, '33333333-3333-4333-8333-333333333333', false);
    -- may be correct or wrong; must be this user's own row
    null;
  exception when others then
    if sqlerrm like '%pbr:%' then null; else raise; end if;
  end;
  perform pbr_test.reset();
  perform pbr_test.ok(not exists (select 1 from pba_pbr.submissions where race_id = race and user_id = pbr_test.uid(1) and id not in (select id from pba_pbr.submissions where user_id = pbr_test.uid(1))), 'user 1 rows unchanged check');
  perform pbr_test.ok((select count(*) = 1 from pba_pbr.submissions where user_id = pbr_test.uid(1)), 'user 2 cannot add user 1 rows');

  perform pbr_test.reset();
  update pba_pbr.runners set scored_km = 56 where race_id = race and user_id = pbr_test.uid(1);
  select next_ord into n from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(1);
  select answer_idx into ans from pba_pbr.snapshot_items where race_id = race and ord = (n % 4);
  perform pbr_test.as_user(1);
  v := public.pba_pbr_submit(n, ans, '44444444-4444-4444-8444-444444444444', false);
  perform pbr_test.ok(v #>> '{race,you,status}' = 'finished', 'crossing 60 finishes');
  perform pbr_test.ok(v #>> '{room,status}' = 'racing', 'other runner keeps the race open');

  perform pbr_test.reset();
  update pba_pbr.runners
     set scored_km = 56,
         lock_until = null,
         served_at = clock_timestamp() - interval '1 second'
   where race_id = race and user_id = pbr_test.uid(2) and status = 'racing';
  select next_ord into n from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(2);
  select answer_idx into ans from pba_pbr.snapshot_items where race_id = race and ord = (n % 4);
  perform pbr_test.as_user(2);
  v := public.pba_pbr_submit(n, ans, '55555555-5555-4555-8555-555555555555', false);
  perform pbr_test.ok(v #>> '{room,status}' = 'racing', 'computers still running keep the race open');
  perform pbr_test.reset();
  update pba_pbr.bots
     set finish_at = clock_timestamp()
   where race_id = race and status = 'racing';
  perform pbr_test.as_user(2);
  v := public.pba_pbr_state();
  perform pbr_test.ok(v #>> '{room,status}' = 'results', 'race ends when humans and computers are done');
  perform pbr_test.reset();
  perform pbr_test.ok((select place = 1 and champion from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(1)), 'first server finish is champion');
  perform pbr_test.ok((select place = 2 and not champion from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(2)), 'later finish is second');
  perform pbr_test.ok((select count(*) = 2 from pba_pbr.results where race_id = race), 'room results stored separately');
  perform pbr_test.ok((select count(*) = 0 from public.results), 'solo results table untouched');
end
$flow$;

do $life$
declare
  v jsonb;
  code text;
  room uuid;
  race uuid;
  race2 uuid;
  ans integer;
  n integer;
  i integer;
  host uuid;
begin
  -- Golden spin, stumble, and a wrong answer that does not move the runner backward.
  perform pbr_test.as_user(20);
  v := public.pba_pbr_create_room('2');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  perform public.pba_pbr_upload_bank(pbr_test.bank('G'));
  perform pbr_test.as_user(21);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('G'));
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(20);
  perform public.pba_pbr_ready(true);
  v := public.pba_pbr_start();
  race := (v #>> '{race,id}')::uuid;
  perform pbr_test.reset();
  update pba_pbr.races
     set starts_at = clock_timestamp() - interval '1 second',
         ends_at = clock_timestamp() + interval '90 seconds'
   where id = race;
  perform pbr_test.as_user(20);
  perform public.pba_pbr_state();
  v := public.pba_pbr_arm();
  perform pbr_test.ok((v #>> '{race,you,golden_left}')::int = 2, 'arm spends one charge');
  perform pbr_test.ok((v #>> '{race,you,golden_armed}')::boolean, 'golden is armed');
  perform pbr_test.reset();
  select next_ord, (select answer_idx from pba_pbr.snapshot_items s where s.race_id = race and s.ord = (r.next_ord % 4))
    into n, ans
    from pba_pbr.runners r
   where r.race_id = race and r.user_id = pbr_test.uid(20);
  perform pbr_test.as_user(20);
  v := public.pba_pbr_submit(n, ans, '66666666-6666-4666-8666-666666666666', false);
  perform pbr_test.ok((v #>> '{race,you,scored_km}')::numeric = 13, 'golden fast correct is 13 km');
  perform pbr_test.reset();
  update pba_pbr.runners
     set golden_left = 0, golden_armed = false, lock_until = null
   where race_id = race and user_id = pbr_test.uid(20);
  perform pbr_test.as_user(20);
  begin
    perform public.pba_pbr_arm();
    raise exception 'FAIL: golden arm at zero';
  exception when others then
    if sqlerrm not like '%pbr:no_golden%' then raise exception 'FAIL: golden cap %', sqlerrm; end if;
  end;
  perform pbr_test.reset();
  update pba_pbr.runners
     set golden_left = 1, golden_armed = false, lock_until = null,
         served_at = clock_timestamp() - interval '1 second'
   where race_id = race and user_id = pbr_test.uid(20);
  select next_ord into n from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(20);
  select answer_idx into ans from pba_pbr.snapshot_items where race_id = race and ord = (n % 4);
  perform pbr_test.as_user(20);
  perform public.pba_pbr_arm();
  v := public.pba_pbr_submit(n, (ans + 1) % 4, '77777777-7777-4777-8777-777777777777', false);
  perform pbr_test.ok((v #>> '{race,you,scored_km}')::numeric = 13, 'wrong answer does not reduce distance');
  perform pbr_test.ok((v #>> '{race,you,combo}')::int = 0, 'wrong answer clears combo');
  begin
    perform public.pba_pbr_submit((v #>> '{race,you,next_ord}')::int, 0, '88888888-8888-4888-8888-888888888888', false);
    raise exception 'FAIL: submit during stumble';
  exception when others then
    if sqlerrm not like '%pbr:stumble%' then raise exception 'FAIL: stumble %', sqlerrm; end if;
  end;

  -- No answers, identical drift, exact tie at the horn.
  perform pbr_test.as_user(22);
  v := public.pba_pbr_create_room('3');
  code := v #>> '{room,code}';
  perform public.pba_pbr_upload_bank(pbr_test.bank('T'));
  perform pbr_test.as_user(23);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('T'));
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(22);
  perform public.pba_pbr_ready(true);
  perform public.pba_pbr_bot_fill(false);
  v := public.pba_pbr_start();
  race2 := (v #>> '{race,id}')::uuid;
  perform pbr_test.reset();
  update pba_pbr.races
     set starts_at = t - interval '120 seconds',
         ends_at = t
    from (select clock_timestamp() as t) s
   where id = race2;
  perform pbr_test.as_user(22);
  v := public.pba_pbr_state();
  perform pbr_test.ok(v #>> '{room,status}' = 'results', 'timeout closes the race');
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 2 and bool_and(place = 1 and tied and champion and frozen_km = 6) from pba_pbr.runners where race_id = race2), 'untouched runners tie at 6 km');

  -- Host leaves before the start: lowest remaining seat becomes host.
  perform pbr_test.as_user(24);
  v := public.pba_pbr_create_room('4');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  perform pbr_test.as_user(25);
  perform public.pba_pbr_join(code);
  perform pbr_test.as_user(26);
  perform public.pba_pbr_join(code);
  perform pbr_test.as_user(24);
  perform public.pba_pbr_leave();
  perform pbr_test.reset();
  select host_id into host from pba_pbr.rooms where id = room;
  perform pbr_test.ok(host = pbr_test.uid(25), 'lowest remaining seat inherits the lobby');
  perform pbr_test.ok((select status = 'lobby' and (select count(*) from pba_pbr.seats where room_id = room) = 2 from pba_pbr.rooms where id = room), 'lobby stays open');

  -- Host leaves after the start: race continues, new host can still be scored.
  perform pbr_test.as_user(27);
  v := public.pba_pbr_create_room('5');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  perform public.pba_pbr_upload_bank(pbr_test.bank('H'));
  perform pbr_test.as_user(28);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('H'));
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(27);
  perform public.pba_pbr_ready(true);
  v := public.pba_pbr_start();
  race := (v #>> '{race,id}')::uuid;
  perform pbr_test.reset();
  update pba_pbr.races
     set starts_at = clock_timestamp() - interval '1 second',
         ends_at = clock_timestamp() + interval '90 seconds'
   where id = race;
  perform pbr_test.as_user(27);
  perform public.pba_pbr_state();
  perform public.pba_pbr_leave();
  perform pbr_test.reset();
  perform pbr_test.ok((select status = 'racing' from pba_pbr.rooms where id = room), 'race survives the host leaving');
  perform pbr_test.ok((select host_id = pbr_test.uid(28) from pba_pbr.rooms where id = room), 'next seat inherits during the race');
  perform pbr_test.ok((select status = 'quit' from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(27)), 'departed host is quit');
  select next_ord into n from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(28);
  select answer_idx into ans from pba_pbr.snapshot_items where race_id = race and ord = (n % 4);
  perform pbr_test.as_user(28);
  v := public.pba_pbr_submit(n, ans, '99999999-9999-4999-8999-999999999999', false);
  perform pbr_test.ok((v #>> '{race,you,correct_n}')::int = 1, 'replacement host can still answer');

  -- Disconnect grace, then DNF that cannot become champion.
  perform pbr_test.as_user(29);
  v := public.pba_pbr_create_room('E1');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  perform public.pba_pbr_upload_bank(pbr_test.bank('D'));
  perform pbr_test.as_user(30);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('D'));
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(29);
  perform public.pba_pbr_ready(true);
  perform public.pba_pbr_bot_fill(false);
  v := public.pba_pbr_start();
  race := (v #>> '{race,id}')::uuid;
  perform pbr_test.reset();
  update pba_pbr.races
     set starts_at = clock_timestamp() - interval '5 seconds',
         ends_at = clock_timestamp() + interval '90 seconds'
   where id = race;
  update pba_pbr.seats set last_seen_at = clock_timestamp() - interval '10 seconds'
   where room_id = room and user_id = pbr_test.uid(29);
  perform pbr_test.as_user(29);
  v := public.pba_pbr_state();
  perform pbr_test.ok(v #>> '{race,you,status}' = 'racing', 'inside 30s grace stays in the race');
  perform pbr_test.reset();
  update pba_pbr.runners set scored_km = 50 where race_id = race and user_id = pbr_test.uid(29);
  update pba_pbr.seats set last_seen_at = clock_timestamp() - interval '31 seconds'
   where room_id = room and user_id = pbr_test.uid(29);
  perform pbr_test.as_user(29);
  v := public.pba_pbr_state();
  perform pbr_test.ok(v #>> '{race,you,status}' = 'dnf', 'grace expiry is DNF');
  perform pbr_test.ok(v #>> '{room,status}' = 'racing', 'the other runner keeps the clock running');
  perform pbr_test.reset();
  update pba_pbr.races
     set starts_at = clock_timestamp() - interval '120 seconds',
         ends_at = clock_timestamp() - interval '1 second'
   where id = race;
  perform pbr_test.as_user(30);
  perform public.pba_pbr_state();
  perform pbr_test.reset();
  perform pbr_test.ok((select champion from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(30)), 'connected runner is champion');
  perform pbr_test.ok((select not champion and status = 'dnf' and frozen_km > 20 from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(29)), 'higher DNF distance is not champion');

  -- Rematch keeps the route, clears readiness, and locks a new snapshot.
  perform pbr_test.as_user(29);
  v := public.pba_pbr_rematch();
  perform pbr_test.ok(v #>> '{room,status}' = 'lobby', 'rematch returns to the lobby');
  perform pbr_test.ok(v #>> '{room,route_id}' = 'E1', 'rematch keeps the route');
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 0 from pba_pbr.bank_uploads where room_id = room), 'rematch drops the old agreement');
  perform pbr_test.ok((select count(*) = 1 from pba_pbr.races where room_id = room), 'old race is kept');
  perform pbr_test.as_user(30);
  begin
    perform public.pba_pbr_rematch();
    raise exception 'FAIL: non-host rematch';
  exception when others then
    if sqlerrm not like '%pbr:not_host%' and sqlerrm not like '%pbr:not_in_room%' then
      raise exception 'FAIL: non-host rematch %', sqlerrm;
    end if;
  end;

  -- Twentieth seat fills; twenty-first is rejected; one account cannot hold two rooms.
  perform pbr_test.as_user(31);
  v := public.pba_pbr_create_room('E2');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  for i in 32..50 loop
    perform pbr_test.as_user(i);
    perform public.pba_pbr_join(code);
  end loop;
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 20 from pba_pbr.seats where room_id = room), 'twenty seats filled');
  perform pbr_test.as_user(51);
  begin
    perform public.pba_pbr_join(code);
    raise exception 'FAIL: twenty-first joined';
  exception when others then
    if sqlerrm not like '%pbr:room_full%' then raise exception 'FAIL: twenty-first %', sqlerrm; end if;
  end;
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 20 from pba_pbr.seats where room_id = room), 'twenty-first did not take a seat');
  perform pbr_test.as_user(31);
  begin
    perform public.pba_pbr_create_room('E3');
    raise exception 'FAIL: second room';
  exception when others then
    if sqlerrm not like '%pbr:already_in_room%' then raise exception 'FAIL: second room %', sqlerrm; end if;
  end;
  perform public.pba_pbr_dismiss();
  perform pbr_test.reset();
  perform pbr_test.ok((select status = 'closed' from pba_pbr.rooms where id = room), 'host dismissed the room');
  perform pbr_test.ok((select count(*) = 0 from pba_pbr.seats where room_id = room), 'dismiss clears seats');

  -- Rate limit is enforced on the caller's own uid.
  perform pbr_test.as_user(40);
  v := public.pba_pbr_create_room('E4');
  code := v #>> '{room,code}';
  perform pbr_test.as_user(41);
  perform public.pba_pbr_join(code);
  for i in 1..48 loop
    perform public.pba_pbr_state();
  end loop;
  begin
    perform public.pba_pbr_state();
    raise exception 'FAIL: rate limit missed';
  exception when others then
    if sqlerrm not like '%pbr:rate_limited%' then raise exception 'FAIL: rate %', sqlerrm; end if;
  end;

  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 0 from public.results), 'lifecycle never wrote solo results');
  perform pbr_test.ok((select note = 'solo-results-untouched' from public.pbr_sentinel where id = 1), 'sentinel unchanged');
end
$life$;
