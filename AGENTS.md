# AGENTS.md — Physics Bizarre Adventure

Git root = `/Users/kuenchan/Desktop` (macOS Desktop). Only `OpenCode/1_Physics Bizarre Adventure/` is tracked here; everything else on Desktop is personal data. One branch `main`, no remote. See `../AGENTS.md` for workspace overview.

## Commands (from this dir unless noted)
```bash
node --check js/app.js          # also js/theme.js — only verification, no tests/lint
git add "OpenCode/1_Physics Bizarre Adventure/<path>" && git commit  # from Desktop
git add -f "OpenCode/1_Physics Bizarre Adventure/<path>"  # for docs/ tools/ gas/ supabase/ data/ (gitignored but tracked)
vercel --prod --yes             # respects .vercelignore
./tools/deploy_pages.sh         # Cloudflare Pages — never wrangler pages deploy .
```

Before deploy: bump `?v=N` in `index.html` for `css/style.css`, `js/app.js`, `js/theme.js`.

## Architecture
Static SPA (`index.html` + `js/app.js` + `js/theme.js`) + Supabase (Google OAuth, `results`/`user_profiles`) + Google Sheet bank (gviz, overrides `theme.js` at runtime, 10-min `sessionStorage` cache). Details in `docs/ARCHITECTURE.md`, deploy in `docs/DEPLOY.md`. URLs: `pba-stand.vercel.app`, `pba-stand.pages.dev` (shared backend).

## Gotchas
- **`js/theme.js` is JS, not JSON** — contains real functions (`titles[].check`), never reformat to JSON. LaTeX needs doubled backslashes (`\\(`).
- **`SFX_DUR` in `js/app.js`** = ffprobe durations; after mp3 change: `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 <file>`.
- **Ball Run:** 5-min race via `raceTick()` interval; tune `RUN_*` constants.
- **Cloudflare deploy:** `wrangler pages deploy .` leaks `docs/` `data/` (`client_secret_*.json`) `gas/` `supabase/` `tools/*.py` — use `tools/deploy_pages.sh` (rsync to `.pages_staging/` + 404 stubs to bust edge cache).
- **Pages quirks:** `pba-stand.pages.dev` 308 without `-L` (`curl -sL`); `404.html` is SPA fallback served as 200 — check body.
- **Supabase:** `supabase/*.sql` run manually in Dashboard SQL Editor, no CLI.
- **Generated files:** `data/notes_data.js` (pandoc) overwritten — edit source, not output.
- **No type system** — JS typos fail silently.
- **Security headers:** `_headers` + `vercel.json` contain `CSP` (`script-src 'self' https://cdn.jsdelivr.net 'unsafe-inline'; connect-src https://*.supabase.co https://docs.google.com`) + `HSTS`; adding new CDN must whitelist both files.
- **SRI:** `index.html:17,511` 4 CDN have `integrity="sha384-..."` + `crossorigin`; bump version → recalc `curl -sL <url> | openssl dgst -sha384 -binary | openssl base64 -A`.
- **XSS/robots:** `esc()` in `js/app.js:11` includes `&<>"'`; new `innerHTML` must `esc()`; `robots.txt` is `Allow: /` only (no sensitive `Disallow`); `.vercelignore` has `**/client_secret*.json` fallback.
