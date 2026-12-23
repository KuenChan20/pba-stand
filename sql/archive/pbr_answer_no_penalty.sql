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
