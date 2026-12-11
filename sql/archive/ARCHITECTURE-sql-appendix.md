# PBA — SQL migration 附錄（原文）

> 由 `docs/ARCHITECTURE.md` 搬出嘅 SQL 附錄原文（2026-12-10 文件整理），內容未經刪改：
> - Part A：「Appendix — migration_v3.sql」「Appendix — migration_v4_privacy.sql」（原本喺 §20 之後、PART II 之前）
> - Part B：「附錄：v7.6.0 SQL migration」至檔尾
>
> **唔好因為呢度有 SQL 就重跑。** 已套用日期同可唔可以重跑，以 [`sql/README.md`](../README.md) 同 `docs/DEPLOY.md` 為準。SQL 只可喺官方 PBA 專案執行，**絕對不要**喺 MSA 執行。


# Part A — 早期 migration 附錄

### Appendix — migration_v3.sql (recorded here because `supabase/` never enters git)

```sql
create table if not exists public.question_attempts (
  id            bigint generated always as identity primary key,
  user_id       uuid references auth.users(id) on delete cascade,
  email         text,
  scientist_id  text,
  question_id   text,
  correct       boolean default false,
  elapsed       integer default 0,
  created_at    timestamptz default now()
);

alter table public.question_attempts enable row level security;

drop policy if exists "Anyone can read attempts" on public.question_attempts;
create policy "Anyone can read attempts" on public.question_attempts
  for select using (true);

drop policy if exists "Users insert own attempts" on public.question_attempts;
create policy "Users insert own attempts" on public.question_attempts
  for insert with check (auth.uid() = user_id);

create index if not exists question_attempts_qid_idx on public.question_attempts (question_id);
create index if not exists question_attempts_email_idx on public.question_attempts (email);
create index if not exists question_attempts_created_idx on public.question_attempts (created_at desc);
```

### Appendix — migration_v4_privacy.sql (v6.18; recorded here because `supabase/` never enters git)

