-- Ball Run online rollback. Drops only pba_pbr objects and the public pba_pbr_* wrappers.
-- Does not alter public.results, question_attempts, user_profiles, pba_is_school,
-- pba_is_teacher, pba_leaderboard, or any other existing policy.
-- Realtime policies removed here are only the two named pba_pbr_* policies.

do $rt$
begin
  if to_regclass('realtime.messages') is not null then
    execute 'drop policy if exists pba_pbr_realtime_recv on realtime.messages';
    execute 'drop policy if exists pba_pbr_realtime_presence on realtime.messages';
  end if;
end
$rt$;

drop function if exists public.pba_pbr_create_room(text);
drop function if exists public.pba_pbr_join(text);
drop function if exists public.pba_pbr_leave();
drop function if exists public.pba_pbr_upload_bank(jsonb);
drop function if exists public.pba_pbr_ready(boolean);
drop function if exists public.pba_pbr_start();
drop function if exists public.pba_pbr_arm();
drop function if exists public.pba_pbr_submit(integer, integer, uuid, boolean);
drop function if exists public.pba_pbr_state();
drop function if exists public.pba_pbr_rematch();
drop function if exists public.pba_pbr_dismiss();
drop function if exists public.pba_pbr_bot_fill(boolean);

drop schema if exists pba_pbr cascade;
