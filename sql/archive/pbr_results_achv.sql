-- pbr_results_achv.sql — v7.27.0
-- Export each human online runner into public.results (scientist_id='RUN')
-- after ranking, so pba_leaderboard_run / myProgress pick them up.
-- Quit / DNF keep apply_ranking place-by-distance. Bots never export.
-- Does NOT unlock courses. Run ONCE in SQL Editor AFTER step 22.
-- Do NOT re-run steps 1–22. Cruise 0.56 / 180s / 130 KM unchanged.
--
-- Also replaces finalize_open_race so freeze KM includes drive-align
-- surface / contact / wind (live finalize was still the skill_align body).

-- Identity guard: allow a security-definer export to insert RUN rows for
-- other school accounts in the same race (JWT would otherwise overwrite
-- every row onto the caller).
create or replace function public.pba_identity_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_table_name = 'results'
     and new.scientist_id is not distinct from 'RUN'
     and coalesce(current_setting('pba.allow_run_export', true), '') = 'on' then
    if new.email is null
       or position('@lstyoungkhl.edu.hk' in lower(new.email)) = 0 then
      raise exception 'pba: school account required' using errcode = '42501';
    end if;
    return new;
  end if;
  if auth.uid() is null then
    return new;
  end if;
  if not public.pba_is_school() then
    raise exception 'pba: school account required' using errcode = '42501';
  end if;
  new.user_id := auth.uid();
  new.email   := lower(auth.jwt() ->> 'email');
  return new;
end;
$$;

revoke all on function public.pba_identity_guard() from public;

create table if not exists pba_pbr.public_run_exports (
  race_id uuid not null,
  user_id uuid not null,
  public_result_id bigint,
  created_at timestamptz not null default clock_timestamp(),
  primary key (race_id, user_id)
);

alter table pba_pbr.public_run_exports enable row level security;
revoke all on table pba_pbr.public_run_exports from public, anon, authenticated;

create or replace function pba_pbr.export_public_run_results(p_race uuid)
returns integer
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  rec record;
  v_email text;
  v_nick text;
  v_id bigint;
  v_n integer := 0;
begin
  if p_race is null then
    return 0;
  end if;
  perform set_config('pba.allow_run_export', 'on', true);

  for rec in
    select r.user_id,
           r.place,
           r.correct_n,
           r.answered_n,
           r.max_combo,
           coalesce(r.frozen_km, r.scored_km) as km
      from pba_pbr.runners r
     where r.race_id = p_race
     order by r.user_id
  loop
    if exists (
      select 1 from pba_pbr.public_run_exports e
       where e.race_id = p_race and e.user_id = rec.user_id
    ) then
      continue;
    end if;

    select au.email into v_email
      from auth.users au
     where au.id = rec.user_id;

    if v_email is null
       or position('@lstyoungkhl.edu.hk' in lower(v_email)) = 0 then
      continue;
    end if;

    v_nick := null;
    if to_regclass('pba_pbr.race_nicknames') is not null then
      select n.display_name into v_nick
        from pba_pbr.race_nicknames n
       where n.race_id = p_race and n.user_id = rec.user_id
       limit 1;
    end if;
    if coalesce(v_nick, '') = '' then
      select p.display_name into v_nick
        from public.user_profiles p
       where p.user_id = rec.user_id;
    end if;
    if coalesce(v_nick, '') = '' or position('@' in v_nick) > 0 then
      v_nick := left(split_part(v_email, '@', 1), 48);
    end if;

    begin
      insert into public.results (
        user_id, email, nickname, scientist_id, zone,
        score, total, rank, max_combo, level
      ) values (
        rec.user_id,
        lower(v_email),
        left(v_nick, 48),
        'RUN',
        0,
        round(coalesce(rec.km, 0))::integer,
        greatest(coalesce(rec.answered_n, 0), 0),
        coalesce(rec.place, 99)::text,
        greatest(coalesce(rec.max_combo, 0), 0),
        1
      ) returning id into v_id;

      insert into pba_pbr.public_run_exports (race_id, user_id, public_result_id)
      values (p_race, rec.user_id, v_id);
      v_n := v_n + 1;
    exception when others then
      null;
    end;
  end loop;

  return v_n;
end;
$$;