```sql
-- ============================================================================
-- Supabase Migration v4 — Privacy lockdown (PBA v6.18)
-- 在 Supabase SQL Editor 貼上執行: https://rfmzuojgofcmjbestzfn.supabase.com
--
-- 目標:
--   * anon / 一般學生不能再直接 SELECT results / question_attempts / user_profiles
--     (原本 using(true) → 任何人用 anon key 都讀到全校 email)
--   * 排行榜改由 security definer RPC 回傳「暱稱 + 分數」,不含 email
--   * 教師權限改由 DB 表 public.pba_teachers 決定(theme.js teachers 只控 UI)
--   * 老師「包括」在排行榜內(v6.18 決定,兩個 RPC 均無排除老師條件)
--
-- 執行次序:
--   Part 0  檢查(唯讀)
--   Part A  只新增(舊前端仍可運作)→ 部署 v6.18 前端(supabase.js?v=13)
--   Part B  收緊 RLS(新前端上線、確認排行榜正常後才執行)
--   Part C  驗證 + anon curl 測試
--   ROLLBACK 緊急還原(只在 Part B 出事時用)
-- ============================================================================


-- ============================================================================
-- Part 0 — Pre-checks(唯讀,逐段執行看結果)
-- ============================================================================

-- 0.1 現有 policies
select tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('results', 'question_attempts', 'user_profiles')
order by tablename, policyname;

-- 0.2 RLS 已啟用?
select relname, relrowsecurity
from pg_class
where relnamespace = 'public'::regnamespace
  and relname in ('results', 'question_attempts', 'user_profiles');

-- 0.3 資料量 + email 欄健康度(空 email / 非學校域名 / 大小寫不一)
select
  count(*)                                                              as total_rows,
  count(*) filter (where email is null or email = '')                  as empty_email,
  count(*) filter (where lower(email) not like '%@lstyoungkhl.edu.hk') as non_school_email,
  count(*) filter (where email <> lower(email))                        as mixed_case_email,
  count(distinct lower(email))                                         as players
from public.results;

-- 0.4 email 與 auth.users 不一致的列(應為 0)
select count(*) as email_mismatch
from public.results r
join auth.users u on u.id = r.user_id
where lower(r.email) <> lower(u.email);

-- 0.5 名稱衝突檢查(以下物件應未存在)
select proname from pg_proc
where pronamespace = 'public'::regnamespace
  and proname in ('pba_is_school', 'pba_is_teacher', 'pba_identity_guard',
                  'pba_leaderboard', 'pba_leaderboard_run');
select to_regclass('public.pba_teachers') as pba_teachers_exists;


-- ============================================================================
-- Part A — Add-only(安全:不改現有 policy,舊前端照常運作)
-- ============================================================================

-- A.1 教師名單(DB 權限來源)。RLS 開啟 + 無 policy → 前端完全讀不到。
create table if not exists public.pba_teachers (
  email text primary key check (email = lower(email))
);
alter table public.pba_teachers enable row level security;
revoke all on public.pba_teachers from anon, authenticated;

insert into public.pba_teachers (email) values
  ('tkchan@lstyoungkhl.edu.hk')
on conflict (email) do nothing;

-- A.2 是否學校帳戶(JWT email 結尾 @lstyoungkhl.edu.hk)
create or replace function public.pba_is_school()
returns boolean
language sql
stable
set search_path = public
as $$
  select coalesce(lower(auth.jwt() ->> 'email') like '%@lstyoungkhl.edu.hk', false);
$$;

-- A.3 是否教師(security definer → 可讀 pba_teachers,不受其 RLS 限制)
create or replace function public.pba_is_teacher()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.pba_teachers t
    where t.email = lower(auth.jwt() ->> 'email')
  );
$$;

revoke all on function public.pba_is_school()  from public;
revoke all on function public.pba_is_teacher() from public;
grant execute on function public.pba_is_school()  to authenticated;
grant execute on function public.pba_is_teacher() to authenticated;

-- A.4 身份守衛:寫入時強制 user_id / email = 登入者本人(防偽造他人 email 上榜)
--     auth.uid() 為 null(SQL Editor / service_role)時不干預。
create or replace function public.pba_identity_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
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

drop trigger if exists pba_identity_guard on public.results;
create trigger pba_identity_guard
  before insert on public.results
  for each row execute function public.pba_identity_guard();

drop trigger if exists pba_identity_guard on public.question_attempts;
create trigger pba_identity_guard
  before insert on public.question_attempts
  for each row execute function public.pba_identity_guard();

-- A.5 索引(RPC 聚合 + 自己戰績 + 教師後台)
create index if not exists results_scientist_idx  on public.results (scientist_id);
create index if not exists results_user_idx       on public.results (user_id);
create index if not exists results_email_lower_idx on public.results (lower(email));
create index if not exists results_created_idx    on public.results (created_at desc);
create index if not exists question_attempts_user_idx on public.question_attempts (user_id);

-- A.6 對戰排行榜 RPC(不含 email)
--     排序: score DESC → S 數 DESC → 出戰 ASC(與舊前端一致)
--     回傳 top N(in_top)+ 自己一列(is_me,即使不在 top N)
--     老師包括在內(v6.18)。
drop function if exists public.pba_leaderboard(integer);
create or replace function public.pba_leaderboard(p_limit integer default 50)
returns table (
  rank     integer,
  nickname text,
  score    integer,
  battles  integer,
  s_count  integer,
  is_me    boolean,
  in_top   boolean
)
language sql
stable
security definer
set search_path = public
as $$
  with me as (
    select lower(auth.jwt() ->> 'email') as email
  ),
  src as (
    select lower(r.email) as email, r.nickname, r.score, r.rank, r.created_at
    from public.results r
    where public.pba_is_school()
      and r.scientist_id is distinct from 'RUN'
      and coalesce(r.email, '') <> ''
  ),
  agg as (
    select
      s.email,
      (array_agg(s.nickname order by s.created_at desc nulls last)
         filter (where coalesce(s.nickname, '') <> ''))[1]  as nickname,
      coalesce(sum(s.score), 0)::integer                     as score,
      count(*)::integer                                      as battles,
      count(*) filter (where s.rank = 'S')::integer          as s_count
    from src s
    group by s.email
  ),
  ranked as (
    select a.*,
           row_number() over (order by a.score desc, a.s_count desc, a.battles asc, a.email)::integer as rk
    from agg a
  )
  select
    x.rk,
    left(coalesce(x.nickname, ''), 20),
    x.score,
    x.battles,
    x.s_count,
    (x.email = (select email from me)),
    (x.rk <= greatest(1, least(coalesce(p_limit, 50), 200)))
  from ranked x
  where x.rk <= greatest(1, least(coalesce(p_limit, 50), 200))
     or x.email = (select email from me)
  order by x.rk;
$$;

-- A.7 Ball Run 排行榜 RPC(不含 email)
--     排序: 奪冠 DESC → score DESC → 最佳名次 ASC → 出賽 ASC(與舊前端一致)
--     老師包括在內(v6.18)。
drop function if exists public.pba_leaderboard_run(integer);
create or replace function public.pba_leaderboard_run(p_limit integer default 50)
returns table (
  rank     integer,
  nickname text,
  score    integer,
  battles  integer,
  wins     integer,
  best     integer,
  is_me    boolean,
  in_top   boolean
)
language sql
stable
security definer
set search_path = public
as $$
  with me as (
    select lower(auth.jwt() ->> 'email') as email
  ),
  src as (
    select lower(r.email) as email, r.nickname, r.score, r.created_at,
           case when r.rank ~ '^[0-9]+$' then r.rank::integer end as rk_num
    from public.results r
    where public.pba_is_school()
      and r.scientist_id = 'RUN'
      and coalesce(r.email, '') <> ''
  ),
  agg as (
    select
      s.email,
      (array_agg(s.nickname order by s.created_at desc nulls last)
         filter (where coalesce(s.nickname, '') <> ''))[1]  as nickname,
      coalesce(sum(s.score), 0)::integer                     as score,
      count(*)::integer                                      as battles,
      count(*) filter (where s.rk_num = 1)::integer          as wins,
      coalesce(min(s.rk_num) filter (where s.rk_num >= 1), 99)::integer as best
    from src s
    group by s.email
  ),
  ranked as (
    select a.*,
           row_number() over (order by a.wins desc, a.score desc, a.best asc, a.battles asc, a.email)::integer as rk
    from agg a
  )
  select
    x.rk,
    left(coalesce(x.nickname, ''), 20),
    x.score,
    x.battles,
    x.wins,
    x.best,
    (x.email = (select email from me)),
    (x.rk <= greatest(1, least(coalesce(p_limit, 50), 200)))
  from ranked x
  where x.rk <= greatest(1, least(coalesce(p_limit, 50), 200))
     or x.email = (select email from me)
  order by x.rk;
$$;

revoke all on function public.pba_leaderboard(integer)     from public;
revoke all on function public.pba_leaderboard_run(integer) from public;
revoke all on function public.pba_leaderboard(integer)     from anon;
revoke all on function public.pba_leaderboard_run(integer) from anon;
grant execute on function public.pba_leaderboard(integer)     to authenticated;
grant execute on function public.pba_leaderboard_run(integer) to authenticated;

-- A.8 快速自測(SQL Editor 無 JWT → pba_is_school() = false → 應回 0 列,屬正常)
select count(*) as rows_without_jwt from public.pba_leaderboard(50);


-- ============================================================================
-- Part B — Lockdown(v6.18 前端已部署並確認排行榜正常後才執行)
-- ============================================================================
-- ⚠️ 唔好一次過貼成個檔案執行:先跑 Part 0 + Part A,部署前端後再跑 Part B + C。
--    若舊前端(supabase.js?v=12)仍在線時跑 Part B,排行榜會只顯示自己一列。

-- B.1 results:只讀自己 + 教師讀全部;只准學校帳戶寫自己
drop policy if exists "Anyone can read results"        on public.results;
drop policy if exists "Users insert own results"       on public.results;
drop policy if exists "Own or teacher read results"    on public.results;
drop policy if exists "School users insert own results" on public.results;

create policy "Own or teacher read results" on public.results
  for select to authenticated
  using (auth.uid() = user_id or public.pba_is_teacher());

create policy "School users insert own results" on public.results
  for insert to authenticated
  with check (auth.uid() = user_id and public.pba_is_school());

-- B.2 question_attempts:同上
drop policy if exists "Anyone can read attempts"          on public.question_attempts;
drop policy if exists "Users insert own attempts"         on public.question_attempts;
drop policy if exists "Own or teacher read attempts"      on public.question_attempts;
drop policy if exists "School users insert own attempts"  on public.question_attempts;

create policy "Own or teacher read attempts" on public.question_attempts
  for select to authenticated
  using (auth.uid() = user_id or public.pba_is_teacher());

create policy "School users insert own attempts" on public.question_attempts
  for insert to authenticated
  with check (auth.uid() = user_id and public.pba_is_school());

-- B.3 user_profiles:只讀/寫自己(教師可讀)
drop policy if exists "Anyone can read profiles"        on public.user_profiles;
drop policy if exists "Users insert own profile"        on public.user_profiles;
drop policy if exists "Users update own profile"        on public.user_profiles;
drop policy if exists "Own or teacher read profiles"    on public.user_profiles;

create policy "Own or teacher read profiles" on public.user_profiles
  for select to authenticated
  using (auth.uid() = user_id or public.pba_is_teacher());

create policy "Users insert own profile" on public.user_profiles
  for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users update own profile" on public.user_profiles
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- B.4 anon 角色完全撤銷表權限(雙重保險)
revoke all on public.results           from anon;
revoke all on public.question_attempts from anon;
revoke all on public.user_profiles     from anon;


-- ============================================================================
-- Part C — Verification
-- ============================================================================

-- C.1 policies 應只剩上面 B.1–B.3 的 7 條,無 using(true)
select tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('results', 'question_attempts', 'user_profiles', 'pba_teachers')
order by tablename, policyname;

-- C.2 anon 權限(應全部 false)
select
  has_table_privilege('anon', 'public.results',           'select') as anon_results,
  has_table_privilege('anon', 'public.question_attempts', 'select') as anon_attempts,
  has_table_privilege('anon', 'public.user_profiles',     'select') as anon_profiles,
  has_table_privilege('anon', 'public.pba_teachers',      'select') as anon_teachers,
  has_function_privilege('anon', 'public.pba_leaderboard(integer)',     'execute') as anon_lb,
  has_function_privilege('anon', 'public.pba_leaderboard_run(integer)', 'execute') as anon_lb_run;

-- C.3 Triggers 已掛上
select tgrelid::regclass as tbl, tgname
from pg_trigger
where tgname = 'pba_identity_guard';

-- C.4 anon curl 測試(在 Terminal 執行;應全部失敗或回空陣列,絕不能回 email)
--
--   URL=https://rfmzuojgofcmjbestzfn.supabase.co
--   KEY=<anon / publishable key,見 js/theme.js>
--
--   # 表直讀 → 期望 401/42501 permission denied(或 [])
--   curl -s "$URL/rest/v1/results?select=email,nickname&limit=3"            -H "apikey: $KEY" -H "Authorization: Bearer $KEY"
--   curl -s "$URL/rest/v1/question_attempts?select=email&limit=3"            -H "apikey: $KEY" -H "Authorization: Bearer $KEY"
--   curl -s "$URL/rest/v1/user_profiles?select=user_id,display_name&limit=3" -H "apikey: $KEY" -H "Authorization: Bearer $KEY"
--   curl -s "$URL/rest/v1/pba_teachers?select=email"                         -H "apikey: $KEY" -H "Authorization: Bearer $KEY"
--
--   # RPC → 期望 permission denied for function(anon 無 execute)
--   curl -s -X POST "$URL/rest/v1/rpc/pba_leaderboard"     -H "apikey: $KEY" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"p_limit":5}'
--   curl -s -X POST "$URL/rest/v1/rpc/pba_leaderboard_run" -H "apikey: $KEY" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"p_limit":5}'
--
-- C.5 瀏覽器手動測試(學生帳戶 + 老師帳戶各一次)
--   * Records 排行榜 / Ball Run 排行榜正常顯示暱稱、分數,自己一列高亮,「你的排名」正確
--   * DevTools Network:rpc/pba_leaderboard 回應無 email 欄
--   * 打一場 → results / question_attempts 寫入成功,首頁戰績(myProgress)正常
--   * 改暱稱 → 儲存成功、重新整理仍在
--   * 老師帳戶:教師後台三個榜正常(需 pba_is_teacher() = true);老師亦出現在排行榜


-- ============================================================================
-- EMERGENCY ROLLBACK(只在 Part B 後前端壞掉時執行;還原 v6.17 公開讀取狀態)
-- ============================================================================
-- grant select, insert on public.results           to anon;
-- grant select, insert on public.question_attempts to anon;
-- grant select, insert, update on public.user_profiles to anon;
--
-- drop policy if exists "Own or teacher read results"     on public.results;
-- drop policy if exists "School users insert own results" on public.results;
-- create policy "Anyone can read results" on public.results for select using (true);
-- create policy "Users insert own results" on public.results for insert with check (auth.uid() = user_id);
--
-- drop policy if exists "Own or teacher read attempts"     on public.question_attempts;
-- drop policy if exists "School users insert own attempts" on public.question_attempts;
-- create policy "Anyone can read attempts" on public.question_attempts for select using (true);
-- create policy "Users insert own attempts" on public.question_attempts for insert with check (auth.uid() = user_id);
--
-- drop policy if exists "Own or teacher read profiles" on public.user_profiles;
-- drop policy if exists "Users insert own profile"     on public.user_profiles;
-- drop policy if exists "Users update own profile"     on public.user_profiles;
-- create policy "Anyone can read profiles" on public.user_profiles for select using (true);
-- create policy "Users insert own profile" on public.user_profiles for insert with check (auth.uid() = user_id);
-- create policy "Users update own profile" on public.user_profiles for update using (auth.uid() = user_id);
--
-- -- 如需連 trigger 一併移除:
-- -- drop trigger if exists pba_identity_guard on public.results;
-- -- drop trigger if exists pba_identity_guard on public.question_attempts;
--
-- 注意:rollback 後 v6.18 前端(RPC)仍可運作;Part A 物件可保留。
```

