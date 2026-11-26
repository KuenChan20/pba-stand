# AGENTS.md — Physics Bizarre Adventure

**Git root = this folder** (`/Users/kuenchan/Desktop/Projects/site-physics-bizarre-adventure`). Branch `main`, remote `origin` = `https://github.com/KuenChan20/pba-stand.git`. Do **not** treat `/Users/kuenchan/Desktop` as the git root. Do not push any Desktop-root repo.

## Git & daily deploy
Daily: edit files here → `git add` → `git commit` → `git push origin main`. Vercel Git integration auto-deploys production (`pba-stand` → https://pba-stand.vercel.app). Do **not** use `vercel --prod` / OpenCode package-upload as the routine path.

- **Author (required):** `Tat Kuen Chan <kuenchanphy@gmail.com>`. Vercel Hobby **blocks** commits authored as `kuenchan@Kuens-MacBook-Pro.local`.
- **Keep local copies.** GitHub is backup + auto-deploy, not a reason to delete this Desktop/Project folder.
- **Never commit:** `.env`, `.env.local`, Word/Pages, student lists, installers, `.wrangler/`, `.deploy/`, `.pages_staging/`, `client_secret*.json`, `audio/bgm/`. `data/` `gas/` `supabase/` `tools/*` `demo/` are gitignored (secrets / source); do not `git add -f` those trees. The one exception is `tools/deploy_pages.sh` (Pages allowlist). In `docs/` most files are gitignored; **only these are tracked**: `ARCHITECTURE.md`, `DEPLOY.md`, `GAME_DESIGN.txt`, `README.md`, `questions_v2.csv` (enforced by the `docs/*` + `!docs/...` rules in `.gitignore`; see `docs/README.md`).
- **Cloudflare Pages is still Direct Upload** (Git Provider: No). `git push` does **not** update https://pba-stand.pages.dev. Dual host, shared backend. Binaries are identical except BGM.
- After a Vercel push: `./tools/deploy_pages.sh`. **NEVER** `wrangler pages deploy .` — it uploads the directory you give it. `.vercelignore`, `.gitignore`, and `.assetsignore` are not Pages filters (`.assetsignore` applies to Workers static assets). The script copies an allowlist into `.pages_staging/` and leaves `sql/`, `tests/`, `docs/`, `data/`, secrets, and `AGENTS.md` out.
- **Do not connect GitHub to Cloudflare Pages** unless the build command is this staging script.
- **BGM (v6.5):** 6 tracks live only on Pages. `audio/bgm/` is gitignored (local copies stay). Both sites play `https://pba-stand.pages.dev/audio/bgm/…`. SFX stay in-repo (~1.2 MB). Replace a BGM file → keep local, never `git add`, run `./tools/deploy_pages.sh` (`git push` does not update BGM). Do not put BGM back in git — Vercel Hobby static upload cap is 100 MB.

## Commands (from this dir)
```bash
node --check js/app.js          # also js/theme.js — only verification, no tests/lint
git add <path> && git commit && git push origin main   # Vercel auto-deploys
./tools/deploy_pages.sh         # Cloudflare Pages Direct Upload — never wrangler pages deploy .
```

Before deploy: bump `?v=N` in `index.html` for `css/style.css`, `js/app.js`, `js/theme.js`.

## Docs sync (required after every functional/architecture change)
After any feature, fix, schema, sheet-column, or flow change: update `docs/ARCHITECTURE.md` (affected sections + one version-history row) and `docs/DEPLOY.md` (if deploy/sheet/SQL/teacher steps change). Code without matching docs = incomplete. `supabase/*.sql` never enters git — paste new migration content into `docs/ARCHITECTURE.md` appendix so the repo records it.

## Architecture
Static SPA (`index.html` + `js/app.js` + `js/theme.js`) + Supabase (Google OAuth, `results`/`user_profiles`) + Google Sheet bank (gviz, overrides `theme.js` at runtime, 10-min `sessionStorage` cache). BGM served from Pages only; SFX in both deploys. Details in `docs/ARCHITECTURE.md`, deploy in `docs/DEPLOY.md`. URLs: `pba-stand.pages.dev` (primary), `pba-stand.vercel.app` (mirror, shared backend).

**Ball Run 3D (v7.0):** solo race = `js/pbr-3d.js` + `js/race3d/*` + vendored `js/vendor/three.module.js` (import map in `index.html`). Switch: `theme.race3d`, `?race3d=0`, or `localStorage.pba_race3d=0`. `#race-track` / `#race-console` are the 2D fallback — never delete. Online (`pbr-online.js`) shares the 3D view from v7.3.0; `#pbr-track` stays as the 2D fallback. Handoff doc: `docs/RACE3D.md`.

## Gotchas
- **`js/theme.js` is JS, not JSON** — contains real functions (`titles[].check`), never reformat to JSON. LaTeX needs doubled backslashes (`\\(`).
- **`SFX_DUR` in `js/app.js`** = ffprobe durations; after mp3 change: `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 <file>`.
- **Ball Run:** Solo is already 180s / 130 KM in `raceTick()` (`RUN_RACE_TIME`, `RUN_DIST_GOAL`, cruise `RUN_PLAYER_BASE_SPEED` 0.56). Online matches that base after `sql/pbr_online_180s_130km.sql` (applied 2026-11-25; do not re-run). Labels stay 「單人模式」／「聯機模式」; typography stays Noto Serif TC body/Chinese and Cinzel for display English/numbers/room codes; spelling is **黃金迴旋**. Skills are cooldown-only since v7.12.0 (no charge counts): golden CD 3s correct / 5s wrong; stand CD 6s. Solo bursts: golden ×3.0 for 3.6s, normal correct ×2.2 for 2.2s; questions open from **黃金迴旋 or 替身攻擊** since v7.14.0. Do not re-run `sql/pbr_setup.sql`, `sql/pbr_bot_fill_upgrade.sql`, or `sql/pbr_score_tighten.sql` afterwards; they still contain the old 120s / 60 KM rules. Computer fill is already the live `pba_pbr.bots` path. Cap 20 humans / bot-fill-to-6 from `sql/pbr_cap20.sql` (applied 2026-11-26). **v7.18.0** archive hooks from `sql/pbr_race_archive.sql` (applied 2026-11-26; teacher Records 「鋼鐵球競速 · 場次」). **v7.19.0** (`sql/pbr_skill_align.sql`, applied 2026-11-26; do not re-run; DEPLOY step 21): online skills officially match solo — left/first button 黃金迴旋, right/second 替身攻擊; instant `score_answer` = `1 + combo + quick + (golden?4:0)` (no baked 2.5/6.5); live golden ×3.0/3.6s and normal ×2.2/2.2s via piecewise `motion_km` accrue; stand slows official cruise ×0.55 for 2.5s on humans **and** fill-bots (range on official KM ≤25; human writes stay `race_id+user_id`); horseshoe pickup claim RPC grants ×1.6/3s (per-user pad claims, one active window, proximity + rate limit). Wind/draft/collision/steering stay visual-only. Online still does not write `public.results` / `pba_leaderboard_run`, does not count achievements, does not unlock courses. Do not re-run steps 1–21. **v7.20.0** (client-only): rank rail syncs the legacy POS badge; rail bottom 196/188px; answer verdict stays until `raceAdvance()` (`style.css?v=103`, `app.js?v=104`). **v7.21.0** (client-only, no SQL/score changes): horseshoe pads are 6 arcs × 3 = 18, near-miss +0.2 KM with whoosh, burst FOV/fog/dust, WebAudio hoof, wrong-answer camera dip, three SKY palettes, closer landmarks, road markings + finish flags, bigger horse barrel/neck (`app.js?v=105`, `pbr-3d.js?v=40`, `course.js?v=29`, `track.js?v=31`, `horse.js?v=32`). **v7.21.1** (client-only): `useGoldenSpin()` / `useStandAttack()` guard `!RUN_STATE.route` so a skill triggered outside a race cannot reach `buildRoutePool(null)` (`app.js?v=106`). Current cache: `style.css?v=103`, `app.js?v=106`, `theme.js?v=26`, `supabase.js?v=18`, `pbr-logic.js?v=8`, `pbr-online.js?v=32`, `pbr-3d.js?v=40`; race3d `frame.js?v=29`, `course.js?v=29`, `horse.js?v=32`, `particles.js?v=27`, `track.js?v=31`, `drive.js?v=30`.
- **Cloudflare deploy:** `wrangler pages deploy .` leaks `docs/` `data/` (`client_secret_*.json`) `gas/` `supabase/` `tools/*.py` `sql/` `tests/` — use `tools/deploy_pages.sh` (allowlist copy to `.pages_staging/` + `404.html` stubs in excluded directories). Do not treat `.assetsignore` as a Pages filter.
- **Pages quirks:** `pba-stand.pages.dev` 308 without `-L` (`curl -sL`). A top-level `404.html` is the not-found page; check status and body. Status 200 with the game index or the 404 page is not proof a removed file is still readable, and status 200 with SQL text means it is.
- **Supabase:** `supabase/*.sql` run manually in Dashboard SQL Editor, no CLI.
- **Generated files:** `data/notes_data.js` (pandoc) overwritten — edit source, not output.
- **No type system** — JS typos fail silently.
- **BGM paths:** `theme.audio.bgm` must be absolute `https://pba-stand.pages.dev/audio/bgm/…` (`%20` for spaces, e.g. `bgm_ball%20run.mp3`). SFX stay relative `audio/…`. New BGM host → whitelist `media-src` on both `_headers` and `vercel.json`, bump `theme.js?v=`.
- **Security headers:** `_headers` + `vercel.json` contain `CSP` (`script-src 'self' https://cdn.jsdelivr.net 'unsafe-inline'; connect-src https://*.supabase.co https://docs.google.com`; `media-src 'self' https://pba-stand.pages.dev`) + `HSTS`; adding new CDN must whitelist both files.
- **SRI:** `index.html:17,511` 4 CDN have `integrity="sha384-..."` + `crossorigin`; bump version → recalc `curl -sL <url> | openssl dgst -sha384 -binary | openssl base64 -A`.
- **XSS/robots:** `esc()` in `js/app.js:11` includes `&<>"'`; new `innerHTML` must `esc()`; `robots.txt` is `Allow: /` only (no sensitive `Disallow`); `.vercelignore` has `**/client_secret*.json` fallback.
