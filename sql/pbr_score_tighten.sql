-- WARNING (v7.13): do not re-run this after sql/pbr_online_180s_130km.sql.
-- It puts back the 60 KM-era score: 2 + combo up to 4 + quick within 6s +1 + golden 4.
--
-- Ball Run distance tighten. Run once in the Supabase SQL Editor.
-- Does not change rooms, bots, or leaderboards.
-- Old: 4 + least((combo-1)*2, 10) + (elapsed <= 6 ? 1 : 0) + (golden ? 8 : 0)
-- New: 2 + least((combo-1)*1, 4) + (elapsed <= 6 ? 1 : 0) + (golden ? 4 : 0)
create or replace function pba_pbr.score_answer(
  p_combo integer,
  p_elapsed numeric,
  p_golden boolean
) returns numeric
language sql
immutable
as $$
  select numeric '2'
    + least(greatest(p_combo - 1, 0) * numeric '1', numeric '4')
    + case when p_elapsed <= numeric '6' then numeric '1' else 0 end
    + case when p_golden then numeric '4' else 0 end;
$$;