---


# Part B — v7.6.0 之後 SQL 附錄

## 附錄：v7.6.0 SQL migration（需人手執行）

> `sql/` 已入 git（Pages／Vercel 部署會排除）；以下係同一份 migration 嘅完整記錄。喺 Supabase SQL Editor 執行一次。

```sql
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

```


## 附錄：v7.8.0 SQL migration（需人手執行）

> `sql/pbr_skills_recharge.sql` 已入 git（部署會排除）。先執行 v7.6.0 migration，再喺 Supabase SQL Editor 執行呢份一次。

```sql
-- v7.8.0: one charge at the start; both skills recharge only on a correct answer.
-- Run once in Supabase Dashboard SQL Editor. Additive/replaces functions only.
-- Requires the v7.6.0 migration (pbr_scientist_stand.sql) to have been applied.

alter table pba_pbr.runners alter column golden_left set default 1;
alter table pba_pbr.seats alter column stand_left set default 1;

-- state_json: expose the authoritative stand charge to the client.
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

-- Stand Attack: remove the 25 s timer; cooldown and server target rules stay.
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

  /* v7.8.0: no time-based recharge; only a correct answer restores a charge. */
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
         stand_ready_at = v_now + interval '6 seconds'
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

-- Correct answer restores one Golden Spin AND one Stand Attack charge (max 3).
create or replace function pba_pbr.submit_answer_guarded(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security definer set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_before integer;
  v_after integer;
  v_res jsonb;
begin
  if v_room is not null then
    select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
    if v_race_id is not null and exists (
      select 1 from pba_pbr.runners
       where race_id = v_race_id and user_id = v_uid and slow_until > clock_timestamp()
    ) then perform pba_pbr.boom('stand_slowed'); end if;
  end if;
  if v_race_id is not null then
    select coalesce(correct_n, 0) into v_before from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
  end if;
  v_res := pba_pbr.submit_answer(p_ord, p_choice, p_idem, p_arm);
  if v_race_id is not null then
    select coalesce(correct_n, 0) into v_after from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
    if v_after > v_before then
      /* v7.8.0: both skills recharge only on a correct answer, cap 3. */
      update pba_pbr.runners
         set golden_left = least(3, golden_left + 1)
       where race_id = v_race_id and user_id = v_uid;
      update pba_pbr.seats
         set stand_left = least(3, stand_left + 1), stand_recharge_at = null
       where room_id = v_room and user_id = v_uid;
      return pba_pbr.publish(v_room, v_uid);
    end if;
  end if;
  return v_res;
end;
$$;

-- The public wrapper already points at submit_answer_guarded; recreate it so
-- the new signature/body is picked up after paste.
create or replace function public.pba_pbr_submit(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.submit_answer_guarded(p_ord, p_choice, p_idem, p_arm); end; $$;

```


