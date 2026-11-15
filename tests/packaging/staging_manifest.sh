#!/bin/bash
# Build a throwaway Pages staging tree and assert SQL, tests, and secrets are absent.
set -euo pipefail
root=$(CDPATH= cd -- "$(dirname "$0")/../.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

mkdir -p "$tmp/src"
# Copy the tracked tree without git metadata. Decoys below are not part of the repo.
tar -C "$root" \
  --exclude .git \
  --exclude .pages_staging \
  -cf - . | tar -C "$tmp/src" -xf -

printf 'SECRET=1\n' > "$tmp/src/.env"
printf 'SECRET=1\n' > "$tmp/src/.env.local"
printf 'SECRET=1\n' > "$tmp/src/js/.env"
printf 'SECRET=1\n' > "$tmp/src/client_secret_test.json"
printf 'not-a-key\n' > "$tmp/src/private.pem"
mkdir -p "$tmp/src/audio/bgm" "$tmp/src/data" "$tmp/src/docs"
printf 'bgm\n' > "$tmp/src/audio/bgm/keep.mp3"
printf 'student row\n' > "$tmp/src/data/students.csv"
printf 'internal\n' > "$tmp/src/docs/secret.md"
printf 'CREATE TABLE leak;\n' > "$tmp/src/sql/pbr_setup.sql"

manifest=$(PAGES_ROOT="$tmp/src" PAGES_STAGING_ONLY=1 "$tmp/src/tools/deploy_pages.sh")
printf '%s\n' "$manifest" > "$tmp/manifest.txt"

need() {
  grep -Fxq "$1" "$tmp/manifest.txt" || { echo "missing from staging: $1" >&2; exit 1; }
}
ban() {
  if grep -Fxq "$1" "$tmp/manifest.txt"; then
    echo "forbidden in staging: $1" >&2
    exit 1
  fi
}

need index.html
need 404.html
need css/style.css
need js/app.js
need js/theme.js
need js/supabase.js
need js/pbr-logic.js
need js/pbr-online.js
need js/gas-sync.js
need _headers
need audio/bgm/keep.mp3
need sql/404.html
need tests/404.html
need tests/pbr/404.html
need docs/404.html
need data/404.html
need tools/404.html

ban sql/pbr_setup.sql
ban sql/pbr_rollback.sql
ban tests/pbr/security_tests.sql
ban tests/pbr/harness.sql
ban tests/pbr/live.html
ban tests/pbr/logic.test.js
ban tests/pbr/live_bridge.mjs
ban AGENTS.md
ban .env
ban .env.local
ban js/.env
ban client_secret_test.json
ban private.pem
ban data/students.csv
ban docs/secret.md
ban docs/DEPLOY.md
ban docs/questions_v2.csv
ban vercel.json
ban .vercelignore
ban .gitignore

if grep -E '(^|/)\.env($|\.)|(^|/)client_secret|AGENTS\.md|\.sql$|\.pem$|students\.csv' "$tmp/manifest.txt"; then
  echo "manifest matched a forbidden pattern" >&2
  exit 1
fi

grep -q '"ballRunOnline": true' "$tmp/src/.pages_staging/js/theme.js"
if grep -q '"ballRunOnline": false' "$tmp/src/.pages_staging/js/theme.js"; then
  echo "staged theme flag is false" >&2
  exit 1
fi
if grep -R -n -E 'CREATE TABLE|client_secret|SECRET=' "$tmp/src/.pages_staging/sql" "$tmp/src/.pages_staging/tests" "$tmp/src/.pages_staging/docs" "$tmp/src/.pages_staging/data"; then
  echo "stub directory contains source text" >&2
  exit 1
fi

echo "staging manifest ok ($(wc -l < "$tmp/manifest.txt") files)"
