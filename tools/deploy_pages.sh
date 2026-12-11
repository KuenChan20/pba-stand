#!/bin/bash
# Build a Pages upload directory from an allowlist, then deploy that directory.
# wrangler pages deploy does not read .vercelignore, .gitignore, or .assetsignore.
# Never point it at the repo root.
set -euo pipefail

root=${PAGES_ROOT:-$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)}
stage="$root/.pages_staging"
case "$stage" in
  "$root"/.pages_staging) ;;
  *) echo "refusing unexpected staging path" >&2; exit 1 ;;
esac
if [ ! -f "$root/index.html" ] || [ ! -f "$root/404.html" ]; then
  echo "PAGES_ROOT is not the game tree" >&2
  exit 1
fi

rm -rf "$stage"
mkdir -p "$stage"

allow=(
  index.html
  404.html
  robots.txt
  sitemap.xml
  site.webmanifest
  _headers
  css
  js
  img
  fonts
  audio
)
for item in "${allow[@]}"; do
  if [ -e "$root/$item" ]; then
    cp -a "$root/$item" "$stage/$item"
  fi
done

# Closest-404 stubs for directories that used to be, or must never be, uploaded.
# Cloudflare Pages serves the nearest 404.html when the real file is absent.
for dir in docs data gas supabase tools demo sql tests tests/pbr; do
  mkdir -p "$stage/$dir"
  cp -a "$root/404.html" "$stage/$dir/404.html"
done

find "$stage" -type f \( \
  -name '.env' -o -name '.env.*' -o -name '*.env' -o \
  -name 'client_secret*' -o -name '*.sql' -o -name '*.pem' -o \
  -name '*.key' -o -name '*.log' -o -name '*.diff' -o \
  -name 'AGENTS.md' -o -name '.assetsignore' \
\) -delete

leaked=$(find "$stage/sql" "$stage/tests" "$stage/docs" "$stage/data" "$stage/gas" "$stage/supabase" "$stage/tools" "$stage/demo" -type f ! -name '404.html' -print)
if [ -n "$leaked" ]; then
  echo "staging leaked repo internals:" >&2
  echo "$leaked" >&2
  exit 1
fi
if find "$stage" -type f \( -name '*.sql' -o -name '.env' -o -name '.env.*' -o -name 'client_secret*' -o -name 'AGENTS.md' \) | grep -q .; then
  echo "staging still contains secrets or SQL" >&2
  exit 1
fi

# Top-level entries must be exactly the allowlist plus the 404 stubs. Catches stray
# directories (for example an empty "img 2") before they are uploaded.
allowed_top=$(printf '%s\n' "${allow[@]}" docs data gas supabase tools demo sql tests | sort -u)
unexpected=$(ls -A "$stage" | sort -u | comm -23 - <(printf '%s\n' "$allowed_top"))
if [ -n "$unexpected" ]; then
  echo "unexpected top-level staging entries:" >&2
  echo "$unexpected" >&2
  exit 1
fi

required=(
  index.html
  404.html
  css/style.css
  css/hamon.css
  js/app.js
  js/theme.js
  js/supabase.js
  js/pbr-logic.js
  js/pbr-online.js
  js/pbr-3d.js
  js/hamon/main.js
  js/hamon/game.js
  js/hamon/ui.js
  js/race3d/course.js
  js/race3d/drive.js
  js/race3d/frame.js
  js/race3d/horse.js
  js/race3d/particles.js
  js/race3d/shade.js
  js/race3d/track.js
  js/vendor/three.module.js
  _headers
)
for file in "${required[@]}"; do
  if [ ! -f "$stage/$file" ]; then
    echo "staging missing game file $file" >&2
    exit 1
  fi
done
if ! grep -q '"ballRunOnline": true' "$stage/js/theme.js"; then
  echo "ballRunOnline must be true in the staged theme" >&2
  exit 1
fi

if [ "${PAGES_STAGING_ONLY:-}" = "1" ]; then
  find "$stage" -type f | sed "s|^$stage/||" | sort
  exit 0
fi

echo "deploying $(find "$stage" -type f | wc -l) files from .pages_staging" >&2
if command -v wrangler >/dev/null 2>&1; then
  exec wrangler pages deploy "$stage" --project-name=pba-stand
fi
exec npx --yes wrangler pages deploy "$stage" --project-name=pba-stand