## 附錄：v7.8.1 SQL migration（需人手執行）

> 執行完 v7.8.0 後再執行呢份。

```sql
-- v7.8.1: a wrong answer refunds the Golden Spin charge spent on the question.
-- Correct answers still grant +1 to BOTH skills (max 3); wrong answers grant
-- nothing but never reduce existing charges. Run once after v7.8.0.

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
  v_res jsonb;
begin
  if v_room is not null then
    select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
    if v_race_id is not null and exists (
      select 1 from pba_pbr.runners
       where race_id = v_race_id and user_id = v_uid and slow_until > clock_timestamp()
    ) then perform pba_pbr.boom('stand_slowed'); end if;
  end if;
  if v_race_id is not null then
    select coalesce(correct_n, 0), coalesce(golden_armed, false)
      into v_before, v_armed from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
  end if;
  v_res := pba_pbr.submit_answer(p_ord, p_choice, p_idem, p_arm);
  if v_race_id is not null then
    select coalesce(correct_n, 0) into v_after from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
    if v_after > v_before then
      /* v7.8.0: both skills recharge only on a correct answer, cap 3. */
      update pba_pbr.runners
         set golden_left = least(3, golden_left + 1)
       where race_id = v_race_id and user_id = v_uid;
      update pba_pbr.seats
         set stand_left = least(3, stand_left + 1), stand_recharge_at = null
       where room_id = v_room and user_id = v_uid;
      return pba_pbr.publish(v_room, v_uid);
    end if;
    if v_armed or coalesce(p_arm, false) then
      /* v7.8.1: refund the charge spent to open the question. A wrong answer
         stores nothing, but never reduces the charges already held. */
      update pba_pbr.runners
         set golden_left = least(3, golden_left + 1)
       where race_id = v_race_id and user_id = v_uid;
      return pba_pbr.publish(v_room, v_uid);
    end if;
  end if;
  return v_res;
end;
$$;

create or replace function public.pba_pbr_submit(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.submit_answer_guarded(p_ord, p_choice, p_idem, p_arm); end; $$;

```


