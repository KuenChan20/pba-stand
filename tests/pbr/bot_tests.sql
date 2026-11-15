-- Computer fill. Local Postgres only. Not a hosted race.
-- Requires harness.sql and sql/pbr_setup.sql.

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
    'user_metadata', json_build_object('full_name', 'Racer ' || n, 'picture', 'https://example.com/a' || n || '.png')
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

do $bots$
declare
  v jsonb;
  v2 jsonb;
  code text;
  room uuid;
  race uuid;
  n integer;
  km1 numeric;
  km2 numeric;
  sentinel text;
begin
  delete from pba_pbr.rooms;
  perform pbr_test.as_user(1);
  v := public.pba_pbr_create_room('1');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  perform pbr_test.ok((v #>> '{room,bot_fill}')::boolean, 'fill defaults on');
  perform pbr_test.ok(jsonb_array_length(v #> '{room,computers}') = 5, 'host alone previews five computers');
  perform public.pba_pbr_upload_bank(pbr_test.bank('a'));
  perform pbr_test.reset();

  perform pbr_test.as_user(2);
  v := public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('a'));
  begin
    perform public.pba_pbr_bot_fill(false);
    perform pbr_test.ok(false, 'guest toggled fill');
  exception when others then
    if sqlerrm not like '%pbr:not_host%' then raise exception 'FAIL: guest toggle %', sqlerrm; end if;
  end;
  perform pbr_test.ok(jsonb_array_length(v -> 'seats') = 2, 'second human seated');
  perform pbr_test.ok(jsonb_array_length(v #> '{room,computers}') = 4, 'two humans preview four computers');
  perform pbr_test.reset();

  perform pbr_test.as_user(1);
  v := public.pba_pbr_bot_fill(false);
  perform pbr_test.ok(not (v #>> '{room,bot_fill}')::boolean, 'host turned fill off');
  perform pbr_test.ok(jsonb_array_length(v #> '{room,computers}') = 0, 'off means no preview');
  v := public.pba_pbr_bot_fill(true);
  perform pbr_test.ok(jsonb_array_length(v #> '{room,computers}') = 4, 'on restores preview');
  perform pbr_test.reset();

  for n in 3..5 loop
    perform pbr_test.as_user(n);
    v := public.pba_pbr_join(code);
    perform public.pba_pbr_upload_bank(pbr_test.bank('a'));
    perform pbr_test.reset();
  end loop;
  perform pbr_test.ok(jsonb_array_length(v -> 'seats') = 5, 'five humans seated');
  perform pbr_test.ok(jsonb_array_length(v #> '{room,computers}') = 1, 'five humans preview one computer');

  perform pbr_test.as_user(6);
  v := public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('a'));
  perform pbr_test.ok(jsonb_array_length(v -> 'seats') = 6, 'six humans seated');
  perform pbr_test.ok(jsonb_array_length(v #> '{room,computers}') = 0, 'six humans means zero computers');
  perform pbr_test.reset();

  perform pbr_test.as_user(7);
  begin
    perform public.pba_pbr_join(code);
    perform pbr_test.ok(false, 'seventh joined');
  exception when others then
    if sqlerrm not like '%pbr:room_full%' then raise exception 'FAIL: seventh %', sqlerrm; end if;
  end;
  perform pbr_test.reset();

  perform pbr_test.as_user(1);
  for n in 1..6 loop
    perform pbr_test.as_user(n);
    perform public.pba_pbr_ready(true);
  end loop;
  perform pbr_test.as_user(1);
  v := public.pba_pbr_start();
  perform pbr_test.ok(jsonb_array_length(v #> '{race,runners}') = 6, 'six humans stay six runners');
  perform pbr_test.ok(
    (select count(*) from jsonb_array_elements(v #> '{race,runners}') item where (item->>'bot')::boolean) = 0,
    'six humans lock zero bots'
  );
  for n in 1..6 loop
    perform pbr_test.as_user(n);
    perform public.pba_pbr_leave();
  end loop;
  perform pbr_test.reset();

  -- Human-only when the host turns fill off, and fill when 2 or 3 humans remain.
  perform pbr_test.as_user(1);
  v := public.pba_pbr_create_room('1');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  perform public.pba_pbr_upload_bank(pbr_test.bank('b'));
  perform pbr_test.as_user(2);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('b'));
  perform pbr_test.as_user(1);
  perform public.pba_pbr_bot_fill(false);
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(2);
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(1);
  v := public.pba_pbr_start();
  perform pbr_test.ok(
    (select count(*) from jsonb_array_elements(v #> '{race,runners}') item where (item->>'bot')::boolean) = 0,
    'toggle off locks zero bots'
  );
  perform public.pba_pbr_leave();
  perform pbr_test.as_user(2);
  perform public.pba_pbr_leave();
  perform pbr_test.reset();

  perform pbr_test.as_user(1);
  v := public.pba_pbr_create_room('3');
  code := v #>> '{room,code}';
  room := (v #>> '{room,id}')::uuid;
  perform public.pba_pbr_upload_bank(pbr_test.bank('c'));
  perform pbr_test.as_user(2);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('c'));
  perform pbr_test.as_user(3);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('c'));
  for n in 1..3 loop
    perform pbr_test.as_user(n);
    perform public.pba_pbr_ready(true);
  end loop;
  perform pbr_test.as_user(1);
  v := public.pba_pbr_start();
  v2 := public.pba_pbr_state();
  perform pbr_test.ok(
    (select jsonb_agg(item - 'last_seen_at' order by item->>'seat_no')
       from jsonb_array_elements(v #> '{race,runners}') item)
    = (select jsonb_agg(item - 'last_seen_at' order by item->>'seat_no')
       from jsonb_array_elements(v2 #> '{race,runners}') item),
    'same transaction runners match'
  );
  perform pbr_test.ok(
    (select count(*) from jsonb_array_elements(v #> '{race,runners}') item where (item->>'bot')::boolean) = 3,
    'three humans lock three computers'
  );
  perform pbr_test.ok(
    (select bool_and(item->>'display_name' like '% · 電腦')
       from jsonb_array_elements(v #> '{race,runners}') item
      where (item->>'bot')::boolean),
    'computers are labeled'
  );
  select (item->>'distance_km')::numeric into km1
    from jsonb_array_elements(v #> '{race,runners}') item
   where (item->>'bot')::boolean
   order by (item->>'seat_no')::int
   limit 1;
  perform pbr_test.ok(km1 = 0, 'computers do not move during countdown');
  race := (v #>> '{race,id}')::uuid;
  perform pbr_test.reset();

  update pba_pbr.races
     set starts_at = clock_timestamp() - interval '30 seconds',
         ends_at = clock_timestamp() + interval '90 seconds',
         status = 'racing'
   where id = race;
  update pba_pbr.rooms set status = 'racing' where id = room;
  update pba_pbr.bots
     set finish_at = starts.starts_at + pba_pbr.bot_finish_seconds(pace, phase) * interval '1 second'
    from pba_pbr.races starts
   where bots.race_id = race and starts.id = race;

  perform pbr_test.as_user(1);
  v := public.pba_pbr_state();
  perform pbr_test.reset();
  select pba_pbr.bot_km(
           b.pace,
           b.phase,
           extract(epoch from ((v->>'server_now')::timestamptz - c.starts_at))
         )
    into km1
    from pba_pbr.bots b
    join pba_pbr.races c on c.id = b.race_id
   where b.race_id = race
   order by b.bot_no
   limit 1;
  select (item->>'distance_km')::numeric into km2
    from jsonb_array_elements(v #> '{race,runners}') item
   where (item->>'bot')::boolean
   order by (item->>'seat_no')::int
   limit 1;
  perform pbr_test.ok(km1 = km2, 'state distance matches the shared formula');

  perform pba_pbr.tick(room, pbr_test.uid(1));
  perform pba_pbr.tick(room, pbr_test.uid(1));
  perform pbr_test.ok(
    (select count(*) from pba_pbr.bots where race_id = race and status = 'finished')
      = (select count(*) from pba_pbr.bots where race_id = race and finish_at <= clock_timestamp()),
    'duplicate tick does not double-finish computers'
  );
  perform pbr_test.ok(
    (select count(*) from pba_pbr.bots where race_id = race)
    = (select count(distinct bot_no) from pba_pbr.bots where race_id = race),
    'no duplicate computer rows'
  );

  perform pbr_test.as_user(1);
  perform public.pba_pbr_leave();
  perform pbr_test.reset();
  perform pbr_test.ok(
    (select r.status from pba_pbr.runners r join pba_pbr.races c on c.id = r.race_id
      where c.room_id = room and r.user_id = pbr_test.uid(1)) = 'quit',
    'departed human stays quit'
  );
  perform pbr_test.ok((select count(*) from pba_pbr.bots where race_id = race) = 3, 'computers remain after the host leaves');
  perform pbr_test.ok(
    not exists (select 1 from pba_pbr.bots where race_id = race and display_name like 'Racer%'),
    'a departed human is not rewritten as a computer'
  );
  perform pbr_test.as_user(2);
  v := public.pba_pbr_state();
  v2 := public.pba_pbr_state();
  perform pbr_test.reset();
  perform pbr_test.ok(
    (select jsonb_agg((item - 'distance_km' - 'last_seen_at') order by item->>'seat_no')
       from jsonb_array_elements(v #> '{race,runners}') item)
    = (select jsonb_agg((item - 'distance_km' - 'last_seen_at') order by item->>'seat_no')
       from jsonb_array_elements(v2 #> '{race,runners}') item),
    'reconnect keeps the same computer identities'
  );
  perform pbr_test.ok(
    not exists (
      select 1
        from jsonb_array_elements(v #> '{race,runners}') item
        join pba_pbr.bots b on b.race_id = race and b.display_name = item->>'display_name'
       where (item->>'bot')::boolean
         and (item->>'distance_km')::numeric is distinct from pba_pbr.bot_km(
           b.pace, b.phase,
           extract(epoch from ((v->>'server_now')::timestamptz - (select starts_at from pba_pbr.races where id = race)))
         )
    ),
    'every computer distance follows the locked formula'
  );

  for n in 2..3 loop
    perform pbr_test.as_user(n);
    perform public.pba_pbr_leave();
  end loop;
  perform pbr_test.as_user(11);
  v := public.pba_pbr_create_room('1');
  perform public.pba_pbr_upload_bank(pbr_test.bank('solo'));
  perform public.pba_pbr_ready(true);
  begin
    perform public.pba_pbr_start();
    perform pbr_test.ok(false, 'solo start');
  exception when others then
    if sqlerrm not like '%pbr:need_two%' then
      raise exception 'FAIL: min humans %', sqlerrm;
    end if;
  end;
  perform public.pba_pbr_leave();
  perform pbr_test.reset();

  select note into sentinel from public.pbr_sentinel where id = 1;
  perform pbr_test.ok(sentinel = 'solo-results-untouched', 'solo results sentinel unchanged');
  perform pbr_test.ok(
    not exists (
      select 1 from pba_pbr.results r
      join pba_pbr.bots b on b.bot_id = r.user_id
    ),
    'computers are not written as results'
  );

  perform pbr_test.as_user(8);
  v := public.pba_pbr_create_room('1');
  code := v #>> '{room,code}';
  perform public.pba_pbr_upload_bank(pbr_test.bank('d'));
  perform pbr_test.as_user(9);
  perform public.pba_pbr_join(code);
  perform public.pba_pbr_upload_bank(pbr_test.bank('d'));
  perform public.pba_pbr_ready(true);
  perform pbr_test.as_user(8);
  perform public.pba_pbr_ready(true);
  v := public.pba_pbr_start();
  perform pbr_test.ok(
    (select count(*) from jsonb_array_elements(v #> '{race,runners}') item where (item->>'bot')::boolean) = 4,
    'two humans lock four computers'
  );
  begin
    perform public.pba_pbr_bot_fill(false);
    perform pbr_test.ok(false, 'toggle during countdown');
  exception when others then
    if sqlerrm not like '%pbr:bad_phase%' then raise exception 'FAIL: late toggle %', sqlerrm; end if;
  end;
  perform pbr_test.reset();

  execute 'set local role anon';
  begin
    perform public.pba_pbr_bot_fill(true);
    perform pbr_test.ok(false, 'anon toggled');
  exception when insufficient_privilege then
    null;
  end;
  execute 'reset role';
end
$bots$;
