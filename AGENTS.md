# AGENTS.md — Physics Bizarre Adventure

**Git root = this folder** (`/Users/kuenchan/Desktop/Projects/site-physics-bizarre-adventure`). Branch `main`, remote `origin` = `https://github.com/KuenChan20/pba-stand.git`. Do **not** treat `/Users/kuenchan/Desktop` as the git root. Do not push any Desktop-root repo.

## Git & daily deploy
Daily: edit files here → `git add` → `git commit` → `git push origin main`. Vercel Git integration auto-deploys production (`pba-stand` → https://pba-stand.vercel.app). Do **not** use `vercel --prod` / OpenCode package-upload as the routine path.

- **Author (required):** `Tat Kuen Chan <kuenchanphy@gmail.com>`. Vercel Hobby **blocks** commits authored as `kuenchan@Kuens-MacBook-Pro.local`.
- **Keep local copies.** GitHub is backup + auto-deploy, not a reason to delete this Desktop/Project folder.
- **Never commit:** `.env`, `.env.local`, Word/Pages, student lists, installers, `.wrangler/`, `.deploy/`, `.pages_staging/`, `client_secret*.json`, `audio/bgm/`. `data/` `gas/` `supabase/` `tools/*` `demo/` are gitignored (secrets / source); do not `git add -f` those trees. The one exception is `tools/deploy_pages.sh` (Pages allowlist). In `docs/` most files are gitignored; **only these are tracked**: `ARCHITECTURE.md`, `DEPLOY.md`, `GAME_DESIGN.txt`, `README.md`, `RACE3D.md`, `questions_v2.csv` (enforced by the `docs/*` + `!docs/...` rules in `.gitignore`; see `docs/README.md`).
- **Cloudflare Pages is still Direct Upload** (Git Provider: No). `git push` does **not** update https://pba-stand.pages.dev. Dual host, shared backend. Binaries are identical except BGM.
- After a Vercel push: `./tools/deploy_pages.sh`. **NEVER** `wrangler pages deploy .` — it uploads the directory you give it. `.vercelignore`, `.gitignore`, and `.assetsignore` are not Pages filters (`.assetsignore` applies to Workers static assets). The script copies an allowlist into `.pages_staging/` and leaves `sql/`, `tests/`, `docs/`, `data/`, secrets, and `AGENTS.md` out.
- **Do not connect GitHub to Cloudflare Pages** unless the build command is this staging script.
- **BGM (v6.5):** 6 tracks live only on Pages (`audio/bgm/` is gitignored; local copies stay). Both sites play `https://pba-stand.pages.dev/audio/bgm/…`. SFX stay in-repo (~1.2 MB). Replace a BGM file → keep local, never `git add`, run `./tools/deploy_pages.sh` (`git push` does not update BGM). Do not put BGM back in git — Vercel Hobby static upload cap is 100 MB.

## Commands (from this dir)
```bash
node --check js/app.js          # also js/theme.js — only verification, no tests/lint
git add <path> && git commit && git push origin main   # Vercel auto-deploys
./tools/deploy_pages.sh         # Cloudflare Pages Direct Upload — never wrangler pages deploy .
cd worker && npm_config_cache=/tmp/npm-cache npx --yes wrangler deploy   # Cloudflare Worker (pba-room)
```

Before deploy: bump `?v=N` in `index.html` for `css/style.css`, `js/app.js`, `js/theme.js`.

## Docs — 文件分工（2026-12-11 起）

**This file is the only entry point.** Any agent starts here. Normally a change only needs these two docs kept in sync: **`AGENTS.md`** (short guide + file map) and **`docs/ARCHITECTURE.md`** (the single detailed description of how PBA is **now**: file map, data flow, current gameplay rules §22, current deploy).

- Update `AGENTS.md` only if this guide, a gotcha, or the 「想改乜 → 睇邊幾個檔」 map changes.
- Update `docs/ARCHITECTURE.md` when files/modules, data flow, schema/RPC, deploy, or **gameplay rules** change. Pure UI, copy, or bug fixes with no rule change do not need it.
- `docs/GAME_DESIGN.txt`, `docs/DEPLOY.md`, `docs/RACE3D.md` are kept for the teacher to read. **Agents do not need to update them.** If they disagree with `docs/ARCHITECTURE.md`, ARCHITECTURE wins.
- `README.md` and `docs/README.md` are signposts only; no need to edit them for gameplay changes.
- History (not current docs): version rows → [`sql/archive/ARCHITECTURE-evolution.md`](sql/archive/ARCHITECTURE-evolution.md); never into `AGENTS.md`. New migration text → [`sql/archive/ARCHITECTURE-sql-appendix.md`](sql/archive/ARCHITECTURE-sql-appendix.md) (`supabase/*.sql` never enters git).
- `sql/` is a record: **do not re-run** (see `sql/README.md`; never run PBA SQL on MSA).

## Architecture

Static SPA (`index.html` + `js/app.js` + `js/theme.js`) + Supabase (Google OAuth, `results`, `user_profiles.save_data` per-account cloud save + `results` backfill) + Google Sheet bank (gviz, overrides `theme.js` at runtime, 10-min `sessionStorage` cache) + Cloudflare Worker `pba-room` (`worker/`, Workers Free Tier + SQLite Durable Objects + WebSocket Hibernation for Ball Run online, fallback `?pbr_backend=supabase`). BGM served from Pages only; SFX in both deploys. Details in `docs/ARCHITECTURE.md`, deploy in `docs/DEPLOY.md`. URLs: `pba-stand.pages.dev` (primary), `pba-stand.vercel.app` (mirror, shared backend).

**Ball Run 3D:** solo race = `js/pbr-3d.js` + `js/race3d/*` + vendored `js/vendor/three.module.js` (import map in `index.html`). Switch: `theme.race3d`, `?race3d=0`, or `localStorage.pba_race3d=0`. `#race-track` / `#race-console` are the 2D fallback — never delete. Online (`js/pbr-online.js`) shares the 3D view; `#pbr-track` stays as the 2D fallback. Handoff doc: `docs/RACE3D.md`.

**Ball Run standing rules (from the archived notes):** solo is 180s / 130 KM (`raceTick()`: `RUN_RACE_TIME`, `RUN_DIST_GOAL`, cruise `RUN_PLAYER_BASE_SPEED`); online follows the server. Labels stay 「單人模式」／「聯機模式」; typography stays Noto Serif TC (body/Chinese) and Cinzel (display English/numbers/room codes); spelling is **黃金迴旋**. Skills are cooldown-only (no charge counts). Old SQL such as `sql/pbr_setup.sql`, `sql/pbr_bot_fill_upgrade.sql`, `sql/pbr_score_tighten.sql` still contain old 120s / 60 KM rules — **do not re-run**. Per-version details: [`sql/archive/AGENTS-CHANGELOG.md`](sql/archive/AGENTS-CHANGELOG.md).

## 想改乜 → 睇邊幾個檔

Open only the files in the row. `js/theme.js` is very large (content + config) — search for the key instead of reading it whole. Cache-bust numbers: always read them from `index.html`.

| Want to change | Look first | Also |
|---|---|---|
| Adventure battle, skills, screens, save, leaderboard UI | `js/app.js` | `css/style.css`; content in `js/theme.js` |
| 全幅 RPG 世界／領域地圖、關卡彈窗與列表預覽 | `index.html` `#screen-adv` / `#screen-zone` / `#modal-map`, `js/app.js` (`renderWorldMap`, `renderZoneMap`, `openMapCard`, `setMapViewMode`, `advDomainRowHTML`), `css/style.css` `.map-*` / `.adv-picker` | `js/maps/*.js`；`docs/ARCHITECTURE.md` §23 |
| 獨立科學家專頁與 Stand Dex 圖鑑（7 大核心領域、Bonus 雪藏） | `index.html` `#screen-scientist` / `#screen-dex`, `js/app.js` (`openScientistPage`, `buildScientistStagesHTML`, `renderDex`, `backFromScientist`), `css/style.css` `#screen-scientist` / `.dex-grid` / `.dc-footer` | `docs/ARCHITECTURE.md` §23 |
| 精簡英文 Concept Checkpoints（`mode: 'check'`，方案 A） | `js/concept-bank.js`, `js/concept/{heat,force,wave,em,nuclear_electives}.js` | `js/theme.js` `topics`, `tests/concept-bank.test.mjs`, `docs/ARCHITECTURE.md` §23 |
| 公式計算特訓（`mode: 'check'`）＋計算機引擎＋`BOSS` 綜合對決 | `js/calc-engine.js`, `js/calc/{heat,force,wave,em,nuclear_electives}.js`, `js/app.js` (`submitCalcAnswer`, `isCalcBattle`) | `js/theme.js` `topics`, `tests/calc-engine.test.mjs`, `tests/calc-bank.test.mjs`, `docs/ARCHITECTURE.md` §23 |
| Styles, layout, responsive | `css/style.css` | `index.html` |
| Game content / settings / titles | `js/theme.js` | `docs/ARCHITECTURE.md` §11 |
| Login, Supabase auth, results, leaderboard RPC | `js/supabase.js` | `docs/ARCHITECTURE.md` §5–§9 |
| Cloud question bank (Google Sheet) | `js/gas-sync.js` | `docs/questions_v2.csv`; `docs/DEPLOY.md` 雲端題庫 |
| Solo Ball Run gameplay (time, distance, skills, scoring) | `js/app.js` (`raceTick()`, `RUN_*` constants) | `docs/ARCHITECTURE.md` §20, §22 |
| Ball Run 3D scene, horse, track, camera, effects | `js/pbr-3d.js`, `js/race3d/*` | `docs/ARCHITECTURE.md` §20 |
| Ball Run online (rooms, sync, heartbeat) | `js/pbr-online.js`, `worker/src/*` (`room.js`, `registry.js`, `physics.js`, `auth.js`, `index.js`) | `js/pbr-logic.js`（180 秒／130 KM／巡航 0.56，唔喺 `app.js` 的 `RUN_*`）；`docs/ARCHITECTURE.md` §19; `sql/README.md` |
| Deploy (Vercel / Cloudflare Pages / Worker / BGM) | `tools/deploy_pages.sh`, `worker/wrangler.toml`, `.vercelignore`, `_headers`, `vercel.json` | `docs/ARCHITECTURE.md` §2 + Deployment Pipeline |
| SQL records (online) | `sql/README.md` | `docs/ARCHITECTURE.md` §19（`sql/hamon_online_setup.sql` 已封存歷史） |

## Gotchas
- **`js/theme.js` is JS, not JSON** — contains real functions (`titles[].check`), never reformat to JSON. LaTeX needs doubled backslashes (`\\(`).
- **`SFX_DUR` in `js/app.js`** = ffprobe durations; after mp3 change: `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 <file>`.
- **Cloudflare deploy:** `wrangler pages deploy .` leaks `docs/` `data/` (`client_secret_*.json`) `gas/` `supabase/` `tools/*.py` `sql/` `tests/` — use `tools/deploy_pages.sh` (allowlist copy to `.pages_staging/` + `404.html` stubs in excluded directories). Do not treat `.assetsignore` as a Pages filter.
- **Pages quirks:** `pba-stand.pages.dev` 308 without `-L` (`curl -sL`). A top-level `404.html` is the not-found page; check status and body. Status 200 with the game index or the 404 page is not proof a removed file is still readable, and status 200 with SQL text means it is.
- **Supabase:** `supabase/*.sql` run manually in Dashboard SQL Editor, no CLI.
- **No `data/notes_data.js` in this repo.** That file belongs to My Science Academia. Do not recreate it here.
- **No type system** — JS typos fail silently.
- **BGM paths:** `theme.audio.bgm` must be absolute `https://pba-stand.pages.dev/audio/bgm/…` (`%20` for spaces, e.g. `bgm_ball%20run.mp3`). SFX stay relative `audio/…`. New BGM host → whitelist `media-src` on both `_headers` and `vercel.json`, bump `theme.js?v=`.
- **Security headers:** `_headers` + `vercel.json` contain `CSP` (`script-src 'self' https://cdn.jsdelivr.net 'unsafe-inline'; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://docs.google.com https://script.google.com https://pba-room.kuenchanphy.workers.dev wss://pba-room.kuenchanphy.workers.dev`; `media-src 'self' https://pba-stand.pages.dev`) + `HSTS`; adding new CDN or Worker domain must whitelist both files.
- **Worker Secret (`sb_secret_`):** Cloudflare Worker `pba-room` uses secret `SUPABASE_SERVICE_ROLE_KEY`. With Supabase's new `sb_secret_...` key format (not a JWT), send it ONLY in the `apikey` header (never in `Authorization: Bearer`, which causes PostgREST 401).
- **SRI:** CDN `<script>`/`<link>` tags and the vendored Supabase SDK in `index.html` have `integrity="sha384-..."` + `crossorigin`; bump version → recalc `curl -sL <url> | openssl dgst -sha384 -binary | openssl base64 -A`.
- **XSS/robots:** `esc()` in `js/app.js` includes `&<>"'`; new `innerHTML` must `esc()`; `robots.txt` is `Allow: /` only (no sensitive `Disallow`); `.vercelignore` has `**/client_secret*.json` fallback.

## Recent Updates (2026-12-30)

- **Wave 1 P0 (`fc44573`):**
  - **Ball Run `*-cp-*` filter:** `buildRoutePool()` / `collectRouteBank()` pull matching `PBAConcept` questions (via `PBARunBridge.getConceptBank()` in `pbr-online.js`) and no longer fall back to the full legacy scientist bank when `*-cp-*` topics are selected.
  - **Fonts:** `index.html` preload & `css/style.css` `@font-face` point to existing `fonts/NotoSerifTC-{Regular,Bold,Black}.woff2` (removed `.sub.woff2` 404s).
  - **`richPhysicsHtml()`:** skips `\(...\)` / `\[...\]` / `$$...$$` / `$...$` verbatim, protects dotted abbreviations (`e.m.f.`, `a.c.`, `d.c.`, `p.d.`, `r.m.s.`), and matches 2-letter isotope symbols (`²²⁶₈₈Ra`, `²²²₈₆Rn`, `⁴₂He`).
  - **`PBACalc`:** `±` uses `NEG`/`toggleSign()`, implicit multiply handles `2exp(1)` while preserving `1e5`/`1.5e-3`, and `×10¹⁴ Hz` ↔ `Hz` converts in `FAMILIES`/`markAnswer` (note: `unitOptionsFor` still omits `Hz` due to `isMagnitudeReasonable`).
- **Wave 2 (iPad/mobile, progression, battery & audio):**
  - Restored mobile `#btn-sci-back` (`<=700px`), enabled iPad pinch-to-zoom (removed `maximum-scale=1.0, user-scalable=no` & global `gesturestart`/`gesturechange`), widened Zone 2 map dynamically (`W = Math.max(1500, total * 84 + 260)` → `3200px` for 35 nodes).
  - `endBattle()` preserves best rank/stats via `betterRank()` on replay and shows `showZoneClear()` / unlock notices first-time only; `js/supabase.js` preserves `zone` as trimmed text (`E2`/`E3`) matching `public.results.zone text`.
  - Ball Run quick-answer verdict renders `UI_SVG.bolt` via `innerHTML`; `KeyQ` triggers Golden Spin alongside `Space` (focus-guarded); `#particle-canvas` `rAF` pauses when hidden/`reducedMotion`/`race-battle-lock`/outside `battle`.
  - Compressed local `audio/bgm/*.mp3` to ~112 kbps (`38,276 KB → 27,848 KB`, ~10.2 MB saved; `audio/` stays untracked in git).

## History (archived)

- Ball Run version-by-version notes that used to be in this file: [`sql/archive/AGENTS-CHANGELOG.md`](sql/archive/AGENTS-CHANGELOG.md).
- Architecture evolution table (§17): [`sql/archive/ARCHITECTURE-evolution.md`](sql/archive/ARCHITECTURE-evolution.md). SQL appendices: [`sql/archive/ARCHITECTURE-sql-appendix.md`](sql/archive/ARCHITECTURE-sql-appendix.md).
- Stored in `sql/archive/` because PBA's `.gitignore` ignores everything in `docs/` except a whitelist, while `sql/` is tracked and never deployed.