## 附錄：v7.9.0 SQL migration（需人手執行）

> 先執行 v7.6.0 → v7.8.0 → v7.8.1，再執行呢份。`sql/pbr_stand_answer_gate.sql` 已入 git。

```sql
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

```

## 附錄：v7.11.0 SQL migration（需人手執行）

> 先執行 v7.6.0 → v7.8.0 → v7.8.1 → v7.9.0，再執行呢份。檔案：`sql/pbr_topic_rooms.sql`。

```sql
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
```

## 附錄：v7.12.0 SQL migration（需人手執行）

> 先執行 v7.6.0 → v7.8.0 → v7.8.1 → v7.9.0 → v7.11.0，再執行呢份。檔案：`sql/pbr_cooldown_skills.sql`。
> 完成後技能冇次數，只有 server 權威的冷卻時間；`golden_left`／`stand_left` 欄位保留但前端唔再使用。

```sql
-- v7.12.0: Ball Run skills are cooldown-only (no charge counters), and the
-- Stand Attack broadcast carries the attacker so every client draws the
-- purple arrow from the caster to the target.
-- Run once in Supabase Dashboard SQL Editor.
-- Requires v7.6.0 -> v7.8.0 -> v7.8.1 -> v7.9.0 -> v7.11.0 to be applied.

alter table pba_pbr.runners add column if not exists golden_ready_at timestamptz;
alter table pba_pbr.runners add column if not exists stand_ready_at timestamptz;

create or replace function pba_pbr.arm_golden()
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
  v_now timestamptz := clock_timestamp();
begin
  perform pba_pbr.enforce_rate('arm', 10, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  perform pba_pbr.tick(v_room, v_uid);
  select * into v_race from pba_pbr.races
   where room_id = v_room and status = 'racing'
   order by created_at desc limit 1;
  if not found then
    perform pba_pbr.boom('not_racing');
  end if;
  select * into v_run from pba_pbr.runners
   where race_id = v_race.id and user_id = v_uid
   for update;
  if v_run.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;
  if v_run.lock_until is not null and v_now < v_run.lock_until then
    perform pba_pbr.boom('stumble');
  end if;
  if v_run.golden_armed then
    return pba_pbr.state_json(v_room, v_uid);
  end if;
  if v_run.golden_ready_at is not null and v_now < v_run.golden_ready_at then
    perform pba_pbr.boom('golden_cooldown');
  end if;
  update pba_pbr.runners
     set golden_armed = true
   where race_id = v_race.id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.arm_stand()
returns jsonb
language plpgsql security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_now timestamptz := clock_timestamp();
  v_mykm numeric;
begin
  perform pba_pbr.enforce_rate('stand', 8, interval '1 minute');
  if v_room is null then perform pba_pbr.boom('not_in_room'); end if;
  select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
  if v_race_id is null then perform pba_pbr.boom('race_locked'); end if;
  if not exists (select 1 from pba_pbr.seats where room_id = v_room and user_id = v_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid
                and (coalesce(stand_pending, false)
                     or (stand_ready_at is not null and v_now < stand_ready_at))) then
    perform pba_pbr.boom('stand_cooldown');
  end if;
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
  update pba_pbr.runners set stand_pending = true
   where race_id = v_race_id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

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
                payload => jsonb_build_object(
                  'attacker', v_uid::text,
                  'target', v_target.user_id::text,
                  'at', v_now::text
                ),
                event => 'stand', topic => 'pbr:' || v_room::text, private => true
              );
            exception when others then raise warning 'pbr stand broadcast skipped: %', sqlerrm;
            end;
          end if;
        end if;
      end if;
      update pba_pbr.runners
         set stand_pending = false,
             stand_ready_at = case when v_stand_pending then v_now + interval '6 seconds' else stand_ready_at end,
             golden_ready_at = case when v_armed then v_now + interval '3 seconds' else golden_ready_at end
       where race_id = v_race_id and user_id = v_uid;
      return pba_pbr.publish(v_room, v_uid);
    end if;
    update pba_pbr.runners
       set stand_pending = false,
           stand_ready_at = case when v_stand_pending then v_now + interval '6 seconds' else stand_ready_at end,
           golden_ready_at = case when v_armed then v_now + interval '5 seconds' else golden_ready_at end
     where race_id = v_race_id and user_id = v_uid;
    return pba_pbr.publish(v_room, v_uid);
  end if;
  return v_res;
end;
$$;

-- state_json: add golden_ready_at / stand_ready_at to state.race.you.
-- Full definition: sql/pbr_cooldown_skills.sql (based on v7.11.0 rooms.topics version).
```

## 附錄：v7.13.0 聯機 180 秒／130 KM（人手 SQL，正式庫已於 2026-11-25 套用；**分數公式已被 v7.19.0 取代，見下節**）

