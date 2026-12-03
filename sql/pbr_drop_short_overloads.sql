-- Record of the short-overload drops already applied on official PBA
-- (project rfmzuojgofcmjbestzfn) only. Do NOT run this file again.
-- Do NOT run it on MSA (uzblgjlppsoiweecbvln) or any other database.
--
-- Why it exists: CREATE OR REPLACE FUNCTION replaces one signature.
-- sql/pbr_drive_align.sql added longer cruise_rate / accrue_cruise /
-- finish_cross_at / human_official_km functions with defaults, and left
-- the shorter sql/pbr_skill_align.sql overloads in place. A call that
-- matches both (submit_answer's 9-arg accrue_cruise on the correct-answer
-- path, and the 11-arg human_official_km inside leave/tick) is Postgres
-- 42725. Wrong answers never call accrue_cruise, so only correct answers
-- rolled back.
--
-- Already applied manually, before this file was added to the repo:
--   2026-12-02  DROP 11-arg human_official_km (DEPLOY step 25, before
--               sql/pbr_leave_immediate.sql)
--   2026-12-03  DROP 9-arg accrue_cruise, 5-arg cruise_rate,
--               10-arg finish_cross_at
-- Short calls now resolve to the longer defaulted functions.
-- Re-running sql/pbr_skill_align.sql would recreate the short overloads
-- and bring 42725 back. Future migrations that add defaulted arguments
-- must DROP the old signature in the same file, before any short call.
--
-- This script refuses to drop a short overload unless the longer one is
-- already present, so it cannot delete the only copy of a motion helper.

do $drop_short_overloads$
declare
  v_long text;
  v_short text;
  v_pair text[];
begin
  foreach v_pair slice 1 in array array[
    array[
      'pba_pbr.cruise_rate(timestamp with time zone,numeric,timestamp with time zone,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,numeric,numeric)',
      'pba_pbr.cruise_rate(timestamp with time zone,numeric,timestamp with time zone,timestamp with time zone,timestamp with time zone)'
    ],
    array[
      'pba_pbr.accrue_cruise(numeric,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,numeric,numeric)',
      'pba_pbr.accrue_cruise(numeric,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone)'
    ],
    array[
      'pba_pbr.finish_cross_at(numeric,numeric,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,numeric,numeric)',
      'pba_pbr.finish_cross_at(numeric,numeric,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone)'
    ],
    array[
      'pba_pbr.human_official_km(numeric,numeric,numeric,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,numeric,numeric)',
      'pba_pbr.human_official_km(numeric,numeric,numeric,timestamp with time zone,timestamp with time zone,numeric,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone,timestamp with time zone)'
    ]
  ]
  loop
    v_long := v_pair[1];
    v_short := v_pair[2];
    if to_regprocedure(v_long) is null then
      raise exception 'refusing to drop % because % is missing', v_short, v_long;
    end if;
    execute 'drop function if exists ' || v_short;
  end loop;
end
$drop_short_overloads$;
