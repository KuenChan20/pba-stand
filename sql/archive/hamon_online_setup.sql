-- Hamon Arena Online (Phase 4) — Manual setup in Supabase Dashboard SQL Editor.
-- Do NOT run on MSA. Matches PBA school-domain gate public.pba_is_school().

create schema if not exists pba_hamon;
revoke all on schema pba_hamon from public, anon, authenticated;

create table if not exists pba_hamon.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  host_uid uuid not null,
  status text not null default 'lobby' check (status in ('lobby', 'playing', 'finished', 'closed')),
  team_size int not null default 5 check (team_size between 2 and 5),
  bot_fill boolean not null default true,
  topics jsonb not null default '[]'::jsonb,
  winner text,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  updated_at timestamptz not null default now()
);
create unique index if not exists pba_hamon_open_code_idx
  on pba_hamon.rooms (code) where status in ('lobby', 'playing');

create table if not exists pba_hamon.seats (
  room_id uuid not null references pba_hamon.rooms(id) on delete cascade,
  user_id uuid not null,
  seat_no int not null,
  nickname text not null default '戰士',
  faction text not null default 'hamon' check (faction in ('hamon', 'vampire')),
  archetype text not null default 'jonathan',
  ready boolean not null default false,
  joined_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

alter table pba_hamon.rooms enable row level security;
alter table pba_hamon.seats enable row level security;
revoke all on all tables in schema pba_hamon from public, anon, authenticated;

create or replace function pba_hamon._assert_school()
returns uuid language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := auth.uid();
begin
  if v_uid is null or not public.pba_is_school() then
    raise exception 'hamon:unauthorized';
  end if;
  return v_uid;
end $$;

create or replace function pba_hamon._display_name(p_uid uuid)
returns text language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_name text;
begin
  select nullif(trim(display_name), '') into v_name from public.user_profiles where user_id = p_uid;
  if v_name is null then
    select nullif(trim(coalesce(raw_user_meta_data->>'full_name', raw_user_meta_data->>'name', '')), '')
      into v_name from auth.users where id = p_uid;
  end if;
  if v_name is null or position('@' in v_name) > 0 then return '戰士'; end if;
  return left(v_name, 32);
end $$;

create or replace function pba_hamon._snapshot(p_room_id uuid)
returns jsonb language sql security definer set search_path = pba_hamon, public, pg_temp as $$
  select jsonb_build_object(
    'room', (select to_jsonb(r) from pba_hamon.rooms r where r.id = p_room_id),
    'seats', coalesce((
      select jsonb_agg(to_jsonb(s) order by s.seat_no)
      from pba_hamon.seats s where s.room_id = p_room_id
    ), '[]'::jsonb)
  );
$$;

create or replace function pba_hamon.sweep_limited()
returns void language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
begin
  delete from pba_hamon.rooms where id in (
    select id from pba_hamon.rooms
    where (status in ('finished', 'closed') and updated_at < now() - interval '15 minutes')
       or (updated_at < now() - interval '2 hours')
    limit 8
  );
end $$;

create or replace function pba_hamon.realtime_can_access(p_ext text, p_topic text)
returns boolean language plpgsql stable security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := auth.uid(); v_rid uuid;
begin
  if v_uid is null or not public.pba_is_school() then return false; end if;
  if p_ext not in ('broadcast', 'presence') or p_topic not like 'hamon:%' then return false; end if;
  begin v_rid := split_part(p_topic, ':', 2)::uuid; exception when others then return false; end;
  return exists (select 1 from pba_hamon.seats s where s.room_id = v_rid and s.user_id = v_uid);
end $$;

create or replace function pba_hamon.create_room(p_team_size int, p_bot_fill boolean, p_topics jsonb)
returns jsonb language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := pba_hamon._assert_school(); v_code text; v_rid uuid; v_i int; v_n int := greatest(2, least(5, coalesce(p_team_size, 5)));
begin
  perform pba_hamon.sweep_limited();
  delete from pba_hamon.seats where user_id = v_uid;
  for v_i in 1..20 loop
    v_code := lpad(floor(random() * 10000)::int::text, 4, '0');
    exit when not exists (select 1 from pba_hamon.rooms where code = v_code and status in ('lobby', 'playing'));
    v_code := null;
  end loop;
  if v_code is null then raise exception 'hamon:code_exhausted'; end if;
  insert into pba_hamon.rooms(code, host_uid, team_size, bot_fill, topics)
  values (v_code, v_uid, v_n, coalesce(p_bot_fill, true), coalesce(p_topics, '[]'::jsonb))
  returning id into v_rid;
  insert into pba_hamon.seats(room_id, user_id, seat_no, nickname, faction, archetype, ready)
  values (v_rid, v_uid, 1, pba_hamon._display_name(v_uid), 'hamon', 'jonathan', true);
  return pba_hamon._snapshot(v_rid);
end $$;

create or replace function pba_hamon.join_room(p_code text)
returns jsonb language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := pba_hamon._assert_school(); v_room pba_hamon.rooms%rowtype;
  v_cnt int; v_h int; v_v int; v_fac text; v_arch text; v_seat int;
begin
  select * into v_room from pba_hamon.rooms where code = trim(coalesce(p_code, '')) and status in ('lobby', 'playing') for update;
  if not found then raise exception 'hamon:room_not_found'; end if;
  if exists (select 1 from pba_hamon.seats where room_id = v_room.id and user_id = v_uid) then
    return pba_hamon._snapshot(v_room.id);
  end if;
  if v_room.status <> 'lobby' then raise exception 'hamon:already_started'; end if;
  delete from pba_hamon.seats where user_id = v_uid;
  select count(*), count(*) filter (where faction = 'hamon'), count(*) filter (where faction = 'vampire'), coalesce(max(seat_no), 0) + 1
    into v_cnt, v_h, v_v, v_seat from pba_hamon.seats where room_id = v_room.id;
  if v_cnt >= v_room.team_size * 2 then raise exception 'hamon:room_full'; end if;
  v_fac := case when v_h <= v_v and v_h < v_room.team_size then 'hamon' else 'vampire' end;
  v_arch := case when v_fac = 'hamon' then 'jonathan' else 'dio' end;
  insert into pba_hamon.seats(room_id, user_id, seat_no, nickname, faction, archetype, ready)
  values (v_room.id, v_uid, v_seat, pba_hamon._display_name(v_uid), v_fac, v_arch, false);
  update pba_hamon.rooms set updated_at = now() where id = v_room.id;
  return pba_hamon._snapshot(v_room.id);
end $$;

create or replace function pba_hamon.room_state(p_room_id uuid)
returns jsonb language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := pba_hamon._assert_school();
begin
  update pba_hamon.seats set last_seen_at = now() where room_id = p_room_id and user_id = v_uid;
  return pba_hamon._snapshot(p_room_id);
end $$;

create or replace function pba_hamon.update_seat(p_room_id uuid, p_faction text, p_archetype text, p_ready boolean)
returns jsonb language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := pba_hamon._assert_school(); v_room pba_hamon.rooms%rowtype; v_cnt int;
begin
  select * into v_room from pba_hamon.rooms where id = p_room_id for update;
  if not found or v_room.status <> 'lobby' then raise exception 'hamon:already_started'; end if;
  if p_faction in ('hamon', 'vampire') then
    select count(*) into v_cnt from pba_hamon.seats where room_id = p_room_id and faction = p_faction and user_id <> v_uid;
    if v_cnt >= v_room.team_size then raise exception 'hamon:team_full'; end if;
  end if;
  update pba_hamon.seats set
    faction = case when p_faction in ('hamon', 'vampire') then p_faction else faction end,
    archetype = coalesce(nullif(p_archetype, ''), archetype),
    ready = coalesce(p_ready, ready),
    last_seen_at = now()
  where room_id = p_room_id and user_id = v_uid;
  update pba_hamon.rooms set updated_at = now() where id = p_room_id;
  return pba_hamon._snapshot(p_room_id);
end $$;

create or replace function pba_hamon.set_bot_fill(p_room_id uuid, p_bot_fill boolean)
returns jsonb language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := pba_hamon._assert_school(); v_room pba_hamon.rooms%rowtype;
begin
  select * into v_room from pba_hamon.rooms where id = p_room_id for update;
  if not found or v_room.host_uid <> v_uid then raise exception 'hamon:not_host'; end if;
  update pba_hamon.rooms set bot_fill = coalesce(p_bot_fill, true), updated_at = now() where id = p_room_id;
  return pba_hamon._snapshot(p_room_id);
end $$;

create or replace function pba_hamon.start_match(p_room_id uuid)
returns jsonb language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := pba_hamon._assert_school(); v_room pba_hamon.rooms%rowtype; v_cnt int;
begin
  select * into v_room from pba_hamon.rooms where id = p_room_id for update;
  if not found or v_room.host_uid <> v_uid then raise exception 'hamon:not_host'; end if;
  select count(*) into v_cnt from pba_hamon.seats where room_id = p_room_id;
  if not v_room.bot_fill and v_cnt < 2 then raise exception 'hamon:need_two'; end if;
  update pba_hamon.rooms set status = 'playing', started_at = now(), updated_at = now() where id = p_room_id;
  return pba_hamon._snapshot(p_room_id);
end $$;

create or replace function pba_hamon.finish_match(p_room_id uuid, p_winner text)
returns jsonb language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := pba_hamon._assert_school(); v_room pba_hamon.rooms%rowtype;
begin
  select * into v_room from pba_hamon.rooms where id = p_room_id for update;
  if not found or v_room.host_uid <> v_uid then return pba_hamon._snapshot(p_room_id); end if;
  update pba_hamon.rooms set status = 'lobby', winner = left(coalesce(p_winner, 'draw'), 16), updated_at = now() where id = p_room_id;
  return pba_hamon._snapshot(p_room_id);
end $$;

create or replace function pba_hamon.leave_room(p_room_id uuid)
returns void language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := pba_hamon._assert_school(); v_next uuid;
begin
  delete from pba_hamon.seats where room_id = p_room_id and user_id = v_uid;
  select user_id into v_next from pba_hamon.seats where room_id = p_room_id order by seat_no asc limit 1;
  if v_next is null then
    update pba_hamon.rooms set status = 'closed', updated_at = now() where id = p_room_id;
  else
    update pba_hamon.rooms set host_uid = case when host_uid = v_uid then v_next else host_uid end, updated_at = now() where id = p_room_id;
  end if;
end $$;

create or replace function pba_hamon.current_room()
returns jsonb language plpgsql security definer set search_path = pba_hamon, public, pg_temp as $$
declare v_uid uuid := pba_hamon._assert_school(); v_rid uuid;
begin
  select s.room_id into v_rid
  from pba_hamon.seats s
  join pba_hamon.rooms r on r.id = s.room_id
  where s.user_id = v_uid and r.status in ('lobby', 'playing')
  order by s.joined_at desc limit 1;
  if v_rid is null then return null; end if;
  return pba_hamon._snapshot(v_rid);
end $$;

create or replace function public.pba_hamon_create_room(p_team_size int default 5, p_bot_fill boolean default true, p_topics jsonb default '[]'::jsonb)
returns jsonb language sql security invoker set search_path = public, pba_hamon as $$
  select pba_hamon.create_room(p_team_size, p_bot_fill, p_topics);
$$;
create or replace function public.pba_hamon_join_room(p_code text)
returns jsonb language sql security invoker set search_path = public, pba_hamon as $$
  select pba_hamon.join_room(p_code);
$$;
create or replace function public.pba_hamon_room_state(p_room_id uuid)
returns jsonb language sql security invoker set search_path = public, pba_hamon as $$
  select pba_hamon.room_state(p_room_id);
$$;
create or replace function public.pba_hamon_update_seat(p_room_id uuid, p_faction text default null, p_archetype text default null, p_ready boolean default null)
returns jsonb language sql security invoker set search_path = public, pba_hamon as $$
  select pba_hamon.update_seat(p_room_id, p_faction, p_archetype, p_ready);
$$;
create or replace function public.pba_hamon_set_bot_fill(p_room_id uuid, p_bot_fill boolean)
returns jsonb language sql security invoker set search_path = public, pba_hamon as $$
  select pba_hamon.set_bot_fill(p_room_id, p_bot_fill);
$$;
create or replace function public.pba_hamon_start_match(p_room_id uuid)
returns jsonb language sql security invoker set search_path = public, pba_hamon as $$
  select pba_hamon.start_match(p_room_id);
$$;
create or replace function public.pba_hamon_finish_match(p_room_id uuid, p_winner text default 'draw')
returns jsonb language sql security invoker set search_path = public, pba_hamon as $$
  select pba_hamon.finish_match(p_room_id, p_winner);
$$;
create or replace function public.pba_hamon_leave_room(p_room_id uuid)
returns void language sql security invoker set search_path = public, pba_hamon as $$
  select pba_hamon.leave_room(p_room_id);
$$;
create or replace function public.pba_hamon_current_room()
returns jsonb language sql security invoker set search_path = public, pba_hamon as $$
  select pba_hamon.current_room();
$$;

revoke all on function
  public.pba_hamon_create_room(int, boolean, jsonb),
  public.pba_hamon_join_room(text),
  public.pba_hamon_room_state(uuid),
  public.pba_hamon_update_seat(uuid, text, text, boolean),
  public.pba_hamon_set_bot_fill(uuid, boolean),
  public.pba_hamon_start_match(uuid),
  public.pba_hamon_finish_match(uuid, text),
  public.pba_hamon_leave_room(uuid),
  public.pba_hamon_current_room()
from public, anon;

grant usage on schema pba_hamon to authenticated;
grant execute on function pba_hamon.realtime_can_access(text, text) to authenticated;
grant execute on function
  public.pba_hamon_create_room(int, boolean, jsonb),
  public.pba_hamon_join_room(text),
  public.pba_hamon_room_state(uuid),
  public.pba_hamon_update_seat(uuid, text, text, boolean),
  public.pba_hamon_set_bot_fill(uuid, boolean),
  public.pba_hamon_start_match(uuid),
  public.pba_hamon_finish_match(uuid, text),
  public.pba_hamon_leave_room(uuid),
  public.pba_hamon_current_room()
to authenticated;

do $rt$
begin
  if to_regclass('realtime.messages') is null or to_regprocedure('realtime.topic()') is null then
    raise notice 'realtime.messages absent; hamon policies skipped';
    return;
  end if;
  execute 'drop policy if exists pba_hamon_realtime_recv on realtime.messages';
  execute 'drop policy if exists pba_hamon_realtime_send on realtime.messages';
  execute $pol$
    create policy pba_hamon_realtime_recv on realtime.messages for select to authenticated
    using ((select pba_hamon.realtime_can_access(realtime.messages.extension, (select realtime.topic()))))
  $pol$;
  execute $pol$
    create policy pba_hamon_realtime_send on realtime.messages for insert to authenticated
    with check ((select pba_hamon.realtime_can_access(realtime.messages.extension, (select realtime.topic()))))
  $pol$;
end $rt$;