> 正式庫在跑這份之前仍是 120 秒／60 KM／巡航 0.05。沒有比賽進行時才貼上。先跑 SQL，再發佈 `pbr-logic.js?v=7` 與 `pbr-online.js?v=20`。不要為了 v7.12.0 的 `v_uid` 錯字重跑 `sql/pbr_cooldown_skills.sql`；正式庫已是 `p_uid`，記錄在 `sql/pbr_state_json_stand_left_p_uid.sql`。
>
> 完整腳本（已入 git）：`sql/pbr_online_180s_130km.sql`。它整段替換目前正式庫上的 `official_km`、`score_answer`、`bot_km`、`bot_pace`、`bot_finish_seconds`、電腦補位版 `start_race`、電腦補位版 `tick`，以及 `submit_answer` 的衝線判斷。`state_json` 不用改，它呼叫 `official_km` 同 `bot_km`。歷史檔 `sql/pbr_setup.sql`、`sql/pbr_bot_fill_upgrade.sql`、`sql/pbr_bot_fill_rollback.sql`、`sql/pbr_score_tighten.sql` 頂部已加警告，重跑會把舊規則寫回去。

對照（單人 `js/app.js` 常數未改）：

| 項目 | 值 |
|---|---|
| 時長 | 180 秒（`ends_at = starts_at + 180 seconds`） |
| 終點 | 130 KM。先被伺服器確認到達的人是冠軍，`frozen_km = 130`。時鐘繼續到其餘人完結或 180 秒。DNF 不能當冠軍。成績只留在房。 |
| 巡航 | 0.56 km/s（`official_km` 同客戶端 `DRIFT`）。未凍結的距離封頂 130。 |
| 不答題 | 0.56 × 180 = **100.8 KM**（到不了終點）。餘下 **29.2 KM** 靠答題。 |
| 答對 | `2.5 + least(greatest(combo - 1, 0) * 0.3, 1.5) + (elapsed <= 4 ? 0.5 : 0) + (golden ? 6.5 : 0)` |
| 例子 | 普通 2.5；快答 3.0；滿連打加快答 4.5；再加黃金 11.0。十二次普通答對是 30 KM，剛好在鐘響前衝線。一次最高分是 11 KM，唔會幾題就衝完。 |
| 分數從哪裡來 | 2.5 = 單人即時 1 KM + 普通爆發 2.2 秒×2.2 相對巡航約 1.5 KM。黃金 6.5 = 單人黃金 +4 +（黃金爆發 3.6 秒×3.0 約 4.0 KM − 普通爆發 1.5 KM）。快答改為對齊單人的 4 秒 +0.5；舊聯機是 6 秒 +1，當時巡航只有 0.05，爆發未計入分數。 |
| 電腦 | 舊 pace × 13/9，即 `(130/180) / (60/120)`。1 號電腦約 0.734 km/s，大約 177 秒到 130 KM。5 號約 0.560 km/s，接近不答題的人。`bot_km` 封頂 130，完賽搜尋 0–180 秒。 |
| 衝線 | `tick` 在 `scored_km < 130` 且官方距離已到 130 時，用 `starts_at + (130 - scored_km) / 0.56` 倒填時間。`submit_answer` 在答題當下若 `official_km >= 130` 就完賽。舊的 `scored_km >= 60` 會在答題分只有 60 時完賽，官方距離仍未到 130，已刪。 |

```sql
-- Canonical file: sql/pbr_online_180s_130km.sql
-- score_answer body:
select numeric '2.5'
  + least(greatest(p_combo - 1, 0) * numeric '0.3', numeric '1.5')
  + case when p_elapsed <= numeric '4' then numeric '0.5' else 0 end
  + case when p_golden then numeric '6.5' else 0 end;
```



## 附錄：v7.27.0 聯機累計榜＋成就（人手 SQL，**已於 2026-11-29 在正式庫執行，不要重跑**）

> 完整腳本：`sql/pbr_results_achv.sql`（DEPLOY 步驟 23）。已於 2026-11-29 在正式庫套用。不要重跑步驟 1–22。基線仍是 180 秒／130 KM／巡航 0.56。

| 項目 | 內容 |
|------|------|
| 導出 | `finalize_open_race` → `apply_ranking` → `export_public_run_results`：每位 `pba_pbr.runners` 真人一列 `public.results`（RUN／zone 0／score＝四捨五入 KM／total＝答題數／rank＝名次文字）。 |
| 冪等 | `pba_pbr.public_run_exports(race_id,user_id)`；已 `results` 的場次再 finalize 仍會補導出。 |
| 身份 | 交易 GUC `pba.allow_run_export=on` 時 `pba_identity_guard` 不把 `user_id` 改成 JWT，仍要求 email `@lstyoungkhl.edu.hk`。 |
| 棄權 | 名次沿用 `apply_ranking`（距離＋完賽序）；客戶端 toast 與單人同一套 `run_*` 成就。 |
| 不做 | 電腦、課程解鎖、XP、`question_attempts`。 |
| 凍結 KM | finalize 改呼叫帶 surface／contact／wind 的 `human_official_km`。 |
| 前端 | `applyOnlineRunFinish`；`app.js?v=117`、`pbr-online.js?v=36`。 |

## 附錄：v7.26.0 聯機駕駛對齊單人（人手 SQL，**已於 2026-11-29 在正式庫執行，不要重跑**）

> 完整腳本：`sql/pbr_drive_align.sql`（DEPLOY 步驟 22）。已於 2026-11-29 在正式庫套用。不要重跑步驟 1–21。基線仍是 180 秒／130 KM／巡航 0.56。

