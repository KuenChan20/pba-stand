# Physics Bizarre Adventure — Platform Architecture 平台架構

---

## System Architecture 系統整體架構

### High‑Level Diagram 高層架構圖

```
                        STUDENT BROWSER 學生瀏覽器
                              │
                打開 pba-stand.pages.dev / pba-stand.vercel.app
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
  ┌──────────────┐    ┌────────────────┐    ┌─────────────────┐
  │  Cloudflare  │    │   Supabase     │    │  Google Sheet   │
  │ Pages (主站) │    │  (後端服務)     │    │  (試題庫)        │
  │ Vercel (備援)│    │                │    │                 │
  │              │    │ auth.users     │    │ questions tab   │
  │ index.html   │◄──►│ public.results │    │ (860 題)         │
   │ app.js       │    │ public.user_   │    │                 │
   │ supabase.js  │    │   profiles     │◄───│ gviz public API │
   │ theme.js     │    │                │    │ (公開讀取)        │
   │ img/ css/sfx │    │ Google OAuth   │    │                 │
   │ BGM=Pages only│    │ RLS Policies   │    │                 │
   └──────────────┘    └────────────────┘    └─────────────────┘
```

### Component Roles 各組件角色

| Layer 層 | Component 組件 | Role 角色 | Data Direction 資料方向 |
|----------|---------------|-----------|----------------------|
| **Frontend 前端** | `index.html` | UI skeleton 頁面骨架 | ← (stateless) |
| | `app.js` | Game engine, battle logic, leaderboard, screens 遊戲引擎 | ← reads from all sources above 讀取以上所有來源 |
| | `supabase.js` | Auth client + REST API calls 認證客戶端 + REST API | ↔ Supabase (bidirectional) |
| | `gas-sync.js` | Question bank loader, GAS fallback 題庫載入器、GAS 備援 | ← Google Sheet, GAS |
| | `theme.js` | ALL subject content (characters, skills, achievements, notes, history, audio paths, supabase config, sheet config) 所有科目內容 | ← (single config file, no network) |
| **Backend 後端** | Supabase | Auth (Google OAuth), score storage, nickname storage | ↔ Frontend via REST API |
| | Google Sheet | Question bank (raw questions in table format) | → Frontend via gviz JSON API |
| | GAS (Code1/Code2) | Legacy auth + score store (fallback only) | ← Frontend (not active) |
| **Hosting 寄存** | Cloudflare Pages (primary 主站) + Vercel (mirror 備援) | Static file hosting, CDN, HTTPS; shared backend. Content identical except BGM (Pages-only; both sites hotlink `pba-stand.pages.dev`) | → Student browser (one‑way) |

### Data Flow by Operation 各操作之資料流

```
┌─ LOGIN 登入 ──────────────────────────────────────────┐
│                                                       │
│  Student clicks login 學生點登入                        │
│       │                                                │
│       ▼                                                │
│  supabase.js → sb.auth.signInWithOAuth(Google)        │
│       │                                                │
│       ▼                                                │
│  Google OAuth popup → 選學校帳號 → 授權                 │
│       │                                                │
│       ▼                                                │
│  Supabase auth.users ← new/returning user             │
│       │                                                │
│       ▼                                                │
│  Session stored in browser (Supabase SDK)             │
│  Domain check: @lstyoungkhl.edu.hk only              │
│       │                                                │
│       ▼                                                │
│  UI update: auth button shows nickname               │
│  Pre‑load nickname from user_profiles                 │
│  If logged in with a myProgress summary → home /     │
│  Records bannerModel follows that account (display   │
│  only; local save untouched). Logged out → local.    │
└───────────────────────────────────────────────────────┘

┌─ BATTLE 戰鬥 ─────────────────────────────────────────┐
│                                                       │
│  Student selects opponent 學生選對手                   │
│       │                                                │
│       ▼                                                │
│  Load questions 載入題目:                               │
│    gas-sync.js → Google Sheet gviz API (public)       │
│    → sessionStorage cache (10 min TTL)                │
│    → fallback: scientists_data.js (built‑in)          │
│       │                                                │
│       ▼                                                │
│  Battle loop 戰鬥循環:                                  │
│    Question → Answer → Score → Next Question          │
│    Skills: The Hand / The World / King Crimson / ...  │
│       │                                                │
│       ▼                                                │
│  VICTORY 勝利:                                         │
│    ├─ Save progress to browser localStorage           │
│    ├─ Upload score to Supabase results table          │
│    │   (if SupabaseAuth.user exists)                  │
│    └─ Upload score to GAS Sheet (if GAS token exists) │
└───────────────────────────────────────────────────────┘

┌─ LEADERBOARD 排行榜 ──────────────────────────────────┐
│                                                       │
│  Student opens Records page 學生打開 Records 頁       │
│       │                                                │
│       ▼                                                │
│  IF SupabaseAuth.user exists:                         │
│    supabase.js → SELECT * FROM results (all rows)     │
│    → JS-side aggregation (group by email, sum score)  │
│    → Sort, mask emails, flag current user as #ME      │
│    → Render leaderboard table                         │
│       │                                                │
│  ELSE (no Supabase login):                            │
│    gas-sync.js → GAS JSONP (primary)                  │
│    → fallback: Google Sheet gviz API                  │
│    → Render leaderboard table                         │
│       │                                                │
│  Auto‑refresh every 30 seconds                        │
└───────────────────────────────────────────────────────┘

┌─ NICKNAME 暱稱 ───────────────────────────────────────┐
│                                                       │
│  Student types nickname → clicks SAVE                 │
│       │                                                │
│       ▼                                                │
│  supabase.js → UPSERT user_profiles.display_name      │
│       │                                                │
│       ▼                                                │
│  Memory cache updated immediately                     │
│  Leaderboard & auth button reflect new name           │
│  (also saves to GAS localStorage as backup)           │
└───────────────────────────────────────────────────────┘
```

### Layered Architecture 分層架構

```
┌─────────────────────────────────────────────────────┐
│               PRESENTATION 展示層                     │
│                                                      │
│  index.html  — DOM, screens, forms, canvas, CSS      │
│  KaTeX CDN  — 數學公式即時渲染                         │
│  Browser APIs — localStorage, sessionStorage,        │
│                 Web Audio, canvas, fetch              │
└────────────────────────┬────────────────────────────┘
                         │
┌────────────────────────┴────────────────────────────┐
│              APPLICATION 應用層                       │
│                                                      │
│  app.js                                               │
│  ├─ initAuth()         — 選擇認證路徑                  │
│  ├─ renderLeaderboard()— 選擇排行榜來源               │
│  ├─ endBattle()        — 雙寫成績 (Supabase + GAS)    │
│  ├─ loadQuestionBank() — 載入題庫 (Google Sheet)      │
│  ├─ battleQuestions()  — 出題引擎                     │
│  ├─ persist()          — 遊戲存檔 (瀏覽器)             │
│  ├─ showScreen()       — 畫面路由                     │
│  └─ UI rendering       — 角色、成就、圖鑑、筆記        │
└────────────────────────┬────────────────────────────┘
                         │
┌────────────────────────┴────────────────────────────┐
│                DATA 資料層                             │
│                                                      │
│  ┌────────────┐  ┌────────────┐  ┌───────────────┐  │
│  │ Supabase   │  │Google Sheet│  │   Browser     │  │
│  │            │  │            │  │               │  │
│  │ results    │  │ questions  │  │ localStorage  │  │
│  │ user_      │  │ (gviz API) │  │ sessionStorage│  │
│  │  profiles  │  │            │  │ (game save)   │  │
│  │            │  │            │  │               │  │
│  │PostgreSQL  │  │ Public Web │  │ Web Storage   │  │
│  │ + RLS      │  │ Endpoint   │  │ API           │  │
│  └────────────┘  └────────────┘  └───────────────┘  │
└─────────────────────────────────────────────────────┘
```

### Technology Stack 技術棧

| Category 類別 | Technology 技術 | Purpose 用途 |
|:--|------|------|
| Hosting 寄存 | **Cloudflare Pages** (primary 主站) + **Vercel** (mirror 備援) | Static deployment, HTTPS, global CDN |
| Backend 後端 | **Supabase** (PostgreSQL) | Auth (Google OAuth), score database, nickname database |
| Backend (legacy) | **Google Apps Script** | Fallback SSO + score storage (deprecated) |
| Question bank | **Google Sheets** (gviz API) | Teacher‑editable question source |
| Frontend | **Vanilla JS** (no framework) | Zero build step, single `index.html` + `.js` files |
| Config | **theme.js** (single file) | All subject content in one ~880 KB file — swap for new subjects |
| Math rendering | **KaTeX** (CDN) | Physics formula display |
| Styling | **Vanilla CSS** (~120 KB single file) | Responsive, dark JoJo theme |
| Fonts | **Noto Serif TC** (local woff2) | Chinese/English typography |
| Images | **WebP** (42 files, ~11 MB) | Scientist portraits (30), backgrounds (5), skill icons (7). Subdirs: scientists/ backgrounds/ skills/; `scientists/thumb/` = 960px thumbnails (v6.10, `tools/make_thumbs.sh`); `skills/thumb/` = 480px (v6.11, same script); `backgrounds/element/` = skill-select bg (v6.11); `backgrounds/small/` (640px) + `backgrounds/large/` (1280px) (v6.10, `tools/make_bg_small.sh`) |
| Audio | **MP3** (25 files, ~35 MB) | SFX stay in both deploys (~1.2 MB). BGM (6 tracks, ~33 MB) lives only on Cloudflare Pages; both sites play `https://pba-stand.pages.dev/audio/bgm/…`. |

### Theme‑Driven Architecture 主題驅動架構 (v3)

```
         js/theme.js (~880 KB)  ← 唯一需編輯的檔案
         ┌──────────────────────────────────┐
         │  window.PBA_THEME = {            │
         │    platform, supabase, sheets,   │
         │    zones, characters, skills,    │
         │    achievements, titles, taunts, │
         │    equations, audio, notes,      │
         │    history, ...                  │
         │  };                              │
         └──────────┬───────────────────────┘
                    │ 讀取 read by
         ┌──────────┼──────────┬────────────┐
         ▼          ▼          ▼            ▼
    supabase.js  gas-sync.js  app.js    index.html
    (認證引擎)    (題庫引擎)    (遊戲引擎)  (頁面骨架)

   所有引擎檔案不含任何科目內容 — 換科目時永遠不用修改
```

**Creating a new subject 開新科目:**
1. Copy entire project folder
2. Edit `js/theme.js` — change platform name, Supabase URL/anonKey, sheetId, zones, characters, skills, achievements, titles, taunts, equations, audio paths
3. Replace images in `img/` and SFX in `audio/` (optional). BGM stays on Pages: put files in local `audio/bgm/`, set `theme.audio.bgm` to `https://pba-stand.pages.dev/audio/bgm/…`, deploy with `./tools/deploy_pages.sh` — do not git-commit BGM.
4. Create new Google Sheet with questions
5. Create new Supabase project → run `migration_v2.sql`
6. Deploy to Cloudflare Pages + Vercel → done in ~15 minutes

### Deployment Pipeline 部署流程

```
Local files 本機檔案（git root = 本資料夾, origin = GitHub KuenChan20/pba-stand, branch main）
    │
    ├─ git add / commit / git push origin main
    │    └─ Vercel 專案 `pba-stand` Git integration 自動 production
    │         ├─ vercel.json controls Cache-Control per file type
    │         └─ .vercelignore filters: gas/, supabase/, data/, docs/, sql/, tests/, .env*, AGENTS.md, audio/bgm/
    │         └─ vercel.json routes return HTTP 404 for those paths before the file is served
    │
    └─ ./tools/deploy_pages.sh     (Cloudflare Pages Direct Upload — git push 不會更新 Pages)
         ├─ allowlist copy → .pages_staging/（index、css、js、img、fonts、audio 含本機 bgm、_headers）
         ├─ excluded dirs get 404.html stubs only（docs/data/gas/supabase/tools/demo/sql/tests）
         ├─ wrangler pages deploy .pages_staging --project-name=pba-stand
         └─ NEVER wrangler pages deploy .（Pages 不讀 .vercelignore / .gitignore / .assetsignore）
    │
    ▼
Production URLs:
  https://pba-stand.pages.dev       (主站 primary — Cloudflare 基礎設施,較不易被 ISP 封鎖；BGM 唯一來源)
  https://pba-stand.vercel.app      (備援 mirror；BGM 外連主站 pages.dev，其餘內容相同)

Content that NEVER touches the static hosts 不經過靜態寄存的內容:
  • Student scores (Supabase → results table)
  • Student nicknames (Supabase → user_profiles table)
  • Game progress saves (Browser localStorage/sessionStorage)
  • Question bank editing (Google Sheet, teacher directly edits)

Content that NEVER touches Vercel / GitHub（仍上 Pages）:
  • `audio/bgm/` (~33 MB, 6 tracks) — local files + Direct Upload only. Vercel Hobby static upload cap is 100 MB.
```

---

## PART I — Technical Reference 技術詳細版
**Target audience**: AI assistants, developers, future maintainers
**目標讀者**：AI 助手、開發者、未來維護者

---

### 1. Overview 總覽

Physics Bizarre Adventure (PBA) is a single‑page physics quiz game deployed as static HTML/CSS/JS to **Cloudflare Pages (primary) + Vercel (mirror)**.
Authentication, score persistence, and nickname management are handled by **Supabase**.
The question bank is sourced from a publicly‑readable **Google Sheet**.
All game‑progress save data lives exclusively in the browser (localStorage + sessionStorage).

PBA 是一個部署在 Cloudflare Pages（主站）與 Vercel（備援鏡像）上的靜態單頁物理問答遊戲。認證、成績存儲與暱稱管理由 **Supabase** 處理，試題庫來自公開可讀的 **Google Sheet**。所有遊戲進度存檔只存在瀏覽器中（localStorage + sessionStorage）。

---

### 2. Deployment 部署

| Item | Value |
|------|-------|
| Host (primary 主站) | Cloudflare Pages (static deployment 靜態部署) |
| URL (primary) | `https://pba-stand.pages.dev` |
| Host (mirror 備援) | Vercel (static deployment 靜態部署) |
| URL (mirror) | `https://pba-stand.vercel.app` |
| Deploy commands | Vercel: `git push origin main`（GitHub `KuenChan20/pba-stand` 自動 production）。Cloudflare: `./tools/deploy_pages.sh`（Direct Upload；不要 `wrangler pages deploy .`，也不要把 GitHub 接到 Pages，除非 build 就是 staging script） |
| Config | `_headers` (Cloudflare) + `vercel.json` (Vercel) — Cache‑Control per file type + CSP `media-src 'self' https://pba-stand.pages.dev` |
| Excluded | `gas/`, `supabase/`, `docs/`, `sql/`, `tests/`, `.env*`, `AGENTS.md`, `audio/bgm/` (Vercel/git only; Pages still uploads BGM from local), backups. Vercel uses `.vercelignore` plus terminating 404 routes. Pages uses `tools/deploy_pages.sh` allowlist only. |

**Cache‑Control headers (_headers / vercel.json):**
| Pattern | TTL |
|---------|-----|
| `/*` (HTML/JS/CSS) | `max-age=0, must-revalidate` (no cache) |
| `/audio/*` | `max-age=3600` (1 hour) |
| `/img/*` + `/fonts/*` | `max-age=604800` (7 days) |

---

### 3. File Map 檔案結構

```
/Physics Bizarre Adventure/
├── index.html              # UI skeleton + inline config + script tags
├── vercel.json             # Vercel headers config
├── _headers                # Cloudflare Pages headers config (mirror of vercel.json)
├── .vercelignore            # Excludes gas/, supabase/, docs/, sql/, tests/, .env*, AGENTS.md, audio/bgm/
├── .gitignore              # Excludes data/gas/supabase/tools/* (except tools/deploy_pages.sh)/demo/.wrangler/audio/bgm. docs/* ignored except ARCHITECTURE/DEPLOY/GAME_DESIGN/README/questions_v2.csv (wrangler 不吃此檔)
├── ARCHITECTURE.md          # This document 本文件
├── css/style.css            # All styles (~120 KB)
├── js/
│   ├── theme.js             # ★ SINGLE CONFIG: all content + settings (~880 KB)
│   ├── app.js               # Game engine: auth, battle, leaderboard, save, screens (~190 KB)
│   ├── supabase.js          # SupabaseAuth + SupabaseAPI (reads config from theme)
│   ├── gas-sync.js          # Question bank loader (gviz only, retired: GAS SSO/scores/leaderboard — now Supabase)
│   └── vendor/supabase.min.js # Supabase JS SDK (local vendored, no CDN fallback to GAS)
├── supabase/
│   ├── migration_v2.sql     # RLS policies + user_profiles table DDL
│   └── cleanup_unused.sql   # Drops 8 unused legacy tables + leftover auth trigger
├── gas/
│   ├── Code1_Auth.gs        # GAS Workspace auth (legacy fallback)
│   ├── Code2_Store.gs       # GAS personal score store (legacy fallback)
│   └── SETUP.md
├── audio/                   # SFX in git (~1.2 MB); BGM local-only, Pages Direct Upload
├── img/                     # 47 WebP images (~25 MB)
└── fonts/                   # Noto Serif TC (3 woff2)
```

---

### 4. Script Load Order 腳本載入順序

```
1. KaTeX CSS + JS (CDN)
2. js/theme.js                       ← ★ ALL subject content + config (single config file)
3. Inline script (index.html)        ← injects platform texts (title, logo) from theme
4. js/vendor/supabase.min.js (local) ← Supabase JS SDK (vendored, no CDN — retired GAS fallback)
5. js/supabase.js                    ← registers window.SupabaseAuth, window.SupabaseAPI (reads theme.supabase)
6. js/gas-sync.js                    ← registers window.GasSync (gviz bank only, retired: GAS SSO/scores/leaderboard)
7. js/app.js                         ← game engine (reads ALL content from window.PBA_THEME)
```

**Key change 關鍵變更**: `data/scientists_data.js` and `data/scientists_history.js` are no longer loaded (directory removed). Their content has been merged into `js/theme.js` along with all configuration previously spread across `index.html`, `app.js`, `supabase.js`, and `gas-sync.js`. The engine files now contain zero hardcoded subject content — they read everything from `window.PBA_THEME`.

**Note**: The built-in question bank in `js/theme.js` (860 questions, synced with the cloud bank since v6.19) is the offline fallback. The cloud bank (Google Sheet `questions` tab) overrides it at runtime; the built-in copy now mirrors it (same questions, answer keys and `question_id`s) so a physically offline/blocked client sees the same content. Keep both in sync via `data/_sync_theme.py` after any bank change. See §10.

---

### 5. Authentication 認證流程

