-- Grants, search_path, snapshot privacy, realtime policy expressions, opportunistic expiry, drift order.
-- Local Postgres only. The realtime.messages table here is the test fixture from harness.sql,
-- not a hosted Supabase Realtime websocket.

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
    'user_metadata', json_build_object('full_name', 'Racer ' || n)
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

grant usage on schema pbr_test to authenticated, anon;
grant execute on all functions in schema pbr_test to authenticated, anon;

do $path$
declare
  n integer;
begin
  select count(*) into n
    from pg_proc p
    join pg_namespace ns on ns.oid = p.pronamespace
   where ns.nspname = 'pba_pbr'
     and p.prosecdef
     and not exists (
       select 1 from unnest(coalesce(p.proconfig, array[]::text[])) c
        where c like 'search_path=%pg_temp'
     );
  perform pbr_test.ok(n = 0, 'security definer without pg_temp-last search_path: ' || n);

  select count(*) into n
    from pg_proc p
    join pg_namespace ns on ns.oid = p.pronamespace
   where ns.nspname = 'public'
     and p.proname like 'pba\_pbr\_%'
     and p.prosecdef;
  perform pbr_test.ok(n = 0, 'public wrapper must stay security invoker');

  perform pbr_test.ok(has_function_privilege('authenticated', 'public.pba_pbr_state()', 'execute'), 'authenticated can execute public wrapper');
  perform pbr_test.ok(has_function_privilege('authenticated', 'pba_pbr.read_state()', 'execute'), 'authenticated can execute private definer used by the wrapper');
  perform pbr_test.ok(not has_function_privilege('authenticated', 'pba_pbr.canon_bank(jsonb)', 'execute'), 'authenticated cannot execute internal canon_bank');
  perform pbr_test.ok(not has_function_privilege('authenticated', 'pba_pbr.state_json(uuid,uuid)', 'execute'), 'authenticated cannot execute state_json directly');
  perform pbr_test.ok(not has_function_privilege('anon', 'public.pba_pbr_state()', 'execute'), 'anon cannot execute wrapper');
  perform pbr_test.ok(not has_table_privilege('authenticated', 'pba_pbr.rooms', 'select'), 'no direct room select');
  perform pbr_test.ok(not has_table_privilege('authenticated', 'pba_pbr.rooms', 'insert'), 'no direct room insert');
  perform pbr_test.ok(not has_table_privilege('authenticated', 'pba_pbr.snapshot_items', 'select'), 'no direct snapshot select');
  perform pbr_test.ok(not has_table_privilege('authenticated', 'pba_pbr.snapshot_items', 'insert'), 'no direct snapshot insert');
  perform pbr_test.ok(not has_table_privilege('authenticated', 'pba_pbr.submissions', 'insert'), 'no direct submission insert');
end
$path$;

do $direct$
begin
  perform pbr_test.as_user(180);
  begin
    perform 1 from pba_pbr.snapshot_items limit 1;
    raise exception 'FAIL: authenticated read snapshot_items';
  exception when insufficient_privilege then
    null;
  end;
  begin
    insert into pba_pbr.seats (room_id, user_id, seat_no, display_name)
    values ('00000000-0000-4000-8000-000000000099', pbr_test.uid(180), 1, 'x');
    raise exception 'FAIL: authenticated inserted a seat';
  exception when insufficient_privilege then
    null;
  end;
  begin
    perform pba_pbr.canon_bank('{"questions":[]}'::jsonb);
    raise exception 'FAIL: authenticated called canon_bank';
  exception when insufficient_privilege then
    null;
  end;
  perform pbr_test.reset();
  execute 'set local role anon';
  begin
    perform public.pba_pbr_create_room('1');
    raise exception 'FAIL: anon called wrapper';
  exception when insufficient_privilege then
    null;
  end;
  perform pbr_test.reset();
end
$direct$;

do $member$
declare
  v jsonb;
  code text;
  room uuid;
  other uuid := pbr_test.uid(182);