| 項目 | 內容 |
|------|------|
| 新欄 | `runners.surface_mult`／`contact_until`／`contact_mult`；`races.wind_angle`／`wind_until`。 |
| 風 | 賽事共用；`tick` 每 18s 換向；`race_wind_mult = 1 − 0.1·cos(angle)`（對齊單人直線近似）。 |
| 軟沙 | `surface_from_lat`：\|lat\|≤12 → 1；≤19 → 過渡至 0.91；以外 0.78。由 `pba_pbr_drive_sync` 寫入。 |
| 碰撞 | `p_hit='prop'` → contact ×0.55／800ms；`bump` → ×0.9／300ms（唔蓋過更強 contact）。 |
| Cruise | `cruise_rate`／`accrue_cruise`／`human_official_km`／`finish_cross_at` 加 trailing 可選參數（舊 呼叫仍可用 default）。 |
| RPC | `public.pba_pbr_drive_sync(p_lat, p_hit)` — `authenticated` only；速率約 30/min。 |
| 馬蹄弧 | `claim_pickup`：同一 group 兩 pad 都 claim 後 `scored_km + 1`（對齊單人 ARC +1）。 |
| 前端 | 聯機 `flushDriveSync`、風向 HUD、撞車 toast；簡報寫明駕駛與單人相同。Fill-bots 暫仍用 pace 公式（無風／軟沙）。 |

## 附錄：v7.19.0 聯機官方運動／技能對齊（人手 SQL，**已於 2026-11-26 在正式庫執行，不要重跑**）

> 完整腳本：`sql/pbr_skill_align.sql`（DEPLOY 步驟 21）。已於 2026-11-26 在正式庫套用。不要重跑步驟 1–21。基線仍是 180 秒／130 KM／巡航 0.56。

| 項目 | 內容 |
|------|------|
| 即時分 `score_answer` | `1.0 + least(greatest(combo-1,0)*0.3, 1.5) + (elapsed<=4 ? 0.5 : 0) + (golden ? 4.0 : 0)`。例子：普通慢答 1.0；快答 1.5；慢答黃金 5.0；滿連打+快答+黃金 7.0。 |
| Live burst | 黃金答對 → `burst_mult=3.0`／`burst_until=+3.6s`；非黃金答對 → `2.2`／`2.2s`。 |
| 分段累積 | `scored_km` 只記即時獎；`motion_km`+`motion_at` 累積巡航；`official = min(130, scored + accrue)`。改視窗前先 accrue。 |
| 替身 | 官方巡航 ×0.55／2.5s；目標含 fill-bots；距離用官方 KM；真人 `UPDATE ... WHERE race_id AND user_id`。 |
| Pickup | `pba_pbr_claim_pickup`；表 `pickup_claims(race_id,user_id,boost_index)`；×1.6／3s；不可重疊 window；同 pad 同人一場一次。 |
| 舊 v7.13 分數 | 2.5／6.5 烘焙爆發已不再使用；正式庫已切換至上列即時分與 live 視窗。 |


## 附錄：v7.15.2 離開完賽＋卡住紀錄清理（人手 SQL，已於 2026-11-25 在正式庫執行；不要重跑）

> 完整腳本：先 `sql/pbr_cleanup_stuck_races.sql`，再 `sql/pbr_leave_finish_race.sql`。然後才跑下面的 v7.15.0 nearest／shuffle。需要 v7.13.0 的 180 秒／130 KM 已經套用。不要重跑 setup、bot fill、score tighten、整份 cooldown 或 180 秒檔。不要把這兩份同 nearest／shuffle 混成一檔。

`sql/pbr_cleanup_stuck_races.sql` 是可重複的資料清理：只處理房間已關、已過 `ends_at`、或已無真人座位，但仍是 `countdown`／`racing` 的比賽（`finalize_open_race` → `results`、寫 `finished_at`、`apply_ranking` upsert，不刪 `results`），並刪已關房的座位以及最新一場已是 dnf／quit 的座位。進行中（房間仍開、未過時、仍有真人座位）的比賽不動。

`sql/pbr_leave_finish_race.sql` 新增同一份 `pba_pbr.finalize_open_race`，並替換現行（180 秒檔）的 `tick`、setup 裡的 `leave_room` 和 `sweep_limited`。最後一個真人座位離開時先完賽再關房；房主若不是最後一個離開，只交房主、比賽繼續。`tick` 在房間已關時仍會收尾。30 秒斷線寬限後刪 dnf 座位；`already_in_room` 本身不變。賽程仍是 180 秒／130 KM／巡航 0.56。

## 附錄：v7.15.0 替身最近目標＋每人題序（人手 SQL，已於 2026-11-25 在正式庫執行；不要重跑）

> 完整腳本：`sql/pbr_stand_nearest.sql`，然後 `sql/pbr_per_player_shuffle.sql`。先跑完上面的 v7.15.2 清理與 leave／tick 修復，再在無人正在倒數或比賽時，以 postgres 在 SQL Editor 各跑一次。卡住而仍是 `racing` 的列會令 shuffle 拒絕。需要 v7.12.0 冷卻同 v7.13.0 的 180 秒／130 KM 已經套用。不要重跑 `sql/pbr_setup.sql`、`sql/pbr_bot_fill_upgrade.sql`、`sql/pbr_bot_fill_rollback.sql`、`sql/pbr_score_tighten.sql`、整份 `sql/pbr_cooldown_skills.sql` 或 `sql/pbr_online_180s_130km.sql`。
>
> 兩份檔替換的函數簽名不變，`CREATE OR REPLACE` 會保留原有 grant。真人座位仍然 1–6。