revoke all on function pba_pbr.export_public_run_results(uuid) from public, anon, authenticated;

create or replace function pba_pbr.finalize_open_race(p_race uuid)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_race pba_pbr.races%rowtype;
  rec record;
  v_seq bigint;
  v_km numeric;
  v_asof timestamptz;
  v_elapsed numeric;
  v_at timestamptz;
  v_wind numeric;
begin
  if p_race is null then
    return false;
  end if;
  select * into v_race from pba_pbr.races where id = p_race for update;
  if not found then
    return false;
  end if;

  if v_race.status = 'results' then
    perform pba_pbr.archive_finished_race(v_race.id);
    perform pba_pbr.export_public_run_results(v_race.id);
    return false;
  end if;

  if v_race.status not in ('countdown', 'racing') then
    return false;
  end if;

  perform pba_pbr.capture_seat_names(v_race.room_id, v_race.id);

  v_asof := least(clock_timestamp(), coalesce(v_race.ends_at, clock_timestamp()));
  v_at := v_asof;
  v_wind := pba_pbr.race_wind_mult(v_race.wind_angle);

  for rec in
    select user_id, scored_km, motion_km, motion_at, burst_until, burst_mult,
           pickup_until, slow_until, surface_mult, contact_until, contact_mult
      from pba_pbr.runners
     where race_id = v_race.id and status = 'racing'
     order by user_id
  loop
    v_km := pba_pbr.human_official_km(
      rec.scored_km, null, rec.motion_km, rec.motion_at,
      rec.burst_until, rec.burst_mult, rec.pickup_until, rec.slow_until,
      v_race.starts_at, v_race.ends_at, v_asof,
      coalesce(rec.surface_mult, 1), rec.contact_until, coalesce(rec.contact_mult, 1),
      v_wind
    );
    if v_km >= numeric '130' then
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.runners
         set status = 'finished',
             frozen_km = 130,
             finish_at = v_at,
             finish_seq = v_seq,
             event_at = v_at,
             event_seq = v_seq
       where race_id = v_race.id and user_id = rec.user_id and status = 'racing';
    else
      update pba_pbr.runners
         set status = 'time',
             frozen_km = v_km,
             event_at = coalesce(event_at, v_race.starts_at)
       where race_id = v_race.id and user_id = rec.user_id and status = 'racing';
    end if;
  end loop;

  v_elapsed := extract(epoch from (v_asof - v_race.starts_at));
  if v_elapsed is null or v_elapsed < 0 then
    v_elapsed := 0;
  end if;

  for rec in
    select bot_no, pace, phase, finish_at, frozen_km, motion_km, motion_at, slow_until
      from pba_pbr.bots
     where race_id = v_race.id and status = 'racing'
     order by bot_no
  loop
    v_km := pba_pbr.bot_official_km(
      null, rec.motion_km, rec.motion_at, rec.slow_until,
      rec.pace, rec.phase, v_race.starts_at, v_race.ends_at, v_asof
    );
    if (rec.finish_at is not null and rec.finish_at <= v_asof) or v_km >= numeric '130' then
      v_seq := nextval('pba_pbr.event_seq');
      update pba_pbr.bots
         set status = 'finished',
             frozen_km = 130,
             finish_at = coalesce(finish_at, v_asof),
             finish_seq = v_seq
       where race_id = v_race.id and bot_no = rec.bot_no and status = 'racing';
    else
      update pba_pbr.bots
         set status = 'time',
             frozen_km = v_km
       where race_id = v_race.id and bot_no = rec.bot_no and status = 'racing';
    end if;
  end loop;

  perform pba_pbr.apply_ranking(v_race.id);

  update pba_pbr.races
     set status = 'results',
         finished_at = coalesce(finished_at, clock_timestamp())
   where id = v_race.id
     and status in ('countdown', 'racing');

  update pba_pbr.rooms
     set status = 'results',
         results_expires_at = coalesce(results_expires_at, clock_timestamp() + interval '15 minutes')
   where id = v_race.room_id
     and status in ('lobby', 'countdown', 'racing');

  perform pba_pbr.archive_finished_race(v_race.id);
  perform pba_pbr.export_public_run_results(v_race.id);

  return true;
end;
$$;

revoke all on function pba_pbr.finalize_open_race(uuid) from public, anon, authenticated;
