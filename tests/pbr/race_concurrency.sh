#!/bin/bash
# Two concurrent submits of the same idempotency key, and two concurrent state reads after drift is armed.
set -euo pipefail
DB="${PBR_TEST_DB:-pba_pbr_test}"
psqlq() { psql -d "$DB" -v ON_ERROR_STOP=1 -qAt "$@"; }

setup="$(psqlq -c "begin; select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000190', true); select set_config('request.jwt.claims','{\"sub\":\"00000000-0000-4000-8000-000000000190\",\"email\":\"racer190@lstyoungkhl.edu.hk\",\"user_metadata\":{\"full_name\":\"Racer 190\"}}', true); set local role authenticated; select public.pba_pbr_create_room('5')::text; commit;")"
code="$(printf '%s\n' "$setup" | python3 -c 'import json,sys; print(json.loads([ln for ln in sys.stdin.read().splitlines() if ln.startswith("{")][-1])["room"]["code"])')"
room="$(printf '%s\n' "$setup" | python3 -c 'import json,sys; print(json.loads([ln for ln in sys.stdin.read().splitlines() if ln.startswith("{")][-1])["room"]["id"])')"
bank='{"questions":[{"qid":"q1","prompt":"C?","options":["a","b","c","d"],"answer":0}]}'
for n in 190 191; do
  psqlq -c "begin; select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-$(printf '%012d' $n)', true); select set_config('request.jwt.claims','{\"sub\":\"00000000-0000-4000-8000-$(printf '%012d' $n)\",\"email\":\"racer${n}@lstyoungkhl.edu.hk\",\"user_metadata\":{\"full_name\":\"Racer ${n}\"}}', true); set local role authenticated; select public.pba_pbr_join('${code}'); select public.pba_pbr_upload_bank('${bank}'::jsonb); select public.pba_pbr_ready(true); commit;" >/dev/null
done
psqlq -c "begin; select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000190', true); select set_config('request.jwt.claims','{\"sub\":\"00000000-0000-4000-8000-000000000190\",\"email\":\"racer190@lstyoungkhl.edu.hk\",\"user_metadata\":{\"full_name\":\"Racer 190\"}}', true); set local role authenticated; select public.pba_pbr_start(); commit;" >/dev/null
psqlq -c "update pba_pbr.races set starts_at = clock_timestamp() - interval '1 second', ends_at = clock_timestamp() + interval '90 seconds', status = 'racing' where room_id = '${room}'::uuid; update pba_pbr.rooms set status = 'racing' where id = '${room}'::uuid;" >/dev/null
choice="$(psqlq -c "select s.answer_idx from pba_pbr.snapshot_items s join pba_pbr.races r on r.id = s.race_id where r.room_id = '${room}'::uuid and s.ord = 0")"
idem='00000000-0000-4000-8000-000000000190'
psql -d "$DB" -v ON_ERROR_STOP=1 -q -c "begin; select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000190', true); select set_config('request.jwt.claims','{\"sub\":\"00000000-0000-4000-8000-000000000190\",\"email\":\"racer190@lstyoungkhl.edu.hk\",\"user_metadata\":{\"full_name\":\"Racer 190\"}}', true); set local role authenticated; select public.pba_pbr_submit(0, ${choice}, '${idem}'::uuid, false); commit;" >/tmp/pbr-idem-a.out 2>&1 &
psql -d "$DB" -v ON_ERROR_STOP=1 -q -c "begin; select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000190', true); select set_config('request.jwt.claims','{\"sub\":\"00000000-0000-4000-8000-000000000190\",\"email\":\"racer190@lstyoungkhl.edu.hk\",\"user_metadata\":{\"full_name\":\"Racer 190\"}}', true); set local role authenticated; select public.pba_pbr_submit(0, ${choice}, '${idem}'::uuid, false); commit;" >/tmp/pbr-idem-b.out 2>&1 &
wait
rows="$(psqlq -c "select count(*) from pba_pbr.submissions s join pba_pbr.races r on r.id = s.race_id where r.room_id = '${room}'::uuid and s.user_id = '00000000-0000-4000-8000-000000000190'::uuid")"
scored="$(psqlq -c "select scored_km from pba_pbr.runners n join pba_pbr.races r on r.id = n.race_id where r.room_id = '${room}'::uuid and n.user_id = '00000000-0000-4000-8000-000000000190'::uuid")"
echo "idempotent races rows=${rows} scored=${scored}"
test "$rows" = "1"
python3 - <<PY
scored=float("${scored}")
assert scored == 5.0, scored
print("duplicate submit scored once")
PY

psql -d "$DB" -v ON_ERROR_STOP=1 -q -c "begin; select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000190', true); select set_config('request.jwt.claims','{\"sub\":\"00000000-0000-4000-8000-000000000190\",\"email\":\"racer190@lstyoungkhl.edu.hk\",\"user_metadata\":{\"full_name\":\"Racer 190\"}}', true); set local role authenticated; select public.pba_pbr_state(); commit;" >/tmp/pbr-state-a.out 2>&1 &
psql -d "$DB" -v ON_ERROR_STOP=1 -q -c "begin; select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000191', true); select set_config('request.jwt.claims','{\"sub\":\"00000000-0000-4000-8000-000000000191\",\"email\":\"racer191@lstyoungkhl.edu.hk\",\"user_metadata\":{\"full_name\":\"Racer 191\"}}', true); set local role authenticated; select public.pba_pbr_state(); commit;" >/tmp/pbr-state-b.out 2>&1 &
wait
echo "parallel state calls completed"