`sql/pbr_stand_nearest.sql` 只替換 `pba_pbr.arm_stand()` 同 `pba_pbr.submit_answer_guarded(integer, integer, uuid, boolean)`。目標由「前方 25 KM」改為距離 25 KM 以內最近的其他真人：

```sql
-- arm_stand existence check, and the same predicate in submit_answer_guarded:
where race_id = v_race_id
  and user_id is not null
  and user_id <> v_uid
  and status = 'racing'
  and abs(scored_km - v_mykm) <= 25
-- guarded pick, replacing order by random():
order by abs(scored_km - v_mykm) asc, seat_no asc, user_id asc
limit 1;
```

`boom('no_target')` 代碼不變。客戶端文案改為「沒有可攻擊的對手。」減速仍是 `slow_until = now + interval '2.5 seconds'`。廣播仍是 `attacker`、`target`、`event = 'stand'`。答對黃金冷卻 3 秒、替身 6 秒；答錯黃金 5 秒、替身 6 秒。電腦不在 `runners`，不是目標。

`sql/pbr_per_player_shuffle.sql` 在有人處於 `countdown` 或 `racing` 時會 `raise` 並不改資料。通過後：

- `snapshot_items` 加 `user_id uuid not null`。主鍵由 `(race_id, ord)` 改為 `(race_id, user_id, ord)`。`user_id` 為空的舊共用牌組（已結束賽事）會刪掉，成績頁不讀題目。
- `shuffle_snapshot(uuid, jsonb)`：先刪該場舊列，再為每個 `runners.user_id` 各洗一次題序同選項。沒有 runner 時 `boom('bad_phase')`。雜湊含公開欄位同 `user_id`，不含 `answer_idx`。
- `start_race()`：沿用 v7.13.0 本體（`ends_at = starts_at + interval '180 seconds'`、就緒門檻、題庫一致、`lock_bots`）。先插入 runners 同 `lock_bots`，再呼叫 `shuffle_snapshot`。
- `submit_answer(...)`：`count(*)` 同 `answer_idx` 都加 `user_id = v_uid`，`ord = p_ord % v_count`。完賽仍是 `official_km >= numeric '130'`。`score_answer`、連打、黃金、冪等、答錯鎖 2 秒不變。
- `state_json(uuid, uuid)`：`race.questions` 只回傳呼叫者的公開列表（`qid`、`prompt`、`options`、`ord`），仍然沒有 `answer_idx`。`stand_left` 子查詢保持 `s.user_id = p_uid`。課題、電腦、冷卻、黃金／替身 ready 欄位保留。

```sql
-- Canonical files: sql/pbr_stand_nearest.sql , sql/pbr_per_player_shuffle.sql
-- questions filter inside state_json:
where race_id = v_race.id
  and user_id = p_uid;
-- submit_answer finish check is unchanged:
if v_official >= numeric '130' then
```

## 附錄：v7.18.0 Phase 1 聯機場次存檔（人手 SQL，已於 2026-11-26 在正式庫執行）

Canonical file: `sql/pbr_race_archive.sql`（可重複）。在 `sql/pbr_cap20.sql` 之後貼一次。不要重跑 setup、bot fill、score tighten、180 秒檔、cleanup／leave／nearest／shuffle、read_state、cap20。不改 Realtime “Allow public access”，不 expose schema `pba_pbr`。

- 新表（對 live `rooms`／`races` **無** FK／ON DELETE CASCADE）：`pba_pbr.archive_races`（`source_race_id` unique）、`archive_roster`、`archive_submissions`、`archive_snapshot_items`、`race_nicknames`。
- `pba_pbr.archive_finished_race(uuid)`：冪等 upsert；從 `pba_pbr.results` + seats／nicknames 抄真人名單；有資料時順便抄 submissions／snapshot_items（供 Phase 2；本階段無逐題 UI）。
- `finalize_open_race`（以 leave_finish 現行本體為底）完賽後呼叫 archive；`leave_room`／`tick` 刪座位前 `remember_runner_name`。
- 公開 RPC：`public.pba_pbr_teacher_races()`、`public.pba_pbr_teacher_race_roster(uuid)` — 內部 `pba_is_teacher()`；只 grant `authenticated`；回傳暱稱，無 email／user_id。
- 聯機仍不寫 `public.results`／`pba_leaderboard_run`；無短 TTL。

## 附錄：v7.17.0 真人上限 20（人手 SQL，已於 2026-11-26 在正式庫執行）

Canonical file: `sql/pbr_cap20.sql`（可重複）。不要重跑 setup、bot fill、score tighten、180 秒檔、cleanup／leave／nearest／shuffle、read_state 修復。不改 Realtime “Allow public access”，不 expose schema `pba_pbr`。

- `rooms.cap` 預設與 check 改為 20；既有房 `UPDATE` 到 20。
- `seats.seat_no`／`runners.seat_no` check 改為 1–20。
- `join_room` 空位：`generate_series(1, 20)`。
- `lock_bots`：補位目標仍是 6（`v_humans >= 6` 不加電腦；`v_need := 6 - v_humans`）。
- `state_json`：`room.cap` 用 `coalesce(v_room.cap, 20)`；大廳 `computers` 仍只在 `bot_fill and v_humans < 6` 時預覽 `6 - v_humans` 台；比賽中 bot 虛擬座位仍是 `6 + bot_no`。

```sql
-- join empty-seat allocation
from generate_series(1, 20) as s(n)
-- lobby bot preview (fill target stays 6)
when v_room.status = 'lobby' and v_room.bot_fill and v_humans < 6 then (
  ... pick_bots(v_room.route_id, 6 - v_humans) ...
)
```
