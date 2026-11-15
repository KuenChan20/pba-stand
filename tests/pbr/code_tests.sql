-- Four-digit room codes. Local Postgres only.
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

grant execute on all functions in schema pbr_test to authenticated, anon;

do $codes$
declare
  v jsonb;
  code text;
  old_id uuid;
  new_id uuid;
  kept uuid;
begin
  delete from pba_pbr.rooms;

  perform pbr_test.as_user(1);
  v := public.pba_pbr_create_room('1');
  code := v #>> '{room,code}';
  old_id := (v #>> '{room,id}')::uuid;
  perform pbr_test.ok(code ~ '^[0-9]{4}$', 'new room code is four digits: ' || code);
  perform pbr_test.reset();

  perform pbr_test.as_user(2);
  begin
    perform public.pba_pbr_join('K7M4QP');
    perform pbr_test.ok(false, 'letters joined');
  exception when others then
    if sqlerrm not like '%pbr:bad_code%' then raise exception 'FAIL: letters %', sqlerrm; end if;
  end;
  begin
    perform public.pba_pbr_join('42');
    perform pbr_test.ok(false, 'short code joined');
  exception when others then
    if sqlerrm not like '%pbr:bad_code%' then raise exception 'FAIL: short %', sqlerrm; end if;
  end;
  v := public.pba_pbr_join(code);
  perform pbr_test.ok((v #>> '{room,id}')::uuid = old_id, 'padded code joins the live room');
  perform pbr_test.reset();

  update pba_pbr.rooms set status = 'closed', closed_at = clock_timestamp() where id = old_id;
  perform pbr_test.as_user(3);
  begin
    perform public.pba_pbr_join(code);
    perform pbr_test.ok(false, 'closed code joined');
  exception when others then
    if sqlerrm not like '%pbr:not_found%' then raise exception 'FAIL: closed %', sqlerrm; end if;
  end;
  perform pbr_test.reset();

  insert into pba_pbr.rooms (code, route_id, status, host_id)
  values (code, '1', 'lobby', pbr_test.uid(4))
  returning id into new_id;
  perform pbr_test.as_user(4);
  v := public.pba_pbr_join(code);
  perform pbr_test.ok((v #>> '{room,id}')::uuid = new_id, 'join hits the new live room');
  perform pbr_test.reset();
  perform pbr_test.ok((select status = 'closed' from pba_pbr.rooms where id = old_id), 'closed room was not overwritten');

  delete from pba_pbr.rooms;
  insert into pba_pbr.rooms (code, route_id, status, host_id)
  select lpad(n::text, 4, '0'), '1', 'lobby', pbr_test.uid(1)
    from generate_series(0, 9999) n;
  perform pbr_test.as_user(5);
  begin
    perform public.pba_pbr_create_room('1');
    perform pbr_test.ok(false, 'created when full');
  exception when others then
    if sqlerrm not like '%pbr:code_exhausted%' then raise exception 'FAIL: exhausted %', sqlerrm; end if;
  end;
  perform pbr_test.reset();
  perform pbr_test.ok((select count(*) = 10000 from pba_pbr.rooms where status = 'lobby'), 'exhaustion did not overwrite a live room');

  select r.id into kept from pba_pbr.rooms r where r.code = '0042';
  update pba_pbr.rooms set status = 'closed', closed_at = clock_timestamp() where id = kept;
  perform pbr_test.as_user(5);
  v := public.pba_pbr_create_room('1');
  perform pbr_test.ok(v #>> '{room,code}' = '0042', 'reuses only the closed code');
  perform pbr_test.ok((v #>> '{room,id}')::uuid <> kept, 'reuse inserts a new room');
  perform pbr_test.reset();
  perform pbr_test.ok((select host_id = pbr_test.uid(1) and status = 'closed' from pba_pbr.rooms where id = kept), 'closed room row is unchanged');

  delete from pba_pbr.rooms;
end
$codes$;