begin
  perform pbr_test.as_user(181);
  v := public.pba_pbr_create_room('1');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  perform public.pba_pbr_upload_bank(jsonb_build_object('questions', jsonb_build_array(
    jsonb_build_object('qid','q1','prompt','Sec?','options',jsonb_build_array('a','b','c','d'),'answer',1),
    jsonb_build_object('qid','q2','prompt','Two?','options',jsonb_build_array('e','f','g','h'),'answer',0)
  )));
  perform pbr_test.as_user(182);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(jsonb_build_object('questions', jsonb_build_array(
    jsonb_build_object('qid','q1','prompt','Sec?','options',jsonb_build_array('a','b','c','d'),'answer',1),
    jsonb_build_object('qid','q2','prompt','Two?','options',jsonb_build_array('e','f','g','h'),'answer',0)
  )));
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(181);
  perform public.pba_pbr_ready(true);
  v := public.pba_pbr_start();
  perform pbr_test.ok(not exists (
    select 1 from jsonb_array_elements(v #> '{race,questions}') q
    where q ? 'answer' or q ? 'answer_idx'
  ), 'member snapshot hides answers');
  perform pbr_test.as_user(183);
  begin
    perform public.pba_pbr_state();
    raise exception 'FAIL: outsider read state';
  exception when others then
    if sqlerrm not like '%pbr:not_in_room%' then
      raise exception 'FAIL: outsider state %', sqlerrm;
    end if;
  end;
  perform pbr_test.reset();
  perform set_config('request.jwt.claim.sub', pbr_test.uid(181)::text, true);
  perform set_config('request.jwt.claims', json_build_object('sub', pbr_test.uid(181)::text, 'email', 'racer181@lstyoungkhl.edu.hk')::text, true);
  perform pbr_test.ok(pba_pbr.is_realtime_member('pbr:' || room::text), 'member matches own topic');
  perform pbr_test.ok(not pba_pbr.is_realtime_member('pbr:' || other::text), 'member does not match another uuid');
  perform pbr_test.ok(not pba_pbr.is_realtime_member('room:' || room::text), 'non pbr prefix denied');
  perform pbr_test.ok(not pba_pbr.is_realtime_member('pbr:not-a-uuid'), 'bad topic denied');
  perform pbr_test.ok(pba_pbr.realtime_can_read('broadcast', 'pbr:' || room::text), 'member may receive broadcast');
  perform pbr_test.ok(not pba_pbr.realtime_can_write('broadcast', 'pbr:' || room::text), 'member may not write broadcast');
  perform pbr_test.ok(pba_pbr.realtime_can_write('presence', 'pbr:' || room::text), 'member may write presence');
  perform set_config('request.jwt.claim.sub', pbr_test.uid(183)::text, true);
  perform pbr_test.ok(not pba_pbr.realtime_can_read('broadcast', 'pbr:' || room::text), 'outsider cannot receive');
  perform pbr_test.ok(not pba_pbr.realtime_can_write('presence', 'pbr:' || room::text), 'outsider cannot write presence');

  perform pbr_test.ok((select count(*) = 2 from pg_policy where polname in ('pba_pbr_realtime_recv', 'pba_pbr_realtime_presence')), 'both realtime policies exist');
end
$member$;

do $rls$
declare
  room uuid;
  seen integer;
begin
  select id into room from pba_pbr.rooms r
   where exists (select 1 from pba_pbr.seats s where s.room_id = r.id and s.user_id = pbr_test.uid(181))
   order by r.created_at desc limit 1;
  delete from realtime.messages;
  insert into realtime.messages (topic, extension, event, payload, private)
  values ('pbr:' || room::text, 'broadcast', 'state', '{"distance_km":1}'::jsonb, true);

  perform set_config('pbr.test_topic', 'pbr:' || room::text, true);
  perform pbr_test.as_user(181);
  select count(*) into seen from realtime.messages;
  perform pbr_test.ok(seen = 1, 'member select on own topic sees the probe row, got ' || seen);
  begin
    insert into realtime.messages (topic, extension, event, payload, private)
    values ('pbr:' || room::text, 'broadcast', 'state', '{"distance_km":999}'::jsonb, true);
    raise exception 'FAIL: member inserted broadcast';
  exception when others then
    if sqlerrm like 'FAIL:%' then raise; end if;
    if sqlerrm not like '%row-level security%' then
      raise exception 'FAIL: broadcast insert %', sqlerrm;
    end if;
  end;
  insert into realtime.messages (topic, extension, event, payload, private)
  values ('pbr:' || room::text, 'presence', 'track', '{"online":true}'::jsonb, true);

  perform pbr_test.as_user(183);
  select count(*) into seen from realtime.messages;
  perform pbr_test.ok(seen = 0, 'outsider select denied by policy, got ' || seen);
  begin
    insert into realtime.messages (topic, extension, event, payload, private)
    values ('pbr:' || room::text, 'presence', 'track', '{"online":true}'::jsonb, true);
    raise exception 'FAIL: outsider inserted presence';
  exception when others then
    if sqlerrm like 'FAIL:%' then raise; end if;
    if sqlerrm not like '%row-level security%' then
      raise exception 'FAIL: outsider presence %', sqlerrm;
    end if;
  end;

  perform set_config('pbr.test_topic', 'pbr:00000000-0000-4000-8000-0000000000aa', true);
  perform pbr_test.as_user(181);
  select count(*) into seen from realtime.messages;
  perform pbr_test.ok(seen = 0, 'member on a different topic is denied, got ' || seen);
  perform pbr_test.reset();
end
$rls$;

do $drift$
declare
  v jsonb;
  code text;
  race uuid;
  a_at timestamptz;
  b_at timestamptz;
begin
  perform pbr_test.as_user(184);
  v := public.pba_pbr_create_room('2');
  code := v #>> '{room,code}';
  perform public.pba_pbr_upload_bank(jsonb_build_object('questions', jsonb_build_array(
    jsonb_build_object('qid','q1','prompt','D?','options',jsonb_build_array('a','b','c','d'),'answer',0)
  )));
  perform pbr_test.as_user(185);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(jsonb_build_object('questions', jsonb_build_array(
    jsonb_build_object('qid','q1','prompt','D?','options',jsonb_build_array('a','b','c','d'),'answer',0)
  )));
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(184);
  perform public.pba_pbr_ready(true);
  v := public.pba_pbr_start();
  race := (v #>> '{race,id}')::uuid;
  perform pbr_test.reset();
  update pba_pbr.races
     set starts_at = timestamptz '2026-01-01 00:00:00+00',
         ends_at = timestamptz '2026-01-01 00:05:00+00',
         status = 'racing'
   where id = race;
  update pba_pbr.rooms set status = 'racing' where id = (select room_id from pba_pbr.races where id = race);
  update pba_pbr.runners set scored_km = 59, status = 'racing', frozen_km = null
   where race_id = race and user_id = pbr_test.uid(184);
  update pba_pbr.runners set scored_km = 58, status = 'racing', frozen_km = null
   where race_id = race and user_id = pbr_test.uid(185);
  perform pbr_test.as_user(184);
  perform public.pba_pbr_state();
  perform pbr_test.reset();
  select finish_at into a_at from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(184);
  select finish_at into b_at from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(185);
  perform pbr_test.ok(a_at = timestamptz '2026-01-01 00:00:20+00', 'drift finish A ' || a_at);
  perform pbr_test.ok(b_at = timestamptz '2026-01-01 00:00:40+00', 'drift finish B ' || b_at);
  perform pbr_test.ok((select place = 1 and champion and finish_seq < (select finish_seq from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(185)) from pba_pbr.runners where race_id = race and user_id = pbr_test.uid(184)), 'earlier drift is rank 1');
  perform pbr_test.ok((select count(distinct finish_seq) = 2 from pba_pbr.runners where race_id = race), 'finish sequence values are distinct');
end
$drift$;

do $expiry$
declare
  v jsonb;
  room uuid;
  kept integer;
begin
  perform pbr_test.as_user(186);
  v := public.pba_pbr_create_room('3');
  room := (v #>> '{room,id}')::uuid;
  perform pbr_test.reset();
  update pba_pbr.rooms
     set hard_expires_at = clock_timestamp() - interval '1 minute',
         updated_at = clock_timestamp()
   where id = room;
  select count(*) into kept from pba_pbr.rooms where id = room and status = 'lobby';
  perform pbr_test.ok(kept = 1, 'expired room remains while no RPC runs');

  perform pbr_test.as_user(187);
  perform public.pba_pbr_create_room('4');
  perform pbr_test.reset();
  perform pbr_test.ok(not exists (select 1 from pba_pbr.rooms where id = room), 'later RPC sweep deleted the expired room');
end
$expiry$;
