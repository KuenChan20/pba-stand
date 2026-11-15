#!/bin/bash
# Local Postgres only. Concurrent seat cap and a 6+6+5 database load exercise.
# This does not open Realtime, browsers, or the school Supabase project.
set -euo pipefail
DB="${PBR_TEST_DB:-pba_pbr_test}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"

psql_q() { psql -d "$DB" -v ON_ERROR_STOP=1 -qAt "$@"; }

echo "concurrent cap: 1 host + 8 simultaneous joins"
HOST_JSON="$(psql_q -c "begin; select pbr_test.as_user(79); select public.pba_pbr_create_room('1')::text; commit;")"
CODE="$(printf '%s\n' "$HOST_JSON" | python3 -c 'import json,sys; print(json.loads(sys.stdin.read().strip().splitlines()[-1])["room"]["code"])')"
ROOM="$(printf '%s\n' "$HOST_JSON" | python3 -c 'import json,sys; print(json.loads(sys.stdin.read().strip().splitlines()[-1])["room"]["id"])')"
mkdir -p /tmp/pbr-cap
rm -f /tmp/pbr-cap/*
for n in $(seq 80 87); do
  (
    if psql -d "$DB" -v ON_ERROR_STOP=1 -q -c "begin; select pbr_test.as_user(${n}); select public.pba_pbr_join('${CODE}'); commit;" >"/tmp/pbr-cap/${n}.out" 2>&1; then
      echo ok >"/tmp/pbr-cap/${n}.status"
    else
      echo fail >"/tmp/pbr-cap/${n}.status"
    fi
  ) &
done
wait
OKC=0
FAILC=0
for n in $(seq 80 87); do
  st="$(cat /tmp/pbr-cap/${n}.status)"
  if [ "$st" = ok ]; then OKC=$((OKC + 1)); else
    FAILC=$((FAILC + 1))
    if ! grep -q 'pbr:room_full' "/tmp/pbr-cap/${n}.out"; then
      echo "join ${n} failed for a reason other than room_full:" >&2
      cat "/tmp/pbr-cap/${n}.out" >&2
      exit 1
    fi
  fi
done
SEATS="$(psql_q -c "select count(*) from pba_pbr.seats where room_id = '${ROOM}'::uuid")"
echo "cap result: success=${OKC} rejected=${FAILC} seats=${SEATS}"
[ "$OKC" = 5 ]
[ "$FAILC" = 3 ]
[ "$SEATS" = 6 ]

echo "load exercise: 6+6+5 rooms, one accepted answer each"
START_MS="$(date +%s%3N)"
python3 - <<'PY'
import json, subprocess, os
db = os.environ.get("PBR_TEST_DB", "pba_pbr_test")

def psql(sql):
    out = subprocess.check_output(["psql", "-d", db, "-v", "ON_ERROR_STOP=1", "-qAt", "-c", sql], text=True)
    return out.strip()

def as_user(n, sql):
    return psql("begin; select pbr_test.as_user(%d); %s commit;" % (n, sql))

rooms = [(100, list(range(100, 106)), "A"), (106, list(range(106, 112)), "B"), (112, list(range(112, 117)), "C")]
meta = []
for host, members, tag in rooms:
    raw = as_user(host, "select public.pba_pbr_create_room('2')::text;")
    state = json.loads(raw.splitlines()[-1])
    code, room = state["room"]["code"], state["room"]["id"]
    bank = json.dumps({"questions": [
        {"qid": "q1", "prompt": "Load " + tag, "options": ["a", "b", "c", "d"], "answer": 1, "client_hash": "deadbeef"}
    ]})
    for uid in members:
        as_user(uid, "select public.pba_pbr_join('%s'); select public.pba_pbr_upload_bank('%s'::jsonb); select public.pba_pbr_ready(true);" % (code, bank.replace("'", "''")))
    as_user(host, "select public.pba_pbr_start()::text;")
    meta.append((room, members))
open("/tmp/pbr-load-meta.json", "w").write(json.dumps(meta))
print("rooms ready", [m[0] for m in meta])
PY
psql_q -c "update pba_pbr.races set starts_at = clock_timestamp() - interval '1 second', ends_at = clock_timestamp() + interval '90 seconds' where status = 'countdown' and room_id in (select (value->>0)::uuid from json_array_elements((pg_read_file('/tmp/pbr-load-meta.json')::json)));" >/dev/null 2>&1 || true
# pg_read_file may be disabled; warp by the room ids from the json via a here doc.
python3 - <<'PY'
import json, subprocess, os
db = os.environ.get("PBR_TEST_DB", "pba_pbr_test")
meta = json.load(open("/tmp/pbr-load-meta.json"))
ids = ",".join("'%s'::uuid" % room for room, _ in meta)
subprocess.check_call(["psql", "-d", db, "-v", "ON_ERROR_STOP=1", "-q", "-c",
    "update pba_pbr.races set starts_at = clock_timestamp() - interval '1 second', ends_at = clock_timestamp() + interval '90 seconds' where room_id in (%s) and status = 'countdown';" % ids])
procs = []
for room, members in meta:
    choice = subprocess.check_output(["psql", "-d", db, "-qAt", "-c",
        "select s.answer_idx from pba_pbr.snapshot_items s join pba_pbr.races r on r.id = s.race_id where r.room_id = '%s'::uuid and s.ord = 0" % room], text=True).strip()
    for uid in members:
        cmd = "begin; select pbr_test.as_user(%d); select public.pba_pbr_state(); select public.pba_pbr_submit(0, %s, '%s'::uuid, false); commit;" % (
            uid, choice, "00000000-0000-4000-8000-%012d" % uid)
        procs.append(subprocess.Popen(["psql", "-d", db, "-v", "ON_ERROR_STOP=1", "-q", "-c", cmd], stdout=subprocess.DEVNULL))
for p in procs:
    rc = p.wait()
    if rc != 0:
        raise SystemExit("load submit failed")
print("parallel submits", len(procs))
PY
LOAD_SUMMARY="$(psql_q -c "select r.route_id || ' seats=' || (select count(*) from pba_pbr.seats s where s.room_id = r.room_id) || ' answers=' || (select count(*) from pba_pbr.submissions sub join pba_pbr.races rr on rr.id = sub.race_id where rr.room_id = r.room_id) from (select distinct room_id, route_id from pba_pbr.races where room_id in (select (x->>0)::uuid from json_array_elements(pg_read_file('/tmp/pbr-load-meta.json')::json) x)) r;")" || true
python3 - <<'PY'
import json, subprocess, os
db = os.environ.get("PBR_TEST_DB", "pba_pbr_test")
meta = json.load(open("/tmp/pbr-load-meta.json"))
ids = ",".join("'%s'::uuid" % room for room, _ in meta)
sql = """
select room_id::text, (select count(*) from pba_pbr.seats s where s.room_id = races.room_id),
       (select count(*) from pba_pbr.submissions sub where sub.race_id = races.id),
       (select count(distinct sub.user_id) from pba_pbr.submissions sub where sub.race_id = races.id)
from pba_pbr.races where room_id in (%s) order by created_at;
""" % ids
out = subprocess.check_output(["psql", "-d", db, "-qAt", "-c", sql], text=True).strip().splitlines()
expect = {meta[0][0]: 6, meta[1][0]: 6, meta[2][0]: 5}
total = 0
for line in out:
    room, seats, answers, users = line.split("|")
    seats, answers, users = int(seats), int(answers), int(users)
    print("room", room, "seats", seats, "answers", answers, "users", users)
    if seats != expect[room] or answers != seats or users != seats:
        raise SystemExit("load assertion failed")
    total += answers
cross = subprocess.check_output(["psql", "-d", db, "-qAt", "-c",
    "select count(*) from (select user_id from pba_pbr.submissions group by user_id having count(distinct race_id) > 1) t"], text=True).strip()
if cross != "0" or total != 17:
    raise SystemExit("cross-room or total mismatch %s %s" % (cross, total))
print("load ok: 17 answers, 0 cross-room users")
PY
END_MS="$(date +%s%3N)"
echo "load wall ms: $((END_MS - START_MS)) (local postgres only, not live Realtime)"