**Primary 主力 — Supabase Google OAuth:**
- `SupabaseAuth.isConfigured` is always `true` (hardcoded in `supabase.js:62`)
- `initAuth()` → `initSupabaseAuth()` (bypasses GAS path entirely when Supabase is configured)
- Popup OAuth via `sb.auth.signInWithOAuth(provider: 'google', redirectTo: window.location.origin)`
- Domain whitelist: `@lstyoungkhl.edu.hk` — non‑matching accounts are blocked, signed out, UI shows 「Access denied」
- `requireSchoolLogin()` (v6.21): if nobody is signed in, it does **not** toast. It calls `signInWithGoogle()` unless `opts.promptSignIn === false`, may set `pba_enter_home_after_login`, and returns false. The 「此帳號非本校域名…」 toast is only the `isBlocked` path (`Access denied`). A mid-session sign-out still returns to the title with 「已登出。請使用學校帳號（@lstyoungkhl.edu.hk）重新登入。」 and does not say 「非本校域名」.
- Session restored on page load via `sb.auth.getSession()` (reads Supabase's stored session from browser)
- Logout (v6.2): clicking the auth button while signed in opens a styled `#modal-confirm` (登出 LOGOUT) — sign-out only on confirm, matching the retreat/drop-out/reset confirm UX. Native `confirm()/alert()` no longer used anywhere.

**Fallback 備援 — GAS Workspace SSO:**
- Only activated when Supabase is NOT configured (`SupabaseAuth.isConfigured == false`)
- Full‑page redirect → Google OAuth → hash token `#pba_auth=<token>` → stored in localStorage
- Currently: **not triggered** (Supabase always takes priority)

---

### 6. Supabase Backend 後端

**Instance**: `https://rfmzuojgofcmjbestzfn.supabase.co`
**Anon Key**: `sb_publishable_tCcDx4x2Dhl98GXb_o4iZg_LyvHi8Es` (exposed in `supabase.js:8`, intended for frontend use)
**Google OAuth Client**: Custom client ID (`30119448019-...`) configured in Supabase → Authentication → Providers → Google

#### 6a. Tables 資料表

| Table | Columns | RLS Policy |
|-------|---------|------------|
| `auth.users` | (Supabase built‑in / 內建) | Managed by Supabase |
| `public.results` | `id serial PK`, `user_id uuid FK→auth.users`, `email text`, `nickname text`, `scientist_id text`, `zone text`, `score int`, `total int`, `rank text`, `max_combo int`, `level int`, `created_at timestamptz` | **SELECT** (v6.18): `to authenticated using(auth.uid() = user_id or pba_is_teacher())` / **INSERT**: `to authenticated with check(auth.uid() = user_id and pba_is_school())` + trigger `pba_identity_guard` (forces `user_id`/`email` = JWT) / anon: no grants |
| `public.user_profiles` | `user_id uuid PK FK→auth.users`, `display_name text` | **SELECT** (v6.18): `to authenticated using(auth.uid() = user_id or pba_is_teacher())` / **INSERT**: `check(auth.uid() = user_id)` / **UPDATE**: `using + check(auth.uid() = user_id)` / anon: no grants |
| `public.question_attempts` (v6.3) | `id bigint PK`, `user_id uuid FK→auth.users`, `email text`, `scientist_id text`, `question_id text`, `correct bool`, `elapsed int`, `created_at timestamptz` | **SELECT** (v6.18): same as `results` (own rows or teacher) / **INSERT**: `with check(auth.uid() = user_id and pba_is_school())` + trigger `pba_identity_guard` / anon: no grants |
| `public.pba_teachers` (v6.18) | `email text PK` (lower‑case) | RLS on, **no policies**, revoked from anon/authenticated — only readable via `security definer` `pba_is_teacher()` |

**Functions (v6.18)**: `pba_is_school()` (JWT email ends `@lstyoungkhl.edu.hk`), `pba_is_teacher()` (security definer, checks `pba_teachers`), `pba_identity_guard()` (before‑insert trigger on `results` + `question_attempts`), `pba_leaderboard(p_limit)` / `pba_leaderboard_run(p_limit)` (security definer RPCs, execute granted to `authenticated` only, return nickname + stats — **no email**; teacher included in ranking).

#### 6b. SQL Migrations

| File | Purpose |
|------|---------|
| `supabase/migration_v2.sql` | Creates RLS policies on `results` + `user_profiles` table. Idempotent (drop + recreate). Run once. |
| `supabase/migration_v3.sql` (v6.3) | Creates `question_attempts` table + RLS + indexes. Run once. Content pasted in appendix (file itself never enters git). |
| `supabase/cleanup_unused.sql` | Drops 8 legacy tables from old JoJo Physicists project. Run once. |
| `supabase/migration_v4_privacy.sql` (v6.18) | Privacy lockdown. **Part 0** read‑only checks → **Part A** add‑only (`pba_teachers`, `pba_is_school/pba_is_teacher`, `pba_identity_guard` triggers, indexes, `pba_leaderboard` + `pba_leaderboard_run` RPCs) → deploy v6.18 frontend → **Part B** lockdown (drop `using(true)` policies, own‑or‑teacher SELECT, revoke anon) → **Part C** verification + anon `curl` checks. Includes commented emergency rollback. Teacher **included** in leaderboard. Content pasted in appendix. |

---

### 7. Score Recording 成績寫入

**Flow 流程** (`app.js` `endBattle()`, ~line 1190):

```
Battle victory 戰鬥勝利
    │
    ├─ Supabase path (if SupabaseAuth.user exists)
    │   └─ SupabaseAPI.recordQuizResult(scientistId, zone, score, total, rank, maxCombo, level)
    │       └─ INSERT INTO public.results
    │       └─ Nickname = _nicknameCache[user_id] || email.split('@')[0]
    │
    └─ GAS path (if GasSync.user() exists — i.e., GAS token present)
        └─ GasSync.submit({...})
            └─ fetch POST no-cors → GAS Code2 doPost → Google Sheet results tab
            └─ Offline queue + 30s auto-flush
```

Both paths run in parallel if both tokens exist. Usually only Supabase path runs (GAS token absent for Supabase‑only login).

兩路徑並行執行（若兩個 token 都存在）。通常只有 Supabase 路徑會觸發（Supabase 登入的使用者沒有 GAS token）。

---

### 8. Leaderboard 排行榜

**Supabase leaderboard** (v6.18: server‑side RPC; `SupabaseAPI.leaderboard(limit)` / `SupabaseAPI.leaderboardRun(limit)` in `supabase.js`):

```
sb.rpc('pba_leaderboard', { p_limit })          sb.rpc('pba_leaderboard_run', { p_limit })
    │  (security definer, authenticated school account only; anon → permission denied)
    ├─ Group results by lower(email) (RUN rows excluded / RUN rows only)
    ├─ Nickname = newest non‑empty results.nickname (no left(20) on the live
    │    function; blank nickname falls back to user_profiles.display_name).
    │    Client writes up to 48 chars. Appendix A.6 / A.7 still show the older
    │    left(..., 20) SQL; that text was not re-applied by v6.22.
    ├─ Quiz sort: score DESC → S count DESC → battles ASC
    ├─ Run sort:  wins DESC → score DESC → best rank ASC → battles ASC
    ├─ Return top N (in_top) + caller's own row (is_me) — columns:
    │     rank, nickname, score, battles, s_count | wins, best, is_me, in_top   (NO email)
    └─ Teacher included in ranking (v6.18 decision)

supabase.js maps rows → {rank, name: nickname || '未命名', score, battles, s | wins, best, me}
    ├─ me = row with is_me; board = rows with in_top, sorted by rank
    └─ Return: {ok, board, me}   (error → {ok:false, board:[], me:null})
```

`app.js renderLeaderboard()` uses `d.me` directly (old masked‑email `em` fallback removed in v6.18). `_lbMask()` kept for `renderAdmin()`.

**GAS leaderboard** (`GasSync.leaderboard(limit)`, `gas-sync.js:220`):
- Primary: GAS JSONP (`action=leaderboard`)
- Fallback: Google Sheet gviz public API (`leaderboardPublic()`)

**Routing 路由** (`renderLeaderboard()`, `app.js:1400`):
```
if SupabaseAuth.user exists → SupabaseAPI.leaderboard(50)
else                        → GasSync.leaderboard(50)
```

**Auto‑refresh 自動刷新**: `setInterval(renderLeaderboard, 30000)` when `currentScreen === 'records'`
**Manual refresh 手動刷新**: `#btn-lb-refresh` onClick

**Known gap 已知缺陷**: If Supabase path fails (network error / `{ok:false}`), it does NOT fall back to GAS — shows error message instead.

---

### 9. Nickname System 暱稱系統

**Storage**: `public.user_profiles.display_name` (Supabase table)
**Memory cache**: `_nicknameCache{user_id}` (in‑memory, lost on page refresh)
**Default** (v6.22): Google `user_metadata.full_name → name → display_name → email prefix`, **48** chars max. Auth button, leaderboard placeholder, `#nick-input` (`maxlength=48`), and new `results` rows all use the resolved name. On a successful school login, `_ensureLoginName()` (does not block the auth event):
1. Resolve that Google name (`_googleName`, trim, max 48).
2. If `user_profiles.display_name` is empty **or any strict prefix** of that Google name (the old 12- and 20-character slices, including a cut that landed on a space and was trimmed, are prefixes), replace it with the full Google name. A custom nickname that is **not** a prefix is kept.
3. Upsert `user_profiles.display_name` to that resolved name when it differs from the stored value.
4. Best-effort: load this user's `results` (newest 5000, `user_id = auth.uid()`) and update rows whose `nickname` is null/blank, shorter than the Google name, or a truncated prefix of it, setting `nickname` to the resolved name. Failures `console.warn` and do not block login. New quiz/run inserts wait for this repair when it is in flight, then write `_nicknameCache`.

`.lb-table td` wraps. `renderLeaderboard()` still substitutes `getNickname()` on the signed-in quiz row. The live `pba_leaderboard` returns the newest non-empty `results.nickname` with **no** `left(20)` (it falls back to `user_profiles.display_name` only when that nickname is blank). As of v6.22 the `authenticated` role has **no UPDATE grant** and **no UPDATE policy** on `public.results` (SELECT + INSERT only), so step 4 warns and changes 0 rows until a future grant/policy. This PR does not add that SQL. Until then, the leaderboard name for other viewers stays the newest stored nickname; the next insert after login writes the resolved name, which becomes that newest nickname.

**Read 讀取** (`SupabaseAPI.getNickname()`):
1. If a login repair is in flight, wait for it, then return the cache (so a nickname saved mid-repair is not overwritten by the stale read)
2. Else return the memory cache
3. Else start the repair above

**Write 寫入** (`SupabaseAPI.saveNickname(name)`):
1. Trim to 48 chars max (`#nick-input maxlength=48`)
2. Bump a generation counter so an in-flight repair does not upsert the old name back
3. Update memory cache immediately
4. Upsert `user_profiles` (fire‑and‑forget)

**Aggregation rule** (v6.2): leaderboard `select` includes `created_at`; per‑email nickname = newest row's nickname, so a fresh upload auto‑renames old `s2xxxxx` rows.

**Pre‑load 預載** (`initSupabaseAuth()` onAuthChange):
- On login → call `getNickname()` → update auth‑button display
- On login → `refreshCloudBanner()`；登出 → 清雲端橫幅，改回本機存檔（見 §12）

**UI 介面** (Records page `#nick-editor`):
- `#nick-input` prefilled with cached nickname
- `#btn-nick-save` writes to both `SupabaseAPI.saveNickname()` + `GasSync.setNickname()` (dual path)

---

### 10. Question Bank 試題庫

**Source 來源**: Google Sheet `1xAeTNrN10WW8yKIIcy-Lv7PEHvBwYRyQtD75jaRtw2w`, tab `questions`
**Content 內容 (v7.22.3)**: **855 questions** across 43 topics — most topics have 20; after the syllabus audit 1A-1 has 18, 1A-2 has 19, 3A-3 has 18 (16 out-of-sequence items removed, 11 in-syllabus replacements added). Master copy to import: `docs/questions_v2.csv` (same content embedded as the offline fallback in `js/theme.js`).
**Question types 題型 (v6.19)**: most topics have 20 questions (see counts above), **concept-first** (definitions, units, key facts, short stems) plus single-step calculation items whose options are candidate LaTeX **expressions** for the target quantity — students choose *how* to combine the numbers, **no numeric answer** (e.g. `600 × 20` vs `600 ÷ 20`). There are deliberately **no numeric-answer calculation MCQs** (game pace). LaTeX is rendered by KaTeX at battle time (`renderMathInElement` on `#bt-question` / `#bt-options`).
**Distractor design rules (v6.19, clarified v7.22.2)**: for calculation items, distractors stay within the same operation family — reciprocal, wrong numerator/denominator, missing/extra square, or a **unit-conversion trap** (cm↔m, cm²↔m², g↔kg, min↔s, mA↔A, nm↔m, °C↔K, eV↔J). **Absurd fillers are banned** — in particular do not drop an unrelated `9.81` into a non-gravity calculation (v7.22.2 removed 6 such items). `+`/`−` may only appear where it encodes a **genuine misconception** (e.g. `frequency + wavelength`, `h f + φ`, `6 + 3` for parallel resistors, total distance before dividing by time, Δp/ΔT/ΔE, `F(d₁+d₂)`, `T = θ + 273`); it must not be used as a lazy filler in place of ×/÷ (v7.22.2 removed 12 such items). Concept items use genuine misconceptions only (no `colour…`-style fillers). Answer positions are balanced **A–D as evenly as the topic size allows** (20-question topics: 5 each; 18-question topics: 5/4/5/4 or 5/4/4/5) and option lengths are kept comparable (measured unique-longest-answer ≈ 26%, i.e. no test-wiseness cue).
**Columns**: `scientist_id | question | opt_a | opt_b | opt_c | opt_d | answer | topic | question_id`
**question_id** (v6.3): teacher‑assigned per‑question key (`1A-q1 … E4C-q15`, unique per scientist). Read by `gas-sync.js` (col 9) → `normalizeCloudBank` carries `qid`; built‑in theme questions without one get a stable `T:<sid>:<hash>` fallback so they still aggregate.

**Read path 讀取路徑** (`GasSync.fetchBank()`, `gas-sync.js:270`):
```
loadQuestionBank() (app.js:802)
    │
    └─ GasSync.fetchBank(force)
        │
        ├─ If GAS token exists → jsonp('action=bank') (GAS Code2, real‑time)
        │   └─ Fallback: fetchBankPublic() (gviz)
        │
        └─ If no GAS token → fetchBankPublic() (gviz)
            └─ Fallback: jsonp('action=bank') (GAS)
```

**Format transformation 格式轉換** (`normalizeCloudBank()`, `app.js:786`):
```
Sheet row: {scientist_id, question, opts: [A,B,C,D], answer: 'A'|'1'}
    ↓
Internal:  {scientist_id: [{q: {en,zh}, options: [{en,zh}], answer: 0-3}]}
```

**Cache**: sessionStorage `pba_gas_bank_v1`, 10‑minute TTL (`BANK_TTL = 10 * 60 * 1000`)

**Fallback chain 備援鏈**:
1. Cloud question bank (Google Sheet gviz) — primary 主力
2. Built‑in questions (`js/theme.js`, its own 860-question bank, **synced with the cloud bank since v6.19**) — last resort 最終備援. Cloud overrides at runtime; the built-in copy mirrors it (same questions/answers/`question_id`s), so an offline client sees the same content. Re-sync with `data/_sync_theme.py` after any bank change.

**Skill interaction 技能互動**: The Hand (eliminate two wrong options) applies to **all** questions — the bank contains no numeric-answer calculation MCQs, so no type detection is needed. King Crimson adds 8s elapsed (v6.2 fixed late‑cast time‑reset: `qStart -= 8000/timeScale` instead of resetting to 8s). The World pauses 6s (v6.2: unified from 10s; pause excluded from elapsed via `qStart += pauseDur` on resume). Made in Heaven sets timeScale=2 (timer runs at 2× speed) and multiplies both outgoing and incoming damage by 1.5 — persists for the entire battle. The World (pause timer 6s, no answer correction), D4C (swap question), and Bite the Dust (re‑start timer) work as before.

**Per‑question attempts** (v6.3): every battle answer (incl. timeouts) fires `SupabaseAPI.recordAttempt(sid, qid, correct, elapsed)` → `question_attempts` (fire‑and‑forget). Powers the teacher wrong‑question board. Ball Run answers are not recorded (battle scope only).

**Teacher workflow 老師操作**: Edit Google Sheet `questions` tab → students refresh page → new questions load immediately (gviz has `_r=<timestamp>` cache‑buster). v7.15.1 corrected two option texts in the Sheet (D119 `1D-q18`, C263 `2D-q22`) and mirrored them into the offline `js/theme.js` copy — keep both in sync after any bank edit.

**Guard 守衛**: `loadQuestionBank()` only executes when `GasSync.isConfigured()` (both GAS URLs set in `index.html:PBA_GAS_CONFIG`). Does NOT depend on GAS for data (uses public gviz endpoint which requires no auth).

**Note 注意**: 「GAS configured」只表示 GAS URL 有填入，不表示 GAS 是主力。gviz (Google Sheet 公開 API) 本身不需要 GAS 認證。此 guard 僅是為了防止題庫在不該載入時觸發網路請求。

---

### 11. Game Content Data (Theme Configuration) 遊戲內容（主題設定檔）

All game content except live questions and scores lives in a single file: **`js/theme.js`** (~880 KB).
除了即時題目和成績，所有遊戲內容集中在一個檔案：**`js/theme.js`**。

The theme file exports `window.PBA_THEME` with all content. Engine files (`app.js`, `supabase.js`, `gas-sync.js`) read from this single source.
Engine files contain **zero hardcoded subject content**.

| Content 內容 | Theme Key | Count 數量 |
|-------------|-----------|:--:|
| Platform metadata 平台資訊 | `theme.platform` | gameName, gameNameZh, tagline, etc. |
| Supabase config | `theme.supabase` | url, anonKey, allowedDomain |
| Google Sheet config | `theme.sheets` | sheetId, authUrl, storeUrl |
| Zones (9 domains) | `theme.zones` + `theme.zonePath` | 9 |
| Characters (scientists) | `theme.characters` | 30 |
| Skills (Stand powers) | `theme.skills` | 6 |
| Achievements | `theme.achievements` | 21 |
| Player titles | `theme.titles` (rule engine) | 8 |
| Taunts | `theme.taunts` | 16 |
| Floating equations | `theme.equations` | 29 |
| Audio paths (SFX + BGM) | `theme.audio` | 22 SFX keys (relative) + 6 BGM (absolute `pages.dev` URLs) |
| Training notes | `theme.notes` (chapters + data) | 29 chapters |
| Scientist histories | `theme.history` | 30 biographies |

**Creating a new subject 開新科目**: Copy the entire project → edit only `js/theme.js` (change names, characters, skills, achievements, supabase URL, sheet ID) → update `img/` and SFX; keep BGM on Pages (absolute `pages.dev` URLs, never git-commit `audio/bgm/`) → deploy. Engine files are **never touched**.

---

### 12. Save / Persist 遊戲存檔

**Storage 存儲位置**:
- `localStorage['pba_save_v2']` — primary（遊戲存檔；雲端橫幅**不會**寫入這支 key）
- `sessionStorage['pba_save_sess_v2']` — secondary (survives tab crashes but not browser restart)
- `localStorage['pba_cloud_banner_v1']` — 顯示快取（`{userId, summary}`），登入後用來先畫該帳號的橫幅，登出即刪

**Load 讀取** (`loadSave()`, `app.js`):
- Reads both save stores, picks the one with higher `battles` count (more recent progress)

**Write 寫入** (`persist()`, `app.js`):
- Writes the game save to both stores
- `lastPersistFailed = true` only if BOTH stores fail (triggers unsaved‑progress warning on Records page)

**Contents 內容**: level, xp, wins, battles, defeated[], achievements[], bestCombo, totalCorrect, totalWrong, run stats, etc.

**Cloud banner 雲端橫幅** (v6.22): 登入（`SupabaseAuth.onAuthChange`）後，`SupabaseAPI.myProgress()` 讀取該 `user_id` 的 `results`（最多 5000 列）。只要這次查詢有摘要（含「沒有戰績」的空摘要），`bannerModel()` 的首頁玩家橫幅與 Records 統計條就用雲端數字，**即使本機 `pba_save_v2` 已有進度**。同一條件（`showingCloudBanner()`：已登入、`cloudView` 已套用、本分頁未跳過雲端）下，首頁成就計數（`#dash-records-num`、`#menu-records-desc`）與 Records 成就格改走 `achievementsFromCloud(cloudView)`，**不讀** `save.achv`，也**不把雲端成就寫回**本機存檔。空摘要 → 成就全鎖。查詢失敗（回傳 `null`）才沿用快取，沒有快取才退回本機（成就亦然）。未登入只用本機 `save.achv`。登出清掉橫幅。重置存檔且仍登入時，這個分頁仍暫停雲端橫幅（`pba_skip_cloud_hydrate`），直到登出再登入。對戰中的 `unlockAchv` 仍只寫本機並彈 toast。

可還原的欄位：`level` = 最高 `level`；經驗條用原本的 XP 介面、數值為 0（雲端沒有 XP，不捏造，畫面上也不加說明）；玩家橫幅「擊破」與 Records 圖鑑 = 曾出現的非 RUN `scientist_id` 人數；S 評價 = `rank === 'S'` 的列數；最高連打 = 非 RUN 的最大 `max_combo`；稱號用這些科學家 id 估計（`titleSave.achv` 與成就格同一份雲端清單）。Records 勝場／總戰鬥 = 非 RUN 列數；命中率 ≈ `sum(score)/sum(total)`；競速 = `scientist_id === 'RUN'`（奪冠 `rank === '1'`，最佳名次取最小正整數）。成就對照（只在 `theme.achievements` 有該 id 時點亮）：

| id | 雲端條件 |
|---|---|
| `first_win` | `victories >= 1` |
| `first_s` | `sRanks >= 1` |
| `combo5` | `bestCombo >= 5` |
| `half_dex` / `full_dex` | `scientistIds.length` ≥ 15 / ≥ 科學家人數 |
| `clear_<zoneId>` | 該領域每位科學家的 id 都在 `scientistIds`（與 `zoneCleared` 同一想法；雲端把任何非 RUN 成績列當成已擊破，不含課題是否全部完成） |
| `clear_adv` | 全部進階領域（id 以 `E` 開頭）都已如上清除 |
| `level_5` / `level_10` | `level` ≥ 5 / ≥ 10 |
| `run_first` | `runRaces >= 1` |
| `run_win` | `runWins >= 1` |
| `run_podium` | `runBestRank != null && runBestRank <= 3` |
| `run_combo10` | `runBestCombo >= 10` |
| `run_clear` | `runRaces >= 1`（`results` 沒有衝線旗標；時間到的賽事也算） |
| `run_spin` / `run_perfect` | **不能**從現有列推出（沒有黃金回旋次數、沒有零失誤旗標）。雲端檢視維持鎖定。本機對戰仍可 `unlockAchv`。 |

`clear_adv` 本機 `checkMilestones` 沒有解鎖點（領域迴圈只會解 `clear_<zoneId>`，而進階領域 id 是 `E1`…不是 `adv`）。雲端格在進階領域科學家都出現在 `scientistIds` 時仍會顯示已解鎖。介面文案與版面與本機存檔相同，不標「雲端」、不加還原說明。課題地圖、圖鑑頁、血量與升級曲線仍只用本機存檔。首頁領域卡的擊破進度條與下一目標也仍讀本機 `defeated`。

**Important**: 完整遊戲存檔仍只在瀏覽器。已登入且雲端橫幅有效時，首頁玩家橫幅、Records 統計條、成就計數與成就格跟該帳號的 `results`。課題地圖、圖鑑頁與 EXP 條仍只用本機（雲端沒有 XP，條維持 0）。清除瀏覽器資料會清掉本機存檔；已上傳的 `results` 還在。

---

### 13. Victory Notices 勝利提示

(`app.js` `endBattle()`, ~line 1223)

```
if SupabaseAuth.isConfigured:
    if SupabaseAuth.user → "成績已上傳 SCORE UPLOADED ✓"
    else                  → "未登入 — 按右上角人像以 Google 登入"
else if GasSync.isConfigured():
    if GasSync.user()     → "成績已上傳 SCORE UPLOADED ✓"
    else                  → "未登入 — 按右上角人像以 Google 登入"
```

Supabase path has priority; GAS path only checked if Supabase not configured. Supabase 優先。

---

### 14. External Dependencies 外部依賴

| Service | Role 角色 | Protocol | Auth Required |
|---------|----------|---------|:--:|
| **Cloudflare Pages** (primary 主站) | Static hosting + **sole BGM origin** | HTTPS | No |
| **Vercel** (mirror 備援) | Static hosting (no BGM files; `<audio>` loads Pages URLs) | HTTPS | No |
| **Supabase** | Auth + scores + nicknames 認證+成績+暱稱 | REST (PostgREST) + OAuth | Yes (Google OAuth) |
| **Google Sheet** | Question bank 試題庫 | gviz JSON API (public) | No (public read 公開讀取) |
| **KaTeX** (CDN) | Math formula rendering 數學公式渲染 | `<script>` | No |
| **Supabase JS SDK** (CDN) | Supabase client library 客戶端程式庫 | `<script>` | No |

---

### 15. Security 防護設定

| Layer 層 | Item 項目 | Config 設定 | File 檔案 |
|----------|-----------|-------------|-----------|
| Transport 傳輸 | HSTS | `max-age=31536000; includeSubDomains; preload` | `_headers:6` / `vercel.json:10` |
| Browser 瀏覽器 | CSP | `default-src 'self'; …; media-src 'self' https://pba-stand.pages.dev; connect-src https://*.supabase.co https://docs.google.com https://script.google.com; frame-ancestors 'none'` | `_headers:7` / `vercel.json:11` |
| Supply chain 供應鏈 | SRI | KaTeX ×3 + Supabase SDK `integrity="sha384-..."` + `crossorigin="anonymous"` | `index.html:17-19,511` |
| XSS | Escaping | `esc()` covers `&<>"'` | `js/app.js:11` |
| Secrets 密鑰 | Exclude | `data/` `docs/` `gas/` `supabase/` `tools/` `sql/` `tests/` `.env*` `client_secret*` `AGENTS.md`. Vercel: `.vercelignore` plus a terminating HTTP 404 route (no SPA rewrite to `index.html`). Pages: `tools/deploy_pages.sh` copies an allowlist, then writes `404.html` stubs in the excluded directories. `audio/bgm/` stays off Vercel and is still copied to Pages when the local files exist. `.assetsignore` is not a Pages filter. | `.vercelignore` / `vercel.json` `routes` / `tools/deploy_pages.sh` |
| Crawler 爬蟲 | Robots | `Allow: /` only (no sensitive `Disallow`) | `robots.txt:1` |
| Data privacy 資料私隱 (v6.18) | Supabase RLS | `results` / `question_attempts` / `user_profiles`: SELECT own rows or teacher (`pba_is_teacher()` via `public.pba_teachers`); anon has no table grants; leaderboard via `pba_leaderboard*` RPCs (no email); insert trigger `pba_identity_guard` forces own `user_id`/`email` + school domain | `supabase/migration_v4_privacy.sql` / `js/supabase.js` |

> Design trade-off: `Google Sheet gviz` question bank remains **public by design** (no student data). Since v6.18 Supabase student data is **no longer public** — `SELECT using(true)` policies removed (see §6a, `migration_v4_privacy.sql`).

---

### 16. Known Issues 已知問題

| # | Issue 問題 | Location 位置 | Severity | Status |
|---|-----------|--------------|----------|--------|
| 1 | Supabase leaderboard fails → no GAS fallback | `app.js:1437` | Low 低 | Retired: GAS fallback removed (v6), Supabase only — shows empty board when offline |
| 2 | `loadQuestionBank()` guarded by GAS config; won't run if GAS URLs removed | `app.js:803` | Low 低 | Retired: `gas-sync.js` now gviz-only, `isConfigured` checks `storeUrl` only |
| 3 | Question bank not auto‑refreshed on Supabase login (only on GAS auth event) | `app.js:811` | Low 低 | Open |
| 4 | 30s leaderboard poll can double‑invoke (no concurrent guard) | `app.js:606` | Low 低 | Open |
| 5 | `results` and `user_profiles` tables allow public anon reads → raw email exposed (same exposure as Google Sheet gviz) | Supabase RLS | Info ℹ️ | **Fixed v6.18**: own‑or‑teacher RLS + anon revoked; leaderboard via `pba_leaderboard*` RPC (no email) — `migration_v4_privacy.sql` |
| 7 | `question_attempts` same public‑read pattern (v6.3, teacher board source) | Supabase RLS | Info ℹ️ | **Fixed v6.18**: own rows or teacher (`pba_is_teacher()`) only |
| 6 | The Hand applies to all questions (題庫現時無計算題,故無類型偵測) | `app.js` skill handler | Info ℹ️ | By design |

### 17. Architecture Evolution 架構演進

> 本表係歷史記錄；SQL 現行是否已套用，一律以 §19 同 `DEPLOY.md` 為準，唔好靠呢啲舊字眼判斷。

| Version | Date | Changes |
|---------|------|---------|
| v1 | Jul–Aug 2026 | Initial build: GAS auth + Google Sheet scores + gviz questions |
| v2 | Aug 3–4 2026 | Supabase migration: Google OAuth, results table, leaderboard aggregation, nickname system |
| v3 | Aug 5 2026 | **Theme refactoring (方案 B)**: All hardcoded content extracted to single `js/theme.js`. Engine files now contain zero subject content. `data/scientists_data.js` and `data/scientists_history.js` deprecated (content moved to theme). New subject = edit one file + Google Sheet. |
| v4 | Aug 7 2026 | **Question bank upgrade**: Cloud bank expanded 600 → 744 questions (30 scientists × ~25), including ~81 calculation MCQs with LaTeX math (`\(...\)`, °C, scientific notation) rendered by KaTeX in battle. The Hand skill disabled for calculation MCQs. Damage numbers repositioned beside the enemy HP bar (`app.js:1092`). |
| v5 | Aug 9 2026 | **Ball Run & skill rework**: King Crimson reworked (time cut 5s + ×1.5 dmg instead of skip+HP debuff). Made in Heaven added (timeScale ×2, double dmg/counter, persists whole battle). Golden Spin FX (pop‑up img + text badge). Per‑skill SVG question badges (clock pause/slash/lightning). Ball Run route cards show last rank. Fail sound files updated (fail1_muda, fail2_no, fail3_oh my god). BGM no longer pauses on SFX. Audio/img directories reorganized into subdirs. Ball Run mode documented. |
| v5.3 | Aug 10 2026 | **Battle & Ball Run balance pass**: Adventure enemy HP 100→150; The World now only pauses timer 6s (auto‑correct removed); timeout deducts 10 HP; Made in Heaven ×2→×1.5 both ways; King Crimson time cut 5s→8s. Ball Run: base 8 KM (was 10), combo bonus 2 KM (was 3), Golden Spin +12 KM (was +5), route‑dependent finish lines 100/100/90/90/80 KM, AI 30% skip per round. Route cards show goal KM + rival count. Taunts 8→16, achievements renamed (SURGE PROTECTOR / CRITICAL MASS / PODIUM STAND), background equations +4. Docs & all UI copy updated. |
| v5.3.1 | Aug 11 2026 | **Dual hosting + SSO fix**: Cloudflare Pages mirror deployed (`pba-stand.pages.dev`, primary target for students; Vercel `pba-stand.vercel.app` kept as mirror — HK ISPs sometimes block `*.vercel.app` DNS). `_headers` mirrors `vercel.json` cache rules. Supabase Redirect URLs now allow both origins. Fixed signup blocker: leftover `on_auth_user_created` trigger referenced the dropped `student_profiles` table → "Database error saving new user" on Chrome/new accounts; trigger dropped in SQL editor + `cleanup_unused.sql` updated. |
| v6 | Aug 30 2026 | **Mobile nav + dashboard + SDK vendored**: Bottom 5-tab (`HOME/ADV/RUN/DEX/RANK`) mobile-only `≤860px` (hidden in `title/battle/race/modal`), `Home` retired 5-card nav → dashboard (`dash-adv/run` with `background_adventure/ball run`, `dash-adv-fill/pct/next`, `run stats`); `ADV/RUN` from `modal-domain/modal-route` to independent `screen-adv/screen-routes` (zone/race remain); Supabase SDK vendored `js/vendor/supabase.min.js` (no CDN), `gas-sync.js` trimmed to gviz bank only (GAS SSO/scores/leaderboard retired); `isConfigured` now `storeUrl` only; `demo/` excluded from git/deploy; iPad 2-col / phone 1-col for `map-path/opponent-grid/route-grid`; touch `44px`; `demo/tab-demo.html` retired preview. |
| v6.1 | Aug 30 2026 | **iPad tab + dashboard font + tab bold/icon**: Bottom tab `≤860px → ≤1366px + pointer:coarse` (iPad 768/820/1024/1180/1366 now visible, >1366 desktop hidden), `Home` `dash-title/kicker` `Cinzel → Cinzel,Noto Serif TC` (領域進度/競速戰績), bottom tab label `700/.64(.60@480)/zh .58(.52@480)`, `RUN` icon → homepage `dash-run` triple-circle (`r9+dashed+r3.4`), `去除首頁 EXP 下首個目標提示`, `ADV map-path/opponent/route 2-col@860 / 1-col@600`; bump `css ?v=40`. |
| v6.2 | Sep 2026 | **Skill/timer fixes + styled confirms + leaderboard names**: King Crimson late‑cast fix (cumulative `qStart -= 8000/timeScale`); The World unified 6s + pause compensation (`qStart += pauseDur`, pause‑aware `elapsedTime`); `#modal-confirm` replaces all native `confirm()/alert()` (retreat, run drop‑out, reset save, logout confirm on auth button); leaderboard default name = Google `full_name` (20 chars), newest‑row‑wins aggregation; one‑shot SQL backfill of `s2xxxxx` → full names. |
| v6.3 | Sep 2026 | **Teacher Admin**: `question_attempts` table + `migration_v3.sql`; per‑answer recording in battle; sheet gains `question_id` col (`1A-q1…E4C-q15`); `#admin-section` on Records (teachers‑only via `theme.supabase.teachers`): wrong‑question / activity / progress boards. Activity+progress show full history; wrong‑question accumulates from v6.3. |
| v6.4 | Sep 2026 | **Home + Dex UI**: `dash-mini` cards gain `background_records/stand dex/training` backdrops + `aspect-ratio:16/9`; Dex drops zone filter, shows all 30 scientists on entry. |
| v6.5 | Sep 2026 | **BGM off Vercel deploy**: 6 BGM tracks served only from `pba-stand.pages.dev`; `theme.audio.bgm` uses absolute URLs; CSP `media-src 'self' https://pba-stand.pages.dev`; `audio/bgm/` gitignored + `.vercelignore`. SFX unchanged. Shrinks Vercel Hobby payload ~33 MB. |
| v6.6 | Sep 2026 | **Power save (touch)**: `visibilitychange` pauses particle rAF, BGM, idle/battle menace, skill BG rotation (resume on visible); touch devices (`pointer:coarse`, phone+iPad) get 30 particles (was 70), 5 floating equations (was 10), no `backdrop-filter: blur()`, atom spin 70s→140s. Desktop unchanged. |
| v6.7 | Sep 2026 | **Title disclaimer**: English-only fair-use notice under title CTA (non-commercial educational use; JoJo names/Stands/visuals ™ Hirohiko Araki / Shueisha; not affiliated/endorsed); `.disclaimer` 樣式 (`margin-top 2.8rem`, `line-height 1.35`); bump `css ?v=47`. |
| v6.8 | Sep 24 2026 | **Cloud home banner**: logged-in students with an empty `pba_save_v2` see home/Records stats aggregated from their `results` rows (`myProgress`, no schema change). Non-empty local saves are left untouched. XP bar stays at 0. Logout drops back to local-only. Bump `supabase.js?v=12`, `app.js?v=50`. |
| v6.9 | Sep 24 2026 | **Silent cloud banner**: remove student-facing restore copy（「雲端」副標、Records 還原說明、地圖留在原裝置）。空存檔仍以 `results` 填原有欄位，版面與用詞與本機存檔相同。Bump `app.js?v=51`. |
| v6.10 | Sep 25 2026 | **Image/load perf**: 30 張科學家卡圖新增 960px 縮圖 `img/scientists/thumb/*.webp`（cwebp q78 m6，`tools/make_thumbs.sh` 一鍵重建；原圖保留）。領域格、對手格、圖鑑、卡片彈窗、Ball Run 路線卡/頭像改用 `thumbOf()`/`cardImgAttrs()`（`width/height`、`decoding=async`、首行 `eager+fetchpriority=high`、其餘 `lazy`；縮圖失敗以 `data-full` 退回原圖）。戰鬥 `#bt-enemy-img` 與放大畫廊保留原圖，開卡時 `preloadFull()` 靜默預載。移除 3 個 404 preload，字型只 preload Regular；SFX `preload='none'`（開卡時 `warmSfx()` 預熱戰鬥音效）；START 後 BGM 延遲 800ms 才載入（被拒則下次點擊重試）；KaTeX 改 `defer`。卡圖 9 張到領域選擇：2.64 MB → 0.85 MB。背景圖另出縮小版（`tools/make_bg_small.sh`，原圖保留）：`img/backgrounds/small/`（640px q60，首頁卡片底圖 `.menu-card::before`/`.dash-card-bg`/`.dash-mini-bg`，opacity .10–.14）、`img/backgrounds/large/`（1280px q70，全螢幕 `.title-bg`=front、`.race-bg`=ball run）；標題+首頁背景 1.77 MB → 0.48 MB。Bump `css ?v=49`、`app.js?v=52`。Cache-Control 未改。 |
| v6.11 | Sep 26 2026 | **技能選擇畫面卡頓修正**：6 張替身技能圖新增 480px 縮圖 `img/skills/thumb/*.webp`（`tools/make_thumbs.sh` 同時處理 scientists 960px 與 skills 480px；原圖保留）。`thumbOf()` 擴展至 `/skills/`；`renderSkillSelect()` 改用縮圖 + `data-full` 退回、`width/height=480×270`、`decoding=async`、移除 `loading=lazy`；`toggleSkill()` 改 `syncSkillSelection()` 原地切換 `.selected`（每次開啟只 render 一次，圖片/焦點保留）。開對手卡時 `preloadSkillSelect()` 預載 6 張縮圖；`openSkillSelect()` 等 `img.decode()` 最多 150ms 才顯示。戰鬥技能鈕用縮圖；全螢幕技能特效仍用原圖，於 `startBattle()` 預載所選 2 張原圖（GOLDEN SPIN 原圖於 `startRaceTick()` 預載）。修復技能選擇背景輪播：原路徑 `img/background element N.webp` 不存在且 `url()` 未加引號（含空格）→ 從未顯示；由原始 PNG 轉 `img/backgrounds/element/background element {1,2,3}.webp`（640px q50，~52 KB；`tools/make_bg_small.sh` 追加）並改 `url("...")`。Ball Run `.gs-thumb`（44×26 顯示）改用縮圖 + `loading=lazy`（每次訪問省 227 KB → 33 KB 且延後到競速畫面）。技能圖：1.19 MB → 0.21 MB（選擇畫面 6 張 0.97 MB → 0.18 MB）。Bump `app.js?v=53`（CSS/theme 未改）。 |
| v6.12 | Sep 27 2026 | **答題特效調整**：移除答對時全螢幕速度線 `#speedlines`（HTML div、CSS 及 app.js 3 處觸發：`answer()` 快答、`attackFX()`、`runAttackFX()`）。補回回饋：`.ora-burst` 浮字 0.5s → 1.2s（彈出、停留、上飄淡出）；`.quiz-verdict.good/.bad` 加 `verdictIn` 0.45s 浮入；`.quiz-option.correct` 加 `correctPop` 輕微放大。Ball Run：`runAttackFX()`／`runHurtFX()` 浮字、`+KM`／`COMBO ×0` 數字及 GIF 改放 `#race-track` 範圍內，不遮題目／選項；`gifFX(entry, side, box)` 新增可選 box 參數 + `.in-track`（高度限於賽道）。Bump `style.css?v=50`、`app.js?v=55`。 |
| v6.13 | Sep 27 2026 | **題庫 v2（三層階梯）**：43 課題 × 15 題 = 645，改用 `docs/questions_v2.csv`（匯入 Sheet `questions` 分頁）。每課題 5 記憶 / 5 情境應用 / 5 推理；情境題選項為 LaTeX 算式（不設數值答案）。移除舊「~81 計算題／744 題」描述。答案位置每課題平均 A–D；選項長度盡量對齊。`question_id` 全部重新順排（`1A-q1…E4C-q15`）→ `question_attempts` 舊數據對應失效，教師錯題榜重新累積。`js/theme.js` 離線題庫維持不動（與雲端分歧為預期）。不需改程式。 |
| v6.14 | Sep 27 2026 | **Tier 2 情境題強化（只換內容，qid 不變）**：165 條「認公式／符號拼湊」題改寫為帶數值情境 + 單位換算陷阱（cm↔m、cm²↔m²、g↔kg、min↔s、mA↔A、nm↔m、°C↔K、eV↔J）；每題題幹標明答案單位；純乘／除題移除無意義 `+/-` 干擾項（另清 18 條），加減只保留於本質為加減之量（Δp、ΔT、ΔE、`F(d₁+d₂)`、`T=θ+273`）。定性情境題（熱傳遞、波動現象等 11 條）維持不變。KaTeX 0.16.11 全程渲染零錯誤；答案 A–D 每課題仍平均。`docs/questions_v2.csv` 更新（取代 Sheet `questions` 分頁）。 |
| v6.15 | Sep 27 2026 | **docs 整理 + 追蹤政策**：刪除過時檔 `question_template.csv`、`question_template_existing.csv`（687 題舊庫）、`scientist_topics.txt`（課題規劃草稿）；新增 `docs/README.md` 索引。`.gitignore` 由 `docs/` 改為 `docs/*` + 白名單，令 `GAME_DESIGN.txt`、`README.md`、`questions_v2.csv` 納入版本追蹤（repo 為 private；其餘 docs 仍留本機：`question_new.csv`、`topic_codes.csv`、`scientist_bios.md`、`文案優化分析.md`、`_DSE Physics Formulae.docx`）。`.vercelignore` 已排除 `docs/`，唔會部署。`AGENTS.md` 同步。 |
| v6.16 | Sep 27 2026 | **Ball Run 重設計（實時張力）**：終點 120→**60 KM**（全路線統一）、時限 300→**120 秒**；玩家自動跑 0.42→**飄移 0.05 km/s**（前進主要靠答題）；答對 +4 KM + 連打 (combo−1)×2（上限 +10）；新增**快答 +1 KM**（≤6 秒）；答錯**唔後退**，改為連打歸零 + **踉蹌 2 秒鎖答**；AI 更準（0.96→0.75、18% 唔答、答對 +3 KM），速度經離線 Monte Carlo 調校（base 0.18）；新增**對手差距顯示**（▲落後 / ▼領先）+ 被超前紅閃；Golden +12→**+8**。`RUN_*` 常數更新；`index.html` 加 `#race-gap`、計時器 2:00；`css` 加 `.race-gap` / `.race-console.stumbling`。Bump `app.js?v=56`、`style.css?v=51`。`GAME_DESIGN.txt` §11 重寫。 |
| v6.17 | Sep 27 2026 | **Ball Run 路線擴充 + 開場音效修正**：路線由 5 → **9**（Zone 1–5 + 進階 E1–E4），全部 60 KM；路線卡圖用該領域最後一位科學家（1D/2D/3C/4D/5C/E1C/E2C/E3C/E4C）。修正 v6.16 開場誤播 `fail1`（muda muda）：`initRace()` 補重設 `prevRank`／`stumbleUntil`／`qStart`，超前提示加 **1.5 秒開賽寬限**；入場音效由合成 `open` 改為 `ball_run_start`（ball run_dojyaaa）。Bump `app.js?v=57`。`GAME_DESIGN.txt` §11 更新。 |
| v6.18 | Oct 3 2026 | **私隱修正（Supabase lockdown）**：`results` / `question_attempts` / `user_profiles` 移除 `using(true)` 公開讀取 → 只讀自己 + 教師（`pba_is_teacher()`，名單改存 DB 表 `public.pba_teachers`；`theme.supabase.teachers` 只控 UI）；anon 撤銷表權限。排行榜改 security definer RPC `pba_leaderboard` / `pba_leaderboard_run`（只回暱稱 + 分數，**無 email**；老師**包括**在排行榜）。寫入加 `pba_identity_guard` trigger（強制 `user_id`/`email` = 登入者 + 學校域名）。`supabase.js` 兩個排行榜函數改 `sb.rpc()`，刪 `_maskEmail`；`app.js` 移除 `em` 遮罩 fallback（`_lbMask` 保留給教師後台）。SQL：`supabase/migration_v4_privacy.sql`（Part 0/A → 部署前端 → Part B/C；內附 rollback；內容見附錄）。Bump `supabase.js?v=13`、`app.js?v=58`。 |
| v6.19 | Oct 7 2026 | **題庫 v3（清概念 + 離線同步）**：43 課題 × **20 題 = 860**（原 645）。新增/改寫：換走課程外 Betz limit ×2（改 DSE 能源題）、去重 33 條（語意重複，非只字面）、修答案/用語錯（`-73 °C`、`2C-q30` 自相矛盾、`4C-q16/q20` 雙冠詞）、清弱干擾項（`colour…` 等）。計算題一律公式選項（同族錯誤：倒數、分子分母掉轉、漏平方、單位換算），無 `+/-` 冒充乘除。答案 A–D 每課題各 5；唯一最長選項＝正解 26%（無長度偏誤）。**離線題庫 `js/theme.js` 首次與雲端同步**：30 個 `characters[].questions` 重生成為 860 題（含 `qid`），`titles[].check` 函數保留；`docs/questions_v2.csv` 更新為 860 題。KaTeX 1398 片段零錯誤、headless 渲染 375/1280px 零溢出、抽 30 題計算題覆核全對。Bump `theme.js?v=18`。 |
| v6.20 | Oct 15 2026 | **Title school-login full gate**: title CTA →「登入開始物理對決」+ subtitle「僅限學校帳號 @lstyoungkhl.edu.hk 登入」; `requireSchoolLogin` gates `#btn-start` and all navigation off title (home/adventure/ball run/dex/notes/records/tabs/keyboard); `showScreen` rejects non-title without school session; logout mid-session forces `title` + notice; OAuth return may enter home via `sessionStorage` flag. Theme injector applies `startBtn`/`startBtnSub`. Bump `theme.js?v=19`, `app.js?v=59`. |
| v6.21 | Oct 16 2026 | **Login toast, cloud stats, names, brighter UI**: `requireSchoolLogin` no longer toasts when simply signed out (starts Google sign-in, or stays quiet if `promptSignIn === false`). Domain-denied copy stays on the `isBlocked` path only; mid-session logout says 「已登出…」. Logged-in `bannerModel()` (home banner + Records stat strip) prefers `myProgress` even when local save has progress; achievements grid stays local. Display/save name cap 20→48 (`supabase.js` `_googleName`/`saveNickname`, `app.js` auth button / nick editor). A stored 12- or 20-char prefix of the Google name unwraps for display and the next result insert. No SQL migration: `pba_leaderboard` / `pba_leaderboard_run` still `left(..., 20)`. `.lb-table td` wraps. Dark theme lifted (`--obsidian*`, `--text`, `--text-dim`, quiz panel/option contrast, softer purple/gold glows). Bump `style.css?v=52`, `supabase.js?v=15`, `app.js?v=61`. |
| v6.22 | Oct 16 2026 | **Cloud achievements + own-name repair**: while `showingCloudBanner()`, the Records grid and home achievement counts (`#dash-records-num`, `#menu-records-desc`) use `achievementsFromCloud(summary)` instead of `save.achv`. Empty cloud locks every card. Not logged in keeps local `save.achv`. Nothing is written back into `pba_save_v2`. `run_spin` and `run_perfect` stay locked on the cloud view (not stored on `results`). `run_clear` follows `runRaces >= 1` because a finish-line flag is not stored. Login restores a profile `display_name` that is any strict prefix of the Google name (max 48), upserts `user_profiles`, and best-effort updates this user's blank / shorter / prefix `results.nickname` rows. `authenticated` currently has no UPDATE grant on `results`, so that update warns and does not change rows; new inserts still use the resolved cache. Bump `supabase.js?v=16`, `app.js?v=62`. |
| v6.23 | Oct 20 2026 | **題目字級放大 + BGM 避讓 SFX**：`.quiz-question` 由 clamp(.98–1.18rem) 改為 clamp(1.16–1.36rem)、`.quiz-option` .95→1.12rem（手機 .9→1.08rem、`#run-question` 1.26rem、`#run-options .quiz-option` 1.16rem），選項 min-height 46–52 → 52–54px，答題更易讀。新增 `BGM_VOL` 0.22 同 `BGM_DUCK_VOL` 0.05：`duckBgmForSfx()` 喺 SFX 播放時壓低 BGM，按 `SFX_DUR` 計時，播完 `restoreBgmVolume()` 還原；期間要切歌就排入 `bgmPendingSwitch`，由 `flushPendingBgm()` 喺還原後執行。首頁 `.menu-card::before` 底圖 opacity .10→.28（只首頁兩張大卡的底圖，圖鑑／筆記／成就小卡不變）。Bump `style.css?v=56`、`app.js?v=63`。 |
| v6.24 | Oct 29 2026 | **Home card veil + stand heading**: 首頁兩張大卡（`.dash-adv` 領域進度、`.dash-run` 競速戰績）面板由近黑改為較淺的 `#484260`，底圖 opacity `.16`，再加淡金罩 `rgba(255,244,220,.10)`（只這兩張的 `::after`），讓金字／白字浮在較亮的面上。圖鑑／筆記／成就小卡維持 `.14`。技能選擇標題「選擇你的戰術能力」→「選擇你的替身能力」（`index.html` `#modal-skill`）。Bump `style.css?v=58`。 |
| unreleased | repo, flag off | **Ball Run 聯機程式入庫，預設關閉；SQL 未套用**：見 §19。`theme.supabase.ballRunOnline` 係 `false`，網站即使更新靜態檔仍走單人 vs AI。題幹／選項字級約細 12%，`style.css?v=60`。正式資料庫未執行 `sql/pbr_setup.sql`。 |
| unreleased | packaging | **靜態站不提供 sql/、tests/、密鑰**：`.vercelignore` 排除這些路徑，`vercel.json` 以終止式 HTTP 404 擋在檔案系統之前（沒有改寫到 `index.html`）。`tools/deploy_pages.sh` 改為允許清單，被排除的目錄只放 `404.html`。`wrangler pages deploy` 不讀 `.assetsignore`。`ballRunOnline` 仍是 `false`。 |
| unreleased | realtime split | **私人頻道授權不等於關掉 Allow public access**：`private: true` 的 join 會查 `realtime.messages` RLS；該開關只禁止公開頻道。套用前 catalog 已核對 `pba_is_school()`、`pba_pbr` 未建、`realtime.messages` RLS 已開且 0 policy，以及 `public` 既有 `rooms` 等表。新增只讀 `sql/pbr_preflight.sql`。 |
| unreleased | flag on | **打開同學聯機入口**：`theme.supabase.ballRunOnline` 改為 `true`，`theme.js?v=22`。正式 SQL 已由人手套用，不再執行 setup，不改 Realtime 設定或 Exposed schemas。`sql/` 同 `tests/` 仍被 `.vercelignore` 同 Pages 允許清單排除。 |
| unreleased | bot fill | **電腦補位**：大廳房主開關「電腦補位」，預設開。2–5 位真人開賽後由伺服器鎖定科學家電腦補到 6 人；6 位真人沒有電腦。進度是開賽時鎖定的確定性公式。房號改為 4 位數字，未關閉的房不共用房號。見 `sql/pbr_bot_fill_upgrade.sql`。模式按鈕改為「單人模式」「聯機模式」。`style.css?v=61`、`pbr-online.js?v=3`、`pbr-logic.js?v=2`。 |
| unreleased | online ui | **聯機顯示**：倒數層在 `hidden` 時真正收起，起跑時刻立即再要 `pba_pbr_state`。聯機選線用科學家縮圖。電腦在大廳、賽道和成績顯示科學家名字和頭像。真人頭像仍只接受 https。`style.css?v=62`、`pbr-online.js?v=4`、`pbr-logic.js?v=3`。 |
| unreleased | route click | **開房選線**：聯機路線圖卡改為同單人模式一樣的 `div.route-card`，以免 iPad Safari 撳圖、遮罩或標題沒有反應。開房頁新增可見錯誤提示 `#pbr-routes-note`。`pbr-online.js?v=5`。 |
| unreleased | online race ui | **聯機賽事對齊單人**：按鈕加 `appearance: none`，開賽畫面 `#screen-pbr-race` 的 padding 為 0，頂部不再露出底色。聯機 HUD 補 Tusk Act、黃金回旋縮圖、差距與名次樣式。答對、答錯同黃金回旋特效在伺服器確認後播放；回饋期間不重畫題目。進入聯機賽事播 `ball_run_start` 同 Ball Run BGM，離開時恢復一般 BGM。加入、候賽、成績文案改成同外面一樣的短句。`style.css?v=63`、`app.js?v=65`、`pbr-logic.js?v=4`、`pbr-online.js?v=6`。 |
| unreleased | race tighten | **收緊 Ball Run、排行榜同首頁大卡**：答對基礎 +2、連打每級 +1 上限 +4、快答仍 +1、黃金回旋 +4。終點仍 60 KM。鎖答期間唔再顯示「踉蹌 STUMBLE…」。電腦玩家畫面只顯示科學家全名。領域對決排行榜標題改為 ADVENTURE，兩張榜都只顯示頭 20。首頁兩張大卡改回深底同 `.14` 底圖。正式庫要執行 `sql/pbr_score_tighten.sql`，未執行時聯機距離仍是舊公式。`style.css?v=64`、`app.js?v=66`、`pbr-logic.js?v=5`、`pbr-online.js?v=7`。 |
| unreleased | room recover | **聯機房間復原、離開確認、就緒門檻**：入聯機、登入完成或由首頁再入時叫 `pba_pbr_state`，仲在大廳／倒數／比賽／成績就直接畫返該房；`already_in_room` 會復原原本房間，唔再係死路。房內按 Home／底部 tab／Esc／H／1–5 會經 `showScreen` 的 `PBROnline.onLeaveScreen` 先確認，取消留在房，確認才離開；底部「競速」tab 在房內只 `resume()`。大廳顯示「已就緒 x / 真人 y」，少過兩位真人就緒時房主 START 停用，並提示未按就緒者開賽時會被移出；電腦不計。`style.css?v=65`、`app.js?v=67`、`pbr-online.js?v=8`。 |
| v7.0 | Nov 18 2026 | **單人 Ball Run 3D（Hybrid）**：單人競速由 2D 車道改為 Three.js r170 第三人稱 3D 賽道（本地 vendored，無 CDN）。新增 `js/pbr-3d.js`（908 行）、`js/race3d/*`（course/drive/frame/horse/particles/shade/track）、`js/vendor/three.module.js`。玩法改 Hybrid：基礎 0.30 km/s、每 10 KM 一道題目閘（共 5 題）、答對 +1 KM＋2 秒 ×2.0、連打每級 +0.3（上限 +1.5）、答錯 1.2 秒減速；黃金回旋 3 次、+4 KM、3 秒 ×2.2、冷卻 3 秒；AI 恢復答題（7–10 秒、+1.5 KM、0.95→0.65、15% 唔答）。渲染：Toon→MeshStandardMaterial、PMREM 程序化環境光、PCFSoft 陰影、程序化 PBR 貼圖、馬匹膠囊化、CSS 色彩分級／vignette、自適應 DPR。HUD 恢復 POS／差距／COMBO／TUSK／黃金充能；題目浮層沿用 `.panel`。Fallback：無 WebGL／舊 Safari／import map 不支援／3D 啟動失敗 → 自動 2D（`?race3d=0`、`localStorage pba_race3d=0`、`theme.race3d=false`）。聯機仍為 2D，不改 SQL／排行榜欄位。`style.css?v=72`、`app.js?v=71`、`theme.js?v=23`、`pbr-3d.js?v=1`。 |
| v7.0.1 | Nov 18 2026 | **手感修正**：移除 10 KM 自動題目閘，題目只由玩家按黃金回旋開啟；開場 1 次，答對 +1（上限 3），答錯扣 1，0 次後每 10 秒回 1。開場加 3・2・1・GO 倒數，期間不移動。左下改類比虛擬搖桿（`PBR3D.setSteer`、`stepSteer(steer)`），鍵盤 A/D 保留。材質：路面貼圖 256→512、加 roughness map、`normalScale .55`、anisotropy 8；馬匹分部位 roughness（毛 .62／鬃 .86／布 .82／皮 .55）、墨線 1.05、capsule/sphere segments 提升。iPad：`touch-callout`／`user-select`／tap-highlight 關閉，pointer capture 加 lostpointercapture 釋放。修掉名次變動誤播 hit/fail SFX。`style.css?v=73`、`app.js?v=72`、`pbr-3d.js?v=2`、race3d 模組 `?v=3`。 |
| v7.0.2 | Nov 18 2026 | **賽道與手感**：跑道加闊至 `ROAD_HALF 48`（肩 62、可玩 46），移除近路石／草／仙人掌，地面改沙色；外側軟沙令速度 ×0.86、×0.72（`PBR3D.surfaceFactor()`），搖桿有實際作用。AI 唔再瞬間 +1.5 KM，改 2.2 秒 ×3.2 加速並在 3D 顯示金色光環；`racers` snapshot 改 `{dist, boost}`。玩家答錯改為原地停 0.9 秒（`RUN_STUMBLE_MULT 0`）。黃金回旋改 2.6×／3.2 秒、只顯示黃色畫面框（`goldenFrame()`，移除全屏插圖），馬匹輕微側傾。題目浮層透明、貼底、保留上方賽道；3D 題目卡隱藏重複的黃金按鈕。FOV／速度線／震鏡加強。`style.css?v=74`、`app.js?v=73`、`pbr-3d.js?v=3`、race3d `?v=4`。 |
| v7.0.3 | Nov 18 2026 | **沙漠佈局＋10 對手＋風向**：對手由 4 增至 **10**（領域科學家優先，其餘補足），3D 馬匹 11 匹、`LANES` 擴至 ±38；AI 仍用 2.2 秒加速與金色光環。新增風向系統：每 18 秒轉向，`PBR3D.windFactor(angle)` 以賽道前向計順／逆風（±8%），HUD `#race-wind` 顯示方位與百分比，塵土隨風飄。場景改沙漠：移除圓柱台地、近路石／草，保留遠景沙丘，加回仙人掌與乾草（僅在路邊 56m 外）；地面全部沙色、無深褐石地。天空三段改為日間（晨光／正午／午後），不再日落。角色：騎手四肢改膠囊、頭球體、加腿／金飾（帽帶、腰帶、鞍邊）、布料織紋貼圖、帽 24 段；新增 3 組調色盤（共 11）。黃金回旋按鈕改用技能縮圖；特效縮成馬旁一個小金環。`style.css?v=75`、`app.js?v=74`、`pbr-3d.js?v=4`、race3d `?v=5`。 |
| v7.0.5 | Nov 18 2026 | **提速＋全沙地＋風向公平**：賽事 120→**100 秒**，玩家基礎 0.30→**0.42 km/s**（100 秒 42 KM，快 40%）；AI 巡航改 `RUN_AI_CRUISE 1.06 + 0.012×座次`（玩家有答題加成，故 AI 巡航略高），答題 5–8 秒、12% 唔答、2.2 秒 ×3.2、末段 ×1.10。風向由 ±8% 提升至 **±10%**，並改為**同時影響 AI**（全體同一路段）；HUD 文字改「順風 +10%／逆風 −10%／側風」，箭頭以自己前進方向為 0 度（上＝順風、下＝逆風）。所有地面改純沙色：路面 albedo 156,96,54 → 216,182,130、中心帶改 203,168,118、沙丘改 0xd8bb86／0xcfae78／0xc4a06c、pebble 對比 0.94、normalScale 0.34、軟沙懲罰放寬至 ×0.93／×0.85。移除 `speedLines`（26 條畫面速度線）與玩家專屬金色 wind ribbon／殘影；改成**每匹馬一個小金環**（`makeGoldRing`，直徑約 2 米），AI 加速與玩家黃金回旋同樣可見，普通答對唔會亮金環。玩家造型每次開賽**隨機**（`shuffleHorses()`），11 組 palette/look 輪流做主角。移除馬底黑色 blob 陰影，只留 PBR 真陰影。右上差距列與 DROP OUT 之間預留 10.2rem（窄螢幕 8.6rem）。步頻 `speed/10`、FOV 60+12×speedNorm。`style.css?v=76`、`app.js?v=75`、`pbr-3d.js?v=6`、race3d `?v=7`。 |
| v7.0.6 | Nov 19 2026 | **消除地震＋向前衝＋障礙物／碰撞**：`sync()` 只喺 ≥150m（重開賽）先 snap 鏡頭，答題嘅 22–88m 跳躍改平滑 lerp；移除爆發每格 `shake=0.5`，踉蹌震幅 0.045→0.02、頻率 46→30；普通答對金光只喺 2D 播，名次閃光只限第 1 位變動、5 秒冷卻、透明度減半。黃金／AI 爆發改**向前衝**：刪馬身左右 roll，改前傾 0.06 + 步頻 +2.2 + 尾上揚 + 後方塵土；鏡頭 FOV 爆發加成 18→6、後退 3→1.2m。新增 **4 種地面障礙物**（仙人掌柱／木箱／風滾草／浮木堆，`course.js roadProps` 23 個，放在 AI 車道空隙＋中線），`track.js addRoadProps()` 用 InstancedMesh（frustumCulled=false、castShadow）；撞到 = 0.55 秒 ×0.5＋6 粒塵＋風滾草碌走（另 mesh），`PBR3D.consumePropHit()` 交俾 `app.js`。新增**騎手輕碰撞**：前後 <2.6m 且橫向 <1.5m → 互相彈開 2.2/1.6m、玩家 0.35 秒 ×0.8、800ms 冷卻，`PBR3D.bumpActive()/consumeBumpHit()`。撞擊聲用 **WebAudio 即時合成** 165→62Hz sine thud（140ms 節流，零新 mp3）。Scene setup 修補：加 `webglcontextrestored` → 重造 PMREM 環境貼圖＋`hideFail()`＋`wake()`（用 `forceContextLoss/Restore` 驗證）；`debug()` 加 `renderer/fov/shake/drawCalls/triangles/props/opponents`（實測 ~500 calls / ~530k tris，含陰影 pass；RACE3D.md 已更新舊預算）。黃金按鈕改用原圖 `img/skills/skill_golden spin.webp`、放大 84×47px、字置底。`style.css?v=77`、`app.js?v=76`、`pbr-3d.js?v=7`、race3d `?v=8`。 |
| v7.0.7 | Nov 19 2026 | **清晰度＋開場＋終點讀數（材質／燈光審查後）**：用 `threejs-materials-lighting` 對照，確認 MeshStandardMaterial／PMREM IBL／三開關陰影／色彩空間／ACES 全部合格；模糊成因係自適應 DPR 卡喺 0.72（升返條件 `dt<0.014`，60Hz iPad 正常 0.0166 永遠唔升返）。改：下限 **1.0**、升返 `dt<0.0185`、首次降質延至 **150 幀**、`basePixelCap` 一律 1.25；fog near/far 210–230/690–740 → **270–290/900–980**；hemi 0.42→**0.55**；塵 opacity 0.72→0.6；路面貼圖 512→**1024px**、anisotropy 路面 8→16／布料 4→8。黃金回旋唔再一嘢彈前：`pushProgress` 加 **22 m/s 追趕上限**（+1 KM 約 1 秒、+4 KM 約 4 秒滑入），前傾 0.06→0.03、步頻加成 2.2→1.2、FOV +6→+4、鏡頭後退 1.2→0.6m。新增右上 `#race-dist` 讀數（終點剩餘 KM＋進度條）。障礙物 23→**40 個**（間距 29–36m），細緻化：仙人掌 10 枝刺＋頂花、木箱 4 個金屬角＋橫板、風滾草 8 枝藤、浮木 4 段枝；仍係 4 個 InstancedMesh。開場：`PBR3D.start()` 設 `introStart`，倒數期間 10 位對手由後方每 90ms 逐個滑入（`INTRO_MS 1400`＋塵），唔再一排閃現。`debug()` 加 `intro/fogNear/fogFar/hemi`。`style.css?v=78`、`app.js?v=77`、`pbr-3d.js?v=8`、race3d `?v=9`。 |
| v7.0.8 | Nov 19 2026 | **平滑跑動＋碰撞＋黃金特效回歸**：`sampleProgress()` 改為 view-based easing——每格用 `exp(-8×dt)` 追 target、上限 22 m/s，解決 v7.0.7 每 250ms `commanded` 硬跳 5.5m 造成嘅「疾下疾下」；`pushProgress()` 回復直接設 target。碰撞改**速度衝量**：玩家／對手／障礙物唔再即時改 x，改 `latVel += 5.5 / −4.5`，由 `stepSteer()/stepLane()` 平滑散開；懲罰放輕（障礙 0.5s×0.6、騎手 0.3s×0.9）。**黃金特效 regression 修復**：v7.0.7 平滑追趕後 `rate` 唔再跳 → `realBurst` 永遠 false → dash/flourish 歸零、特效消失；改由 snapshot `goldenBoost || goldenBursting` 直接設定 `dash`。金環 opacity 0.58→0.85、新增每 0.14s 一粒馬旁螺旋金塵（`emitRing`）；FOV +4 維持。測試：catch-up 每幀位移連續（冇跳步）、黃金 dash/flourish/金塵生效、碰撞用 latVel 平滑。`app.js?v=78`、`pbr-3d.js?v=9`、race3d `?v=10`。 |
| v7.1.0 | Nov 20 2026 | **3 分鐘賽事＋AI 平衡＋特效／流暢度**：賽制由 60 KM/100s → **130 KM/180s(3:00)**（9 條路線統一；timer 初始文字 3:00）；玩家 base 0.42 km/s、答對 +1 KM 不變。用 500 場 Monte Carlo 校準 AI：`RUN_AI_CRUISE 1.06→1.20`、`STEP 0.012→0.008`、`BOOST 3.2→2.8×2.0s`、答題 5–8→**6–9 秒**、acc .92→.90 → 模擬玩家平均 ~2:45、最快 AI ~2:55、勝率 ~55%、AI 只有 ~15% 衝線，AI 金環頻率減約 40%。黃金：馬旁加**柔和金色光暈 Sprite**（additive 徑向貼圖、只玩家有），保留金環＋螺旋金塵。AI 加速時頭頂顯示 **「加速 ×2.8」** 浮標（文字需與 `RUN_AI_BOOST_MULT` 同步）。NPC 順滑：每對手 `flourish`/`gait` 用 exp 平滑、gait 上限 16，消除每 250ms 步頻跳變。答錯由瞬間 0 速改 **`|cos(π·k)|` 0.45s 煞停→短停→0.45s 再加速**，馬身搖動減半。題目卡改半透明（rgba .62/.66、max-height 46dvh、760px），跑步畫面可見。`style.css?v=79`、`app.js?v=79`、`pbr-3d.js?v=10`、race3d `?v=11`。 |
| v7.1.1 | Nov 20 2026 | **回復速度感＋移除標籤＋無 blur 題目**：成因係 v7.1.0 將 goal 60→130 但 `TOTAL_LENGTH` 仍係 1320m，令 `kmToS` 由 22 m/KM 變成 10.15 m/KM，畫面速度腰斬。將 `STAGES` 改 **824/954/1082（總 2860m = 130KM × 22m）**，回復 1 KM = 22m；base 0.42 km/s = **9.24 m/s**（同 60KM 時期一樣），黃金 2.6× = 24 m/s。沙丘／仙人掌／草堆／障礙物間距按比例重新分佈，障礙物仍 ~40 個。玩法數字不變。移除 **AI 頭頂「加速 ×2.8」Sprite**（v7.1.0 加入，用家覺得多餘）；AI 加速只留金環。題目 blur 成因係 `.panel` 的 `backdrop-filter:blur(12px)` 落喺全屏 `#race-console` → 3D 模式改 `none`，背後跑步畫面完全清晰。`style.css?v=80`、`pbr-3d.js?v=12`、race3d `?v=13`。另修正 race3d 內部 import（`drive.js`/`horse.js`/`track.js`）無版本號 → 瀏覽器同時載入新舊 `course.js`（1320 vs 2860），令觀測速度再腰斬；所有內部 import 統一帶 `?v=13`，實測 `cruiseRate 9.56`、`shownSpeed 9.22`（= 0.42/130×2860）。 |
| v7.1.2 | Nov 20 2026 | **黃金冷卻＋光圈＋提速**：黃金迴旋冷卻由「爆發完 +3 秒」(共 ~6.2 秒) 改做**由答題嗰刻計 3 秒**（答對），**答錯 5 秒**（之前只有 500ms 防連按）；`RUN_GOLDEN_WRONG_COOLDOWN 5` 新常數。`horse.js` 加 3 個 additive 金色擴散光圈（0.62 秒擴大淡出，發動即出、爆發中每 0.5 秒補一個，只玩家）；步頻除數 10→**8**（更快嘅跑步動作）。玩家基礎速度 0.42→**0.44 km/s**（+5%，AI 巡航倍率不變所以同步提速）。500 場模擬：玩家 ~2:40、勝率 63%、AI 衝線 26%。`app.js?v=80`、`pbr-3d.js?v=13`、race3d `?v=14`。 |
| v7.2.0 | Nov 20 2026 | **手感＋深度＋場內溫習（gameplay-systems 審查後）**：A1 答對回饋——3D 馬頭浮字 `+X.X KM`（`PBR3D.horseScreenPos()` 投射 DOM）、普通答對都有 FOV punch（dash 分級 0.5／黃金 0.85）、hit SFX **±6% 音高**、撞障礙物 0.5s 踉蹌。A2 風向可見——路邊每 90m 旗仔（靜態 pole InstancedMesh＋動態 cloth matrix，`windX` 驅動）、塵土漂移 2.6→3.4、HUD 風向變更發光。A3 尾流——對手正後方 2.5–8m 且橫向 <1.6m → `PBR3D.draftFactor()=1.08`，`#race-draft` chip。A4 超越——名次升即浮 `OVERTAKE #N`＋合成 whoosh（800ms 節流）。A5 快答——≤4 秒 +0.5 KM（同 online 睇齊）。B2 場內錯題重問——答錯入 `retryQueue`，隔 2 題再問。**按用家要求唔做**：跟科學家出題、賽後錯題重溫、課題標籤；題目次序維持路線課題池隨機。`style.css?v=81`、`app.js?v=82`、`pbr-3d.js?v=14`、race3d `?v=15`。 |
| v7.3.0 | Nov 20 2026 | **聯機 3D 視覺層（server 規則唔變）**：`pbr-3d.js` 通用化——`start(snap, hostOpts)` 接受 `screenId/canvasId/stageId/failId/stickId/knobId/burstRowId/speedId/maxOpponents`；**單一 canvas `#race-view` 喺 solo/online stage 之間 reparent**，Renderer 唔重建；HUD／fail／搖桿／onRaceScreen 全部讀 host；snapshot 冇 windAngle 時用慢速旋轉風（純外觀）。`index.html` `#pbr-arena` 加 `#pbr-stage3d`、`#pbr-webgl-fail`、`#pbr-race-stick`。`pbr-online.js` 加 adapter：`paintMotion()`（250ms）內 `detectBoosts()`（scored_km 跳變 >0.5 → 金環 2.2s，>3.5 → 自己黃金 3.2s）＋`snapshot3D()`（goal `L.GOAL`、dist `runnerKm(me)`、racers others）；`PBR3D.start(snap, ONLINE_HOST)` 失敗 → 保持原有 2D lanes。CSS：`#screen-pbr-race` 對應 stage3d 全屏、`#pbr-track` 隱藏、題目卡半透明無 blur、topbar／DROP OUT 浮層。**聯機 60 KM / 120 秒、+2/combo/快答/黃金全部唔改**。Phase 2（OVERTAKE／障礙視覺／錯題重問）待反饋。`style.css?v=82`、`app.js?v=82`、`pbr-3d.js?v=15`、`pbr-online.js?v=9`、race3d `?v=15`。 |
| v7.3.1 | Nov 20 2026 | **聯機頭頂名牌**：`pbr-3d.js stepFrame()` 加 `host.onFrame` 每格回調，推 `{riders:[{x,y,dist,visible}], player}` 屏幕座標（重用 `projVec`／`frameRiders` pool，零額外配置）；`pbr-online.js` 加 `rows3D()`（同 snapshot 共用對手次序）、`ensurePlates()`／`updatePlates()`：用 **DOM 名牌**（`faceHTML()` 重用 Google `avatar_url`／科學家縮圖＋`display_name`）喺每位對手頭頂顯示，自己灰框＋`· 你`，`dist>180m` 淡出；`stop3D()` 清理名牌。用 DOM 而唔用 3D Sprite：字清晰、Google 頭像 `<img>` 無 CORS 問題。2D fallback 名牌唔顯示（車道已有頭像）。零後端／SQL 改動。`style.css?v=83`、`pbr-3d.js?v=16`、`pbr-online.js?v=10`。 |
| v7.4.0 | Nov 20 2026 | **騎手比例修正＋Kenney 素材評估**：`horse.js` 頭 0.105→**0.155（+47%）**、加頸（r0.075×h0.18）、胸 0.17→0.19、加肩球＋兩條手臂、帽放大 12% 並上移至 y2.52／冠 2.54；斗篷由 0.82×0.95–1.35 改 **0.6×0.85–1.15 梯形裁剪**（肩窄腳闊），poncho 由 0.98×0.78 大板改**圓錐形**＋裙邊、前面板 0.6×0.34。目的：解決「頭細袍大」。`kenney.nl` 全套 CC0（免署名）：Impact Sounds 啱撞擊／whoosh，但官網 download 被 403 擋住（curl 拎唔到 zip）→ 今輪**保留 WebAudio 合成聲**，如日後手動放入 CC0 mp3 再接入；Kenney 3D 冇西部馬／騎手，Mini Characters 風格唔夾，GLB 要另外 vendored GLTFLoader → **唔整合 3D 模型**。不影響玩法／server。`pbr-3d.js?v=17`、race3d `?v=16`。 |
| v7.5.0 | Nov 20 2026 | **速度感＋密度＋拾取＋簡化回饋**：base 0.44→**0.56 km/s**（+27%，180s 100.8KM）；普通爆發 2.0×2s→**2.2×2.2s**、黃金 2.6×3.2s→**3.0×3.6s**；AI 巡航 1.20→**1.14**；步頻除數 8→7。500 場模擬：玩家 ~1:57、勝率 89%、AI ~2:15。障礙物 40→**~69**（間距 36–45m）、懲罰 0.5s×0.6→**0.4s×0.7**。新增**金馬蹄拾取** ~13 個（`course.js boosts`、`track.js addBoostPads()`、`pbr-3d checkBoostPickups()/consumeBoost()`），搶到 **3 秒 ×1.6**＋合成 rising chime＋`加速 +60%` 浮字；刷新後重置。**移除 OVERTAKE** 浮字／whoosh（10 AI 名次跳動會誤報）。答錯只顯示「答錯 — 減速」，唔再顯示 COMBO ×0／連打歸零。`app.js?v=83`、`pbr-3d.js?v=18`、race3d `?v=17`。 |
| v7.21.1 | Nov 27 2026 | **技能 guard**：`useGoldenSpin()`／`useStandAttack()` 開頭加 `if (!RUN_STATE.route) return;`。之前喺非賽事狀態（例如課題選擇頁，技能 DOM 仲喺隐藏 `#screen-race` 入面）用程式觸發技能，會行到 `renderRunQuestion()` → `buildRoutePool(null)` 擲 TypeError；學生正常 UI 碰到唔到，但加 guard 防止 professor／test hook 誤觸。其它玩法／3D／SQL 不變。`app.js?v=106`。 |
| v7.34.1 | Dec 8 2026 | **修正 Ball Run 3D 答題卡水平置中（純前端 CSS）**：於 `min-width: 768px`（含單人 `#screen-race` 與聯機 `#screen-pbr-race`），將低位答題卡由原本只留左邊距（`144px`／粗觸控 `192px`）改為左右對稱留白（`padding-left/right` 及 `left/right` 皆 `144px`／粗觸控 `192px`，`max-width: min(720px, calc(100vw - 288px / 384px))`），在避開左下角搖桿同時令答題卡於桌面與平板視口正中對齊。Cache：`style.css?v=127`。 |
| v7.34.0 | Dec 7 2026 | **全站 UI/UX 7 項 HIGH 級無障礙、對比度與課堂體驗修正（純前端；零 SQL 改動）**：① **WCAG 1.4.3 AA 對比度修正**：將紫色替身名（`.oc-stand`/`.enemy-stand`/`.ct-stand`/`.skill-select-enemy`）統一提升至 `#cdb8ff`（5.98:1），小字 `--gold-dark` 元資料提升至 `--gold-light`（6.99:1），並加深 `.hp-fill`（綠 `#196b27`／黃 `#7a5608`／紅 `#9e211b`）令白色 `.hp-text` 達 6.6:1 以上。② **WCAG 1.4.1 非色彩狀態標記**：為題目進度圓點、關卡進度點（`.zp-pip`）與答對／答錯／正解揭曉選項加上 `✓`／`✕` 符號與 `aria-label`。③ **單人 Ball Run HUD 去重疊**：將 `.race-pb-chip` 移至 `top: 7.35rem`（窄屏 `7.05rem`），避開左上 `.race-combo-chip`。④ **地標與頁面導航焦點**：新增 `.skip-link`（跳至主內容）與 `<main id="main-content" tabindex="-1">` 包覆全部 `.screen`；`showScreen()` 同步更新 `document.title` 並將焦點移至新畫面標題。⑤ **結算覆層與選單焦點管理**：將 `#overlay-victory`、`#overlay-defeat`、`#overlay-run-result` 移出 `.screen`（避免 `setScreensInert(true)` 鎖死），連同 `#overlay-zone-clear` 補齊 `role="dialog" aria-modal="true" aria-labelledby` 並透過 `openOverlay()`／`hideOverlay()` 接入 `ModalFocus`；補齊 `#modal-card`/`#modal-skill`/`#modal-domain` 無障礙名稱，並為 `.race-menu-btn` 維護 `aria-expanded` 與 `Esc` 關閉。⑥ **破壞性操作視覺區隔**：新增 `.retreat-btn.danger` 與 `.big-cta.danger`，套用於 `#btn-reset-save` 及重置／撤退／離房確認彈窗，並調整重置文案為平靜明確語氣。⑦ **房號行內錯誤與全域錯誤橫幅**：將 `#pbr-flag-note` 移回 `#pbr-join-form` 正下方（`order: 4` 位於 `.pbr-mode-grid` 上方），`setJoinError()` 同步切換 `is-error` 與 `#pbr-code[aria-invalid="true"]`；`showError()` 改為 `role="alert"` 帶關閉掣且不自動消失。Cache：`style.css?v=126`、`app.js?v=128`、`pbr-online.js?v=49`。 |
| v7.33.1 | Dec 7 2026 | **Ball Run 3D 動作、破碎特效與手感升級＋文件全面對齊（純前端；零 SQL 改動）**：① `horse.js`（`?v=39`）馬腳拆分為大腿／小腿雙關節階層（`legUpper` + `legLower`／`legHoof` 掛於 `upperPivot` → `lowerPivot`），跑動時前膝屈曲、後飛節屈伸；加入轉彎傾側（`bankAngle`）、撞擊上揚後座力（`recoil`）、及獨立複製主角材質驅動嘅卡通受擊閃白／紫閃（`hitFlash`，不污染共用快取材質）。② `particles.js`（`?v=31`）新增單一 `InstancedMesh` 破碎飛濺粒子池（`DEBRIS_MAX = 96`、`createDebris`），撞木箱／仙人掌／枯木／滾草即碎裂並彈射具重力與彈跳物理嘅木屑／仙人掌／塵塊碎片；拾取金馬蹄、黃金迴旋啟動與替身攻擊命中亦觸發對應金／紫能量碎晶粒子。③ `pbr-3d.js`（`?v=55`）串接全障礙撞碎隱藏、雙關節與傾側／後座／閃爍參數、WebAudio 合成撞擊聲（`playImpactSfx`）與馬蹄拾取雙音和弦（`playPickupSfx`，遵守專注模式）、可見對手統一保留墨線（`setInk(true)`）；`style.css`（`?v=125`）新增衝擊紅色邊緣光暈（`.race-stage3d.hit-flash::before`，專注／減少動態模式自動關閉）。④ 同步對齊 `ARCHITECTURE.md`、`RACE3D.md` 與 `GAME_DESIGN.txt`。Cache：`style.css?v=125`、`pbr-3d.js?v=55`、`horse.js?v=39`、`particles.js?v=31`。 |
| v7.33.0 | Dec 7 2026 | **Route A — 日系卡通渲染 3D 美術全面升級＋物理課題轉為英文主顯示（純前端；零新依賴／零 SQL 改動）**：① `shade.js`（`?v=28`）引入 3／4 階 `DataTexture` `NearestFilter` `MeshToonMaterial` 卡通著色與共用深棕墨線外框（`celOutlineMat`），金屬裝飾保留高光 `MeshStandardMaterial`。② `horse.js`（`?v=38`）重塑流線型馬身（`LatheGeometry` 胸腹臀肌）、漸細樣條拱頸與飄逸多縷長尾（`CatmullRomCurve3` `taperedTube`）、立體馬鞍／韁繩／三角馬耳、彎簷西部牛仔帽＋飄動日漫髮絲（`hairPivot`）與即時波動披風（`clothPanels`），並為玩家與對手統一套用墨線外框；黃金迴旋加入雙層斜向 3D 金色能量光環（`haloRings`）。③ `track.js`（`?v=37`）啟用並重塑層岩感紅砂岩大峽谷（`mesaTexture`＋描邊）、西部木製路牌（`addSignposts`）、圓潤仙人掌、日系層雲與立體直立發光金馬蹄拾取物；`particles.js`（`?v=30`）升級卡通雲團塵土；`pbr-3d.js`（`?v=54`）調整三段黃金時刻天空色盤與曝光度，完整保留 `v7.32.1` iPad WebGL 穩定性與 20 人聯機／鬼影相容。④ 課題名稱顯示改為**英文為主**（`en \|\| zh`）：Ball Run 單／聯機挑題卡只保留 `.topic-name-en`（移除 `.topic-name-zh` 並放大字級），同步套用至大廳課題標籤（`#pbr-lobby-topics`）、單人／聯機賽道頂欄、科學家圖卡／技能選擇／戰鬥頂欄／圖鑑徽章及教師後台場次紀錄。Cache：`style.css?v=124`、`app.js?v=127`、`pbr-online.js?v=48`、`pbr-3d.js?v=54`、`horse.js?v=38`、`track.js?v=37`、`particles.js?v=30`、`shade.js?v=28`。 |
| v7.32.2 | Dec 7 2026 | **iPad / 平板競速低位緊湊答題卡（純前端 CSS）**：於 `min-width: 768px`（含單人 `#screen-race` 及聯機 `#screen-pbr-race`）開啟答題卡（`.race-console.open`）時，將題目卡下移貼近底邊（`bottom: calc(10px + env(safe-area-inset-bottom, 0px))`）、橫向避開左下角觸控搖桿（粗觸控 `192px`），並暫時隱藏作答期間已禁用的右下角雙技能按鈕（`.race-skill-stack`），同時改為緊湊 2×2 選項網格及限制最大高度 `min(35dvh, 260px)`，令畫面上方約 65–70% 3D 賽道與馬匹視野完全不被遮蓋。Cache：`style.css?v=123`。 |
| v7.32.1 | Dec 7 2026 | **修正 iPad「3D 賽道未能顯示」＋對齊手機與 iPad 畫質（純前端）**：① 移除 `pbr-3d.js` 自適應降質時對同一個 `<canvas>` 呼叫 `forceContextLoss()` 與切換 `antialias` 重建渲染器（iPadOS Safari 觸發永久 context lost 並顯示「3D 賽道未能顯示」）；若真遇 context lost 或失敗，改以 `replaceCanvasNode()` 替換乾淨 `<canvas>` 重試並 fallback 至非 MSAA 建立。② 將 `BASE_PIXEL_CAP` 由 `1.25` 統一提升為 `1.5`、`MIN_PIXEL_CAP` 為 `1.25`（不再跌到 `1.0` 變糊）、粒子預算下限由 `160` 升至 `360`（`360–520`）、MSAA 維持開啟，令手機與 iPad 畫質及細節對齊；同時讓 `stageObserver` 跟隨 `start()` 切換單人／聯機舞台，`start()` 開首重設 `hideFail()`。③ `app.js` `hasWebGL()` 改探測 `webgl2` 並即時以 `WEBGL_lose_context` 釋放探測槽位。Cache：`app.js?v=126`、`pbr-3d.js?v=53`。 |
| v7.32.0 | Dec 7 2026 | **Phase 3 UX 無障礙與課堂聯機流程優化（純前端；無 SQL／無新 CDN）**：① 單人＋聯機課題挑選頁（`#screen-routes`／`#screen-pbr-sci`）新增「延續上次選擇」（`localStorage.pba_last_topics_v1`，經 `PBARunBridge` 共用）、「清空已選」及每領域「全選／取消本領域」（自動遵守 10 題上限）。② `pbr-logic.js` 新增純前端 ISO/IEC 18004 QR Code SVG 生成器（`qrMatrix`／`qrSvg`，Versions 1–5 EC-L）及 `?room=` 工具（`parseRoomCode`／`inviteUrl`）；聯機大廳新增「複製連結」及「投射 QR Code」彈窗（`#modal-pbr-qr`），支援 `?room=XXXX` 掃碼／點擊後於校內 Google 登入完成自動帶入房號。③ 新增共用 `ModalFocus` 焦點鎖定與還原助手（套用至圖卡、技能選擇、教學、開跑須知、確認窗、圖卡放大與 QR 彈窗），並補齊戰鬥 `A–D` 選項快捷鍵與單／聯機賽道 `Space`（黃金迴旋）／`E`（替身攻擊）快捷鍵。Cache：`style.css?v=122`、`app.js?v=125`、`pbr-logic.js?v=10`、`pbr-online.js?v=47`。 |
| v7.31.0 | Dec 6 2026 | **Phase 2 畫面與 3D 競速視覺呈現優化（純前端；無 SQL）**：① 黃金迴旋 3D 波紋升級：`horse.js` `makeGoldRing()` 新增雙段式 `rippleRing`（重用 `RingGeometry`）＋啟動時光暈脈衝，並配合 `pbr-3d.js` `.golden-burst` 與純 CSS 速度邊緣光暈（零額外 draw call；低動態／專注模式自動停用）。② 單人／聯機即時超車與名次變動 Callout（`showRaceRankCallout()` ＋ WebAudio `playOvertakeTone()`，3 秒開賽保護＋2.5 秒冷卻）。③ 單人個人最佳鬼影（`pba_run_ghost_v1` 每 3 秒抽樣距離、`createGhostHorse()` 半透明淡金殘影於獨立車道並跑、`#race-pb-chip` 即時差距）。④ 新增 3 項 Ball Run 成就：`run_overtake5`、`run_nowrong`、`run_sub90`。Cache：`style.css?v=121`、`theme.js?v=29`、`app.js?v=124`、`pbr-online.js?v=46`、`pbr-3d.js?v=52`、`horse.js?v=37`。 |
| v7.30.0 | Dec 6 2026 | **Phase 1 UI 與資訊架構優化（純前端；無 SQL）**：① 重新啟用圖鑑 `#dex-filter`，新增領域標籤（含領域色點與進度）＋狀態篩選（全部／已解鎖／未解鎖／未達 S 級）及空狀態重設掣，並修正多課題科學家 `rankEl` 未初始化而輸出 `"undefined"` 的問題。② 領域關卡頁（`#screen-zone`）新增 `.zone-toolbar` 及「本領域修煉筆記」快捷按鈕（有對應筆記的領域顯示），點擊直達 `#screen-notes` 並捲動高亮該領域，且於筆記頁頂部提供「返回〈領域〉」按鈕。③ 右上工具列新增「專注模式」開關（`#quiet-toggle`，存於 `localStorage.pba_quiet_mode`，對應 `body.quiet-mode` 與即時切換 `reducedMotion`），可一鍵停用粒子畫布、浮動公式與漂浮特效。Cache：`style.css?v=120`、`app.js?v=123`。 |
| v7.29.7 | Dec 6 2026 | **聯機報到合併＋課堂用字（SQL 已於同日在正式 PBA 套用）**：客戶端合併短時間重複的 `pba_pbr_state`／Realtime 刷新、drive_sync 空閒約 2.1 秒、比賽中背景同步唔彈「操作過於頻繁」，並接受 `presence_only`。同版用字：擊破、2D 賽道、冷卻 N 秒、未完賽、「請稍候再試」；底欄／側風／名次加大；`viewport-fit=cover`；刪死頁 `#pbr-join`。`sql/pbr_presence_rate_coord.sql`（DEPLOY 步驟 29）已於 2026-12-06 在正式 PBA `rfmzuojgofcmjbestzfn` 套用：已入座時先更新 `last_seen_at`，額度滿則回 `{ ok: true, presence_only: true }` 而非誤踢。不要重跑；勿在 MSA 執行。Cache：`style.css?v=119`、`app.js?v=122`、`pbr-online.js?v=45`、`pbr-3d.js?v=51`。 |
| v7.29.6 | Dec 6 2026 | **說明／測試衛生（純文件與測試；無玩法改動）**：更正已套用的答題鎖定說明，舊測試改為檢查版號一致性。 |
| v7.29.5 | Dec 6 2026 | **課堂 iPad 搖桿／低階機塵土＋手感（純客戶端）**：`.race-controls` 提到題目卡之上；橫向短畫面用 `--race-controls-h` 留出搖桿／技能位置；`qualityCap` 同時縮減塵土並在低檔關掉抗鋸齒。黃金／答對爆發鏡頭同塵土更清楚，撞到震動仍用「撞到 — 減速」。 |
| v7.29.4 | Dec 4 2026 | **答題先鎖定對錯（SQL 已於 2026-12-04 在正式 PBA 套用；不要重跑；勿在 MSA 執行）**：點選後必須落到 `applyFeedback`（答啱／答錯 toast）或玩法閘（「減速中，稍後再答」／「比賽已經完結」）；暫態／網絡失敗先靜默用同一 `idem` 重試一次，唔先閃「今次未能作答」。新檔 `sql/pbr_submit_commit_first.sql`（**已於 2026-12-04 在正式 PBA 套用；不要重跑；勿在 MSA 執行**）替換 `submit_answer`／`submit_answer_guarded`／`public.pba_pbr_submit`：先寫 submissions＋runner 判決，再把 trailing `tick`／替身減速／`publish` 放進 subtransaction；失敗仍回已記錄的 `state_json`。顯式傳 13／15 引數 `accrue_cruise`／`human_official_km`，唔重建短重載。leave-on-close、`pbr_leave_on_disconnect` 5 秒寬限、計分公式不變。Cache：`pbr-online.js?v=43`。 |
| v7.29.3 | Dec 4 2026 | **答題失敗遊戲化＋關頁即離開（SQL 已於 2026-12-04 在正式 PBA 套用；不要重跑；勿在 MSA 執行）**：答題／黃金迴旋／替身／馬蹄失敗不再把 `42725`、函數重疊、RPC 字樣寫進 `#pbr-verdict` 或賽中 toast，改「今次未能作答，請再選一次」等中性遊戲句；`errCode` 仍可對到 `ambiguous`。關頁／殺分頁以 `pagehide`／`beforeunload` + `fetch keepalive` 呼叫同一條 `pba_pbr_leave`（唔用短暫 `visibilitychange`，免共用 iPad 誤退）。新檔 `sql/pbr_leave_on_disconnect.sql`（**已於 2026-12-04 在正式 PBA 套用；不要重跑；勿在 MSA 執行**）取消 30 秒斷線寬限，改 5 秒心跳，大廳／倒數／比賽／結算都清失聯座位；`sweep_limited` 會掃 stale seat；`read_state` 含 left 提交修正。成功 `leave_room` 路徑不變。Cache：`pbr-online.js?v=42`。 |
| v7.29.2 | Dec 3 2026 | **手機競速四項（純客戶端；無 SQL）**：①手機直向名次欄不再縮成 2.2rem，#1／#2 名字留在右側，距離讀數讓到欄外。②聯機題目卡只在 `.open`（已按黃金迴旋或替身攻擊）時 `display:flex`；答完（含答錯）關掉，平常跑不會掛著。③離開聯機賽事一律 `PBR3D.sleep()`、卸下 `race3d-on`、把 `#race-view` 放回單人舞台；2D 車道只在 3D 啟動失敗時以 `.pbr-use-2d` 顯示。④開跑須知按登入 `user.id` 記在 `localStorage`（`pba_race_brief_user_<id>`），同一帳第一次看過就不再因開房／加入重彈；共用 iPad 的下一位學生仍會看到。Cache：`style.css?v=117`、`app.js?v=121`、`pbr-online.js?v=41`。 |
| v7.29.1 | Dec 3 2026 | **完賽後仍被舊房擋住（純客戶端；不改已套用的 leave SQL）**：課題頁 `#pbr-sci-create` 直接把 `createTopicRoom` 當 click handler，Event 被當成已重試，`already_in_room` 只顯示橫幅、不呼叫 `pba_pbr_leave`。改為 `createTopicRoom(false)`，並只把 `retried === true` 當成重試。完賽座位仍保留到主動離開或 15 分鐘 `results_expires_at`（不是 30 秒斷線寬限）。重試仍失敗時，課題頁顯示「返回房間」「離開房間」。本機房間已清掉時，`remember` 仍接受伺服器快照。`42725`／函數不唯一改顯示「伺服器函數重疊」，不再併入 `ERR.unknown`。`sql/pbr_drop_short_overloads.sql` 只記錄 2026-12-02／12-03 已在正式庫手動 DROP 的短重載（9 引數 `accrue_cruise`、5 引數 `cruise_rate`、10 引數 `finish_cross_at`、11 引數 `human_official_km`）；**不要重跑，不要在 MSA 執行**。重跑 `sql/pbr_skill_align.sql` 會把短重載建回來，答對路徑再 42725。Cache：`style.css?v=116`、`pbr-online.js?v=40`。 |
| v7.29.0 | Dec 2 2026 | **撤退即時清座＋馬蹄墊／須知／文案**：確認離開先刪座位再 `tick`，tick 失敗則 `finalize_open_race`（增量 SQL `sql/pbr_leave_immediate.sql`，DEPLOY 步驟 25，已於 2026-12-02 在正式庫執行；執行前已刪多餘的 11 引數 `human_official_km`，以消除 42725）。客戶端先清本機房間。金馬蹄墊位置對齊伺服器 `boost_pad_s`；開跑須知改 session、換帳重看；賽中離開文案改「撤退 RETREAT」；錯字「黃金迴旋」；答題 verdict 字型含 Noto Serif TC；聯機結果標題 STEEL BALL RUN COMPLETE。Cache：`style.css?v=115`、`app.js?v=120`、`pbr-online.js?v=39`、`pbr-3d.js?v=48`、`course.js?v=34`、`track.js?v=36`、`drive.js?v=35`。 |
| v7.28.1 | Nov 30 2026 | **進入流／Ball Run 介面修正（純客戶端；無 SQL）**：聯機結果副標改為「距離計名次／入累計榜與成就」；中途離開確認改為 DNF 仍計名次；`showConfirm` 接 `setScreensInert`＋還原焦點；暱稱 `focus-visible`；賽中 urgency／shake 尊重 `prefers-reduced-motion`；名次／座位暱稱改可換行；開跑須知分兩步（技能→駕駛，含 A/D）；`paintRankRail` 播報名次（`#race-status`／`#pbr-status`）；計時／距離 `tabular-nums`。Cache：`style.css?v=114`、`app.js?v=119`、`pbr-online.js?v=38`。 |
| v7.28.0 | Nov 29 2026 | **Ball Run 手感／UI＋替身唔自己加速**：首頁 mini 卡背景變淡、右側名次欄顯示 #1/#2 名稱、iPad 搖桿加大、走廊 `STAGE_PLAY_HALF` 32/30/28（修透明牆感）、黃金改單次完整圓動畫、替身答對唔再 +KM／burst。聯機權威：`sql/pbr_stand_no_self_burst.sql`（DEPLOY 步驟 24，已於 2026-12-01 套用）。Cache：`style.css?v=113`、`app.js?v=118`、`pbr-online.js?v=37`、`pbr-3d.js?v=47`、`course.js?v=33`、`horse.js?v=36`。 |
| v7.27.0 | Nov 29 2026 | **聯機累計榜＋成就（增量 SQL `sql/pbr_results_achv.sql` 已於 2026-11-29 在正式庫執行；DEPLOY 步驟 23；不要重跑）**：`finalize_open_race` 完賽後把每位真人寫入 `public.results`（`scientist_id='RUN'`），棄權／DNF 用距離名次；冪等 `pba_pbr.public_run_exports`；`pba_identity_guard` 可用 `pba.allow_run_export` 代寫同場學校帳。電腦不寫入。不解鎖課程、不加 XP。finalize 凍結距離改帶風／軟沙／碰撞。前端成就 toast。Cache：`app.js?v=117`、`pbr-online.js?v=36`。 |
| v7.26.0 | Nov 29 2026 | **聯機駕駛對齊單人（增量 SQL `sql/pbr_drive_align.sql` 已於 2026-11-29 在正式庫執行；DEPLOY 步驟 22；不要重跑）**：官方巡航加入風向（賽事共用、18s 換向）、軟沙 `surface_mult`、障礙／騎手碰撞 `contact_until`×0.55／0.9；新 RPC `pba_pbr_drive_sync(p_lat,p_hit)`；馬蹄弧線清完 +1 `scored_km`。前端：聯機上報駕駛、風向 HUD、撞車 toast、簡報改寫「駕駛與單人相同」。180s／130KM／0.56 不變；聯機仍不寫累計榜／成就。Cache：`style.css?v=112`、`app.js?v=116`、`pbr-logic.js?v=9`、`pbr-online.js?v=35`、`pbr-3d.js?v=46`。 |
| v7.25.2 | Nov 29 2026 | **Ball Run 回饋／黃金／路面（純客戶端）**：答題 toast 改「加速／受擊減速／對手減速」語境；黃金迴旋改設計螺旋徽章＋軌道金珠（唔再淨係同心圓）；移除路中車轍深坑；障礙再加密。Cache：`app.js?v=115`、`pbr-online.js?v=34`、`pbr-3d.js?v=45`、`horse.js?v=35`、`course.js?v=32`、`track.js?v=34`。 |
| v7.25.1 | Nov 29 2026 | **Ball Run 手感跟進（純客戶端）**：①腿相位改對角小跑 `LF+RH / RF+LH`（修前＋後同向拉）；②黃金加擴散 pulse 環＋螺旋金塵／更密尾跡；③障礙更密、馬蹄弧 6×3→4×2；④馬池 20→7、對手唔 cast shadow、陰影圖 1024——減輕 AI 多時窒顿。Cache：`app.js?v=114`、`pbr-3d.js?v=44`、`horse.js?v=34`、`course.js?v=31`、`track.js?v=33`、`drive.js?v=33`。 |
| v7.25.0 | Nov 29 2026 | **Ball Run 手感 pass（純客戶端；無 SQL／180s／130 KM／0.56 改動）**：①障礙——near-miss 取消 +KM（曾令「撞到似加速」）；真命中改 ×0.55／~0.8s＋浮字「撞到 — 減速」、木箱略重；②移除尾流 draft（倍率、HUD chip）；③跑步動畫——大幅削弱 body roll，奔馳腿相位＋加速改讀前傾／步頻／上下 bob（`horse.js`／`drive.js stepGait`）；④黃金迴旋——三層腰環旋風＋發動金塵爆＋持續金塵尾／地面掃光。Cache：`style.css?v=111`、`app.js?v=113`、`pbr-3d.js?v=43`、`horse.js?v=33`、`drive.js?v=32`；`theme.js?v=28`、`pbr-online.js?v=33` 不變。 |
| v7.24.1 | Nov 29 2026 | **高對比轉為永久預設＋home mini cards（純前端）**：`<body class="high-contrast">` 成為預設，移除右上角 `#contrast-btn`、`applyHighContrast()`、click binding、init call、`localStorage.pba_high_contrast` 同按鈕 CSS；P4E 嘅 `body.high-contrast` surfaces／border／圖片 opacity 從此永遠生效。首頁三張 mini cards 嘅背景圖 opacity 提升至同兩張大卡一致（`.5`），加 `.dash-mini::before` 輕量 scrim、num/label text-shadow 同 icon drop-shadow，保留可讀性。右上角變返 4 個掣。Cache：`style.css?v=110`、`app.js?v=112`；`theme.js?v=28`、`pbr-online.js?v=33` 不變。 |
| v7.24.0 | Nov 28 2026 | **低亮度 iPad pass（純前端；無玩法／SQL／計分改動）**：P4A 修正 Ball Run 選課題科學家背景圖 — `runTopicCardHTML()` 出的是 `<img class="topic-bg">`，CSS 原本無 `width/height`，固有 960×540 被 card `overflow:hidden` 剪到左上角，加 `width/height/object-fit:cover`、opacity `.4`、card `#262536` 同新 scrim。P4B menu 中調提升：`--obsidian #242430`、`--obsidian2 #333345`、`--obsidian3 #424258`、`--text-dim #d6cab4`，body 加 radial gradient；小字 gold-dark 改 `--gold`。P4C Stand Dex 未解鎖 silhouette `brightness(.14)→.34`、card／lock／條件字提亮。P4D home／PBR／mini 背景圖 opacity 再升，records／notes 邊框提升；race 3D／HUD 暗度不變。P4E 新增可選「高對比」按鈕 `#contrast-btn`（top-right），`body.high-contrast` class 持久化 `localStorage.pba_high_contrast`，再提升 surfaces／border／圖片 opacity／quiz option。Cache：`style.css?v=109`、`app.js?v=111`；`theme.js?v=28`、`pbr-online.js?v=33` 不變。 |
| v7.23.3 | Nov 28 2026 | **Ball Run hub 重複 HOME 修正（純前端）**：`#screen-pbr` 已有 fixed 左上 `#home-btn`，hub 內 `#pbr-mode-back`「返回 HOME」重複；以 `#screen-pbr #pbr-mode-back{display:none}` 隱藏，保留單一 HOME 入口。其他 PBR 子頁的「返回 BACK」「離開房間 LEAVE」維持不變。Cache：`style.css?v=108`；`app.js?v=110`、`theme.js?v=28`、`pbr-online.js?v=33` 不變。 |
| v7.23.2 | Nov 28 2026 | **iPad P3（純前端；無玩法／SQL／計分改動）**：P3A race 題目卡改 bottom-sheet flex column — 題幹 `#run-question`／`#pbr-question` 只 scroll，四個選項 pinned；`syncRaceControlsHeight()` 量度真實技能 stack／搖桿高度寫入 `--race-controls-h`（CSS 150/170px fallback），resize／orientation／race 入場重算。短 landscape（`max-height:600px`）card 覆蓋 controls、2 欄選項、48px option；online card `z-index:7`（短 landscape 8）高過 controls；`body:not(.race3d-on) .race-arena` 改 height auto／overflow visible，2D fallback 題目卡不再被 100vh arena 剪走。P3B 實測 1024×768／820×1180 lobby dock、topic picker create button、20-row results actions 均不被 bottom tab 遮。P3C 細字 floor：battle 題目 badge／combo／retreat、dex topic badge、records table header、race lane/nameplate、topic card labels 提升至 0.6–0.78rem。P3D bottom nav 由 `role=tablist/tab` 改 `aria-current="page"`。P3E title background/CTA 輕微提亮。Cache：`style.css?v=107`、`app.js?v=110`；`theme.js?v=28`、`pbr-online.js?v=33` 不變。 |
| v7.23.1 | Nov 28 2026 | **iPad P2 touch／a11y polish（純前端；無玩法／SQL／計分改動）**：`#pbr-flag-note`／`#pbr-lobby-note`／`#pbr-stand-note` 加 `role="status" aria-live="polite"`，join form 加 `aria-label`；home cards／mini cards／PBR mode cards／`.dash-cta` 加 `touch-action:manipulation` 同 `-webkit-tap-highlight-color:transparent`；`pointer:coarse` 取消 sticky hover lift（保留 `:active` 按壓回饋），`prefers-reduced-motion` 取消 card transform；rider look summary 加 focus ring，`pbr-copy` 同 race help 提升至 44px。Cache：`style.css?v=106`；`app.js?v=109`、`theme.js?v=28`、`pbr-online.js?v=33` 不變。 |
| v7.23.0 | Nov 28 2026 | **iPad UI pass（純前端；無玩法／SQL／計分改動）**：主畫面兩張摘要卡改為 mode tiles — 標題「冒險模式」／「競速模式」，冒險紫 `#b98cff`、競速金 `#f0d060` 的 4px 左側 accent／icon tile／CTA，背景圖 opacity 14%→32% + 左至右 scrim，CTA 提升至 44px filled pill；移除 card 內 nested `<button>`，整張卡單一 focus stop，mini cards 加 `aria-labelledby`。Ball Run hub 將 join form 移到 mode cards 之上，`≥700px` 用 compact horizontal grid（lead/label/input/JOIN 同一行），mode cards 200→160px，landscape title 縮至 `clamp(1.9rem,3.2vw,2.35rem)`；1024×768 的 JOIN 由被 bottom tab 遮蓋改為 form 282–387、cards 404–566、tab 708。Menu 層 surface 微升（`--obsidian #1e1e2a`、`--obsidian2 #2b2b3b`、`--obsidian3 #38384c`），kicker／label 最小 11.5px，tab label 10.2/9.3→11.2/10.2px；race 3D／battle 暗度不變。Cache：`style.css?v=105`、`app.js?v=109`；`theme.js?v=28`、`pbr-online.js?v=33` 不變。 |
| v7.22.3 | Nov 27 2026 | **題庫課程順序校對（DSE 超綱清理 + 補題）**：按課題筆記逐題對照，移除 16 條「未教先考」題目 — 1A-1 全部 Kelvin／絕對溫度／氣體定律題（`1A-q4/q6/q7/q8/q10/q13/q14/q16/q18/q19`，共 10 條；筆記 1A 完全冇 Kelvin，Kelvin 屬 1C 氣體定律）、3A-3 全部 lens power／dioptre／遠視矯正題（`3A-q45/q48/q50/q54/q57`，共 5 條；屬 E4A 視覺光學）、1A-2 black body／Stefan 題（`1A-q34`；屬 E1 天文）。補回 11 條同程度、同風格新題：1A-1 `1A-q41…q48`（紅外／熱敏／電阻溫度計、熱敏電阻特性、電阻測溫屬性、攝氏校準、窄管靈敏度、臨床溫度計 constriction、酒精凝固點）、3A-3 `3A-q61…q63`（object at 2f、object between F and 2f、parallel ray 過焦點）。`1A-q17` 的 B/C 選項改為純攝氏（`-100 °C and 0 °C`／`0 °C and 200 °C`），完全避開 273/K。Google Sheet 已改並用 gviz 驗證：**855 行**、1A-1=18／1A-2=19／3A-3=18、1A-1 無 Kelvin、3A-3 無 power/eye defect、無重複選項、答案分佈 A214/B213/C215/D213。KaTeX 實測全部片段 0 錯誤。`js/theme.js` 同步（移除 16、加入 11、改 q17），bump `theme.js?v=28`。無玩法／SQL／deploy 步驟改動。 |
| v7.22.2 | Nov 27 2026 | **題庫混淆項清理（只改內容，題目／答案／qid 全不變）**：移除 18 個唔靚嘅假答案 — 6 題喺非重力計算混入無關 `9.81`（`1B-q8`、`2B-q9`、`2B-q38`、`2C-q19`、`2C-q26`、`2C-q38`），12 題用加減冒充乘除嘅奮力填塞（`1B-q8`、`2C-q10`、`3B-q6/q8/q17`、`4B-q28`、`4D-q7/q29`、`5A-q10`、`5C-q8`、`E2C-q1`、`E3A-q10`）；全部改做同族錯誤（倒數、分子分母掉轉、漏平方、單位換算）。保留 10 題**有意義迷思**嘅加減假答案（如 `frequency + wavelength`、`hf + φ`、並聯電阻 `6+3`、動量方向計錯），並更新 §10 守則寫清楚容許範圍。Google Sheet `questions` 分頁 18 格已改並用 gviz 驗證：860 行完整、**只有這 18 格不同**、答案 A–D 仍各 215。`js/theme.js` 同步 6 格（其餘 12 格 fallback 本來已係乾淨版本），bump `theme.js?v=27`。無玩法／SQL／deploy 步驟改動。 |
| v7.22.1 | Nov 27 2026 | **Ball Run 答題卡即關＋舞台 verdict（課堂 UX，純客戶端；無 SQL／計分改動）**：答完即關 `#race-console`／`#pbr-console`（約 180ms 閃一下選項），verdict 改舞台 toast「黃金迴旋 — 發動！」／替身命中／答錯；`runAttackFX`／`playHitFx` 等在關卡後打，`raceFxRect()`／`questionBox()` 回退到 `#race-stage3d`／`#pbr-stage3d`。取消舊 close／hold timer（新 arm／新 answer），`raceAdvance()` 清 `questionOpen`。聯機 `fail()` 重開選項、清 `holdQuestion`／`busy`，唔自動單人；`answer()` 把 `after`／`applyFeedback` 與 RPC 分開，render 例外唔當提交失敗；`paintMotion`／`pushRace3D` try/catch `PBR3D.sync`。`ERR.unknown`→「請再試一次，或按右上角選單「撤退」」；加 `bad_idem`／`bad_choice`；`errCode` 掃 `details`／`hint`。Cache：`style.css?v=104`、`app.js?v=108`、`pbr-online.js?v=33`。 |
| v7.22.0 | Nov 27 2026 | **Ball Run 玩法深度（純客戶端；180 秒／130 KM／巡航 0.56 不變；無 SQL）**：分段走廊 `STAGE_PLAY_HALF [26,22,19]`（`course.js playHalfAt()`，每個分段前 70m 平滑過渡），`stepSteer()` 加 `halfLimit`，3D 每格按 `playerS` 收窄可玩範圍；路肩懲罰 0.85→**0.78**、過渡 0.07→0.09。Near-miss 改 **+0.3 KM 基礎，3 秒內連續每次 +0.1（上限 +0.3）**，500ms 節流。馬蹄 6 組弧線每組 3 個，新增 `group`；一組全收 **+1 KM**（solo 客戶端；online 仍由伺服器 `pba_pbr_claim_pickup` ×1.6/3s，arc 不影響官方分）。側風加入 **1.15 m/s 沿 track-right 的橫向漂移**（純視覺 lateral；順／逆風為 0），令風向可被轉向對抗。結算 RETRY 改為**同課題一鍵重跑**（`LAST_RUN_CUSTOM`），另加 `#btn-run-change` 換課題；`resetMotion()` 重設 `prop.nearMissed` 修正跨場 near-miss 失效。新增 `tests/pbr/gameplay_tuning.test.js`，並同步修正 `ui_fix.test.js` 的舊版斷言。`app.js?v=107`、`pbr-3d.js?v=42`、`course.js?v=30`、`drive.js?v=31`、`track.js?v=32`；style/theme/pbr-online 未改。 |
| v7.21.0 | Nov 26 2026 | **Ball Run 手感＋場景合併（Phase 2+3，純客戶端）**：金馬蹄由 13 個隨機改 **6 組弧線共 18 個**（`course.js boosts`，組距 430–470m），轉向有可見回報；障礙命中 lat 半徑 1.15→0.95m，貼邊 0.95–2.2m 掠過給 **+0.2 KM＋合成 whoosh＋`CLOSE +0.2 KM` 浮字**（`PBR3D.consumeNearMiss()` → `raceTick()`，500ms 節流，減速期間不給）；爆發期 FOV +3、fog near −24m、蹄塵 ×2，蹄聲改 WebAudio 合成跟 `rider.hoof`（與 `playWhoosh()` 一樣零 mp3）；答錯鏡頭下沉 0.08m。場景三段大氣色盤 `SKY[]` 改成冷晨光／熱正午／橙午後；地標拉近至 lat 48–58m、scale 2.0–2.5；新增車轍雙線＋中線虛線＋終點 180m 金旗（`track.js addRoadMarkings()`／`addFinishFlags()`）；馬匹 barrel r0.30/len0.52→0.34/0.72、頸 0.56→0.64。實測桌面 drawCalls 98–178、tris 189–269k、121fps；無 SQL／計分改動。`app.js?v=105`、`pbr-3d.js?v=40`、`course.js?v=29`、`track.js?v=31`、`horse.js?v=32`；style/theme 未改。 |
| v7.20.0 | Nov 26 2026 | **Ball Run HUD 準確性與回饋（Phase 1，純客戶端）**：`paintRankRail(prefix, rank, field)` 現在同步更新 legacy POS badge（`#race-rank`／`#pbr-rank` 文字＋`.r1`），修正 3D／聯機成場凍結喺開場名次、同右側 rank rail 矛盾嘅 bug。右側 rank rail `bottom` 由 156px／118px 加到 196px／188px，令「你」marker 唔再同右下角的技能疊（黃金迴旋／替身攻擊）重疊。`runAnswer()` 唔再即刻收起 `#race-console.open`，改為同 `raceAdvance()` 同一個 timer 先收——verdict（「黃金迴旋 — 發動！」／「答錯 — 減速」）顯示成個回饋視窗；`finishRun()` 仍會收卡。無 SQL／玩法／計分改動。Cache：`style.css?v=103`、`app.js?v=104`。 |
| v7.19.0 | Nov 26 2026 | **聯機技能對齊單人（增量 SQL `sql/pbr_skill_align.sql` 已於 2026-11-26 在正式庫執行；DEPLOY 步驟 21；不要重跑）**：聯機技能鈕順序改為左／上＝黃金迴旋、右／下＝替身攻擊。`score_answer`／`PBRLogic.scoreCorrect` 改為即時分 `1.0 + least(greatest(combo−1,0)×0.3, 1.5) + (≤4s ? 0.5 : 0) + (黃金 ? 4.0 : 0)`（去掉舊 2.5／6.5 烘焙爆發）。官方距離改分段累積：`motion_km`＋視窗邊緣積分；黃金 live ×3.0／3.6s、普通答對 ×2.2／2.2s、替身官方減速 ×0.55／2.5s（真人＋`bots`；距離用官方 KM≤25；真人寫入仍 `race_id+user_id`）、金馬蹄鐵 `pba_pbr_claim_pickup` ×1.6／3s（每用戶每 pad 一次、同時一個 window、速率＋接近檢查）。保留 archive hooks／cap20／fill-to-6。風／尾流／碰撞／轉向仍視覺。聯機仍不寫累計榜／成就／解鎖。Cache：`pbr-logic.js?v=8`、`pbr-online.js?v=32`、`pbr-3d.js?v=39`。 |
| v7.18.0 | Nov 26 2026 | **聯機完賽場次存檔＋教師後台「鋼鐵球競速 · 場次」（Phase 1；增量 SQL 已於 2026-11-26 在正式庫執行；賽程仍是 180 秒／130 KM／巡航 0.56，真人上限 20）**：`sql/pbr_race_archive.sql` 新增不隨房間／比賽 CASCADE 刪除的 `pba_pbr.archive_races`／`archive_roster`／`archive_submissions`／`archive_snapshot_items`，以及 `race_nicknames`（離開／斷線刪座位前先記下暱稱）。`finalize_open_race`（以 `pbr_leave_finish_race.sql` 現行本體為底）完賽後呼叫冪等 `archive_finished_race(source_race_id)`；`leave_room`／`tick` DNF 路徑同樣記住暱稱。教師只經 `public.pba_pbr_teacher_races`／`public.pba_pbr_teacher_race_roster`（`pba_is_teacher()`、EXECUTE 只給 `authenticated`）讀暱稱名單——**無 email／user_id**。聯機仍不寫入 `public.results`／`pba_leaderboard_run`，不計成就、不解鎖課程；無短 TTL 自動刪存檔；本階段無逐題 UI、無學生「我的場次」。房內成績頁加一句提示教師可於紀錄後台重溫。`#admin-section` 新增場次表＋點擊展開真人名單（預設不含電腦）。Cache：`style.css?v=101`、`app.js?v=103`、`supabase.js?v=18`、`pbr-online.js?v=31`；`pbr-3d.js?v=38`、`theme.js?v=26`、`pbr-logic.js?v=7` 未改。 |
| v7.17.0 | Nov 26 2026 | **真人上限 20＋單人 18 電腦＋右側名次軌道＋替身命中手感（增量 SQL 已於 2026-11-26 在正式庫執行；賽程仍是 180 秒／130 KM／巡航 0.56）**：`sql/pbr_cap20.sql` 把 `rooms.cap` 預設／約束改為 20，`seats.seat_no`／`runners.seat_no` 改為 1–20，`join_room` 空位分配改 `generate_series(1,20)`，`state_json.room.cap` 改 20；電腦補位目標仍是補到 **6** 人（2–5 真人時 `6−humans`；6–20 真人不補）。不要重跑 setup、bot fill、score tighten、180 秒檔、cleanup／leave／nearest／shuffle、read_state 修復。客戶端：大廳「真人 1 / 20」、座位改密網格；單人 `zoneRivals.slice(0, 18)`；3D 馬匹池 20、`LANES` 19 格互不重疊，**仍只畫最近 6 對手**（`maxOpponents: 6`）；2D fallback 跟場上人數；成績 stamp／XP 支援 1–20。**右側 live rank rail**（`#race-rank-rail`／`#pbr-rank-rail`）：全場小點＋「你」標記依 `recomputeRank()`／`liveRank()` 平滑上下滑動（聯機最多 20、單人 19）；舊 POS badge 隱藏以免搶位；`pointer-events: none`。**替身命中手感**：聯機 `runnerKm` 不再在 `standSlowUntil` 期間退回 `scored_km`（消除後退跳）；繼續顯示含巡航的官方距離；2.5 秒答題鎖不變；`PBR3D.hitShake` 令中招馬匹原地微震（3D＋2D fallback）；無新 SQL／不做官方巡航 ×0.55。`style.css?v=100`、`app.js?v=102`、`pbr-online.js?v=30`、`pbr-3d.js?v=38`；`theme.js?v=26`、`pbr-logic.js?v=7` 未改。 |
| v7.16.0 | Nov 26 2026 | **Ball Run UI 對齊平台風格（純客戶端；180 秒／130 KM／巡航 0.56、真人上限 6 不變；無 SQL）**：入口大廳在 ≤860px 把房號加入表單提到模式卡之上、模式卡收矮至 138–150px，並新增可摺疊的 `#pbr-look` 騎師造型（6 個 preset 重用既有 `LOOKS`，存 `localStorage.pba_race_look`＋`save.raceLook`；`pbr-3d.js` 用 `riderLook()` 把 index 0 的馬改用該造型，聯機 v1 只在本機生效）。賽中 topbar 在 ≤700px 改用 44px `.race-menu-btn`（說明／撤退），隱藏長條退出與 `?`，≤480px 再隱藏 `.race-stage`，令 POS／差距不再被遮；`#race-combo-chip`／`#pbr-combo-chip` 常駐顯示連打。聯機新增 `#pbr-dist` 130 KM 進度條，單人距離文字改「已跑 X / 130 KM」。題目卡在手機改 `max-height:min(80dvh,700px)`、背景不透明度 0.86–0.88，≥360px 用 2×2 選項，`#run-question`／`#pbr-options` 四個選項一屏可見；聯機出題補 `role=dialog`／focus 首選項。流程：`createTopicRoom` 的 `requireClient('pbr-sci-note')` 不再靜默失敗，單人課題頁返回改回 BALL RUN hub，略過簡報可鉤「下次不再顯示」（`localStorage.pba_race_brief_seen`）； Online lobby START 改金色／READY 改 alt，房號加複製；online results 加 `result-panel` 式名次 stamp；課題卡改 lazy `<img>`、`.sci-card:focus-visible`；標題頁 320px 不再溢出。`style.css?v=98`、`app.js?v=100`、`pbr-online.js?v=28`、`pbr-3d.js?v=36`；`theme.js?v=26`、`pbr-logic.js?v=7` 未改。 |
| v7.15.5 | Nov 26 2026 | **狀態查詢提交已刪座位＋殘餘大廳不再默默帶走（增量 SQL 尚未在正式庫執行；賽程仍是 180 秒／130 KM／巡航 0.56，真人上限 6）**：`sql/pbr_read_state_left_fix.sql` 只替換 `read_state`：`tick` 若已刪這人的座位，不再以同一人 `publish`／`state_json`（舊寫法會 `not_in_room` 整筆回滾，大廳閒置 10 分鐘關房與斷線 30 秒 dnf 刪座位都失效）。改為回傳 `{ left: true }`。不要重跑已套用的 12–16，尤其不要重跑 `pbr_stand_nearest.sql`。客戶端：`leaveThenRetry` 即使 state 回 `not_in_room` 也會先 `leaveRoom()`；中途放棄立刻送 leave；聯機進入或從選課題返回會顯示殘餘座位。戰績留座位、30 秒「返回房間」、`race_locked` 不變。`pbr-online.js?v=27`。 |
| v7.15.4 | Nov 26 2026 | **替身答對修復＋聯機 LaTeX 定界符（增量 SQL 尚未在正式庫執行；賽程仍是 180 秒／130 KM／巡航 0.56，真人上限 6）**：`sql/pbr_stand_guarded_fix.sql` 只替換 `submit_answer_guarded`，用 `race_id` + `user_id` 寫入目標 2.5 秒減速（`runners` 沒有 `id`；舊寫法會整筆回滾，畫面出現通用連線失敗）。不要重跑已套用的 nearest／shuffle／cleanup／leave-tick。聯機題目框的 KaTeX 定界符對齊單人／領域戰（`\\(`／`\\[`）。`pbr-online.js?v=26`。 |
| v7.15.3 | Nov 26 2026 | **返主畫面後第一次即可開新房或加入別房（客戶端；無新 SQL；賽程仍是 180 秒／130 KM／巡航 0.56，真人上限 6）**：開設課題房或用房號加入若收到 `already_in_room`，會先離開殘餘座位（倒數／比賽中仍先確認），再自動重試一次該動作，不再把人送回舊房，也不再停在「已離開先前的房間」。進入頁橫幅仍可「返回房間」（30 秒斷線寬限不變）；`race_locked` 仍不准加入已開賽的房。`pbr-online.js?v=25`。 |
| v7.15.2 | Nov 25 2026 | **離開即完賽＋卡住紀錄清理（SQL 尚未在正式庫執行；賽程仍是 180 秒／130 KM／巡航 0.56，真人上限 6）**：`sql/pbr_cleanup_stuck_races.sql` 只完結已關房、已過 `ends_at`、或已無真人座位但仍是 countdown／racing 的比賽，並清走會擋住 `already_in_room` 的已關房／dnf／quit 座位，不刪 `results`。`sql/pbr_leave_finish_race.sql` 令最後一位真人離開時先完賽再關房（倒數走光也收；電腦不佔座位）；`tick` 即使房間已關也會把仍在 countdown／racing 的一場收尾；30 秒斷線寬限後標 `dnf` 並刪座位。`already_in_room` 規則不變（仍忽略已關房）；`race_locked` 維持不准。老師執行順序：清理 → leave／tick 修復 → `pbr_stand_nearest.sql` → `pbr_per_player_shuffle.sql`。客戶端只把殘餘房間橫幅寫得更清楚（`pbr-online.js?v=24`）。 |
| v7.15.1 | Nov 25 2026 | **題庫兩處內容修正（Sheet + 離線 fallback 同步）**：`1D-q18` 正確選項 B 由 `3.0×10²³ ÷ 6.0×10²³`（KaTeX 運算次序會讀成 `(3.0×10²³÷6.0)×10²³`）改為 `\(\frac{3.0 \times 10^{23}}{6.0 \times 10^{23}}\)`；`2D-q22` 正確選項 A 由 `square of the distance between them` 改為 `inversely proportional to the square of the distance between them`（萬有引力為反平方）。Google Sheet `questions` 分頁 D119／C263 已直接修改並用 gviz 驗證：全表仍 860 行、**只有這 2 格不同**、答案 A–D 仍各 215。`js/theme.js` 離線題庫同步修改，bump `theme.js?v=26`。無玩法／SQL／deploy 步驟改動。 |
| v7.15.0 | Nov 25 2026 | **大廳 UI 與遊玩手感（客戶端已改；兩份 SQL 尚未在正式庫執行；仍是 180 秒／130 KM／巡航 0.56，真人上限 6）**：課題頁把已選數量同 CTA 移到頂部 `.picker-toolbar`（返回留左）。大廳房號改為 Cinzel 標題尺寸並列出全部課題中文名。真人座位收緊，電腦座位更小並橫向換行。就緒／開賽固定在大廳底部，開賽規則不變（房主、至少兩名真人就緒）。沙丘峰值約 9.4°（只影響畫面）。黃金迴旋改為繞角色的一道水平金圈。答對／答錯特效掛在打開的題目框。`sql/pbr_stand_nearest.sql` 把替身目標改為 25 KM 內最近的其他真人（前後皆可，不含電腦）。`sql/pbr_per_player_shuffle.sql` 讓每位真人有自己的題序同選項排列（`snapshot_items` 主鍵改為 `(race_id, user_id, ord)`）。老師須在無人倒數或比賽時先貼 nearest、再貼 shuffle（現改為先跑 v7.15.2 清理與 leave／tick 修復，見表內該列）。不要重跑 setup、bot fill、score tighten、整份 cooldown 或 180 秒檔。`style.css?v=95`、`app.js?v=99`、`pbr-online.js?v=23`、`pbr-3d.js?v=34`、`horse.js?v=31`、`frame.js?v=29`、`track.js?v=30`、`drive.js?v=30`。`theme.js` 同 `pbr-logic.js` 未改。 |
| v7.14.0 | Nov 25 2026 | **鋼鐵球競速進入體驗＋離房修正＋遊玩打磨（無新 SQL，仍是 180 秒／130 KM）**：答題框改為先發動黃金迴旋或替身攻擊才打開（`.race-console.open`，單人同聯機）。黃金迴旋只留角色腰際一個金圈。沙漠跑道加闊、障礙更密、輕微起伏。聯機客戶端修正殘餘房間：進入頁橫幅可「返回房間」或真正「離開房間」（沿用 `leaveRoom`／`restoreRoom`，唔再開新表）。進入頁改為 HOME 式任務中心：兩張模式卡（單人 `background_ball run.webp`、聯機 `background_front.webp`），同頁 Cinzel 四位房號，聯機直接去選課題開房。課題卡更密、單一捲動、科學家肖像作淡底水印。`style.css?v=94`、`app.js?v=98`、`pbr-online.js?v=22`、`pbr-3d.js?v=33`、`horse.js?v=30`、`track.js?v=29`、`course.js?v=28`、`frame.js?v=28`、`drive.js?v=29`。 |
| v7.13.1 | Nov 25 2026 | **黃金迴旋金圈＋移除路段龍門（純視覺）**：黃金迴旋改為角色腰際直立金圈（沿馬匹局部 ±Z，追逐鏡頭見到圓圈圍住軀幹）加水平金環，擴散光圈與光暈移到 y=1.9；移除 v7.12 左右側 `sideRings` 光圈。起點「STEEL BALL RUN」與分段「第二段／第三段」龍門整座去掉，終點「終點」拱門保留。玩法仍是 180 秒／130 KM，無 SQL 改動。`pbr-3d.js?v=32`、`horse.js?v=29`、`track.js?v=28`。 |
| v7.13.0 | Nov 25 2026 | **聯機 180 秒／130 KM（正式庫已於 2026-11-25 套用 `sql/pbr_online_180s_130km.sql`）**：單人本來已是 180 秒、130 KM、巡航 0.56 km/s。聯機對齊：`sql/pbr_online_180s_130km.sql`（人手執行，正式庫已於 2026-11-25 套用）改 `official_km` 巡航 0.05→**0.56** 並封頂 130、`score_answer`、`bot_km` 封頂 130、`bot_pace`×13/9、`bot_finish_seconds` 搜尋 180 秒、`start_race` 的 `ends_at` +180 秒、`tick` 衝線 130、`submit_answer` 改為 `official_km >= 130` 才完賽（不再用 `scored_km >= 60`）。分數＝`2.5 + least(greatest(combo−1,0)×0.3, 1.5) + (≤4 秒 ? 0.5 : 0) + (黃金 ? 6.5 : 0)`。不答題 100.8 KM。先到 130 KM 為冠軍，時鐘走到其餘人完結或 180 秒；DNF 不能當冠軍；成績仍只留在房。轉向／障礙／風／尾流仍是視覺。另修正 `sql/pbr_cooldown_skills.sql` 的 `state_json` stand_left 子查詢 `v_uid`→`p_uid`（正式庫已套用；記錄檔 `sql/pbr_state_json_stand_left_p_uid.sql`，不要為這個錯字重跑整份冷卻腳本）。`pbr-logic.js?v=7`、`pbr-online.js?v=20`、`pbr-3d.js?v=31`（`drive.js?v=28` 註釋）。單人 `app.js` 常數未改。 |
| v7.12.1 | Nov 25 2026 | **Ball Run 跑步動畫打磨**：`js/race3d/horse.js` 新增 `riderPivot`（鞍位 `y=1.52,z=0.04`），將騎師 torso／頭／帽／帽帶／scarf／coat tails／cape／panels／sash／bandolier／手臂由 `body` 拆出；馬身 roll 由 `sin(phase)*0.15*gait`（最大 ±11.6°）改為 `(0.075-0.02*speedK)*min(1,gait)`（巡航約 3.8°、爆發約 3.1°），bob 由 `0.075*gait` 減到 `0.065*stride`；騎師 counter-roll 55% 保持頭部穩定。新增速度／爆發驱动的前傾：騎師 `-(0.05+0.12*speedK+0.05*surge)`、馬身 `-(0.01+0.04*speedK+0.03*surge)`，平滑 6/s／5/s，合計巡航 7–8°、Golden／爆發 16–18°；`riderPivot.position.y` 吸收 18% bob。`pbr-3d.js` 側光圈改左右同時出（巡航 220ms／爆發 90ms，唔再交替閃）；追逐鏡頭爆發時略降＋看遠（height 唔再隨 flourish 升高）；`debug()` 加 `bodyRoll`／`riderLean`。無 SQL／玩法／2D／聯機邏輯改動。`horse.js?v=28`、`pbr-3d.js?v=30`。 |\n| v7.12.0 | Nov 25 2026 | **Ball Run 技能流程與特效**：單人＋聯機技能**移除所有使用次數**，只靠冷卻（黃金答對 3 秒／答錯 5 秒；替身答對／答錯 6 秒）；按掣即出題，答對即刻在 3D 世界發動，答錯即刻冷卻。移除 `#race-golden-fx`／`#pbr-golden-fx` 中央圖片彈窗及 `.rg-*` CSS，技能卡／verdict／教學不再寫 `×N`、`COMBO ×N`、`×3.0`；右下按鈕只寫「黃金迴旋」「替身攻擊」。3D 新增：跑步時左右兩側淡金色光圈（爆發／拾取時加密加亮）、金馬蹄拾取三重光圈＋馬匹金環、紫色箭嘴（ConeGeometry）由施術者飛向目標，命中環才在目標爆開。`standBurst(fromHorse, toHorse)` 改明確起點／終點；聯機 broadcast 加 `attacker`，client 用 attacker＋target 映射馬匹，避免第三方見到箭嘴由自己飛出。SQL migration `sql/pbr_cooldown_skills.sql`（需人手執行）：`runners.golden_ready_at/stand_ready_at`、改 `arm_golden()`／`arm_stand()`／`submit_answer_guarded()`／`state_json()`，詳見附錄。`style.css?v=92`、`app.js?v=96`、`theme.js?v=25`、`pbr-online.js?v=19`、`pbr-3d.js?v=29`。 |
| v7.11.1 | Nov 24 2026 | **Ball Run UX 修正**：`開跑前須知` 唔再喺撳 Ball Run 入口時彈出 — 移除 `pbr-online.js openMode()` 的 `PBARunBrief.show()`；單人改喺 `startRunTopics()` 按「開始比賽」後、`initRace()` 前顯示（`maybeRaceBrief()` + session flag `raceBriefSeen`，每節 session 一次，右上 `?` 仍可手動開）；聯機改喺首次進入大廳（`render()` 的 `lobby` 分支）顯示，房間離開 `lobby` 時自動關閉，避免遮住伺服器 3 秒倒數。確認按鈕先會開始單人賽事；背景／Esc 只關閉唔開賽。`.tut-title` 加 `'Noto Serif TC'`，修正中文標題 fallback 去 serif 的字體不一致（同時影響戰鬥教學）。課題選擇頁 `#run-topic-grid`／`#pbr-sci-grid` 下的說明＋CTA 包入 `.picker-actions`，`position:sticky` 固定在 bottom tab 上方，解決手機／平板要再捲先見到開始／開房按鈕；480px `.screen` padding shorthand 改為保留 tab 底部留白。無 SQL／後端改動。`style.css?v=91`、`app.js?v=95`、`pbr-online.js?v=18`。 |
| v7.11.0 | Nov 23 2026 | **聯機課題房＋課題卡英文主名**：新增 `rooms.topics text[]`、`pba_pbr_create_topic_room(p_route,p_sids,p_topics)`、`state_json.room.topics`（migration 見附錄，需人手執行）；聯機 HOST 改為同單人一樣的課題卡選擇，2–10 個課題，移除科學家 picker 及 9 路線 host，`localBank()` 用 `room.topics` 過濾。單人＋聯機共用 `topicCardHTML()`：英文課題名主標題、中文副標題、`SCIENTIST · English Name` 標記、移除題數、科學家頭像作半透明背景卡。`collectRouteBank()` 加 topics filter。`style.css?v=90`、`app.js?v=94`、`pbr-logic.js?v=6`、`pbr-online.js?v=17`。 |
| v7.10.0 | Nov 23 2026 | **Ball Run 自選課題＋Online HOST 導航修正**：單人 Ball Run 移除 9 張領域路線卡，改為按 9 個領域分組的 **43 個科學家課題卡**（`T.topics`，例如焦耳 1B-1 內能／1B-2 物態變化），可跨領域選 2–10 個；`route.topics`＋去重 `route.sids`，`buildRoutePool()` 按 `q.topic` 過濾（無 topic 標記時 fallback 科學家全池），賽道主題跟第一個課題領域，賽事標題顯示 MIXED 課題；移除 `#screen-run-sci`、`#modal-route`、舊 route card 邏輯。Online HOST：`SCREENS` 加 `pbr-sci`、HOST→`go('pbr-sci')`、返回→`show('pbr-join'); go('pbr')`、用領域開房→`show('pbr-routes'); go('pbr')`，修好 `#screen-pbr-sci` 獨立 screen 從未導航的問題。`style.css?v=89`、`app.js?v=93`、`pbr-online.js?v=16`。無 SQL／後端改動。 |
| v7.9.1 | Nov 23 2026 | **開跑前說明每次顯示＋文案書面語**：`#modal-race-brief` 改為每次進入 Ball Run 模式選單（單人／聯機）前都顯示，右上 `?`／`#pbr-help` 可重開；移除「下次不再顯示」checkbox 同 `save.raceBriefSeen`（舊存檔欄位忽略，不需 migration）。說明改書面語，並同步清理 Ball Run 周邊口語：技能 tooltip、賽道選擇說明／modal、自選科學家頁、3D WebGL fallback、場內答錯／替身提示、聯機錯誤訊息；賽道說明不再寫死 60 KM。`app.js?v=92`、`pbr-online.js?v=15`。無 SQL／後端改動。 |
| v7.9.0 | Nov 22 2026 | **場景／題庫／技能大改**：起點龍門由 `START` 改 **STEEL BALL RUN**，分段／終點改中文；轉向大幅提速（`MAX_YAW .52`、`STEER_SPEED 24`、`GRIP 7.5`、`YAW_RATE 12`、搖桿死區 8%／幅度 42%）。題目新增 `qid` 去重＋每場 `served` 記錄，全部未出過先出，移除賽中重問（原 retryQueue）；單人新增「自選科學家」頁（按課題分組、2–10 位、跨課題，`sids` 出題，賽道主題跟首位科學家，標題 MIXED）。Golden Spin 按壓即播 0.9 秒中央爆發（`#race-golden-fx`／`#pbr-golden-fx`）＋馬匹金環，之後才出題；替身敵人用桌面 `Stand Attack.mp3`（`audio/sfx/stand_attack.mp3`，`SFX_DUR 2.016`）＋**紫色射線 beam**（`pbr-3d.standBeam`）射向目標，目標 slow 2.5 秒。**兩個技能都改成先按→扣 1 次→出題→答啱先生效**（`RUN_STATE.pendingSkill`）：答錯退回該次、無效果；任何答啱都令兩技能各 +1（上限 3）。右下角 label 改「使用黃金迴旋」「替身攻擊」×N，移除所有 `+X KM`／`+60%` 浮字，改純特效。聯機新 migration `sql/pbr_stand_answer_gate.sql`（附錄）：`runners.stand_pending`、`pba_pbr.arm_stand()`、guard 在答啱時執行 stand＋廣播／答錯退費、`state_json.you.stand_pending`；客戶端 `#pbr-stand` 改 call arm RPC，收到 `stand` broadcast 播 beam＋MP3。`style.css?v=88`、`app.js?v=91`、`pbr-online.js?v=14`、`pbr-3d.js?v=28`、`theme.js?v=24`、race3d `?v=27`。 |
| v7.8.1 | Nov 22 2026 | **答錯退還黃金次數**：確認機制為「開場各 1 次、每次答啱黃金迴旋同替身攻擊各 +1（上限 3）；答錯唔儲力，但已經用咗嗰次黃金會即時退回，已有次數唔會減少」。單人 `runAnswer()` 錯答分支補回 `goldenLeft +1`，文案改「唔回充，次數已退回」；briefing 同步更新。聯機新 migration `sql/pbr_answer_no_penalty.sql`（附錄）只改 `submit_answer_guarded()`：答錯時若該題用咗黃金（ armed 或 `p_arm`）就退回 1 次，答啱仍然兩種技能各 +1。`app.js?v=89`。 |
| v7.8.0 | Nov 22 2026 | **技能說明＋答對回充（需再執行 SQL）**：新增 `#modal-race-brief` 開跑前說明（黃金回旋＝自己加速、替身攻擊＝阻撓對手／其他玩家），首次進入 Ball Run 顯示，右上 `?`／`#pbr-help` 可重開；`save.raceBriefSeen`。兩個技能圖示放大（icon 112×63、button 176×108）並固定在右下角 `.race-skill-stack`（聯機由題目卡移出到 `#screen-pbr-race .race-controls`）。單人：`RUN_STAND_START 2→1`、`RUN_GOLDEN_START` 已係 1；移除 `rechargeGolden()`／`rechargeStand()` 同所有計時回充；答啱題同時為黃金回旋同替身攻擊各 +1（上限 3），答錯唔回，按鈕 0 次顯示「答對回充」。聯機：server-authoritative — 新 migration `sql/pbr_skills_recharge.sql`（附錄）改 `runners.golden_left`/`seats.stand_left` default 1、移除 stand 25 秒計時回充、`submit_answer_guarded()` 答啱同時回充兩種技能、`state_json.you` 加 `stand_left`；前端 `updateStandUI()` 由 server 讀 `stand_left`，唔再本地計時。`style.css?v=87`、`app.js?v=88`、`pbr-online.js?v=13`。 |
| v7.7.0 | Nov 22 2026 | **3D 賽道審查與優化（threejs-aaa-graphics-builder）**：視覺——跑道 96m→**44m**（`ROAD_HALF 22`／`PLAY_HALF 20`／肩 30／`POST_LAT 26`／`LANES ±16`／`GRIP 12`／`SAND 19`），所有仙人掌／石／草／障礙／金馬蹄／風旗 lateral 重新分佈；路面 albedo 改深壓實土（178,141,98）配淺色鬆沙肩，中心帶加闊。新增作者化場景：雙側深色路緣＋每 16m 木樁／繩（`addTrackEdges`）、START／分段／FINISH 龍門（`addGates`）、三段地標（風車／岩拱／廢鎮，`addLandmarks`）、遠山 ridge ring＋橢圓柔邊雲（`addRidge`/`addClouds`），隨 stage 大氣著色；金馬蹄 0.55→0.95m＋垂直光柱；替身攻擊加紫色手形飛行 trail；相機拉近壓低（`back 6.6`／`height 2.8`／`lookAhead 8.0`／FOV 54+9）。塵土改浅色＋連續尾跡。效能——primitive／金環 geometry cache（227→78）、只玩家保留墨線、對手用 low-detail rig（無墨線／披風／scarf／pulse／配飾）、3D 可見對手 10→6（HUD 名次仍 11）、只剪影 castShadow。實測活躍畫面 draw calls **125 平均／153 max**、tris 225k、geometries 65、desktop 60fps（之前 227 calls／323k tris）。修正 rank 7–11 時 XP table 越界出 `+NaN EXP`（改 11 項表）、0 答題誤頒 PERFECT、`rr-stamp` r1–r11 樣式；3D topbar 收 nowrap，iPad 寬度不再換行。`style.css?v=86`、`app.js?v=86`、`pbr-3d.js?v=27`、race3d `?v=26`（內部 import 同步）。 |
| v7.6.0 | Nov 21 2026 | **混合題庫開房＋替身攻擊**：新增 SQL migration（附錄，需人手喺 Supabase Dashboard 執行一次）：`rooms.sids text[]`、新 `create_room(text,text[])`（驗證 2–10 個科學家、去重）、`state_json` 加 `room.sids`；`seats.stand_left/stand_ready_at/stand_recharge_at`、`runners.slow_until`、新 `pba_pbr_stand_attack()`（server 驗證次數／冷卻、隨機揀前方 25KM 內目標、廣播 `stand` event）、`submit_answer/arm_golden` 嘅 guarded wrapper（被減速時不能答題／武裝黃金）。前端：`#screen-pbr-sci` 課題分組科學家選擇器（最少 2、最多 10，`localBank()` 用 `room.sids` 經 `collectRouteBank({sids})`）、混合房題庫上傳、race stage 顯示 MIXED 科學家名單；單人＋聯機各有替身攻擊按鈕（THE HAND 圖示，2 次起、25 秒回 1、6 秒冷卻、2.5 秒 ×0.55 減速）；`pbr-3d.standBurst()` 紫色衝擊環＋光暈；聯機 `#pbr-stand` RPC＋`stand` 廣播 freezes 自己距離。`style.css?v=84`、`app.js?v=84`、`pbr-3d.js?v=19`、`pbr-online.js?v=11`、race3d `?v=18`（內部 import 同步 v18）。 |
| v7.0.4 | Nov 18 2026 | **角色美術（M4）**：每位騎手有獨立剪影——肩寬 0.96–1.12、披風 0／短／長、外套長度、腰帶／斜肩帶／肩甲、鞍布；11 組 palette+look。布料改程序化圖案集（weave／stripe／poncho／quilt／leather），帽用皮革紋、披風用雙面布料；披風與外套下擺有獨立 pivot，隨步頻與爆發擺動；新增金／銀配飾（帽帶、腰帶、鞍邊、斜帶扣）。無新增外部貼圖，全部 canvas 生成。`race3d ?v=6`。 |

### 18. Teacher Admin 教師後台 (v6.3)

**Gate**: `theme.supabase.teachers` email list (currently `tkchan@lstyoungkhl.edu.hk`). `SupabaseAuth.isTeacher()` gates the `#admin-section` block on the Records page — students never see it. Since v6.18 that list is **UI‑only**: database access is decided by `public.pba_teachers` via `pba_is_teacher()` — RLS lets teachers SELECT all `results` / `question_attempts` / `user_profiles` rows while students only see their own. Adding a teacher = add email to `theme.supabase.teachers` (UI) **and** `insert into public.pba_teachers(email) values ('…')` (DB).

**UI**: `#admin-section` in `screen-records` with `#btn-admin-refresh`; `renderAdmin()` runs inside `renderRecords()` when teacher. Four boards (all `esc()`‑escaped):
1. **錯題榜 WRONG QUESTIONS** — `adminAttempts()` (latest 5000 rows) grouped by `scientist_id|question_id`, sorted by wrong‑rate desc, top 30. Question text resolved live from in‑memory `QUESTION_BANK` (hover title, 60 chars); unknown/edited questions show qid only.
2. **學生活躍 ACTIVITY** — `adminResults()` grouped by email: last‑active date, 7‑day battle count, total count; sorted by recency. Derived from `results.created_at` (login‑without‑battle is invisible).
3. **學生進度 PROGRESS** — per email: battle count (excl. RUN), S count, distinct‑scientist coverage n/30.
4. **鋼鐵球競速 · 場次** (v7.18.0 Phase 1) — `adminPbrRaces()` → `pba_pbr_teacher_races` (finish time desc): room code (Cinzel), finish time, topics/route, human count. Click a row → `adminPbrRaceRoster(archive_id)` human roster (place, nickname, distance, outcome 完賽／時間到／斷線放棄／主動退出, correct, max combo). Nicknames only — no email / user_id. Bots default-hidden (not in archive roster). Requires `sql/pbr_race_archive.sql` (applied 2026-11-26; do not re-run). Same-room rematch = separate archive row (`source_race_id` unique).

**Data start**: activity/progress show full history immediately; wrong‑question board accumulates only from v6.3 battles onward (old battles stored score totals only, not per‑question). Online archive rows appear only after races finish under the archive SQL.

### 19. Ball Run online 同學聯機（已上線）

**狀態：** `theme.supabase.ballRunOnline` 係 `true`（`theme.js?v=26`）。Ball Run 會先選「單人模式」或「聯機模式」。正式 setup 已由人手套用。電腦補位的增量 `sql/pbr_bot_fill_upgrade.sql` 同計分收緊 `sql/pbr_score_tighten.sql` 都已在正式庫執行。`sql/pbr_online_180s_130km.sql` 已於 2026-11-25 在正式庫執行（180 秒／130 KM／巡航 0.56 km/s）。v7.15.2 的 `sql/pbr_cleanup_stuck_races.sql`、`sql/pbr_leave_finish_race.sql`，以及 v7.15.0 的 `sql/pbr_stand_nearest.sql`、`sql/pbr_per_player_shuffle.sql`，都已於 2026-11-25 在正式庫執行。其後步驟 16–21（`pbr_stand_guarded_fix.sql`、`pbr_read_state_left_fix.sql`、可選的閒置大廳清理、`pbr_cap20.sql`、`pbr_race_archive.sql`、`pbr_skill_align.sql`）亦已套用（16–17、19–21 於 2026-11-26）。步驟 22（`pbr_drive_align.sql`）已於 2026-11-29 套用。步驟 23（`pbr_results_achv.sql`）已於 2026-11-29 套用（累計榜／成就）。**全部不要重跑**，尤其不要重跑 `pbr_stand_nearest.sql`（會蓋掉 guarded 修復）或 skill_align 之前的分數檔。進行中的房不要在中途執行舊增量。靜態站仍然不提供 `sql/` 或 `tests/`。本機測試用獨立 Postgres `pba_pbr_test`，不是正式多帳號驗收。

**開關與入口：** `js/pbr-online.js` 只有在旗標為 `true` 時才包住 `openBallRun`。模式名稱是「單人模式」同「聯機模式」。單人呼叫原本的 `openBallRun`。聯機畫面是新的 `#screen-pbr` / `#screen-pbr-race`，不改 `#screen-race` 的單機 DOM。

**伺服器：** 權威邏輯在未暴露 schema `pba_pbr` 的 security definer 函數。`public.pba_pbr_*` 只是 security invoker 轉發。表有 RLS、沒有 policy（預設拒絕），而且沒有把表權限給 `anon` / `authenticated`。授權只用 `auth.uid()` 同現有 `public.pba_is_school()`，不用 `user_metadata` 做授權。顯示名先取 JWT `user_metadata` 的姓名，含 `@` 就改顯示「賽手」。頭像只接受無 `@` 的 `https` URL。廣播不放題目答案，RPC 回給會員的快照亦沒有 `answer`。

**房間：** 房號是 4 位數字（0000–9999）。還在開的房不會共用房號；已關閉的房號可以再發。10000 個都在用時開房會回 `pbr:code_exhausted`，不會改寫別人的房。舊的 6 位英數房號會被拒，不會誤入另一間房。入座鎖住房列，真人座位 1–20 有 unique（v7.17.0；`sql/pbr_cap20.sql` 已於 2026-11-26 在正式庫執行）。第 21 位真人回 `pbr:room_full`。電腦補位不寫入 `seats`，所以不會擋住真人。同一 `auth.uid` 在同一房再入會回到原座。房主在大廳可以關「電腦補位」（預設開）。2–5 位真人開賽時，伺服器鎖定最多補到 6 人的科學家電腦；6–20 位真人就沒有電腦。電腦名單、速度同相位在開賽時寫入 `pba_pbr.bots`，之後距離只由 `bot_km(pace, phase, 經過秒數)` 決定，重複 tick、重新整理或房主離開都不會各算各的，也不會把斷線的真人改成電腦。電腦不寫 `pba_pbr.results`，不用 `auth.uid`，也不佔 Realtime presence。已上線的舊頁面會忽略不認識的 JSON 欄位；電腦名字在資料庫仍可帶「 · 電腦」，畫面改顯示科學家英文全名同中文名。要顯示開關、四位房號、路線圖和電腦頭像，而且開房頁路線圖卡可撳，開賽畫面要貼頂並在伺服器確認後先播答對／答錯特效，客戶端要載入 `style.css?v=101`、`theme.js?v=26`、`supabase.js?v=18`、`app.js?v=103`、`pbr-logic.js?v=8`、`pbr-online.js?v=32` 同 `pbr-3d.js?v=39`。倒數到起跑時刻會再要一次狀態，房間才由 `countdown` 轉成 `racing`。開賽前房主離開，由剩餘最小座位接任；開賽後比賽繼續，新房主只負責再賽或解散。未就緒的人在「至少兩名就緒」的同一個交易裡被移出；如果就緒不足 2 人，開賽失敗而且**不會**先把人移走。倒數 3 秒，比賽 **180 秒**，終點 **130 KM**，巡航／漂移 **0.56 km/s**（180 秒不答題 100.8 KM，餘下 29.2 KM 靠答題）用伺服器時鐘。**v7.19.0**（`sql/pbr_skill_align.sql`／DEPLOY 步驟 21，已於 2026-11-26 在正式庫執行，不要重跑）：即時分 `score_answer`／`PBRLogic.scoreCorrect` ＝ `1.0 + least(greatest(combo−1,0)×0.3, 1.5) + (≤4 秒 ? 0.5 : 0) + (黃金 ? 4.0 : 0)`，另以 live burst（黃金 ×3.0／3.6s、普通 ×2.2／2.2s）、替身官方巡航 ×0.55／2.5s（真人與補位電腦；距離用官方 KM ≤25）、馬蹄 pickup ×1.6／3s 做分段巡航積分。舊 v7.13 把爆發折進即時分的 `2.5`／`6.5` 已不再使用。電腦 pace ×13/9，最快電腦仍大約在 180 秒碰到 130 KM。答錯不扣距離但鎖 2 秒。先被伺服器確認到達 130 KM 的人是冠軍（`frozen_km` 定為 130），時鐘繼續，直到其餘人都完結或 180 秒。DNF / 中途退出不能當冠軍。最後一個真人離開（即使仍有電腦）會先把比賽收到 `results` 並寫 `finished_at`，再關房間；`tick` 即使房間已 `closed` 也會收尾仍在 countdown／racing 的一場。斷線寬限原為 30 秒（v7.15.2）；**v7.29.3** 起改為約 5 秒心跳（`sql/pbr_leave_on_disconnect.sql`，**待教師確認後才套用**），大廳／倒數／比賽／結算都會清失聯座位；客戶端關頁亦會 keepalive 呼叫 `pba_pbr_leave`。同距離而且伺服器時間戳與序號都相同先並列。聯機結果寫 `pba_pbr.results`；v7.27.0（DEPLOY 步驟 23）起另把每位真人導出到 `public.results`（`scientist_id='RUN'`，棄權／DNF 用距離名次），累計榜與雲端橫幅會算入。電腦不導出。不解鎖課程、不加 XP。

**房間復原與離開：** 開 Ball Run、按「聯機模式」、登入完成，或由首頁再入時，客戶端會 peek `pba_pbr_state`；v7.14.0 起進入頁只顯示殘餘房間橫幅（返回／離開），唔會自動入場。`join`／`create` 回 `already_in_room` 時，v7.15.3 起會先離開殘餘座位（倒數／比賽中仍先確認）再自動重試開房或加入，唔會把人送回舊房，亦唔會停在「已離開先前的房間」而第一次開不成。進入頁橫幅仍可「返回房間」。只要仲在房，Home、底部 tab、Esc、H、1–5 都經 `showScreen` 的 `PBROnline.onLeaveScreen` 攔截：取消就留在房，確認才 `pba_pbr_leave` 再轉頁；比賽畫面維持原本封鎖。底部「競速」tab 在房內只 `resume()`，不再用 `openMode()` 清走 state 但留住伺服器座位。大廳顯示「已就緒 x / 真人 y」，少過兩位真人就緒時房主「開賽 START」停用，並提示未按就緒者開賽時會被移出；電腦唔計入就緒或真人數。v7.15.2（`sql/pbr_leave_finish_race.sql` 已於 2026-11-25 在正式庫執行，不要重跑）之後：最後一個真人座位離開會先完賽再關房（電腦不留住房間）；成功 leave（座位已刪）就可以開新房或加入另一間未鎖定的房。斷線後座位應盡快消失以免擋 `already_in_room`。用房號加入已開賽的房仍是 `race_locked`。v7.29.1：課題頁「開設房間」必須以 `createTopicRoom(false)` 呼叫。若把 click handler 直接傳入，瀏覽器會把 Event 當成 `retried`，第一次 `already_in_room` 只把「你仍在另一個房間。請先離開。」寫進 `#pbr-sci-note`，不會跑 `leaveThenRetry`，畫面上也沒有返回／離開。v7.29.3：關頁／殺分頁會 keepalive 呼叫 `pba_pbr_leave`；伺服器側（`sql/pbr_leave_on_disconnect.sql`，**已於 2026-12-04 在正式 PBA 套用；不要重跑；勿在 MSA 執行**）把斷線寬限改為 5 秒，並在大廳／倒數／比賽／結算清失聯暱稱座位。成功確認離開仍即時刪座（`leave_room` 不變）。失聯結算座位亦會按 5 秒心跳清掉。v7.29.7（`sql/pbr_presence_rate_coord.sql`，**已於 2026-12-06 在正式 PBA 套用；不要重跑；勿在 MSA 執行**）：已入座時即使 state／drive 額度已滿，仍先更新 `last_seen_at` 並回 `presence_only`，避免誤踢仍在比賽或答題的學生。成績頁「離開 LEAVE」與 Home／底部 tab 的確認離開會呼叫 leave。課題頁在離開仍失敗時顯示「返回房間」「離開房間」。答題／技能失敗只顯示遊戲句（例如「今次未能作答，請再選一次」），不顯示函數重疊或錯誤碼。

**題目：** 每位就緒會員上傳完整題文、選項同答案。伺服器比較 canonical JSON，再自己洗題序同選項，雜湊由伺服器對已存內容計算。客戶端如果本機題庫對不上，仍然只渲染伺服器快照，不會偷偷改用本機洗牌。公開 Google Sheet 仍然讀得到答案；伺服器只能阻止偽造分數，不能阻止查題庫。

**即時：** 客戶端只用 `private: true` 的頻道 `pbr:<room uuid>`。收訊 policy 只准 `broadcast` / `presence`，寫入 policy 只准 `presence`。比賽廣播由 `realtime.send(..., private => true)` 在 definer 函數裡發出。客戶端收到 broadcast **唔會**把 payload 當官方狀態，只會再叫 `pba_pbr_state`。斷線同漏事件靠這次 RPC 加序號補回。動畫用同一條漂移公式在客戶端插值。

**清理：** 冇 `pg_cron`，亦冇其他排程。`sweep_limited()` 只在 `create` / `join` / `state` 呢啲 RPC 入面順便跑，每次最多 8 間房。冇請求就唔會刪。所以 10 分鐘、15 分鐘、24 小時都係「有人呼叫 API 先至有機會清理」，唔係保證到時清除。

**Supabase 專案** `rfmzuojgofcmjbestzfn`（Postgres 17.6）。套用前的唯讀 catalog：`public.pba_is_school()` 已在，是 STABLE、security invoker、`search_path=public`，用 JWT 頂層 `email` 判斷 `@lstyoungkhl.edu.hk`，`authenticated` 可執行、`anon` 不可。當時 `pba_pbr` 同 `public.pba_pbr_*` 尚未存在。`realtime.messages` 是分割父表而且 RLS 已開。`public` 已有 `rooms` / `players` / `matches` / `answers` / `bot_matches`，所以聯機表放在 `pba_pbr`，不在 `public` 建同名表。其後使用者已在 SQL Editor 執行 setup，並核對過函數本體；這次只打開入口，不再執行 setup，也不改 Exposed schemas 或 “Allow public access”。e-Phy repo 現時沒有 Supabase client；說明寫舊的 `ephy_attempts` / `ephy_quiz_results` 留在這個 project，setup 不碰它們。

**手動 SQL：** 先跑只讀的 `sql/pbr_preflight.sql`，再跑 `sql/pbr_setup.sql`。回滾是 `sql/pbr_rollback.sql`（`supabase/` 仍然 gitignore）。回滾只刪 `pba_pbr` 同 `public.pba_pbr_*`，以及兩條名為 `pba_pbr_realtime_*` 的 Realtime policy。

**同規劃不完全一樣的地方：**

1. security definer 放在未暴露 schema，而不是把 definer RPC 直接放在 `public`。
2. 就緒人數不足 2 時拒絕開賽，不先解除座位。
3. 快照用完後按同一次序循環（`attempt % 題數`），不再洗一次，避免每人題序分叉。
4. 過期清理只係機會式：有 RPC 先會跑 `sweep_limited()`。冇排程，所以唔可以話保證 24 小時清除。清到的時候會連提交同房內結果一併刪，短過「約 30 日」建議。
5. 沒有 Edge Function。題目一致性靠各就緒客戶端上傳全文，而不是伺服器自己讀 Google Sheet。
6. “Allow public access” 同私人頻道授權是兩件事，不要混在一起。Settings 頁說開關開著時**公開**頻道不做 policy check；關掉時每個 join 都查 RLS，而且沒有 `private: true` 的客戶端會收到 `PrivateOnly`。Concepts 頁寫同一 topic 的私人頻道同公開頻道是兩條頻道，訊息不會互通。Realtime 伺服器原始碼同這兩句一致：`maybe_assign_policies` 只在 `private?: true` 時查 RLS，跟 `tenant.private_only` 無關；`only_private?` 只在開關關掉而且 join 不是 private 時拒絕。公開同私人的 PubSub topic 分別是 `tenant:topic` 同 `tenant-private:topic`。資料庫 `realtime.send(..., private => true)` 只送到私人那條。所以 PBR 的會員檢查在開關維持開著時仍然會跑。不需要、也不應該為了這個功能去關專案級開關。Hosted websocket 仍未在正式專案上試過；本機 fixture 測的是同一條 policy 表達式。

### 20. Ball Run 3D（v7.0，單人）

**狀態：** 單人 Ball Run 由 2D 車道改為 Three.js r170 第三人稱 3D；聯機模式（§19）仍然係 2D，`js/pbr-online.js` 冇改。

**檔案**
| 檔案 | 角色 |
|---|---|
| `js/pbr-3d.js` | 場景、相機、PMREM 環境光、粒子、輸入、與 `app.js` 的 snapshot 橋接 |
| `js/race3d/track.js` | 程序化世界：泥路、台地、仙人掌、石、旗幟；albedo/normal 貼圖 |
| `js/race3d/horse.js` | 8 匹原創西部造型（幾何組裝，v7.0 改膠囊／球體） |
| `js/race3d/drive.js` | 慣性、轉向、進度、步態 |
| `js/race3d/course.js` | 路線長度、賽段表 |
| `js/race3d/frame.js` | 鏡頭跟拍 |
| `js/race3d/particles.js` | 塵土 InstancedMesh |
| `js/race3d/shade.js` | `MeshStandardMaterial` 快取（舊名 `toonMat` 保留） |
| `js/vendor/three.module.js` | Three.js r170，本地載入，經 `index.html` import map 解析 |

**載入：** `index.html` 尾部 `<script type="importmap">{"three":"./js/vendor/three.module.js?v=1"}</script>` + `<script type="module" src="js/pbr-3d.js?v=1">`。CSP 用現有 `script-src 'self' 'unsafe-inline'`（inline import map），**不可**改回 CDN。

**開關與 fallback：**
1. `theme.race3d`（`js/theme.js`，預設 `true`）
2. `?race3d=0`
3. `localStorage.pba_race3d = '0'`
4. 自動：`HTMLScriptElement.supports('importmap')` 為 false、冇 WebGL、或 `PBR3D.start()` 回 `false` → `setRace3dMode(false)` 切回 2D 車道（數值相同）

`body.race3d-on` / `body.race3d-off` 控制版面；2D 車道 DOM（`#race-track`）一直保留，3D 模式下由 CSS 隱藏。

**玩法（Hybrid）：** 見 `GAME_DESIGN.txt` §11。常數集中在 `js/app.js` 的 `RUN_*`；題目由玩家按黃金迴旋或替身攻擊開啟（`RUN_STATE.pendingSkill`，答啱先生效）；技能自 v7.12.0 起**無次數、只有冷卻**（黃金答啱 3s／答錯 5s，替身 6s／6s），舊「開場 1 次、每 10 秒回 1」已移除。開場有 3・2・1・GO 倒數（`#race-count3d`）。v7.21.0 起貼邊掠過障礙物有 +0.2 KM／whoosh 獎勵，金馬蹄改成 6 組弧線引導轉向。

**渲染管線：** ACES Filmic、PMREM `scene.environment`（0.85）、PCFSoft 陰影（桌面 2048／觸控 1024）、`MeshStandardMaterial`、程序化 albedo+normal 貼圖、CSS 金／紫 grading + vignette（`body.race3d-on .race-stage3d::after`）、自適應 DPR（1.25 → **下限 1.0**，frame-time EMA；v7.0.7 修好舊 0.72 卡住問題）。三段大氣色盤在 `SKY[]` 按 stage lerp（晨光／正午／午後），路緣木樁、地標、終點旗海同車轍線由 `track.js` 生成。

**HUD：** 沿用平台元素 `#race-timer`、`#race-rank-badge`（v7.20.0 起由 `paintRankRail()` 每 tick 同步，唔再凍結）、`#race-rank-rail`（右側 live 名次軌，"你" marker 避開右下技能疊）、`#race-gap`、`#run-combo`、`#tusk-act`、`#race-btn-burst`、`#race-btn-stand`；3D 模式下 `.race-topbar` 絕對定位，題目浮層係 `#race-console.open` + `.race-qwrap`（v7.20.0 起答完先延遲收卡，令 verdict 可見）。左下 `#race-stick` 類比搖桿（`PBR3D.setSteer`），右下 `#race-btn-burst`。名次變化經 `#race-status`（`aria-live="polite"`）讀出；名次視覺提示 2.5 秒節流，不播 SFX。

**效能預算：** 實測（2026-11-26 桌面，含陰影 pass）draw calls ≈ 98–178、triangles ≈ 189–269k、121fps；v7.7 曾實測 125/153 calls、225k。現行目標：iPad ≤200 calls／≤350k tris、≥30fps。`PBR3D.debug()` 回傳 frames／camera／horse／drawCalls／triangles，`PBR3D.renderOnce()` 供本機 smoke test 用。舊「<90 / <150k」係早期目標，已不準確。

**測試：**
- `node --check js/app.js`、`node --check js/theme.js`
- `for f in js/pbr-3d.js js/race3d/*.js; do node --input-type=module --check < "$f"; done`
- 本機：`python3 -m http.server 8811`，登入 gate 可用 `SupabaseAuth.user` + `isConfigured=false` 繞過（只限本機測試）
- 手動：正常一場、黃金迴旋／替身攻擊各連按（睇 CD 5s／6s）、答錯減速、紫色箭嘴由自己飛向對手、`?race3d=0` 2D fallback、完成結算
- 裝置：iPhone SE 375×667、iPad 768×1024、iPad 橫向、桌面

**已知限制：** 聯機自 v7.3.0 起共用 3D 畫面（`#pbr-track` 只作 2D fallback）；尾流／金馬蹄拾取已有，**鬼影同最佳成績重播未做**；轉向／碰撞／風向喺聯機只係視覺，官方距離由 server 決定；Safari < 16.4 冇 import map → 自動 2D；3D 世界係原創西部美術，不含 JoJo 專有名詞。

---

### Appendix — migration_v3.sql (recorded here because `supabase/` never enters git)

```sql
create table if not exists public.question_attempts (
  id            bigint generated always as identity primary key,
  user_id       uuid references auth.users(id) on delete cascade,
  email         text,
  scientist_id  text,
  question_id   text,
  correct       boolean default false,
  elapsed       integer default 0,
  created_at    timestamptz default now()
);

alter table public.question_attempts enable row level security;

drop policy if exists "Anyone can read attempts" on public.question_attempts;
create policy "Anyone can read attempts" on public.question_attempts
  for select using (true);

drop policy if exists "Users insert own attempts" on public.question_attempts;
create policy "Users insert own attempts" on public.question_attempts
  for insert with check (auth.uid() = user_id);

create index if not exists question_attempts_qid_idx on public.question_attempts (question_id);
create index if not exists question_attempts_email_idx on public.question_attempts (email);
create index if not exists question_attempts_created_idx on public.question_attempts (created_at desc);
```

### Appendix — migration_v4_privacy.sql (v6.18; recorded here because `supabase/` never enters git)

```sql
-- ============================================================================
-- Supabase Migration v4 — Privacy lockdown (PBA v6.18)
-- 在 Supabase SQL Editor 貼上執行: https://rfmzuojgofcmjbestzfn.supabase.com
--
-- 目標:
--   * anon / 一般學生不能再直接 SELECT results / question_attempts / user_profiles
--     (原本 using(true) → 任何人用 anon key 都讀到全校 email)
--   * 排行榜改由 security definer RPC 回傳「暱稱 + 分數」,不含 email
--   * 教師權限改由 DB 表 public.pba_teachers 決定(theme.js teachers 只控 UI)
--   * 老師「包括」在排行榜內(v6.18 決定,兩個 RPC 均無排除老師條件)
--
-- 執行次序:
--   Part 0  檢查(唯讀)
--   Part A  只新增(舊前端仍可運作)→ 部署 v6.18 前端(supabase.js?v=13)
--   Part B  收緊 RLS(新前端上線、確認排行榜正常後才執行)
--   Part C  驗證 + anon curl 測試
--   ROLLBACK 緊急還原(只在 Part B 出事時用)
-- ============================================================================


-- ============================================================================
-- Part 0 — Pre-checks(唯讀,逐段執行看結果)
-- ============================================================================

-- 0.1 現有 policies
select tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('results', 'question_attempts', 'user_profiles')
order by tablename, policyname;

-- 0.2 RLS 已啟用?
select relname, relrowsecurity
from pg_class
where relnamespace = 'public'::regnamespace
  and relname in ('results', 'question_attempts', 'user_profiles');

-- 0.3 資料量 + email 欄健康度(空 email / 非學校域名 / 大小寫不一)
select
  count(*)                                                              as total_rows,
  count(*) filter (where email is null or email = '')                  as empty_email,
  count(*) filter (where lower(email) not like '%@lstyoungkhl.edu.hk') as non_school_email,
  count(*) filter (where email <> lower(email))                        as mixed_case_email,
  count(distinct lower(email))                                         as players
from public.results;

-- 0.4 email 與 auth.users 不一致的列(應為 0)
select count(*) as email_mismatch
from public.results r
join auth.users u on u.id = r.user_id
where lower(r.email) <> lower(u.email);

-- 0.5 名稱衝突檢查(以下物件應未存在)
select proname from pg_proc
where pronamespace = 'public'::regnamespace
  and proname in ('pba_is_school', 'pba_is_teacher', 'pba_identity_guard',
                  'pba_leaderboard', 'pba_leaderboard_run');
select to_regclass('public.pba_teachers') as pba_teachers_exists;


-- ============================================================================
-- Part A — Add-only(安全:不改現有 policy,舊前端照常運作)
-- ============================================================================

-- A.1 教師名單(DB 權限來源)。RLS 開啟 + 無 policy → 前端完全讀不到。
create table if not exists public.pba_teachers (
  email text primary key check (email = lower(email))
);
alter table public.pba_teachers enable row level security;
revoke all on public.pba_teachers from anon, authenticated;

insert into public.pba_teachers (email) values
  ('tkchan@lstyoungkhl.edu.hk')
on conflict (email) do nothing;

-- A.2 是否學校帳戶(JWT email 結尾 @lstyoungkhl.edu.hk)
create or replace function public.pba_is_school()
returns boolean
language sql
stable
set search_path = public
as $$
  select coalesce(lower(auth.jwt() ->> 'email') like '%@lstyoungkhl.edu.hk', false);
$$;

-- A.3 是否教師(security definer → 可讀 pba_teachers,不受其 RLS 限制)
create or replace function public.pba_is_teacher()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.pba_teachers t
    where t.email = lower(auth.jwt() ->> 'email')
  );
$$;

revoke all on function public.pba_is_school()  from public;
revoke all on function public.pba_is_teacher() from public;
grant execute on function public.pba_is_school()  to authenticated;
grant execute on function public.pba_is_teacher() to authenticated;

-- A.4 身份守衛:寫入時強制 user_id / email = 登入者本人(防偽造他人 email 上榜)
--     auth.uid() 為 null(SQL Editor / service_role)時不干預。
create or replace function public.pba_identity_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    return new;
  end if;
  if not public.pba_is_school() then
    raise exception 'pba: school account required' using errcode = '42501';
  end if;
  new.user_id := auth.uid();
  new.email   := lower(auth.jwt() ->> 'email');
  return new;
end;
$$;

revoke all on function public.pba_identity_guard() from public;

drop trigger if exists pba_identity_guard on public.results;
create trigger pba_identity_guard
  before insert on public.results
  for each row execute function public.pba_identity_guard();

drop trigger if exists pba_identity_guard on public.question_attempts;
create trigger pba_identity_guard
  before insert on public.question_attempts
  for each row execute function public.pba_identity_guard();

-- A.5 索引(RPC 聚合 + 自己戰績 + 教師後台)
create index if not exists results_scientist_idx  on public.results (scientist_id);
create index if not exists results_user_idx       on public.results (user_id);
create index if not exists results_email_lower_idx on public.results (lower(email));
create index if not exists results_created_idx    on public.results (created_at desc);
create index if not exists question_attempts_user_idx on public.question_attempts (user_id);

-- A.6 對戰排行榜 RPC(不含 email)
--     排序: score DESC → S 數 DESC → 出戰 ASC(與舊前端一致)
--     回傳 top N(in_top)+ 自己一列(is_me,即使不在 top N)
--     老師包括在內(v6.18)。
drop function if exists public.pba_leaderboard(integer);
create or replace function public.pba_leaderboard(p_limit integer default 50)
returns table (
  rank     integer,
  nickname text,
  score    integer,
  battles  integer,
  s_count  integer,
  is_me    boolean,
  in_top   boolean
)
language sql
stable
security definer
set search_path = public
as $$
  with me as (
    select lower(auth.jwt() ->> 'email') as email
  ),
  src as (
    select lower(r.email) as email, r.nickname, r.score, r.rank, r.created_at
    from public.results r
    where public.pba_is_school()
      and r.scientist_id is distinct from 'RUN'
      and coalesce(r.email, '') <> ''
  ),
  agg as (
    select
      s.email,
      (array_agg(s.nickname order by s.created_at desc nulls last)
         filter (where coalesce(s.nickname, '') <> ''))[1]  as nickname,
      coalesce(sum(s.score), 0)::integer                     as score,
      count(*)::integer                                      as battles,
      count(*) filter (where s.rank = 'S')::integer          as s_count
    from src s
    group by s.email
  ),
  ranked as (
    select a.*,
           row_number() over (order by a.score desc, a.s_count desc, a.battles asc, a.email)::integer as rk
    from agg a
  )
  select
    x.rk,
    left(coalesce(x.nickname, ''), 20),
    x.score,
    x.battles,
    x.s_count,
    (x.email = (select email from me)),
    (x.rk <= greatest(1, least(coalesce(p_limit, 50), 200)))
  from ranked x
  where x.rk <= greatest(1, least(coalesce(p_limit, 50), 200))
     or x.email = (select email from me)
  order by x.rk;
$$;

-- A.7 Ball Run 排行榜 RPC(不含 email)
--     排序: 奪冠 DESC → score DESC → 最佳名次 ASC → 出賽 ASC(與舊前端一致)
--     老師包括在內(v6.18)。
drop function if exists public.pba_leaderboard_run(integer);
create or replace function public.pba_leaderboard_run(p_limit integer default 50)
returns table (
  rank     integer,
  nickname text,
  score    integer,
  battles  integer,
  wins     integer,
  best     integer,
  is_me    boolean,
  in_top   boolean
)
language sql
stable
security definer
set search_path = public
as $$
  with me as (
    select lower(auth.jwt() ->> 'email') as email
  ),
  src as (
    select lower(r.email) as email, r.nickname, r.score, r.created_at,
           case when r.rank ~ '^[0-9]+$' then r.rank::integer end as rk_num
    from public.results r
    where public.pba_is_school()
      and r.scientist_id = 'RUN'
      and coalesce(r.email, '') <> ''
  ),
  agg as (
    select
      s.email,
      (array_agg(s.nickname order by s.created_at desc nulls last)
         filter (where coalesce(s.nickname, '') <> ''))[1]  as nickname,
      coalesce(sum(s.score), 0)::integer                     as score,
      count(*)::integer                                      as battles,
      count(*) filter (where s.rk_num = 1)::integer          as wins,
      coalesce(min(s.rk_num) filter (where s.rk_num >= 1), 99)::integer as best
    from src s
    group by s.email
  ),
  ranked as (
    select a.*,
           row_number() over (order by a.wins desc, a.score desc, a.best asc, a.battles asc, a.email)::integer as rk
    from agg a
  )
  select
    x.rk,
    left(coalesce(x.nickname, ''), 20),
    x.score,
    x.battles,
    x.wins,
    x.best,
    (x.email = (select email from me)),
    (x.rk <= greatest(1, least(coalesce(p_limit, 50), 200)))
  from ranked x
  where x.rk <= greatest(1, least(coalesce(p_limit, 50), 200))
     or x.email = (select email from me)
  order by x.rk;
$$;

revoke all on function public.pba_leaderboard(integer)     from public;
revoke all on function public.pba_leaderboard_run(integer) from public;
revoke all on function public.pba_leaderboard(integer)     from anon;
revoke all on function public.pba_leaderboard_run(integer) from anon;
grant execute on function public.pba_leaderboard(integer)     to authenticated;
grant execute on function public.pba_leaderboard_run(integer) to authenticated;

-- A.8 快速自測(SQL Editor 無 JWT → pba_is_school() = false → 應回 0 列,屬正常)
select count(*) as rows_without_jwt from public.pba_leaderboard(50);


-- ============================================================================
-- Part B — Lockdown(v6.18 前端已部署並確認排行榜正常後才執行)
-- ============================================================================
-- ⚠️ 唔好一次過貼成個檔案執行:先跑 Part 0 + Part A,部署前端後再跑 Part B + C。
--    若舊前端(supabase.js?v=12)仍在線時跑 Part B,排行榜會只顯示自己一列。

-- B.1 results:只讀自己 + 教師讀全部;只准學校帳戶寫自己
drop policy if exists "Anyone can read results"        on public.results;
drop policy if exists "Users insert own results"       on public.results;
drop policy if exists "Own or teacher read results"    on public.results;
drop policy if exists "School users insert own results" on public.results;

create policy "Own or teacher read results" on public.results
  for select to authenticated
  using (auth.uid() = user_id or public.pba_is_teacher());

create policy "School users insert own results" on public.results
  for insert to authenticated
  with check (auth.uid() = user_id and public.pba_is_school());

-- B.2 question_attempts:同上
drop policy if exists "Anyone can read attempts"          on public.question_attempts;
drop policy if exists "Users insert own attempts"         on public.question_attempts;
drop policy if exists "Own or teacher read attempts"      on public.question_attempts;
drop policy if exists "School users insert own attempts"  on public.question_attempts;

create policy "Own or teacher read attempts" on public.question_attempts
  for select to authenticated
  using (auth.uid() = user_id or public.pba_is_teacher());

create policy "School users insert own attempts" on public.question_attempts
  for insert to authenticated
  with check (auth.uid() = user_id and public.pba_is_school());

-- B.3 user_profiles:只讀/寫自己(教師可讀)
drop policy if exists "Anyone can read profiles"        on public.user_profiles;
drop policy if exists "Users insert own profile"        on public.user_profiles;
drop policy if exists "Users update own profile"        on public.user_profiles;
drop policy if exists "Own or teacher read profiles"    on public.user_profiles;

create policy "Own or teacher read profiles" on public.user_profiles
  for select to authenticated
  using (auth.uid() = user_id or public.pba_is_teacher());

create policy "Users insert own profile" on public.user_profiles
  for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users update own profile" on public.user_profiles
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- B.4 anon 角色完全撤銷表權限(雙重保險)
revoke all on public.results           from anon;
revoke all on public.question_attempts from anon;
revoke all on public.user_profiles     from anon;


-- ============================================================================
-- Part C — Verification
-- ============================================================================

-- C.1 policies 應只剩上面 B.1–B.3 的 7 條,無 using(true)
select tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('results', 'question_attempts', 'user_profiles', 'pba_teachers')
order by tablename, policyname;

-- C.2 anon 權限(應全部 false)
select
  has_table_privilege('anon', 'public.results',           'select') as anon_results,
  has_table_privilege('anon', 'public.question_attempts', 'select') as anon_attempts,
  has_table_privilege('anon', 'public.user_profiles',     'select') as anon_profiles,
  has_table_privilege('anon', 'public.pba_teachers',      'select') as anon_teachers,
  has_function_privilege('anon', 'public.pba_leaderboard(integer)',     'execute') as anon_lb,
  has_function_privilege('anon', 'public.pba_leaderboard_run(integer)', 'execute') as anon_lb_run;

-- C.3 Triggers 已掛上
select tgrelid::regclass as tbl, tgname
from pg_trigger
where tgname = 'pba_identity_guard';

-- C.4 anon curl 測試(在 Terminal 執行;應全部失敗或回空陣列,絕不能回 email)
--
--   URL=https://rfmzuojgofcmjbestzfn.supabase.co
--   KEY=<anon / publishable key,見 js/theme.js>
--
--   # 表直讀 → 期望 401/42501 permission denied(或 [])
--   curl -s "$URL/rest/v1/results?select=email,nickname&limit=3"            -H "apikey: $KEY" -H "Authorization: Bearer $KEY"
--   curl -s "$URL/rest/v1/question_attempts?select=email&limit=3"            -H "apikey: $KEY" -H "Authorization: Bearer $KEY"
--   curl -s "$URL/rest/v1/user_profiles?select=user_id,display_name&limit=3" -H "apikey: $KEY" -H "Authorization: Bearer $KEY"
--   curl -s "$URL/rest/v1/pba_teachers?select=email"                         -H "apikey: $KEY" -H "Authorization: Bearer $KEY"
--
--   # RPC → 期望 permission denied for function(anon 無 execute)
--   curl -s -X POST "$URL/rest/v1/rpc/pba_leaderboard"     -H "apikey: $KEY" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"p_limit":5}'
--   curl -s -X POST "$URL/rest/v1/rpc/pba_leaderboard_run" -H "apikey: $KEY" -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" -d '{"p_limit":5}'
--
-- C.5 瀏覽器手動測試(學生帳戶 + 老師帳戶各一次)
--   * Records 排行榜 / Ball Run 排行榜正常顯示暱稱、分數,自己一列高亮,「你的排名」正確
--   * DevTools Network:rpc/pba_leaderboard 回應無 email 欄
--   * 打一場 → results / question_attempts 寫入成功,首頁戰績(myProgress)正常
--   * 改暱稱 → 儲存成功、重新整理仍在
--   * 老師帳戶:教師後台三個榜正常(需 pba_is_teacher() = true);老師亦出現在排行榜


-- ============================================================================
-- EMERGENCY ROLLBACK(只在 Part B 後前端壞掉時執行;還原 v6.17 公開讀取狀態)
-- ============================================================================
-- grant select, insert on public.results           to anon;
-- grant select, insert on public.question_attempts to anon;
-- grant select, insert, update on public.user_profiles to anon;
--
-- drop policy if exists "Own or teacher read results"     on public.results;
-- drop policy if exists "School users insert own results" on public.results;
-- create policy "Anyone can read results" on public.results for select using (true);
-- create policy "Users insert own results" on public.results for insert with check (auth.uid() = user_id);
--
-- drop policy if exists "Own or teacher read attempts"     on public.question_attempts;
-- drop policy if exists "School users insert own attempts" on public.question_attempts;
-- create policy "Anyone can read attempts" on public.question_attempts for select using (true);
-- create policy "Users insert own attempts" on public.question_attempts for insert with check (auth.uid() = user_id);
--
-- drop policy if exists "Own or teacher read profiles" on public.user_profiles;
-- drop policy if exists "Users insert own profile"     on public.user_profiles;
-- drop policy if exists "Users update own profile"     on public.user_profiles;
-- create policy "Anyone can read profiles" on public.user_profiles for select using (true);
-- create policy "Users insert own profile" on public.user_profiles for insert with check (auth.uid() = user_id);
-- create policy "Users update own profile" on public.user_profiles for update using (auth.uid() = user_id);
--
-- -- 如需連 trigger 一併移除:
-- -- drop trigger if exists pba_identity_guard on public.results;
-- -- drop trigger if exists pba_identity_guard on public.question_attempts;
--
-- 注意:rollback 後 v6.18 前端(RPC)仍可運作;Part A 物件可保留。
```

---

## PART II — Simplified Guide 簡化指南
**Target audience**: Teachers, non‑technical users
**目標讀者**：老師、非技術用戶

---

### 你的遊戲平台有三個服務在運作 Your platform runs on 3 services

| 服務 Service | 做什麼 What it does | 比喻 Analogy |
|-------------|-------------------|-------------|
| **Cloudflare Pages** | 放遊戲網頁檔案（主站） Hosts the game files (primary) | 店鋪 Storefront |
| **Vercel** | 備援鏡像（內容完全相同） Mirror backup (identical content) | 分店 Branch store |
| **Supabase** | 處理登入 + 存成績 + 存暱稱 + 計排行榜 Handles login, scores, nicknames, leaderboard | 後台辦公室 Back office |
| **Google Sheet** | 放題目（你編輯的地方）Stores the quiz questions (your editing surface) | 題庫本 Question bank notebook |

---

### 遊戲內容來源一覽 Where all game content comes from

| 內容 Content | 存在哪裡 Where it lives | 你能否修改 Can you edit? |
|-------------|----------------------|:--:|
| 題目 Questions (860題) | Google Sheet `questions` 分頁 | ✅ Yes 是 — 直接編輯即時生效 |
| 學生成績 Scores | Supabase `results` 表 | ✅ Yes — Supabase 後台可查看 / 修改 |
| 學生暱稱 Nicknames | Supabase `user_profiles` 表 | ✅ Yes — 學生自行輸入 |
| 排行榜 Leaderboard | Supabase 自動計算 | ❌ No — 全自動 |
| 角色資料 Scientists | 遊戲檔案（前端） | ❌ No — 需改程式碼 |
| 技能 Skills | 遊戲檔案（前端） | ❌ No — 需改程式碼 |
| 成就 Achievements | 遊戲檔案（前端） | ❌ No — 需改程式碼 |
| 修練筆記 Notes | 遊戲檔案（前端） | ❌ No — 需改程式碼 |
| 圖片 / 音效 | 遊戲檔案（前端） | ❌ No — 需替換檔案 |
| 遊戲進度（課題、圖鑑、EXP、成就） | 學生自己的瀏覽器 | ❌ No — 換裝置後地圖與 EXP 歸零 |
| 首頁橫幅摘要（等級、擊破、S、連打、競速） | 本機存檔；若本機是空的且已登入，則由 Supabase `results` 彙總 | ❌ 自動 — 不覆蓋已有本機存檔 |

---

### 學生使用流程 Student flow

```
1. 打開 pba-stand.pages.dev（打不開才用 pba-stand.vercel.app）
2. 點右上角人像 → 用學校 Google 帳號登入 (s2xxxxx@lstyoungkhl.edu.hk)
3. 選對手，答物理題，打贏
4. 成績自動記錄到 Supabase 雲端
5. Records 頁面看全班排行榜
6. 可自訂暱稱（如「陳大明」），取代學號顯示
7. 下次登入 → 暱稱保留、排行榜即時更新。這台裝置若沒有本機進度，首頁與戰績殿堂仍顯示已上傳的成績數字
```

---

### 老師日常操作 Teacher daily operations

| 你想做什麼 | 去哪裡操作 | 多久生效 |
|-----------|-----------|:--:|
| 改題目 Edit questions | Google Sheet `questions` 分頁 | 學生重整頁面即生效 |
| 看成績 View scores | Supabase 後台 → Table Editor → `results` | 即時 |
| 看排行榜 View leaderboard | 遊戲內 Records 頁面（或 Supabase 後台） | 每 30 秒自動刷新 |
| 教師後台 Teacher admin | 用老師帳號登入 → 遊戲內 Records 頁頂 TEACHER ADMIN（錯題榜/活躍/進度） | 即時（錯題榜由 v6.3 對戰開始累） |
| 更新遊戲功能 Update game features | 改程式碼 → `git push` + `./tools/deploy_pages.sh` | 幾分鐘 |
| 換 BGM Replace BGM | 改本機 `audio/bgm/` → **只** `./tools/deploy_pages.sh`（不要 `git add`） | Pages 部署完成即兩站生效 |
| 重置存檔 Reset save | 遊戲內 Records → 重置存檔按鈕 | 即時 |

---

### 備援機制 Backup mechanisms

| 萬一… If… | 會怎樣 What happens |
|-----------|-------------------|
| Supabase 掛了 Supabase is down | 學生成績無法上傳，但可以繼續玩（成績暫失） |
| Google Sheet 掛了 Sheet is down | 題目無法載入，但遊戲有**內建題目**備援（每個角色有少量內建題） |
| 學生網路斷了 Offline | 不能登入、不能上傳成績，但可以繼續打（用內建題目 + 瀏覽器存檔） |
| Cloudflare 掛了 Cloudflare is down | 遊戲主站打不開 → 改用備援站 `pba-stand.vercel.app`（極少發生）。Vercel 站可玩但 **無 BGM**（音檔只在 Pages）。 |
| Vercel 掛了 Vercel is down | 改用主站 `pba-stand.pages.dev`（BGM 正常） |

---

### CSS Breakpoint Reference (Responsive Design)

**Rule: ALWAYS use `max-width` / `min-width`, NEVER `device-width` in `@media` queries.**
`device-width` does not change with orientation — iPad 9.7" always reports 768px regardless of landscape/portrait, leading to wrong layouts.

| Breakpoint | Affects | Layout |
|-----------|---------|--------|
| `≤480px` | Mobile phones 手機 | Single column, compact padding, smaller logo |
| `≤600px` | Phablets | Single column map path |
| `≤860px` | Tablets portrait / small landscape | 1-col menu, 1-col opponents, stacked battle, smaller game-logo |
| `≤900px` | Tablets (fallback) | Same as ≤860px with `!important` for safety |
| `>860px` / `>900px` | iPad landscape, desktop | 2-col menu, 2-col opponent grid, split battle layout |

**Pre-deploy device checklist 部署前必測**:
1. Chrome DevTools → Device Toolbar → **iPhone SE (375px)** → verify logo text fits, no horizontal scroll
2. Switch to **iPad (768px portrait)** → verify 1-col layout
3. Switch to **iPad (1024px landscape)** → verify 2-col menu & opponent grid
4. Switch to **Responsive (1366px)** → verify full desktop layout

---

### 一句話總結 One‑sentence summary

> 學生打開網頁 → Google 登入 → 答物理題 → 成績自動記錄到雲端 → 全班排行榜即時顯示。題目你在 Google Sheet 隨時改。換裝置登入後，首頁與戰績殿堂會沿用已上傳的成績，畫面不另外說明。
>
> Students open a webpage → Google login → answer physics questions → scores auto‑saved to cloud → real‑time class leaderboard. You edit questions anytime in Google Sheet. Game progress stays in each student's browser.


## 附錄：v7.6.0 SQL migration（需人手執行）

> `sql/` 已入 git（Pages／Vercel 部署會排除）；以下係同一份 migration 嘅完整記錄。喺 Supabase SQL Editor 執行一次。

```sql
-- v7.6.0: host-picked scientists (across topics) + stand attack.
-- Run once in Supabase Dashboard SQL Editor. Additive only; existing data untouched.

alter table pba_pbr.rooms add column if not exists sids text[];
alter table pba_pbr.seats add column if not exists stand_left integer not null default 2;
alter table pba_pbr.seats add column if not exists stand_ready_at timestamptz;
alter table pba_pbr.seats add column if not exists stand_recharge_at timestamptz;
alter table pba_pbr.runners add column if not exists slow_until timestamptz;

-- Host creates a room with an explicit scientist list (2-10, unique, simple ids).
-- p_route remains a real zone id (the first picked scientist's zone) so all
-- existing validations and bot picking keep working; sids drives the bank.
create or replace function pba_pbr.create_room(p_route text, p_sids text[])
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
begin
  if p_sids is null or cardinality(p_sids) < 2 or cardinality(p_sids) > 10
     or exists (select 1 from unnest(p_sids) s where s is null or s !~ '^[A-Za-z0-9]+$')
     or (select count(distinct s) from unnest(p_sids) s) <> cardinality(p_sids) then
    perform pba_pbr.boom('bad_sids');
  end if;
  perform pba_pbr.create_room(p_route);
  select id into v_room from pba_pbr.rooms
   where host_id = v_uid and status = 'lobby'
   order by created_at desc limit 1;
  update pba_pbr.rooms set sids = p_sids where id = v_room;
  return pba_pbr.state_json(v_room, v_uid);
end;
$$;

create or replace function public.pba_pbr_create_room(p_route text, p_sids text[])
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.create_room(p_route, p_sids); end; $$;
revoke all on function public.pba_pbr_create_room(text, text[]) from public, anon;
grant execute on function public.pba_pbr_create_room(text, text[]) to authenticated;

-- room.sids is now part of the state payload.
create or replace function pba_pbr.state_json(p_room uuid, p_uid uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_room pba_pbr.rooms%rowtype;
  v_race pba_pbr.races%rowtype;
  v_questions jsonb := '[]'::jsonb;
  v_seats jsonb;
  v_runners jsonb;
  v_bots jsonb := '[]'::jsonb;
  v_preview jsonb := '[]'::jsonb;
  v_humans integer := 0;
  v_you jsonb;
  v_now timestamptz := clock_timestamp();
begin
  select * into v_room from pba_pbr.rooms where id = p_room;
  if not found then
    perform pba_pbr.boom('not_found');
  end if;
  if not exists (select 1 from pba_pbr.seats where room_id = p_room and user_id = p_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;

  select * into v_race from pba_pbr.races
   where room_id = p_room
   order by created_at desc
   limit 1;

  if v_race.id is not null and v_race.status in ('countdown', 'racing', 'results') then
    select coalesce(jsonb_agg(jsonb_build_object(
      'ord', ord,
      'qid', qid,
      'prompt', prompt,
      'options', options
    ) order by ord), '[]'::jsonb)
    into v_questions
    from pba_pbr.snapshot_items
    where race_id = v_race.id;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', s.user_id,
    'seat_no', s.seat_no,
    'display_name', s.display_name,
    'avatar_url', s.avatar_url,
    'ready', s.ready,
    'self', s.user_id = p_uid,
    'host', s.user_id = v_room.host_id,
    'bot', false
  ) order by s.seat_no), '[]'::jsonb),
  count(*)
  into v_seats, v_humans
  from pba_pbr.seats s
  where s.room_id = p_room;

  if v_race.id is not null then
    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', r.user_id,
      'seat_no', r.seat_no,
      'display_name', s.display_name,
      'avatar_url', s.avatar_url,
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied,
      'self', r.user_id = p_uid,
      'bot', false,
      'last_seen_at', s.last_seen_at
    ) order by r.seat_no), '[]'::jsonb)
    into v_runners
    from pba_pbr.runners r
    left join pba_pbr.seats s on s.room_id = p_room and s.user_id = r.user_id
    where r.race_id = v_race.id;

    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', null,
      'seat_no', 6 + b.bot_no,
      'display_name', b.display_name,
      'avatar_url', null,
      'scored_km', 0,
      'distance_km', case
        when b.status <> 'racing' then coalesce(b.frozen_km, 0)
        else pba_pbr.bot_km(
          b.pace,
          b.phase,
          extract(epoch from (least(v_now, v_race.ends_at) - v_race.starts_at))
        )
      end,
      'combo', 0,
      'max_combo', 0,
      'correct_n', 0,
      'status', b.status,
      'place', b.place,
      'champion', b.champion,
      'tied', b.tied,
      'self', false,
      'bot', true,
      'pace', b.pace,
      'phase', b.phase,
      'scientist_id', b.scientist_id
    ) order by b.bot_no), '[]'::jsonb)
    into v_bots
    from pba_pbr.bots b
    where b.race_id = v_race.id;
    v_runners := coalesce(v_runners, '[]'::jsonb) || v_bots;

    select jsonb_build_object(
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'wrong_n', r.wrong_n,
      'golden_left', r.golden_left,
      'golden_armed', r.golden_armed,
      'next_ord', r.next_ord,
      'lock_until', r.lock_until,
      'served_at', r.served_at,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied
    )
    into v_you
    from pba_pbr.runners r
    where r.race_id = v_race.id and r.user_id = p_uid;
  end if;

  return jsonb_build_object(
    'ok', true,
    'seq', v_room.state_seq,
    'server_now', v_now,
    'room', jsonb_build_object(
      'id', v_room.id,
      'code', v_room.code,
      'route_id', v_room.route_id,
      'sids', coalesce(v_room.sids, '{}'::text[]),
      'status', v_room.status,
      'host_id', v_room.host_id,
      'cap', 6,
      'seat_count', jsonb_array_length(v_seats),
      'you_host', v_room.host_id = p_uid,
      'bot_fill', v_room.bot_fill,
      'human_count', v_humans,
      'computers', case
        when v_room.status = 'lobby' and v_room.bot_fill and v_humans < 6 then (
          select coalesce(jsonb_agg(jsonb_build_object(
            'bot', true,
            'bot_no', b.bot_no,
            'scientist_id', b.scientist_id,
            'display_name', b.display_name
          ) order by b.bot_no), '[]'::jsonb)
          from pba_pbr.pick_bots(v_room.route_id, 6 - v_humans) b
        )
        else '[]'::jsonb
      end,
      'results_expires_at', v_room.results_expires_at
    ),
    'seats', v_seats,
    'race', case when v_race.id is null then null else jsonb_build_object(
      'id', v_race.id,
      'status', v_race.status,
      'starts_at', v_race.starts_at,
      'ends_at', v_race.ends_at,
      'source_hash', v_race.source_hash,
      'snapshot_hash', v_race.snapshot_hash,
      'questions', v_questions,
      'you', v_you,
      'runners', v_runners
    ) end
  );
end;
$$;

-- Stand attack: server-authoritative charge, cooldown and target selection.
-- A slowed runner cannot answer or arm Golden Spin for 2.5 s, and clients
-- freeze their displayed distance while slow_until is in the future.
create or replace function pba_pbr.stand_attack()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_me pba_pbr.seats%rowtype;
  v_mykm numeric;
  v_target pba_pbr.runners%rowtype;
  v_now timestamptz := clock_timestamp();
begin
  perform pba_pbr.enforce_rate('stand', 8, interval '1 minute');
  if v_room is null then perform pba_pbr.boom('not_in_room'); end if;
  select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
  if v_race_id is null then perform pba_pbr.boom('race_locked'); end if;
  select * into v_me from pba_pbr.seats where room_id = v_room and user_id = v_uid;
  if not found then perform pba_pbr.boom('not_in_room'); end if;

  if v_me.stand_left < 3 and v_me.stand_recharge_at is not null and v_now >= v_me.stand_recharge_at then
    update pba_pbr.seats
       set stand_left = least(3, stand_left + 1),
           stand_recharge_at = case when least(3, stand_left + 1) < 3 then v_now + interval '25 seconds' else null end
     where id = v_me.id;
    select * into v_me from pba_pbr.seats where id = v_me.id;
  end if;
  if v_me.stand_left <= 0 then perform pba_pbr.boom('stand_empty'); end if;
  if v_me.stand_ready_at is not null and v_now < v_me.stand_ready_at then perform pba_pbr.boom('stand_cooldown'); end if;

  select scored_km into v_mykm from pba_pbr.runners where race_id = v_race_id and user_id = v_uid;
  if v_mykm is null then perform pba_pbr.boom('race_locked'); end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid and slow_until > v_now) then
    perform pba_pbr.boom('stand_slowed');
  end if;

  select * into v_target from pba_pbr.runners
   where race_id = v_race_id and user_id <> v_uid and status = 'racing'
     and scored_km > v_mykm and scored_km <= v_mykm + 25
   order by random() limit 1;
  if not found then perform pba_pbr.boom('no_target'); end if;

  update pba_pbr.seats
     set stand_left = stand_left - 1,
         stand_ready_at = v_now + interval '6 seconds',
         stand_recharge_at = case when stand_left - 1 = 0 then v_now + interval '25 seconds' else stand_recharge_at end
   where id = v_me.id;
  update pba_pbr.runners set slow_until = v_now + interval '2.5 seconds' where id = v_target.id;

  if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null then
    begin
      perform realtime.send(
        payload => jsonb_build_object('target', v_target.user_id::text, 'at', v_now::text),
        event => 'stand',
        topic => 'pbr:' || v_room::text,
        private => true
      );
    exception when others then raise warning 'pbr stand broadcast skipped: %', sqlerrm;
    end;
  end if;
  return pba_pbr.read_state();
end;
$$;

create or replace function public.pba_pbr_stand_attack()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.stand_attack(); end; $$;
revoke all on function public.pba_pbr_stand_attack() from public, anon;
grant execute on function public.pba_pbr_stand_attack() to authenticated;

-- Slowed runners cannot answer or arm Golden Spin. Guards wrap the existing
-- authoritative functions; the scoring logic itself is unchanged.
create or replace function pba_pbr.submit_answer_guarded(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security definer set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
begin
  if v_room is not null then
    select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
    if v_race_id is not null and exists (
      select 1 from pba_pbr.runners
       where race_id = v_race_id and user_id = v_uid and slow_until > clock_timestamp()
    ) then perform pba_pbr.boom('stand_slowed'); end if;
  end if;
  return pba_pbr.submit_answer(p_ord, p_choice, p_idem, p_arm);
end;
$$;

create or replace function pba_pbr.arm_golden_guarded()
returns jsonb language plpgsql security definer set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
begin
  if v_room is not null then
    select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
    if v_race_id is not null and exists (
      select 1 from pba_pbr.runners
       where race_id = v_race_id and user_id = v_uid and slow_until > clock_timestamp()
    ) then perform pba_pbr.boom('stand_slowed'); end if;
  end if;
  return pba_pbr.arm_golden();
end;
$$;

create or replace function public.pba_pbr_submit(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.submit_answer_guarded(p_ord, p_choice, p_idem, p_arm); end; $$;

create or replace function public.pba_pbr_arm()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.arm_golden_guarded(); end; $$;

```


## 附錄：v7.8.0 SQL migration（需人手執行）

> `sql/pbr_skills_recharge.sql` 已入 git（部署會排除）。先執行 v7.6.0 migration，再喺 Supabase SQL Editor 執行呢份一次。

```sql
-- v7.8.0: one charge at the start; both skills recharge only on a correct answer.
-- Run once in Supabase Dashboard SQL Editor. Additive/replaces functions only.
-- Requires the v7.6.0 migration (pbr_scientist_stand.sql) to have been applied.

alter table pba_pbr.runners alter column golden_left set default 1;
alter table pba_pbr.seats alter column stand_left set default 1;

-- state_json: expose the authoritative stand charge to the client.
create or replace function pba_pbr.state_json(p_room uuid, p_uid uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_room pba_pbr.rooms%rowtype;
  v_race pba_pbr.races%rowtype;
  v_questions jsonb := '[]'::jsonb;
  v_seats jsonb;
  v_runners jsonb;
  v_bots jsonb := '[]'::jsonb;
  v_preview jsonb := '[]'::jsonb;
  v_humans integer := 0;
  v_you jsonb;
  v_now timestamptz := clock_timestamp();
begin
  select * into v_room from pba_pbr.rooms where id = p_room;
  if not found then
    perform pba_pbr.boom('not_found');
  end if;
  if not exists (select 1 from pba_pbr.seats where room_id = p_room and user_id = p_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;

  select * into v_race from pba_pbr.races
   where room_id = p_room
   order by created_at desc
   limit 1;

  if v_race.id is not null and v_race.status in ('countdown', 'racing', 'results') then
    select coalesce(jsonb_agg(jsonb_build_object(
      'ord', ord,
      'qid', qid,
      'prompt', prompt,
      'options', options
    ) order by ord), '[]'::jsonb)
    into v_questions
    from pba_pbr.snapshot_items
    where race_id = v_race.id;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', s.user_id,
    'seat_no', s.seat_no,
    'display_name', s.display_name,
    'avatar_url', s.avatar_url,
    'ready', s.ready,
    'self', s.user_id = p_uid,
    'host', s.user_id = v_room.host_id,
    'bot', false
  ) order by s.seat_no), '[]'::jsonb),
  count(*)
  into v_seats, v_humans
  from pba_pbr.seats s
  where s.room_id = p_room;

  if v_race.id is not null then
    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', r.user_id,
      'seat_no', r.seat_no,
      'display_name', s.display_name,
      'avatar_url', s.avatar_url,
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied,
      'self', r.user_id = p_uid,
      'bot', false,
      'last_seen_at', s.last_seen_at
    ) order by r.seat_no), '[]'::jsonb)
    into v_runners
    from pba_pbr.runners r
    left join pba_pbr.seats s on s.room_id = p_room and s.user_id = r.user_id
    where r.race_id = v_race.id;

    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', null,
      'seat_no', 6 + b.bot_no,
      'display_name', b.display_name,
      'avatar_url', null,
      'scored_km', 0,
      'distance_km', case
        when b.status <> 'racing' then coalesce(b.frozen_km, 0)
        else pba_pbr.bot_km(
          b.pace,
          b.phase,
          extract(epoch from (least(v_now, v_race.ends_at) - v_race.starts_at))
        )
      end,
      'combo', 0,
      'max_combo', 0,
      'correct_n', 0,
      'status', b.status,
      'place', b.place,
      'champion', b.champion,
      'tied', b.tied,
      'self', false,
      'bot', true,
      'pace', b.pace,
      'phase', b.phase,
      'scientist_id', b.scientist_id
    ) order by b.bot_no), '[]'::jsonb)
    into v_bots
    from pba_pbr.bots b
    where b.race_id = v_race.id;
    v_runners := coalesce(v_runners, '[]'::jsonb) || v_bots;

    select jsonb_build_object(
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'wrong_n', r.wrong_n,
      'golden_left', r.golden_left,
      'stand_left', coalesce((select s.stand_left from pba_pbr.seats s where s.room_id = v_room.id and s.user_id = v_uid), 0),
      'golden_armed', r.golden_armed,
      'next_ord', r.next_ord,
      'lock_until', r.lock_until,
      'served_at', r.served_at,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied
    )
    into v_you
    from pba_pbr.runners r
    where r.race_id = v_race.id and r.user_id = p_uid;
  end if;

  return jsonb_build_object(
    'ok', true,
    'seq', v_room.state_seq,
    'server_now', v_now,
    'room', jsonb_build_object(
      'id', v_room.id,
      'code', v_room.code,
      'route_id', v_room.route_id,
      'sids', coalesce(v_room.sids, '{}'::text[]),
      'status', v_room.status,
      'host_id', v_room.host_id,
      'cap', 6,
      'seat_count', jsonb_array_length(v_seats),
      'you_host', v_room.host_id = p_uid,
      'bot_fill', v_room.bot_fill,
      'human_count', v_humans,
      'computers', case
        when v_room.status = 'lobby' and v_room.bot_fill and v_humans < 6 then (
          select coalesce(jsonb_agg(jsonb_build_object(
            'bot', true,
            'bot_no', b.bot_no,
            'scientist_id', b.scientist_id,
            'display_name', b.display_name
          ) order by b.bot_no), '[]'::jsonb)
          from pba_pbr.pick_bots(v_room.route_id, 6 - v_humans) b
        )
        else '[]'::jsonb
      end,
      'results_expires_at', v_room.results_expires_at
    ),
    'seats', v_seats,
    'race', case when v_race.id is null then null else jsonb_build_object(
      'id', v_race.id,
      'status', v_race.status,
      'starts_at', v_race.starts_at,
      'ends_at', v_race.ends_at,
      'source_hash', v_race.source_hash,
      'snapshot_hash', v_race.snapshot_hash,
      'questions', v_questions,
      'you', v_you,
      'runners', v_runners
    ) end
  );
end;
$$;

-- Stand Attack: remove the 25 s timer; cooldown and server target rules stay.
create or replace function pba_pbr.stand_attack()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_me pba_pbr.seats%rowtype;
  v_mykm numeric;
  v_target pba_pbr.runners%rowtype;
  v_now timestamptz := clock_timestamp();
begin
  perform pba_pbr.enforce_rate('stand', 8, interval '1 minute');
  if v_room is null then perform pba_pbr.boom('not_in_room'); end if;
  select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
  if v_race_id is null then perform pba_pbr.boom('race_locked'); end if;
  select * into v_me from pba_pbr.seats where room_id = v_room and user_id = v_uid;
  if not found then perform pba_pbr.boom('not_in_room'); end if;

  /* v7.8.0: no time-based recharge; only a correct answer restores a charge. */
  if v_me.stand_left <= 0 then perform pba_pbr.boom('stand_empty'); end if;
  if v_me.stand_ready_at is not null and v_now < v_me.stand_ready_at then perform pba_pbr.boom('stand_cooldown'); end if;

  select scored_km into v_mykm from pba_pbr.runners where race_id = v_race_id and user_id = v_uid;
  if v_mykm is null then perform pba_pbr.boom('race_locked'); end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid and slow_until > v_now) then
    perform pba_pbr.boom('stand_slowed');
  end if;

  select * into v_target from pba_pbr.runners
   where race_id = v_race_id and user_id <> v_uid and status = 'racing'
     and scored_km > v_mykm and scored_km <= v_mykm + 25
   order by random() limit 1;
  if not found then perform pba_pbr.boom('no_target'); end if;

  update pba_pbr.seats
     set stand_left = stand_left - 1,
         stand_ready_at = v_now + interval '6 seconds'
   where id = v_me.id;
  update pba_pbr.runners set slow_until = v_now + interval '2.5 seconds' where id = v_target.id;

  if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null then
    begin
      perform realtime.send(
        payload => jsonb_build_object('target', v_target.user_id::text, 'at', v_now::text),
        event => 'stand',
        topic => 'pbr:' || v_room::text,
        private => true
      );
    exception when others then raise warning 'pbr stand broadcast skipped: %', sqlerrm;
    end;
  end if;
  return pba_pbr.read_state();
end;
$$;

-- Correct answer restores one Golden Spin AND one Stand Attack charge (max 3).
create or replace function pba_pbr.submit_answer_guarded(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security definer set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_before integer;
  v_after integer;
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
    select coalesce(correct_n, 0) into v_before from pba_pbr.runners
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
  end if;
  return v_res;
end;
$$;

-- The public wrapper already points at submit_answer_guarded; recreate it so
-- the new signature/body is picked up after paste.
create or replace function public.pba_pbr_submit(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.submit_answer_guarded(p_ord, p_choice, p_idem, p_arm); end; $$;

```


## 附錄：v7.8.1 SQL migration（需人手執行）

> 執行完 v7.8.0 後再執行呢份。

```sql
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

```


## 附錄：v7.9.0 SQL migration（需人手執行）

> 先執行 v7.6.0 → v7.8.0 → v7.8.1，再執行呢份。`sql/pbr_stand_answer_gate.sql` 已入 git。

```sql
-- v7.9.0: Stand Attack is armed first and fires on the next CORRECT answer.
-- Requires v7.6.0 + v7.8.0 + v7.8.1 to have been applied. Run once in Supabase.

alter table pba_pbr.runners add column if not exists stand_pending boolean not null default false;

-- state_json: expose stand_pending and the authoritative stand charge.
create or replace function pba_pbr.state_json(p_room uuid, p_uid uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_room pba_pbr.rooms%rowtype;
  v_race pba_pbr.races%rowtype;
  v_questions jsonb := '[]'::jsonb;
  v_seats jsonb;
  v_runners jsonb;
  v_bots jsonb := '[]'::jsonb;
  v_preview jsonb := '[]'::jsonb;
  v_humans integer := 0;
  v_you jsonb;
  v_now timestamptz := clock_timestamp();
begin
  select * into v_room from pba_pbr.rooms where id = p_room;
  if not found then
    perform pba_pbr.boom('not_found');
  end if;
  if not exists (select 1 from pba_pbr.seats where room_id = p_room and user_id = p_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;

  select * into v_race from pba_pbr.races
   where room_id = p_room
   order by created_at desc
   limit 1;

  if v_race.id is not null and v_race.status in ('countdown', 'racing', 'results') then
    select coalesce(jsonb_agg(jsonb_build_object(
      'ord', ord,
      'qid', qid,
      'prompt', prompt,
      'options', options
    ) order by ord), '[]'::jsonb)
    into v_questions
    from pba_pbr.snapshot_items
    where race_id = v_race.id;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', s.user_id,
    'seat_no', s.seat_no,
    'display_name', s.display_name,
    'avatar_url', s.avatar_url,
    'ready', s.ready,
    'self', s.user_id = p_uid,
    'host', s.user_id = v_room.host_id,
    'bot', false
  ) order by s.seat_no), '[]'::jsonb),
  count(*)
  into v_seats, v_humans
  from pba_pbr.seats s
  where s.room_id = p_room;

  if v_race.id is not null then
    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', r.user_id,
      'seat_no', r.seat_no,
      'display_name', s.display_name,
      'avatar_url', s.avatar_url,
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied,
      'self', r.user_id = p_uid,
      'bot', false,
      'last_seen_at', s.last_seen_at
    ) order by r.seat_no), '[]'::jsonb)
    into v_runners
    from pba_pbr.runners r
    left join pba_pbr.seats s on s.room_id = p_room and s.user_id = r.user_id
    where r.race_id = v_race.id;

    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', null,
      'seat_no', 6 + b.bot_no,
      'display_name', b.display_name,
      'avatar_url', null,
      'scored_km', 0,
      'distance_km', case
        when b.status <> 'racing' then coalesce(b.frozen_km, 0)
        else pba_pbr.bot_km(
          b.pace,
          b.phase,
          extract(epoch from (least(v_now, v_race.ends_at) - v_race.starts_at))
        )
      end,
      'combo', 0,
      'max_combo', 0,
      'correct_n', 0,
      'status', b.status,
      'place', b.place,
      'champion', b.champion,
      'tied', b.tied,
      'self', false,
      'bot', true,
      'pace', b.pace,
      'phase', b.phase,
      'scientist_id', b.scientist_id
    ) order by b.bot_no), '[]'::jsonb)
    into v_bots
    from pba_pbr.bots b
    where b.race_id = v_race.id;
    v_runners := coalesce(v_runners, '[]'::jsonb) || v_bots;

    select jsonb_build_object(
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'wrong_n', r.wrong_n,
      'golden_left', r.golden_left,
      'stand_left', coalesce((select s.stand_left from pba_pbr.seats s where s.room_id = v_room.id and s.user_id = v_uid), 0),
      'stand_pending', coalesce(r.stand_pending, false),
      'golden_armed', r.golden_armed,
      'next_ord', r.next_ord,
      'lock_until', r.lock_until,
      'served_at', r.served_at,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied
    )
    into v_you
    from pba_pbr.runners r
    where r.race_id = v_race.id and r.user_id = p_uid;
  end if;

  return jsonb_build_object(
    'ok', true,
    'seq', v_room.state_seq,
    'server_now', v_now,
    'room', jsonb_build_object(
      'id', v_room.id,
      'code', v_room.code,
      'route_id', v_room.route_id,
      'sids', coalesce(v_room.sids, '{}'::text[]),
      'status', v_room.status,
      'host_id', v_room.host_id,
      'cap', 6,
      'seat_count', jsonb_array_length(v_seats),
      'you_host', v_room.host_id = p_uid,
      'bot_fill', v_room.bot_fill,
      'human_count', v_humans,
      'computers', case
        when v_room.status = 'lobby' and v_room.bot_fill and v_humans < 6 then (
          select coalesce(jsonb_agg(jsonb_build_object(
            'bot', true,
            'bot_no', b.bot_no,
            'scientist_id', b.scientist_id,
            'display_name', b.display_name
          ) order by b.bot_no), '[]'::jsonb)
          from pba_pbr.pick_bots(v_room.route_id, 6 - v_humans) b
        )
        else '[]'::jsonb
      end,
      'results_expires_at', v_room.results_expires_at
    ),
    'seats', v_seats,
    'race', case when v_race.id is null then null else jsonb_build_object(
      'id', v_race.id,
      'status', v_race.status,
      'starts_at', v_race.starts_at,
      'ends_at', v_race.ends_at,
      'source_hash', v_race.source_hash,
      'snapshot_hash', v_race.snapshot_hash,
      'questions', v_questions,
      'you', v_you,
      'runners', v_runners
    ) end
  );
end;
$$;

-- Arm Stand Attack: spend one charge now; the server resolves the target
-- and slow effect later, only after a correct answer.
create or replace function pba_pbr.arm_stand()
returns jsonb
language plpgsql security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_me pba_pbr.seats%rowtype;
  v_mykm numeric;
  v_now timestamptz := clock_timestamp();
begin
  perform pba_pbr.enforce_rate('stand', 8, interval '1 minute');
  if v_room is null then perform pba_pbr.boom('not_in_room'); end if;
  select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
  if v_race_id is null then perform pba_pbr.boom('race_locked'); end if;
  select * into v_me from pba_pbr.seats where room_id = v_room and user_id = v_uid;
  if not found then perform pba_pbr.boom('not_in_room'); end if;
  if v_me.stand_left <= 0 then perform pba_pbr.boom('stand_empty'); end if;
  if v_me.stand_ready_at is not null and v_now < v_me.stand_ready_at then perform pba_pbr.boom('stand_cooldown'); end if;
  select scored_km into v_mykm from pba_pbr.runners where race_id = v_race_id and user_id = v_uid;
  if v_mykm is null then perform pba_pbr.boom('race_locked'); end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid and slow_until > v_now) then
    perform pba_pbr.boom('stand_slowed');
  end if;
  if not exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id <> v_uid and status = 'racing'
                and scored_km > v_mykm and scored_km <= v_mykm + 25) then
    perform pba_pbr.boom('no_target');
  end if;

  update pba_pbr.seats
     set stand_left = stand_left - 1, stand_ready_at = v_now + interval '6 seconds'
   where id = v_me.id;
  update pba_pbr.runners set stand_pending = true
   where race_id = v_race_id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function public.pba_pbr_arm_stand()
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.arm_stand(); end; $$;
revoke all on function public.pba_pbr_arm_stand() from public, anon;
grant execute on function public.pba_pbr_arm_stand() to authenticated;

-- Correct answer: fire the pending Stand Attack and recharge both skills.
-- Wrong answer: refund what was spent, clear pending, grant nothing.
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
  v_stand_pending boolean := false;
  v_mykm numeric;
  v_target pba_pbr.runners%rowtype;
  v_now timestamptz := clock_timestamp();
  v_res jsonb;
begin
  if v_room is not null then
    select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
    if v_race_id is not null and exists (
      select 1 from pba_pbr.runners
       where race_id = v_race_id and user_id = v_uid and slow_until > v_now
    ) then perform pba_pbr.boom('stand_slowed'); end if;
  end if;
  if v_race_id is not null then
    select coalesce(correct_n, 0), coalesce(golden_armed, false), coalesce(stand_pending, false)
      into v_before, v_armed, v_stand_pending from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
  end if;
  v_res := pba_pbr.submit_answer(p_ord, p_choice, p_idem, p_arm);
  if v_race_id is not null then
    select coalesce(correct_n, 0) into v_after from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
    if v_after > v_before then
      if v_stand_pending then
        select scored_km into v_mykm from pba_pbr.runners
         where race_id = v_race_id and user_id = v_uid;
        select * into v_target from pba_pbr.runners
         where race_id = v_race_id and user_id <> v_uid and status = 'racing'
           and scored_km > v_mykm and scored_km <= v_mykm + 25
         order by random() limit 1;
        if found then
          update pba_pbr.runners set slow_until = v_now + interval '2.5 seconds' where id = v_target.id;
          if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null then
            begin
              perform realtime.send(
                payload => jsonb_build_object('target', v_target.user_id::text, 'at', v_now::text),
                event => 'stand', topic => 'pbr:' || v_room::text, private => true
              );
            exception when others then raise warning 'pbr stand broadcast skipped: %', sqlerrm;
            end;
          end if;
        end if;
      end if;
      update pba_pbr.runners
         set stand_pending = false, golden_left = least(3, golden_left + 1)
       where race_id = v_race_id and user_id = v_uid;
      update pba_pbr.seats
         set stand_left = least(3, stand_left + 1), stand_recharge_at = null
       where room_id = v_room and user_id = v_uid;
      return pba_pbr.publish(v_room, v_uid);
    end if;
    if v_armed or coalesce(p_arm, false) then
      update pba_pbr.runners
         set golden_left = least(3, golden_left + 1)
       where race_id = v_race_id and user_id = v_uid;
    end if;
    if v_stand_pending then
      update pba_pbr.runners set stand_pending = false
       where race_id = v_race_id and user_id = v_uid;
      update pba_pbr.seats set stand_left = least(3, stand_left + 1)
       where room_id = v_room and user_id = v_uid;
    end if;
    return pba_pbr.publish(v_room, v_uid);
  end if;
  return v_res;
end;
$$;

create or replace function public.pba_pbr_submit(p_ord integer, p_choice integer, p_idem uuid, p_arm boolean)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.submit_answer_guarded(p_ord, p_choice, p_idem, p_arm); end; $$;

```

## 附錄：v7.11.0 SQL migration（需人手執行）

> 先執行 v7.6.0 → v7.8.0 → v7.8.1 → v7.9.0，再執行呢份。檔案：`sql/pbr_topic_rooms.sql`。

```sql
-- v7.11.0: online rooms can be created by scientist topic (2-10 topics).
-- Run once in Supabase Dashboard SQL Editor. Additive only; existing rooms untouched.
-- Requires v7.6.0 + v7.8.0 + v7.8.1 + v7.9.0 to have been applied.

alter table pba_pbr.rooms add column if not exists topics text[];

-- New room creation path: host picks 2-10 topics; sids is the unique scientist
-- list derived from those topics, topics drives the uploaded question bank.
create or replace function pba_pbr.create_topic_room(p_route text, p_sids text[], p_topics text[])
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
begin
  if p_sids is null or cardinality(p_sids) < 1 or cardinality(p_sids) > 10
     or exists (select 1 from unnest(p_sids) s where s is null or s !~ '^[A-Za-z0-9]+$')
     or (select count(distinct s) from unnest(p_sids) s) <> cardinality(p_sids) then
    perform pba_pbr.boom('bad_sids');
  end if;
  if p_topics is null or cardinality(p_topics) < 2 or cardinality(p_topics) > 10
     or exists (select 1 from unnest(p_topics) t where t is null or t !~ '^[A-Za-z0-9]+-[0-9]+$')
     or (select count(distinct t) from unnest(p_topics) t) <> cardinality(p_topics) then
    perform pba_pbr.boom('bad_topics');
  end if;
  if exists (
    select 1 from unnest(p_topics) t
     where split_part(t, '-', 1) not in (select unnest(p_sids))
  ) or exists (
    select 1 from unnest(p_sids) s
     where not exists (
       select 1 from unnest(p_topics) t where split_part(t, '-', 1) = s
     )
  ) then
    perform pba_pbr.boom('bad_topics');
  end if;
  perform pba_pbr.create_room(p_route);
  select id into v_room from pba_pbr.rooms
   where host_id = v_uid and status = 'lobby'
   order by created_at desc limit 1;
  update pba_pbr.rooms set sids = p_sids, topics = p_topics where id = v_room;
  return pba_pbr.state_json(v_room, v_uid);
end;
$$;

create or replace function public.pba_pbr_create_topic_room(p_route text, p_sids text[], p_topics text[])
returns jsonb language plpgsql security invoker set search_path = pg_catalog, public, pg_temp
as $$ begin return pba_pbr.create_topic_room(p_route, p_sids, p_topics); end; $$;
revoke all on function public.pba_pbr_create_topic_room(text, text[], text[]) from public, anon;
grant execute on function public.pba_pbr_create_topic_room(text, text[], text[]) to authenticated;

-- state_json: expose room.topics so every client reconstructs the same bank.
create or replace function pba_pbr.state_json(p_room uuid, p_uid uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_room pba_pbr.rooms%rowtype;
  v_race pba_pbr.races%rowtype;
  v_questions jsonb := '[]'::jsonb;
  v_seats jsonb;
  v_runners jsonb;
  v_bots jsonb := '[]'::jsonb;
  v_preview jsonb := '[]'::jsonb;
  v_humans integer := 0;
  v_you jsonb;
  v_now timestamptz := clock_timestamp();
begin
  select * into v_room from pba_pbr.rooms where id = p_room;
  if not found then
    perform pba_pbr.boom('not_found');
  end if;
  if not exists (select 1 from pba_pbr.seats where room_id = p_room and user_id = p_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;

  select * into v_race from pba_pbr.races
   where room_id = p_room
   order by created_at desc
   limit 1;

  if v_race.id is not null and v_race.status in ('countdown', 'racing', 'results') then
    select coalesce(jsonb_agg(jsonb_build_object(
      'ord', ord,
      'qid', qid,
      'prompt', prompt,
      'options', options
    ) order by ord), '[]'::jsonb)
    into v_questions
    from pba_pbr.snapshot_items
    where race_id = v_race.id;
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', s.user_id,
    'seat_no', s.seat_no,
    'display_name', s.display_name,
    'avatar_url', s.avatar_url,
    'ready', s.ready,
    'self', s.user_id = p_uid,
    'host', s.user_id = v_room.host_id,
    'bot', false
  ) order by s.seat_no), '[]'::jsonb),
  count(*)
  into v_seats, v_humans
  from pba_pbr.seats s
  where s.room_id = p_room;

  if v_race.id is not null then
    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', r.user_id,
      'seat_no', r.seat_no,
      'display_name', s.display_name,
      'avatar_url', s.avatar_url,
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied,
      'self', r.user_id = p_uid,
      'bot', false,
      'last_seen_at', s.last_seen_at
    ) order by r.seat_no), '[]'::jsonb)
    into v_runners
    from pba_pbr.runners r
    left join pba_pbr.seats s on s.room_id = p_room and s.user_id = r.user_id
    where r.race_id = v_race.id;

    select coalesce(jsonb_agg(jsonb_build_object(
      'user_id', null,
      'seat_no', 6 + b.bot_no,
      'display_name', b.display_name,
      'avatar_url', null,
      'scored_km', 0,
      'distance_km', case
        when b.status <> 'racing' then coalesce(b.frozen_km, 0)
        else pba_pbr.bot_km(
          b.pace,
          b.phase,
          extract(epoch from (least(v_now, v_race.ends_at) - v_race.starts_at))
        )
      end,
      'combo', 0,
      'max_combo', 0,
      'correct_n', 0,
      'status', b.status,
      'place', b.place,
      'champion', b.champion,
      'tied', b.tied,
      'self', false,
      'bot', true,
      'pace', b.pace,
      'phase', b.phase,
      'scientist_id', b.scientist_id
    ) order by b.bot_no), '[]'::jsonb)
    into v_bots
    from pba_pbr.bots b
    where b.race_id = v_race.id;
    v_runners := coalesce(v_runners, '[]'::jsonb) || v_bots;

    select jsonb_build_object(
      'scored_km', r.scored_km,
      'distance_km', pba_pbr.official_km(r.scored_km, r.frozen_km, v_race.starts_at, v_race.ends_at, v_now),
      'combo', r.combo,
      'max_combo', r.max_combo,
      'correct_n', r.correct_n,
      'wrong_n', r.wrong_n,
      'golden_left', r.golden_left,
      'stand_left', coalesce((select s.stand_left from pba_pbr.seats s where s.room_id = v_room.id and s.user_id = v_uid), 0),
      'stand_pending', coalesce(r.stand_pending, false),
      'golden_armed', r.golden_armed,
      'next_ord', r.next_ord,
      'lock_until', r.lock_until,
      'served_at', r.served_at,
      'status', r.status,
      'place', r.place,
      'champion', r.champion,
      'tied', r.tied
    )
    into v_you
    from pba_pbr.runners r
    where r.race_id = v_race.id and r.user_id = p_uid;
  end if;

  return jsonb_build_object(
    'ok', true,
    'seq', v_room.state_seq,
    'server_now', v_now,
    'room', jsonb_build_object(
      'id', v_room.id,
      'code', v_room.code,
      'route_id', v_room.route_id,
      'sids', coalesce(v_room.sids, '{}'::text[]),
      'topics', coalesce(v_room.topics, '{}'::text[]),
      'status', v_room.status,
      'host_id', v_room.host_id,
      'cap', 6,
      'seat_count', jsonb_array_length(v_seats),
      'you_host', v_room.host_id = p_uid,
      'bot_fill', v_room.bot_fill,
      'human_count', v_humans,
      'computers', case
        when v_room.status = 'lobby' and v_room.bot_fill and v_humans < 6 then (
          select coalesce(jsonb_agg(jsonb_build_object(
            'bot', true,
            'bot_no', b.bot_no,
            'scientist_id', b.scientist_id,
            'display_name', b.display_name
          ) order by b.bot_no), '[]'::jsonb)
          from pba_pbr.pick_bots(v_room.route_id, 6 - v_humans) b
        )
        else '[]'::jsonb
      end,
      'results_expires_at', v_room.results_expires_at
    ),
    'seats', v_seats,
    'race', case when v_race.id is null then null else jsonb_build_object(
      'id', v_race.id,
      'status', v_race.status,
      'starts_at', v_race.starts_at,
      'ends_at', v_race.ends_at,
      'source_hash', v_race.source_hash,
      'snapshot_hash', v_race.snapshot_hash,
      'questions', v_questions,
      'you', v_you,
      'runners', v_runners
    ) end
  );
end;
$$;
```

## 附錄：v7.12.0 SQL migration（需人手執行）

> 先執行 v7.6.0 → v7.8.0 → v7.8.1 → v7.9.0 → v7.11.0，再執行呢份。檔案：`sql/pbr_cooldown_skills.sql`。
> 完成後技能冇次數，只有 server 權威的冷卻時間；`golden_left`／`stand_left` 欄位保留但前端唔再使用。

```sql
-- v7.12.0: Ball Run skills are cooldown-only (no charge counters), and the
-- Stand Attack broadcast carries the attacker so every client draws the
-- purple arrow from the caster to the target.
-- Run once in Supabase Dashboard SQL Editor.
-- Requires v7.6.0 -> v7.8.0 -> v7.8.1 -> v7.9.0 -> v7.11.0 to be applied.

alter table pba_pbr.runners add column if not exists golden_ready_at timestamptz;
alter table pba_pbr.runners add column if not exists stand_ready_at timestamptz;

create or replace function pba_pbr.arm_golden()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid;
  v_race pba_pbr.races%rowtype;
  v_run pba_pbr.runners%rowtype;
  v_now timestamptz := clock_timestamp();
begin
  perform pba_pbr.enforce_rate('arm', 10, interval '1 minute');
  v_room := pba_pbr.current_room(v_uid);
  if v_room is null then
    perform pba_pbr.boom('not_in_room');
  end if;
  select id into v_room from pba_pbr.rooms where id = v_room for update;
  perform pba_pbr.tick(v_room, v_uid);
  select * into v_race from pba_pbr.races
   where room_id = v_room and status = 'racing'
   order by created_at desc limit 1;
  if not found then
    perform pba_pbr.boom('not_racing');
  end if;
  select * into v_run from pba_pbr.runners
   where race_id = v_race.id and user_id = v_uid
   for update;
  if v_run.status <> 'racing' then
    perform pba_pbr.boom('not_racing');
  end if;
  if v_run.lock_until is not null and v_now < v_run.lock_until then
    perform pba_pbr.boom('stumble');
  end if;
  if v_run.golden_armed then
    return pba_pbr.state_json(v_room, v_uid);
  end if;
  if v_run.golden_ready_at is not null and v_now < v_run.golden_ready_at then
    perform pba_pbr.boom('golden_cooldown');
  end if;
  update pba_pbr.runners
     set golden_armed = true
   where race_id = v_race.id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

create or replace function pba_pbr.arm_stand()
returns jsonb
language plpgsql security definer
set search_path = pg_catalog, pba_pbr, public, pg_temp
as $$
declare
  v_uid uuid := pba_pbr.require_user();
  v_room uuid := pba_pbr.current_room(v_uid);
  v_race_id uuid;
  v_now timestamptz := clock_timestamp();
  v_mykm numeric;
begin
  perform pba_pbr.enforce_rate('stand', 8, interval '1 minute');
  if v_room is null then perform pba_pbr.boom('not_in_room'); end if;
  select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
  if v_race_id is null then perform pba_pbr.boom('race_locked'); end if;
  if not exists (select 1 from pba_pbr.seats where room_id = v_room and user_id = v_uid) then
    perform pba_pbr.boom('not_in_room');
  end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid
                and (coalesce(stand_pending, false)
                     or (stand_ready_at is not null and v_now < stand_ready_at))) then
    perform pba_pbr.boom('stand_cooldown');
  end if;
  select scored_km into v_mykm from pba_pbr.runners where race_id = v_race_id and user_id = v_uid;
  if v_mykm is null then perform pba_pbr.boom('race_locked'); end if;
  if exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id = v_uid and slow_until > v_now) then
    perform pba_pbr.boom('stand_slowed');
  end if;
  if not exists (select 1 from pba_pbr.runners
              where race_id = v_race_id and user_id <> v_uid and status = 'racing'
                and scored_km > v_mykm and scored_km <= v_mykm + 25) then
    perform pba_pbr.boom('no_target');
  end if;
  update pba_pbr.runners set stand_pending = true
   where race_id = v_race_id and user_id = v_uid;
  return pba_pbr.publish(v_room, v_uid);
end;
$$;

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
  v_stand_pending boolean := false;
  v_mykm numeric;
  v_target pba_pbr.runners%rowtype;
  v_now timestamptz := clock_timestamp();
  v_res jsonb;
begin
  if v_room is not null then
    select id into v_race_id from pba_pbr.races where room_id = v_room and status = 'racing';
    if v_race_id is not null and exists (
      select 1 from pba_pbr.runners
       where race_id = v_race_id and user_id = v_uid and slow_until > v_now
    ) then perform pba_pbr.boom('stand_slowed'); end if;
  end if;
  if v_race_id is not null then
    select coalesce(correct_n, 0), coalesce(golden_armed, false), coalesce(stand_pending, false)
      into v_before, v_armed, v_stand_pending from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
  end if;
  v_res := pba_pbr.submit_answer(p_ord, p_choice, p_idem, p_arm);
  if v_race_id is not null then
    select coalesce(correct_n, 0) into v_after from pba_pbr.runners
     where race_id = v_race_id and user_id = v_uid;
    if v_after > v_before then
      if v_stand_pending then
        select scored_km into v_mykm from pba_pbr.runners
         where race_id = v_race_id and user_id = v_uid;
        select * into v_target from pba_pbr.runners
         where race_id = v_race_id and user_id <> v_uid and status = 'racing'
           and scored_km > v_mykm and scored_km <= v_mykm + 25
         order by random() limit 1;
        if found then
          update pba_pbr.runners set slow_until = v_now + interval '2.5 seconds' where id = v_target.id;
          if to_regprocedure('realtime.send(jsonb,text,text,boolean)') is not null then
            begin
              perform realtime.send(
                payload => jsonb_build_object(
                  'attacker', v_uid::text,
                  'target', v_target.user_id::text,
                  'at', v_now::text
                ),
                event => 'stand', topic => 'pbr:' || v_room::text, private => true
              );
            exception when others then raise warning 'pbr stand broadcast skipped: %', sqlerrm;
            end;
          end if;
        end if;
      end if;
      update pba_pbr.runners
         set stand_pending = false,
             stand_ready_at = case when v_stand_pending then v_now + interval '6 seconds' else stand_ready_at end,
             golden_ready_at = case when v_armed then v_now + interval '3 seconds' else golden_ready_at end
       where race_id = v_race_id and user_id = v_uid;
      return pba_pbr.publish(v_room, v_uid);
    end if;
    update pba_pbr.runners
       set stand_pending = false,
           stand_ready_at = case when v_stand_pending then v_now + interval '6 seconds' else stand_ready_at end,
           golden_ready_at = case when v_armed then v_now + interval '5 seconds' else golden_ready_at end
     where race_id = v_race_id and user_id = v_uid;
    return pba_pbr.publish(v_room, v_uid);
  end if;
  return v_res;
end;
$$;

-- state_json: add golden_ready_at / stand_ready_at to state.race.you.
-- Full definition: sql/pbr_cooldown_skills.sql (based on v7.11.0 rooms.topics version).
```

## 附錄：v7.13.0 聯機 180 秒／130 KM（人手 SQL，正式庫已於 2026-11-25 套用；**分數公式已被 v7.19.0 取代，見下節**）

> 正式庫在跑這份之前仍是 120 秒／60 KM／巡航 0.05。沒有比賽進行時才貼上。先跑 SQL，再發佈 `pbr-logic.js?v=7` 與 `pbr-online.js?v=20`。不要為了 v7.12.0 的 `v_uid` 錯字重跑 `sql/pbr_cooldown_skills.sql`；正式庫已是 `p_uid`，記錄在 `sql/pbr_state_json_stand_left_p_uid.sql`。
>
> 完整腳本（已入 git）：`sql/pbr_online_180s_130km.sql`。它整段替換目前正式庫上的 `official_km`、`score_answer`、`bot_km`、`bot_pace`、`bot_finish_seconds`、電腦補位版 `start_race`、電腦補位版 `tick`，以及 `submit_answer` 的衝線判斷。`state_json` 不用改，它呼叫 `official_km` 同 `bot_km`。歷史檔 `sql/pbr_setup.sql`、`sql/pbr_bot_fill_upgrade.sql`、`sql/pbr_bot_fill_rollback.sql`、`sql/pbr_score_tighten.sql` 頂部已加警告，重跑會把舊規則寫回去。

對照（單人 `js/app.js` 常數未改）：

| 項目 | 值 |
|---|---|
| 時長 | 180 秒（`ends_at = starts_at + 180 seconds`） |
| 終點 | 130 KM。先被伺服器確認到達的人是冠軍，`frozen_km = 130`。時鐘繼續到其餘人完結或 180 秒。DNF 不能當冠軍。成績只留在房。 |
| 巡航 | 0.56 km/s（`official_km` 同客戶端 `DRIFT`）。未凍結的距離封頂 130。 |
| 不答題 | 0.56 × 180 = **100.8 KM**（到不了終點）。餘下 **29.2 KM** 靠答題。 |
| 答對 | `2.5 + least(greatest(combo - 1, 0) * 0.3, 1.5) + (elapsed <= 4 ? 0.5 : 0) + (golden ? 6.5 : 0)` |
| 例子 | 普通 2.5；快答 3.0；滿連打加快答 4.5；再加黃金 11.0。十二次普通答對是 30 KM，剛好在鐘響前衝線。一次最高分是 11 KM，唔會幾題就衝完。 |
| 分數從哪裡來 | 2.5 = 單人即時 1 KM + 普通爆發 2.2 秒×2.2 相對巡航約 1.5 KM。黃金 6.5 = 單人黃金 +4 +（黃金爆發 3.6 秒×3.0 約 4.0 KM − 普通爆發 1.5 KM）。快答改為對齊單人的 4 秒 +0.5；舊聯機是 6 秒 +1，當時巡航只有 0.05，爆發未計入分數。 |
| 電腦 | 舊 pace × 13/9，即 `(130/180) / (60/120)`。1 號電腦約 0.734 km/s，大約 177 秒到 130 KM。5 號約 0.560 km/s，接近不答題的人。`bot_km` 封頂 130，完賽搜尋 0–180 秒。 |
| 衝線 | `tick` 在 `scored_km < 130` 且官方距離已到 130 時，用 `starts_at + (130 - scored_km) / 0.56` 倒填時間。`submit_answer` 在答題當下若 `official_km >= 130` 就完賽。舊的 `scored_km >= 60` 會在答題分只有 60 時完賽，官方距離仍未到 130，已刪。 |

```sql
-- Canonical file: sql/pbr_online_180s_130km.sql
-- score_answer body:
select numeric '2.5'
  + least(greatest(p_combo - 1, 0) * numeric '0.3', numeric '1.5')
  + case when p_elapsed <= numeric '4' then numeric '0.5' else 0 end
  + case when p_golden then numeric '6.5' else 0 end;
```



## 附錄：v7.27.0 聯機累計榜＋成就（人手 SQL，**已於 2026-11-29 在正式庫執行，不要重跑**）

> 完整腳本：`sql/pbr_results_achv.sql`（DEPLOY 步驟 23）。已於 2026-11-29 在正式庫套用。不要重跑步驟 1–22。基線仍是 180 秒／130 KM／巡航 0.56。

| 項目 | 內容 |
|------|------|
| 導出 | `finalize_open_race` → `apply_ranking` → `export_public_run_results`：每位 `pba_pbr.runners` 真人一列 `public.results`（RUN／zone 0／score＝四捨五入 KM／total＝答題數／rank＝名次文字）。 |
| 冪等 | `pba_pbr.public_run_exports(race_id,user_id)`；已 `results` 的場次再 finalize 仍會補導出。 |
| 身份 | 交易 GUC `pba.allow_run_export=on` 時 `pba_identity_guard` 不把 `user_id` 改成 JWT，仍要求 email `@lstyoungkhl.edu.hk`。 |
| 棄權 | 名次沿用 `apply_ranking`（距離＋完賽序）；客戶端 toast 與單人同一套 `run_*` 成就。 |
| 不做 | 電腦、課程解鎖、XP、`question_attempts`。 |
| 凍結 KM | finalize 改呼叫帶 surface／contact／wind 的 `human_official_km`。 |
| 前端 | `applyOnlineRunFinish`；`app.js?v=117`、`pbr-online.js?v=36`。 |

## 附錄：v7.26.0 聯機駕駛對齊單人（人手 SQL，**已於 2026-11-29 在正式庫執行，不要重跑**）

> 完整腳本：`sql/pbr_drive_align.sql`（DEPLOY 步驟 22）。已於 2026-11-29 在正式庫套用。不要重跑步驟 1–21。基線仍是 180 秒／130 KM／巡航 0.56。

| 項目 | 內容 |
|------|------|
| 新欄 | `runners.surface_mult`／`contact_until`／`contact_mult`；`races.wind_angle`／`wind_until`。 |
| 風 | 賽事共用；`tick` 每 18s 換向；`race_wind_mult = 1 − 0.1·cos(angle)`（對齊單人直線近似）。 |
| 軟沙 | `surface_from_lat`：\|lat\|≤12 → 1；≤19 → 過渡至 0.91；以外 0.78。由 `pba_pbr_drive_sync` 寫入。 |
| 碰撞 | `p_hit='prop'` → contact ×0.55／800ms；`bump` → ×0.9／300ms（唔蓋過更強 contact）。 |
| Cruise | `cruise_rate`／`accrue_cruise`／`human_official_km`／`finish_cross_at` 加 trailing 可選參數（舊 呼叫仍可用 default）。 |
| RPC | `public.pba_pbr_drive_sync(p_lat, p_hit)` — `authenticated` only；速率約 30/min。 |
| 馬蹄弧 | `claim_pickup`：同一 group 兩 pad 都 claim 後 `scored_km + 1`（對齊單人 ARC +1）。 |
| 前端 | 聯機 `flushDriveSync`、風向 HUD、撞車 toast；簡報寫明駕駛與單人相同。Fill-bots 暫仍用 pace 公式（無風／軟沙）。 |

## 附錄：v7.19.0 聯機官方運動／技能對齊（人手 SQL，**已於 2026-11-26 在正式庫執行，不要重跑**）

> 完整腳本：`sql/pbr_skill_align.sql`（DEPLOY 步驟 21）。已於 2026-11-26 在正式庫套用。不要重跑步驟 1–21。基線仍是 180 秒／130 KM／巡航 0.56。

| 項目 | 內容 |
|------|------|
| 即時分 `score_answer` | `1.0 + least(greatest(combo-1,0)*0.3, 1.5) + (elapsed<=4 ? 0.5 : 0) + (golden ? 4.0 : 0)`。例子：普通慢答 1.0；快答 1.5；慢答黃金 5.0；滿連打+快答+黃金 7.0。 |
| Live burst | 黃金答對 → `burst_mult=3.0`／`burst_until=+3.6s`；非黃金答對 → `2.2`／`2.2s`。 |
| 分段累積 | `scored_km` 只記即時獎；`motion_km`+`motion_at` 累積巡航；`official = min(130, scored + accrue)`。改視窗前先 accrue。 |
| 替身 | 官方巡航 ×0.55／2.5s；目標含 fill-bots；距離用官方 KM；真人 `UPDATE ... WHERE race_id AND user_id`。 |
| Pickup | `pba_pbr_claim_pickup`；表 `pickup_claims(race_id,user_id,boost_index)`；×1.6／3s；不可重疊 window；同 pad 同人一場一次。 |
| 舊 v7.13 分數 | 2.5／6.5 烘焙爆發已不再使用；正式庫已切換至上列即時分與 live 視窗。 |


## 附錄：v7.15.2 離開完賽＋卡住紀錄清理（人手 SQL，已於 2026-11-25 在正式庫執行；不要重跑）

> 完整腳本：先 `sql/pbr_cleanup_stuck_races.sql`，再 `sql/pbr_leave_finish_race.sql`。然後才跑下面的 v7.15.0 nearest／shuffle。需要 v7.13.0 的 180 秒／130 KM 已經套用。不要重跑 setup、bot fill、score tighten、整份 cooldown 或 180 秒檔。不要把這兩份同 nearest／shuffle 混成一檔。

`sql/pbr_cleanup_stuck_races.sql` 是可重複的資料清理：只處理房間已關、已過 `ends_at`、或已無真人座位，但仍是 `countdown`／`racing` 的比賽（`finalize_open_race` → `results`、寫 `finished_at`、`apply_ranking` upsert，不刪 `results`），並刪已關房的座位以及最新一場已是 dnf／quit 的座位。進行中（房間仍開、未過時、仍有真人座位）的比賽不動。

`sql/pbr_leave_finish_race.sql` 新增同一份 `pba_pbr.finalize_open_race`，並替換現行（180 秒檔）的 `tick`、setup 裡的 `leave_room` 和 `sweep_limited`。最後一個真人座位離開時先完賽再關房；房主若不是最後一個離開，只交房主、比賽繼續。`tick` 在房間已關時仍會收尾。30 秒斷線寬限後刪 dnf 座位；`already_in_room` 本身不變。賽程仍是 180 秒／130 KM／巡航 0.56。

## 附錄：v7.15.0 替身最近目標＋每人題序（人手 SQL，已於 2026-11-25 在正式庫執行；不要重跑）

> 完整腳本：`sql/pbr_stand_nearest.sql`，然後 `sql/pbr_per_player_shuffle.sql`。先跑完上面的 v7.15.2 清理與 leave／tick 修復，再在無人正在倒數或比賽時，以 postgres 在 SQL Editor 各跑一次。卡住而仍是 `racing` 的列會令 shuffle 拒絕。需要 v7.12.0 冷卻同 v7.13.0 的 180 秒／130 KM 已經套用。不要重跑 `sql/pbr_setup.sql`、`sql/pbr_bot_fill_upgrade.sql`、`sql/pbr_bot_fill_rollback.sql`、`sql/pbr_score_tighten.sql`、整份 `sql/pbr_cooldown_skills.sql` 或 `sql/pbr_online_180s_130km.sql`。
>
> 兩份檔替換的函數簽名不變，`CREATE OR REPLACE` 會保留原有 grant。真人座位仍然 1–6。

`sql/pbr_stand_nearest.sql` 只替換 `pba_pbr.arm_stand()` 同 `pba_pbr.submit_answer_guarded(integer, integer, uuid, boolean)`。目標由「前方 25 KM」改為距離 25 KM 以內最近的其他真人：

```sql
-- arm_stand existence check, and the same predicate in submit_answer_guarded:
where race_id = v_race_id
  and user_id is not null
  and user_id <> v_uid
  and status = 'racing'
  and abs(scored_km - v_mykm) <= 25
-- guarded pick, replacing order by random():
order by abs(scored_km - v_mykm) asc, seat_no asc, user_id asc
limit 1;
```

`boom('no_target')` 代碼不變。客戶端文案改為「沒有可攻擊的對手。」減速仍是 `slow_until = now + interval '2.5 seconds'`。廣播仍是 `attacker`、`target`、`event = 'stand'`。答對黃金冷卻 3 秒、替身 6 秒；答錯黃金 5 秒、替身 6 秒。電腦不在 `runners`，不是目標。

`sql/pbr_per_player_shuffle.sql` 在有人處於 `countdown` 或 `racing` 時會 `raise` 並不改資料。通過後：

- `snapshot_items` 加 `user_id uuid not null`。主鍵由 `(race_id, ord)` 改為 `(race_id, user_id, ord)`。`user_id` 為空的舊共用牌組（已結束賽事）會刪掉，成績頁不讀題目。
- `shuffle_snapshot(uuid, jsonb)`：先刪該場舊列，再為每個 `runners.user_id` 各洗一次題序同選項。沒有 runner 時 `boom('bad_phase')`。雜湊含公開欄位同 `user_id`，不含 `answer_idx`。
- `start_race()`：沿用 v7.13.0 本體（`ends_at = starts_at + interval '180 seconds'`、就緒門檻、題庫一致、`lock_bots`）。先插入 runners 同 `lock_bots`，再呼叫 `shuffle_snapshot`。
- `submit_answer(...)`：`count(*)` 同 `answer_idx` 都加 `user_id = v_uid`，`ord = p_ord % v_count`。完賽仍是 `official_km >= numeric '130'`。`score_answer`、連打、黃金、冪等、答錯鎖 2 秒不變。
- `state_json(uuid, uuid)`：`race.questions` 只回傳呼叫者的公開列表（`qid`、`prompt`、`options`、`ord`），仍然沒有 `answer_idx`。`stand_left` 子查詢保持 `s.user_id = p_uid`。課題、電腦、冷卻、黃金／替身 ready 欄位保留。

```sql
-- Canonical files: sql/pbr_stand_nearest.sql , sql/pbr_per_player_shuffle.sql
-- questions filter inside state_json:
where race_id = v_race.id
  and user_id = p_uid;
-- submit_answer finish check is unchanged:
if v_official >= numeric '130' then
```

## 附錄：v7.18.0 Phase 1 聯機場次存檔（人手 SQL，已於 2026-11-26 在正式庫執行）

Canonical file: `sql/pbr_race_archive.sql`（可重複）。在 `sql/pbr_cap20.sql` 之後貼一次。不要重跑 setup、bot fill、score tighten、180 秒檔、cleanup／leave／nearest／shuffle、read_state、cap20。不改 Realtime “Allow public access”，不 expose schema `pba_pbr`。

- 新表（對 live `rooms`／`races` **無** FK／ON DELETE CASCADE）：`pba_pbr.archive_races`（`source_race_id` unique）、`archive_roster`、`archive_submissions`、`archive_snapshot_items`、`race_nicknames`。
- `pba_pbr.archive_finished_race(uuid)`：冪等 upsert；從 `pba_pbr.results` + seats／nicknames 抄真人名單；有資料時順便抄 submissions／snapshot_items（供 Phase 2；本階段無逐題 UI）。
- `finalize_open_race`（以 leave_finish 現行本體為底）完賽後呼叫 archive；`leave_room`／`tick` 刪座位前 `remember_runner_name`。
- 公開 RPC：`public.pba_pbr_teacher_races()`、`public.pba_pbr_teacher_race_roster(uuid)` — 內部 `pba_is_teacher()`；只 grant `authenticated`；回傳暱稱，無 email／user_id。
- 聯機仍不寫 `public.results`／`pba_leaderboard_run`；無短 TTL。

## 附錄：v7.17.0 真人上限 20（人手 SQL，已於 2026-11-26 在正式庫執行）

Canonical file: `sql/pbr_cap20.sql`（可重複）。不要重跑 setup、bot fill、score tighten、180 秒檔、cleanup／leave／nearest／shuffle、read_state 修復。不改 Realtime “Allow public access”，不 expose schema `pba_pbr`。

- `rooms.cap` 預設與 check 改為 20；既有房 `UPDATE` 到 20。
- `seats.seat_no`／`runners.seat_no` check 改為 1–20。
- `join_room` 空位：`generate_series(1, 20)`。
- `lock_bots`：補位目標仍是 6（`v_humans >= 6` 不加電腦；`v_need := 6 - v_humans`）。
- `state_json`：`room.cap` 用 `coalesce(v_room.cap, 20)`；大廳 `computers` 仍只在 `bot_fill and v_humans < 6` 時預覽 `6 - v_humans` 台；比賽中 bot 虛擬座位仍是 `6 + bot_no`。

```sql
-- join empty-seat allocation
from generate_series(1, 20) as s(n)
-- lobby bot preview (fill target stays 6)
when v_room.status = 'lobby' and v_room.bot_fill and v_humans < 6 then (
  ... pick_bots(v_room.route_id, 6 - v_humans) ...
)
```
