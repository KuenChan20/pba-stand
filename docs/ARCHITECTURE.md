# Physics Bizarre Adventure — Platform Architecture 平台架構

> **文件分工（2026-12-11 起）：** 本文件係 PBA「而家係點」嘅**唯一詳細說明**：檔案放喺邊、資料點樣流動、現行玩法規則（§22）、現行部署（Deployment Pipeline、§2），都以本文件為準。Agent 開工先睇根目錄 [`AGENTS.md`](../AGENTS.md)；改完通常只需要對齊 `AGENTS.md` 同本文件。`docs/GAME_DESIGN.txt`、`docs/DEPLOY.md`、`docs/RACE3D.md` 留俾老師自己睇，同本文件唔一致時以本文件為準。版本歷史喺 [`sql/archive/`](../sql/archive/)，唔係現行說明。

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
  │ index.html   │◄──►│ public.results │    │ (855 題)         │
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
│  syncAccountSave(uid): per-account browser keys +   │
│  merge user_profiles.save_data & results backfill   │
│  → unified save; home / map / dex / Records all     │
│  read save. persist() uploads save_data (debounced).│
│  Logout → guest keys (pba_save_v2).                 │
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
│    ├─ persist() → browser save (+ save_data if login)│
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
│  │  save_data │  │            │  │ per-account   │  │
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
| Styling | **Vanilla CSS** (~174 KB `css/style.css`, plus `css/hamon.css`) | Responsive, dark JoJo theme |
| Fonts | **Noto Serif TC** (local woff2) | Chinese/English typography |
| Images | **WebP** (42 files, ~11 MB) | Scientist portraits (30), backgrounds (5), skill icons (7). Subdirs: scientists/ backgrounds/ skills/; `scientists/thumb/` = 960px thumbnails (v6.10, `tools/make_thumbs.sh`); `skills/thumb/` = 480px (v6.11, same script); `backgrounds/element/` = skill-select bg (v6.11); `backgrounds/small/` (640px) + `backgrounds/large/` (1280px) (v6.10, `tools/make_bg_small.sh`) 新圖另有 `img/scientists/card-h/` 橫向科學家卡（縮圖在 `card-h/thumb/`）、`img/scientists/battle-v/` 戰鬥用 9:16 直圖，以及 `img/groups/` 領域群像。舊科學家圖仍在 `img/scientists/`。 |
| Audio | **MP3** (25 files, ~35 MB) | SFX stay in both deploys (~1.2 MB). BGM (6 tracks, plus `bgm_hamon.mp3` for 波紋對決, ~37 MB) lives only on Cloudflare Pages; both sites play `https://pba-stand.pages.dev/audio/bgm/…`. |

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
  • Game progress saves (browser localStorage/sessionStorage; logged-in mirror → user_profiles.save_data)
  • Question bank editing (Google Sheet, teacher directly edits)

Content that NEVER touches Vercel / GitHub（仍上 Pages）:
  • `audio/bgm/` (~37 MB, 6 tracks + `bgm_hamon.mp3`) — local files + Direct Upload only. Vercel Hobby static upload cap is 100 MB.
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
Game progress is stored in the browser (localStorage + sessionStorage). Logged-in students also mirror progress to Supabase `user_profiles.save_data`, merged with `results` backfill on login (§12).

PBA 是一個部署在 Cloudflare Pages（主站）與 Vercel（備援鏡像）上的靜態單頁物理問答遊戲。認證、成績存儲與暱稱管理由 **Supabase** 處理，試題庫來自公開可讀的 **Google Sheet**。遊戲進度以瀏覽器為主（localStorage + sessionStorage）；登入後另寫入 `user_profiles.save_data`，登入時與 `results` 一併合併回填（§12）。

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

**上線後驗收（現行）：** 兩站（pages.dev、vercel.app）都試學校帳號登入、打一場冒險對戰並確認成績寫入、排行榜、BGM；開一場單人 Ball Run 3D（`?race3d=0` 應回到 2D）；首頁「波紋對決」打一場，**Safari 同 iPad 都要試**（模組載入曾在 Safari 失敗）。老師逐步操作見 `docs/DEPLOY.md`（參考用）。

---

### 3. File Map 檔案結構

```
site-physics-bizarre-adventure/   # git root（/Users/kuenchan/Desktop/Projects/site-physics-bizarre-adventure）
├── index.html              # UI skeleton + inline config + script tags
├── vercel.json             # Vercel headers config
├── _headers                # Cloudflare Pages headers config (mirror of vercel.json)
├── .vercelignore            # Excludes gas/, supabase/, docs/, sql/, tests/, .env*, AGENTS.md, audio/bgm/
├── .gitignore              # Excludes data/gas/supabase/tools/* (except tools/deploy_pages.sh)/demo/.wrangler/audio/bgm. docs/* ignored except ARCHITECTURE/DEPLOY/GAME_DESIGN/README/RACE3D/questions_v2.csv (wrangler 不吃此檔)
├── AGENTS.md                # Agent rules + 「想改乜 → 睇邊幾個檔」
├── docs/                    # ARCHITECTURE (this), DEPLOY, RACE3D, GAME_DESIGN.txt, README index (tracked whitelist)
├── sql/                     # Ball Run online SQL records (in git, never deployed); sql/README.md = applied/do-not-rerun; sql/archive/ = moved history
├── css/style.css            # All styles (~174 KB)
├── css/hamon.css            # 波紋對決 Hamon Arena styles (scoped to #screen-hamon)
├── js/
│   ├── theme.js             # ★ SINGLE CONFIG: all content + settings (~935 KB)
│   ├── app.js               # Game engine: auth, battle, leaderboard, save, screens (~236 KB)
│   ├── supabase.js          # SupabaseAuth + SupabaseAPI (reads config from theme)
│   ├── gas-sync.js          # Question bank loader (gviz only, retired: GAS SSO/scores/leaderboard — now Supabase)
│   ├── pbr-logic.js         # Ball Run shared logic
│   ├── pbr-online.js        # Ball Run online (同學聯機) client; server rules in pba_pbr schema
│   ├── pbr-3d.js            # Ball Run 3D scene / camera / input (ES module; import map in index.html)
│   ├── race3d/              # 3D track, horse, drive, course, frame, particles, shade
│   ├── hamon/               # 波紋對決 Hamon Arena 2v2 (12 ES modules; entry main.js, lazy-loaded by app.js) — see §21
│   └── vendor/              # supabase.min.js (SDK) + three.module.js (Three.js r170, must stay in git)
├── supabase/
│   ├── migration_v2.sql     # RLS policies + user_profiles table DDL
│   └── cleanup_unused.sql   # Drops 8 unused legacy tables + leftover auth trigger
├── gas/
│   ├── Code1_Auth.gs        # GAS Workspace auth (legacy, not loaded)
│   └── Code2_Store.gs       # GAS personal score store (legacy, not loaded)
├── audio/                   # SFX in git (~1.2 MB); BGM local-only, Pages Direct Upload
├── img/                     # 93 WebP images
└── fonts/                   # Noto Serif TC (3 woff2) + Cinzel (2 woff2)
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
8. js/pbr-logic.js                   ← Ball Run shared scoring / goal (180s, 130 KM, cruise 0.56)
9. js/pbr-online.js                  ← Ball Run online client
10. import map + js/pbr-3d.js        ← Ball Run 3D (module). Hamon is not in this list; `startHamonMatch()` lazy-imports `js/hamon/main.js`
```

**Key change 關鍵變更**: `data/scientists_data.js` and `data/scientists_history.js` are no longer loaded (directory removed). Their content has been merged into `js/theme.js` along with all configuration previously spread across `index.html`, `app.js`, `supabase.js`, and `gas-sync.js`. The engine files now contain zero hardcoded subject content — they read everything from `window.PBA_THEME`.

**Note**: The built-in question bank in `js/theme.js` (855 questions) is the offline fallback. The cloud bank (Google Sheet `questions` tab) overrides it at runtime. Since the 2026-12-12 concept rewrite, the built-in copy matches the cloud bank except 17 Astronomy and Medical Physics questions (`E1A-q9`, `E1A-q11`, `E1A-q18`, `E1B-q6`, `E1B-q8`, `E1B-q9`, `E1C-q15`, `E4A-q6`, `E4A-q7`, `E4B-q7`, `E4B-q15`, `E4B-q17`, `E4B-q18`, `E4B-q20`, `E4C-q6`, `E4C-q9`, `E4C-q18`), which were left unchanged in the built-in bank. `docs/questions_v2.csv` matches the cloud bank. See §10.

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
- On login → `syncAccountSave(user.id)`（合併雲端存檔與 `results`、重繪進度介面，見 §12）；登出 → `activeSaveUid` 清空，改讀訪客 `pba_save_v2`

**UI 介面** (Records page `#nick-editor`):
- `#nick-input` prefilled with cached nickname
- `#btn-nick-save` writes only `SupabaseAPI.saveNickname()`. `GasSync` has no `setNickname`.

---

### 10. Question Bank 試題庫

**Source 來源**: Google Sheet `1xAeTNrN10WW8yKIIcy-Lv7PEHvBwYRyQtD75jaRtw2w` — 分頁 `questions`（舊 MC、Ball Run、波紋、E1/E4 Bonus 與後備）＋ 分頁 `concept`（362 題）／`calc`（431 題）（Adventure 793 定版雲端同步，見 §12）
**Content 內容 (2026-12-12)**: **855 questions** across 43 topics — most topics have 20; 1A-1 has 18, 1A-2 has 19, 3A-3 has 18. On 2026-12-12 the cloud bank and the built-in bank were rewritten toward conceptual questions for Heat, Force and Motion, Wave Motion, Electricity and Magnetism, Radioactivity and Nuclear Energy, Atomic World, and Energy and Use of Energy. Astronomy and Space Science and Medical Physics were not rewritten. Master copy to import: `docs/questions_v2.csv`, which matches the cloud bank. The offline fallback in `js/theme.js` matches it except the 17 Astronomy and Medical Physics questions listed above.
**Question types 題型 (2026-12-12)**: rewritten topics mainly test physics laws and related concepts. Distractors are related misconceptions. Questions that only ask which formula symbol represents a quantity, and straightforward plug-in calculations, were removed. Pure 1:1 proportion items were removed. Definition questions stay. Applicability questions stay, such as the conditions under which a gas law applies. Each lesson keeps at most one or two deeper proportion questions. Astronomy and Space Science and Medical Physics were not rewritten, so older items there can remain. There are deliberately **no numeric-answer calculation MCQs** (game pace). LaTeX is rendered by KaTeX at battle time (`renderMathInElement` on `#bt-question` / `#bt-options`).
**Distractor design rules (2026-12-12)**: distractors are related misconceptions. The older calculation-item rules below apply only where a calculation-style item is still present, mainly in Astronomy and Medical Physics, which were not rewritten: for those calculation items, distractors stay within the same operation family — reciprocal, wrong numerator/denominator, missing/extra square, or a **unit-conversion trap** (cm↔m, cm²↔m², g↔kg, min↔s, mA↔A, nm↔m, °C↔K, eV↔J). **Absurd fillers are banned** — in particular do not drop an unrelated `9.81` into a non-gravity calculation (v7.22.2 removed 6 such items). `+`/`−` may only appear where it encodes a **genuine misconception** (e.g. `frequency + wavelength`, `h f + φ`, `6 + 3` for parallel resistors, total distance before dividing by time, Δp/ΔT/ΔE, `F(d₁+d₂)`, `T = θ + 273`); it must not be used as a lazy filler in place of ×/÷ (v7.22.2 removed 12 such items). Concept items use genuine misconceptions only (no `colour…`-style fillers). Answer positions are balanced **A–D as evenly as the topic size allows** (20-question topics: 5 each; 18-question topics: 5/4/5/4 or 5/4/4/5) and option lengths are kept comparable. After the 2026-12-12 length rebalance, the correct option is the unique longest in 285 of 855 cloud questions (33.3%), down from 492 of 855 (57.5%) after the concept rewrite. After the 2026-12-15 option shortening (345 questions, 812 options; lengths judged by word count), the correct option is the unique longest by character count in 158 of 855 cloud questions (18.5%).
**Columns**: `scientist_id | question | opt_a | opt_b | opt_c | opt_d | answer | topic | question_id`
**question_id**: `{topic}-q{n}`，同一科學家內唯一。編號可以大過 15；`docs/questions_v2.csv` 去到 `q63`。`gas-sync.js` 讀第 9 欄 → `normalizeCloudBank` 帶 `qid`；內建題沒有 qid 時用 `T:<sid>:<hash>`。

**Read path 讀取路徑**（`js/gas-sync.js` 只剩 gviz，沒有 GAS token、沒有 jsonp、沒有 `PBA_GAS_CONFIG`）:
```
loadQuestionBank() in js/app.js
    │
    └─ GasSync.fetchBank(force)
            ├─ fetchBankPublic() (gviz: `questions` 分頁)
            └─ fetchAdventureBanks() → fetchConceptBank() / fetchCalcBank() (gviz: `concept`、`calc` 分頁；嚴格表頭檢查，失敗保留內建 793 題庫)
```

**Format transformation 格式轉換** (`normalizeCloudBank()` in `js/app.js`):
```
Sheet row: {scientist_id, question, opts: [A,B,C,D], answer: 'A'|'1'}
    ↓
Internal:  {scientist_id: [{q: {en,zh}, options: [{en,zh}], answer: 0-3}]}
```

**Cache**: sessionStorage `pba_gas_bank_v1`, 10‑minute TTL (`BANK_TTL = 10 * 60 * 1000`)

**Fallback chain 備援鏈**:
1. Cloud question bank (Google Sheet gviz) — primary 主力
2. Built‑in questions (`js/theme.js`, its own 855-question bank) — last resort 最終備援. Cloud overrides at runtime. After the 2026-12-12 concept rewrite, the built-in copy matches the cloud bank except 17 Astronomy and Medical Physics questions. Do not rebuild `theme.js` from `docs/question_new.csv` or `tools/integrate_topics.js`（該腳本只改課題歸屬，而且讀舊的 645 題 csv）。`data/_sync_theme.py` 仍寫死舊路徑 `/Users/kuenchan/Desktop/Project/Physics Bizarre Adventure`，並讀 860 題的 `data/question_bank_v2.csv`。未改路徑之前不要跑。現行匯入檔是 `docs/questions_v2.csv`。

**Skill interaction 技能互動**: The Hand (eliminate two wrong options) applies to **all** questions — the bank contains no numeric-answer calculation MCQs, so no type detection is needed. King Crimson adds 8s elapsed (v6.2 fixed late‑cast time‑reset: `qStart -= 8000/timeScale` instead of resetting to 8s). The World pauses 6s (v6.2: unified from 10s; pause excluded from elapsed via `qStart += pauseDur` on resume). Made in Heaven sets timeScale=2 (timer runs at 2× speed) and multiplies both outgoing and incoming damage by 1.5 — persists for the entire battle. The World (pause timer 6s, no answer correction), D4C (swap question), and Bite the Dust (re‑start timer) work as before.

**Per‑question attempts** (v6.3): every battle answer (incl. timeouts) fires `SupabaseAPI.recordAttempt(sid, qid, correct, elapsed)` → `question_attempts` (fire‑and‑forget). Powers the teacher wrong‑question board. Ball Run answers are not recorded (battle scope only).

**Teacher workflow 老師操作**: Edit Google Sheet `questions` tab → students refresh page → new questions load immediately (gviz has `_r=<timestamp>` cache‑buster). v7.15.1 corrected two option texts in the Sheet (D119 `1D-q18`, C263 `2D-q22`) and mirrored them into the offline `js/theme.js` copy — keep both in sync after any bank edit.

**Guard 守衛**: `GasSync.isConfigured()` 只睇 `theme.sheets.storeUrl`。`index.html` 沒有 `PBA_GAS_CONFIG`。gviz 公開端點不需要 GAS 登入。

**Note 注意**: `gas/Code1_Auth.gs` 同 `Code2_Store.gs` 留在資料夾，頁面不載入。成績同暱稱走 Supabase。

---

### 11. Game Content Data (Theme Configuration) 遊戲內容（主題設定檔）

All game content except live questions and scores lives in a single file: **`js/theme.js`** (~935 KB).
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
| Audio paths (SFX + BGM) | `theme.audio` | 22 SFX keys (relative) + 6 BGM (absolute `pages.dev` URLs) + `hamonBgm` (absolute Pages URL, 波紋對決 only) |
| Training notes | `theme.notes` (chapters + data) | 29 chapters |
| Scientist histories | `theme.history` | 30 biographies |

**Creating a new subject 開新科目**: Copy the entire project → edit only `js/theme.js` (change names, characters, skills, achievements, supabase URL, sheet ID) → update `img/` and SFX; keep BGM on Pages (absolute `pages.dev` URLs, never git-commit `audio/bgm/`) → deploy. Engine files are **never touched**.

---

### 12. Save / Persist 遊戲存檔

**Storage 存儲位置**:
- **未登入**：`localStorage['pba_save_v2']` + `sessionStorage['pba_save_sess_v2']`
- **已登入**：`localStorage['pba_save_u_<uid>']` + `sessionStorage['pba_save_sess_u_<uid>']`（課室共用裝置分帳號，避免進度互相覆蓋）
- **雲端鏡像**（已登入）：`user_profiles.save_data` + `save_updated_at`（`SupabaseAPI.loadCloudSave` / `saveCloudSave`；上傳時 `_cleanSaveObj` 略過暫存 `runState`）

**Load 讀取** (`loadSave(uid)`, `app.js`):
- Reads both stores for the active uid (or guest keys), picks the one with higher `battles` count (more recent progress)
- In-memory `save` is the single source for UI; `activeSaveUid` selects which key pair `persist()` writes

**Write 寫入** (`persist()`, `app.js`):
- Writes `save` to the active uid's local + session stores
- Logged in: debounced 800ms `SupabaseAPI.saveCloudSave(save)`; `pagehide` / tab hidden → `flushCloudSave` (keepalive when needed)
- `lastPersistFailed = true` only if BOTH browser stores fail (triggers unsaved‑progress warning on Records page)

**Contents 內容**: level, xp, wins, battles, defeated[], achievements[], bestCombo, totalCorrect, totalWrong, run stats, hamon stats, etc.

**帳戶同步（現行，2026-12-17+）**：`SupabaseAuth.onAuthChange` 登入後呼叫 `syncAccountSave(uid)`：先 `loadSave(uid)` 並 `paintProgressSurfaces()`，再並行讀 `loadCloudSave()` 與 `myProgress()`（`results` 最多 5000 列）。`mergeSaveData()` 合併本機與雲端 `save_data`；`backfillSaveFromResults()` 用 `scientistResults` 等欄位補課題進度、統計與成就（`achievementsFromCloud`），寫回同一個 `save` 後 `persist({ skipCloud: true })`，必要時立刻上傳合併結果。首頁橫幅（`bannerModel()`）、領域課題地圖、圖鑑、血量／等級、Records 統計與成就格（`displayedAchvIds()` → `save.achv`）**全部讀這份 `save`**，沒有「僅顯示雲端、不寫本機」的分流。分頁重新可見且距上次同步 ≥30s、且不在對戰／競速／波紋場內時，會 `syncAccountSave(uid, { silent: true })` 再拉一次雲端。登出清空 `activeSaveUid` 並載入訪客存檔。對戰中 `unlockAchv` 仍經 `persist()` 寫入本機並上傳雲端（已登入時）。

**`results` 回填可推斷的成就**（登入合併時併入 `save.achv`；只靠 `results`、沒有 `save_data` 時的上限。只在 `theme.achievements` 有該 id 時點亮）：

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
| `run_spin` / `run_perfect` | **不能**從現有列推出（沒有黃金回旋次數、沒有零失誤旗標）。僅靠 `results` 回填時不會解鎖；本機對戰仍可 `unlockAchv`。 |

`clear_adv` 本機 `checkMilestones` 沒有解鎖點（領域迴圈只會解 `clear_<zoneId>`，而進階領域 id 是 `E1`…不是 `adv`）。`backfillSaveFromResults` 在進階領域科學家都出現在 `scientistIds` 時仍會補上 `clear_adv`。

**未登入**：進度只存在瀏覽器，沒有 `save_data` 上傳。

**2026-12-17 帳號雲端存檔同步（摘要）**：
- **資料表欄位**：`public.user_profiles` 的 `save_data`（`jsonb`）及 `save_updated_at`（`timestamptz`），沿用現有 `(SELECT auth.uid()) = user_id` RLS。
- **API**：`js/supabase.js` — `loadCloudSave`, `saveCloudSave`, `saveCloudSaveKeepalive`, `myProgress`（含 `scientistResults`）。
- **自動上傳**：每次 `persist()`（略過 `opts.skipCloud`）對已登入使用者防抖寫入雲端；細節見上文 **帳戶同步**。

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

> 已搬去 [`sql/archive/ARCHITECTURE-evolution.md`](../sql/archive/ARCHITECTURE-evolution.md)（原文，2026-12-10 文件整理）。呢度係歷史紀錄；SQL 是否已套用以 [`sql/README.md`](../sql/README.md) 為準。

---

### 18. Teacher Admin 教師後台 (v6.3)

**Gate**: `theme.supabase.teachers` email list (currently `tkchan@lstyoungkhl.edu.hk`). `SupabaseAuth.isTeacher()` gates the `#admin-section` block on the Records page — students never see it. Since v6.18 that list is **UI‑only**: database access is decided by `public.pba_teachers` via `pba_is_teacher()` — RLS lets teachers SELECT all `results` / `question_attempts` / `user_profiles` rows while students only see their own. Adding a teacher = add email to `theme.supabase.teachers` (UI) **and** `insert into public.pba_teachers(email) values ('…')` (DB).

**UI**: `#admin-section` in `screen-records` with `#btn-admin-refresh`; `renderAdmin()` runs inside `renderRecords()` when teacher. Four boards (all `esc()`‑escaped):
1. **錯題榜 WRONG QUESTIONS** — `adminAttempts()` (latest 5000 rows) grouped by `scientist_id|question_id`, sorted by wrong‑rate desc, top 30. Question text resolved live from in‑memory `QUESTION_BANK` (hover title, 60 chars); unknown/edited questions show qid only.
2. **學生活躍 ACTIVITY** — `adminResults()` grouped by email: last‑active date, 7‑day battle count, total count; sorted by recency. Derived from `results.created_at` (login‑without‑battle is invisible).
3. **學生進度 PROGRESS** — per email: battle count (excl. RUN), S count, distinct‑scientist coverage n/30.
4. **鋼鐵球競速 · 場次** (v7.18.0 Phase 1) — `adminPbrRaces()` → `pba_pbr_teacher_races` (finish time desc): room code (Cinzel), finish time, topics/route, human count. Click a row → `adminPbrRaceRoster(archive_id)` human roster (place, nickname, distance, outcome 完賽／時間到／斷線放棄／主動退出, correct, max combo). Nicknames only — no email / user_id. Bots default-hidden (not in archive roster). Requires `sql/pbr_race_archive.sql` (applied 2026-11-26; do not re-run). Same-room rematch = separate archive row (`source_race_id` unique).

**Data start**: activity/progress show full history immediately; wrong‑question board accumulates only from v6.3 battles onward (old battles stored score totals only, not per‑question). Online archive rows appear only after races finish under the archive SQL.

### 19. Ball Run online 同學聯機（已上線）

**2026-12-17 Cloudflare Workers + SQLite Durable Objects 主力後端（方案 A，免費額度）：**
- **架構與檔案**：`worker/`（`wrangler.toml`、`src/index.js`、`src/auth.js`、`src/registry.js`、`src/room.js`、`src/physics.js`）部署於 Cloudflare Workers Free Tier（`https://pba-room.kuenchanphy.workers.dev`），使用免費版 SQLite Durable Objects：
  - `RoomRegistry`：派發與回收唯一 4 位數字房號（`0000–9999`）。
  - `RaceRoom`：每間房獨立單線程實例（零資料庫死鎖與毒丸房問題），採用 WebSocket Hibernation API（`acceptWebSocket` + 25 秒心跳）推送房間狀態與替身事件，配合 Durable Object Alarm 處理倒數轉開賽、180 秒計時結算、離線寬限（大廳 45 秒／賽中 20 秒）及房間自動銷毀（大廳閒置 10 分鐘／完賽 15 分鐘）。
- **設定與退路**：`theme.supabase.pbrWorkerUrl` 啟用 Worker 後端；`_headers` 與 `vercel.json` 嘅 CSP `connect-src` 已放行該 `https://` 與 `wss://` 域名。網址帶 `?pbr_backend=supabase` 可即時切回舊版 Supabase RPC 模式。
- **驗證與題庫**：Worker 透過 Supabase `/auth/v1/user` 驗證 Bearer JWT 及 `@lstyoungkhl.edu.hk` 域名；開房時只由房主一次性送出題庫，學生入房免重複上載，撳「開始比賽」直接啟動（`js/pbr-online.js`）。
- **完賽回寫**：結算時 `RaceRoom.exportToSupabase()` 使用 Worker Secret `SUPABASE_SERVICE_ROLE_KEY`（新版 `sb_secret_...` 僅經 `apikey` 標頭傳遞，不放 `Authorization: Bearer`），自動寫入 `public.results`（排行榜）並呼叫 `public.pba_pbr_worker_archive` 寫入 `pba_pbr.archive_races` / `archive_roster`（教師後台重溫，最多重試 3 次）。
- **備援 Supabase SQL（`pba_pbr`）同步修補**：2026-12-17 套用 `pbr_fix_deadlock_host_null_and_auto_leave`，修正 `read_state()` 先鎖房間再更新座位消除鎖升級死鎖、`tick()` 空房不寫 `host_id = NULL`、`sweep_limited()` 改用 `FOR UPDATE SKIP LOCKED`、以及 `assert_single_room()` 自動退清未在比賽中的舊房。

**狀態（原 Supabase 備援模式參考）：** `theme.supabase.ballRunOnline` 係 `true`（快取號以 `index.html` 為準）。Ball Run 會先選「單人模式」或「聯機模式」。正式 setup 已由人手套用。電腦補位的增量 `sql/pbr_bot_fill_upgrade.sql` 同計分收緊 `sql/pbr_score_tighten.sql` 都已在正式庫執行。`sql/pbr_online_180s_130km.sql` 已於 2026-11-25 在正式庫執行（180 秒／130 KM／巡航 0.56 km/s）。v7.15.2 的 `sql/pbr_cleanup_stuck_races.sql`、`sql/pbr_leave_finish_race.sql`，以及 v7.15.0 的 `sql/pbr_stand_nearest.sql`、`sql/pbr_per_player_shuffle.sql`，都已於 2026-11-25 在正式庫執行。其後步驟 16–21（`pbr_stand_guarded_fix.sql`、`pbr_read_state_left_fix.sql`、可選的閒置大廳清理、`pbr_cap20.sql`、`pbr_race_archive.sql`、`pbr_skill_align.sql`）亦已套用（16–17、19–21 於 2026-11-26）。步驟 22（`pbr_drive_align.sql`）已於 2026-11-29 套用。步驟 23（`pbr_results_achv.sql`）已於 2026-11-29 套用（累計榜／成就）。**全部不要重跑**，尤其不要重跑 `pbr_stand_nearest.sql`（會蓋掉 guarded 修復）或 skill_align 之前的分數檔。進行中的房不要在中途執行舊增量。靜態站仍然不提供 `sql/` 或 `tests/`。本機測試用獨立 Postgres `pba_pbr_test`，不是正式多帳號驗收。

**開關與入口：** `js/pbr-online.js` 只有在旗標為 `true` 時才包住 `openBallRun`。模式名稱是「單人模式」同「聯機模式」。單人呼叫原本的 `openBallRun`。聯機畫面是新的 `#screen-pbr` / `#screen-pbr-race`，不改 `#screen-race` 的單機 DOM。

**伺服器：** 權威邏輯在未暴露 schema `pba_pbr` 的 security definer 函數。`public.pba_pbr_*` 只是 security invoker 轉發。表有 RLS、沒有 policy（預設拒絕），而且沒有把表權限給 `anon` / `authenticated`。授權只用 `auth.uid()` 同現有 `public.pba_is_school()`，不用 `user_metadata` 做授權。顯示名先取 JWT `user_metadata` 的姓名，含 `@` 就改顯示「賽手」。頭像只接受無 `@` 的 `https` URL。廣播不放題目答案，RPC 回給會員的快照亦沒有 `answer`。

**房間：** 房號是 4 位數字（0000–9999）。還在開的房不會共用房號；已關閉的房號可以再發。10000 個都在用時開房會回 `pbr:code_exhausted`，不會改寫別人的房。舊的 6 位英數房號會被拒，不會誤入另一間房。入座鎖住房列，真人座位 1–20 有 unique（v7.17.0；`sql/pbr_cap20.sql` 已於 2026-11-26 在正式庫執行）。第 21 位真人回 `pbr:room_full`。電腦補位不寫入 `seats`，所以不會擋住真人。同一 `auth.uid` 在同一房再入會回到原座。房主在大廳可以關「電腦補位」（預設開）。2–5 位真人開賽時，伺服器鎖定最多補到 6 人的科學家電腦；6–20 位真人就沒有電腦。電腦名單、速度同相位在開賽時寫入 `pba_pbr.bots`，之後距離只由 `bot_km(pace, phase, 經過秒數)` 決定，重複 tick、重新整理或房主離開都不會各算各的，也不會把斷線的真人改成電腦。電腦不寫 `pba_pbr.results`，不用 `auth.uid`，也不佔 Realtime presence。已上線的舊頁面會忽略不認識的 JSON 欄位；電腦名字在資料庫仍可帶「 · 電腦」，畫面改顯示科學家英文全名同中文名。要顯示開關、四位房號、路線圖和電腦頭像，而且開房頁路線圖卡可撳，開賽畫面要貼頂並在伺服器確認後先播答對／答錯特效，客戶端快取號以 `index.html` 為準。2026-12-13 係 `style.css?v=133`、`theme.js?v=32`、`supabase.js?v=18`、`app.js?v=132`、`pbr-logic.js?v=10`、`pbr-online.js?v=50`、`pbr-3d.js?v=57`。舊文寫過 101／26／103／8／32／39，那些已經不是現值。倒數到起跑時刻會再要一次狀態，房間才由 `countdown` 轉成 `racing`。開賽前房主離開，由剩餘最小座位接任；開賽後比賽繼續，新房主只負責再賽或解散。未就緒的人在「至少兩名就緒」的同一個交易裡被移出；如果就緒不足 2 人，開賽失敗而且**不會**先把人移走。倒數 3 秒，比賽 **180 秒**，終點 **130 KM**，巡航／漂移 **0.56 km/s**（180 秒不答題 100.8 KM，餘下 29.2 KM 靠答題）用伺服器時鐘。**v7.19.0**（`sql/pbr_skill_align.sql`／DEPLOY 步驟 21，已於 2026-11-26 在正式庫執行，不要重跑）：即時分 `score_answer`／`PBRLogic.scoreCorrect` ＝ `1.0 + least(greatest(combo−1,0)×0.3, 1.5) + (≤4 秒 ? 0.5 : 0) + (黃金 ? 4.0 : 0)`，另以 live burst（黃金 ×3.0／3.6s、普通 ×2.2／2.2s）、替身官方巡航 ×0.55／2.5s（真人與補位電腦；距離用官方 KM ≤25）、馬蹄 pickup ×1.6／3s 做分段巡航積分。舊 v7.13 把爆發折進即時分的 `2.5`／`6.5` 已不再使用。電腦 pace ×13/9，最快電腦仍大約在 180 秒碰到 130 KM。答錯不扣距離但鎖 2 秒。先被伺服器確認到達 130 KM 的人是冠軍（`frozen_km` 定為 130），時鐘繼續，直到其餘人都完結或 180 秒。DNF / 中途退出不能當冠軍。最後一個真人離開（即使仍有電腦）會先把比賽收到 `results` 並寫 `finished_at`，再關房間；`tick` 即使房間已 `closed` 也會收尾仍在 countdown／racing 的一場。斷線寬限原為 30 秒（v7.15.2）；**v7.29.3** 起改為約 5 秒心跳（`sql/pbr_leave_on_disconnect.sql`，**已於 2026-12-04 在正式 PBA 套用；不要重跑**），大廳／倒數／比賽／結算都會清失聯座位；客戶端關頁亦會 keepalive 呼叫 `pba_pbr_leave`。同距離而且伺服器時間戳與序號都相同先並列。聯機結果寫 `pba_pbr.results`；v7.27.0（DEPLOY 步驟 23）起另把每位真人導出到 `public.results`（`scientist_id='RUN'`，棄權／DNF 用距離名次），累計榜與雲端橫幅會算入。電腦不導出。不解鎖課程、不加 XP。

**房間復原與離開：** 開 Ball Run、按「聯機模式」、登入完成，或由首頁再入時，客戶端會 peek `pba_pbr_state`；v7.14.0 起進入頁只顯示殘餘房間橫幅（返回／離開），唔會自動入場。`join`／`create` 回 `already_in_room` 時，v7.15.3 起會先離開殘餘座位（倒數／比賽中仍先確認）再自動重試開房或加入，唔會把人送回舊房，亦唔會停在「已離開先前的房間」而第一次開不成。進入頁橫幅仍可「返回房間」。只要仲在房，Home、底部 tab、Esc、H、1–5 都經 `showScreen` 的 `PBROnline.onLeaveScreen` 攔截：取消就留在房，確認才 `pba_pbr_leave` 再轉頁；比賽畫面維持原本封鎖。底部「競速」tab 在房內只 `resume()`，不再用 `openMode()` 清走 state 但留住伺服器座位。大廳顯示「已就緒 x / 真人 y」，少過兩位真人就緒時房主「開賽 START」停用，並提示未按就緒者開賽時會被移出；電腦唔計入就緒或真人數。v7.15.2（`sql/pbr_leave_finish_race.sql` 已於 2026-11-25 在正式庫執行，不要重跑）之後：最後一個真人座位離開會先完賽再關房（電腦不留住房間）；成功 leave（座位已刪）就可以開新房或加入另一間未鎖定的房。斷線後座位應盡快消失以免擋 `already_in_room`。用房號加入已開賽的房仍是 `race_locked`。v7.29.1：課題頁「開設房間」必須以 `createTopicRoom(false)` 呼叫。若把 click handler 直接傳入，瀏覽器會把 Event 當成 `retried`，第一次 `already_in_room` 只把「你仍在另一個房間。請先離開。」寫進 `#pbr-sci-note`，不會跑 `leaveThenRetry`，畫面上也沒有返回／離開。v7.29.3：關頁／殺分頁會 keepalive 呼叫 `pba_pbr_leave`；伺服器側（`sql/pbr_leave_on_disconnect.sql`，**已於 2026-12-04 在正式 PBA 套用；不要重跑；勿在 MSA 執行**）把斷線寬限改為 5 秒，並在大廳／倒數／比賽／結算清失聯暱稱座位。成功確認離開仍即時刪座（`leave_room` 不變）。失聯結算座位亦會按 5 秒心跳清掉。v7.29.7（`sql/pbr_presence_rate_coord.sql`，**已於 2026-12-06 在正式 PBA 套用；不要重跑；勿在 MSA 執行**）：已入座時即使 state／drive 額度已滿，仍先更新 `last_seen_at` 並回 `presence_only`，避免誤踢仍在比賽或答題的學生。成績頁「離開 LEAVE」與 Home／底部 tab 的確認離開會呼叫 leave。課題頁在離開仍失敗時顯示「返回房間」「離開房間」。答題／技能失敗只顯示遊戲句（例如「今次未能作答，請再選一次」），不顯示函數重疊或錯誤碼。

**題目：** 每位就緒會員上傳完整題文、選項同答案。伺服器比較 canonical JSON，再自己洗題序同選項，雜湊由伺服器對已存內容計算。客戶端如果本機題庫對不上，仍然只渲染伺服器快照，不會偷偷改用本機洗牌。公開 Google Sheet 仍然讀得到答案；伺服器只能阻止偽造分數，不能阻止查題庫。

**即時：** 客戶端只用 `private: true` 的頻道 `pbr:<room uuid>`。收訊 policy 只准 `broadcast` / `presence`，寫入 policy 只准 `presence`。比賽廣播由 `realtime.send(..., private => true)` 在 definer 函數裡發出。客戶端收到 broadcast **唔會**把 payload 當官方狀態，只會再叫 `pba_pbr_state`。斷線同漏事件靠這次 RPC 加序號補回。動畫用同一條漂移公式在客戶端插值。

**清理：** 冇 `pg_cron`，亦冇其他排程。`sweep_limited()` 只在 `create` / `join` / `state` 呢啲 RPC 入面順便跑，每次最多 8 間房。冇請求就唔會刪。所以 10 分鐘、15 分鐘、24 小時都係「有人呼叫 API 先至有機會清理」，唔係保證到時清除。

**Supabase 專案** `rfmzuojgofcmjbestzfn`（Postgres 17.6）。套用前的唯讀 catalog：`public.pba_is_school()` 已在，是 STABLE、security invoker、`search_path=public`，用 JWT 頂層 `email` 判斷 `@lstyoungkhl.edu.hk`，`authenticated` 可執行、`anon` 不可。當時 `pba_pbr` 同 `public.pba_pbr_*` 尚未存在。`realtime.messages` 是分割父表而且 RLS 已開。`public` 已有 `rooms` / `players` / `matches` / `answers` / `bot_matches`，所以聯機表放在 `pba_pbr`，不在 `public` 建同名表。其後使用者已在 SQL Editor 執行 setup，並核對過函數本體；這次只打開入口，不再執行 setup，也不改 Exposed schemas 或 “Allow public access”。e-Phy repo 現時沒有 Supabase client；說明寫舊的 `ephy_attempts` / `ephy_quiz_results` 留在這個 project，setup 不碰它們。

**手動 SQL（已完成，不要再跑）：** 初次安裝先跑只讀的 `sql/pbr_preflight.sql`，再跑 `sql/pbr_setup.sql`。正式庫已經跑過，而且其後多份增量把賽事改成 180 秒／130 KM。`pbr_setup.sql` 檔頭寫明再跑會寫回 120 秒／60 KM。不要再貼 `pbr_setup.sql`、`pbr_bot_fill_upgrade.sql`、`pbr_skills_recharge.sql` 或 `pbr_score_tighten.sql`。狀態以 `sql/README.md` 為準。回滾檔 `sql/pbr_rollback.sql` 只在要拆除整套聯機時先用（`supabase/` 仍然 gitignore）。回滾只刪 `pba_pbr` 同 `public.pba_pbr_*`，以及兩條名為 `pba_pbr_realtime_*` 的 Realtime policy。

**同規劃不完全一樣的地方：**

1. security definer 放在未暴露 schema，而不是把 definer RPC 直接放在 `public`。
2. 就緒人數不足 2 時拒絕開賽，不先解除座位。
3. 快照用完後按同一次序循環（`attempt % 題數`），不再洗一次，避免每人題序分叉。
4. 過期清理只係機會式：有 RPC 先會跑 `sweep_limited()`。冇排程，所以唔可以話保證 24 小時清除。清到的時候會連提交同房內結果一併刪，短過「約 30 日」建議。
5. 沒有 Edge Function。題目一致性靠各就緒客戶端上傳全文，而不是伺服器自己讀 Google Sheet。
6. “Allow public access” 同私人頻道授權是兩件事，不要混在一起。Settings 頁說開關開著時**公開**頻道不做 policy check；關掉時每個 join 都查 RLS，而且沒有 `private: true` 的客戶端會收到 `PrivateOnly`。Concepts 頁寫同一 topic 的私人頻道同公開頻道是兩條頻道，訊息不會互通。Realtime 伺服器原始碼同這兩句一致：`maybe_assign_policies` 只在 `private?: true` 時查 RLS，跟 `tenant.private_only` 無關；`only_private?` 只在開關關掉而且 join 不是 private 時拒絕。公開同私人的 PubSub topic 分別是 `tenant:topic` 同 `tenant-private:topic`。資料庫 `realtime.send(..., private => true)` 只送到私人那條。所以 PBR 的會員檢查在開關維持開著時仍然會跑。不需要、也不應該為了這個功能去關專案級開關。Hosted websocket 仍未在正式專案上試過；本機 fixture 測的是同一條 policy 表達式。

### 20. Ball Run 3D（v7.0，單人）

**狀態：** 單人 Ball Run 由 2D 車道改為 Three.js r170 第三人稱 3D；聯機模式（§19）自 v7.3.0 起亦共用同一個 3D 場景，`#pbr-track` 只作 2D fallback。

**檔案**
| 檔案 | 角色 |
|---|---|
| `js/pbr-3d.js` | 場景、相機、PMREM 環境光、粒子、輸入、與 `app.js` 的 snapshot 橋接 |
| `js/race3d/track.js` | 程序化世界：泥路、台地、仙人掌、石、旗幟；albedo/normal 貼圖 |
| `js/race3d/horse.js` | 11 套 `LOOKS` 西部造型（幾何組裝，v7.0 改膠囊／球體） |
| `js/race3d/drive.js` | 慣性、轉向、進度、步態 |
| `js/race3d/course.js` | 路線長度、賽段表 |
| `js/race3d/frame.js` | 鏡頭跟拍 |
| `js/race3d/particles.js` | 塵土 InstancedMesh |
| `js/race3d/shade.js` | `MeshStandardMaterial` 快取（舊名 `toonMat` 保留） |
| `js/vendor/three.module.js` | Three.js r170，本地載入，經 `index.html` import map 解析 |

**載入：** `index.html` 尾部 import map 指向 `./js/vendor/three.module.js?v=1`，再以 module 載入 `js/pbr-3d.js`。2026-12-13 該 module 係 `?v=57`。之後以 `index.html` 的數字為準，不要改回 `?v=1`。CSP 用現有 `script-src 'self' 'unsafe-inline'`（inline import map），**不可**改回 CDN。

**模式與 WebGL 保護：**
1. `theme.race3d`（`js/theme.js`，預設 `true`）
2. 舊版 2D 跑道（`#race-track` / `#pbr-track`）已移除，單人同聯機一律採用 3D 賽道（`body.race3d-on`）；若 WebGL 初始化失敗則顯示 `#race-webgl-fail` / `#pbr-webgl-fail` 提示，唔再切回 2D 跑道。聯機房主大廳自動就緒、免按「就緒 READY」；非房主隱藏「電腦補位」；非原開房者完場後唔顯示「解散房間」。

**玩法（Hybrid）：** 現行規則見 §22。常數集中在 `js/app.js` 的 `RUN_*`；題目由玩家按黃金迴旋或替身攻擊開啟（`RUN_STATE.pendingSkill`，答啱先生效）；技能自 v7.12.0 起**無次數、只有冷卻**（黃金答啱 3s／答錯 5s，替身 6s／6s），舊「開場 1 次、每 10 秒回 1」已移除。開場有 3・2・1・GO 倒數（`#race-count3d`）。v7.21.0 起貼邊掠過障礙物有 +0.2 KM／whoosh 獎勵，金馬蹄改成 6 組弧線引導轉向。

**渲染管線：** ACES Filmic、PMREM `scene.environment`（0.85）、PCFSoft 陰影（桌面 2048／觸控 1024）、`MeshStandardMaterial`、程序化 albedo+normal 貼圖、CSS 金／紫 grading + vignette（`body.race3d-on .race-stage3d::after`）、自適應 DPR（1.25 → **下限 1.0**，frame-time EMA；v7.0.7 修好舊 0.72 卡住問題）。三段大氣色盤在 `SKY[]` 按 stage lerp（晨光／正午／午後），路緣木樁、地標、終點旗海同車轍線由 `track.js` 生成。

**HUD：** 沿用平台元素 `#race-timer`、`#race-rank-badge`（v7.20.0 起由 `paintRankRail()` 每 tick 同步，唔再凍結）、`#race-rank-rail`（右側 live 名次軌，"你" marker 避開右下技能疊）、`#race-gap`、`#run-combo`、`#tusk-act`、`#race-btn-burst`、`#race-btn-stand`；3D 模式下 `.race-topbar` 絕對定位，題目浮層係 `#race-console.open` + `.race-qwrap`（v7.20.0 起答完先延遲收卡，令 verdict 可見）。左下 `#race-stick` 類比搖桿（`PBR3D.setSteer`），右下 `#race-btn-burst`。名次變化經 `#race-status`（`aria-live="polite"`）讀出；名次視覺提示 2.5 秒節流，不播 SFX。

**效能預算：** 實測（2026-11-26 桌面，含陰影 pass）draw calls ≈ 98–178、triangles ≈ 189–269k、121fps；v7.7 曾實測 125/153 calls、225k。現行目標：iPad ≤200 calls／≤350k tris、≥30fps。`PBR3D.debug()` 回傳 frames／camera／horse／drawCalls／triangles，`PBR3D.renderOnce()` 供本機 smoke test 用。舊「<90 / <150k」係早期目標，已不準確。

**測試：**
- `node --check js/app.js`、`node --check js/theme.js`
- `for f in js/pbr-3d.js js/race3d/*.js; do node --input-type=module --check < "$f"; done`
- 本機：`python3 -m http.server 8811`，登入 gate 可用 `SupabaseAuth.user` + `isConfigured=false` 繞過（只限本機測試）
- 手動：正常一場、黃金迴旋／替身攻擊各連按（睇 CD 5s／6s）、答錯減速、紫色箭嘴由自己飛向對手、`?race3d=0` 2D fallback、完成結算
- 裝置：iPhone SE 375×667、iPad 768×1024、iPad 橫向、桌面

**已知限制：** 聯機自 v7.3.0 起共用 3D 畫面；尾流／金馬蹄拾取已有，**鬼影同最佳成績重播未做**；轉向／碰撞／風向喺聯機只係視覺，官方距離由 server 決定；3D 世界係原創西部美術，不含 JoJo 專有名詞。

---

### 21. 波紋對決 Hamon Arena（2026-12-11，2026-12-13 對齊 5v5＋聯機）

**狀態：** 首頁第三張大卡「波紋對決」（`#dash-hamon`，kicker「HAMON ARENA · 2v2–5v5 即時對決」，CTA「選擇模式 →」與競速模式一致）。支援本機單人（2v2–5v5 對電腦）及聯機開房（4 位數字房號、電腦補位、Supabase `pba_hamon` + Realtime Broadcast Host-Authoritative 同步；需先在 Supabase SQL Editor 執行 `sql/hamon_online_setup.sql`）。入口要學校帳號登入（`requireSchoolLogin()`）。

**流程（對齊 Ball Run §19）：** `#dash-hamon` → `#screen-hamon` 模式選擇（原生背景 `.is-menu-bg` 透出粒子／公式／紋樣，不渲染背後 3D；未結束房間橫幅 `#hamon-leftover`、頂部 4 位房號直入或 `?hamon=XXXX` 邀請連結直入、對齊 Ball Run 嘅「單人模式」`small/background_hamon.webp`／「聯機模式」`large/background_front.webp` 雙圖卡、圖卡下方收合列 `.pbr-look` 設定人數 `2v2–5v5`，含載入遮罩 `#hamon-loading-overlay`）→ 單人或開房主前往共用自選課題頁 `#screen-routes`（`topicPickerMode = 'hamon-solo'` / `'hamon-host'`，最少 2、最多 10 個課題；加入者自動按 `room.topics` 同步房主題庫）→ 單人全頁選人數（2v2–5v5）、陣營與 10 款造型（原生背景）或聯機全頁大廳（複製房號／連結／投射 QR Code 共用 `#modal-pbr-qr`＋`PBRLogic.qrSvg()`、課題膠囊、換邊、選角、底部固定 dock；房主免按就緒、非房主隱藏電腦補位）→ 戰鬥（180 秒限時擊倒積分制，角色縮放 `0.7×`、場地按人數放大半徑 `74 / 88 / 104 / 120`，含圓形雷達、即時 KO 比分牌、頭頂血條、加大答題框與 Pointer Events 浮動搖桿）→ 結算（單人：再戰／換課題／回首頁；聯機：返回大廳／離開房間）。離開 `#screen-hamon` 會 `unmountHamonMode()` 銷毀場景並離開房間。完場只寫本機 EXP／存檔、唔寫 Supabase 榜單。

**首頁卡同音樂：** 首頁「波紋對決」底圖係 `img/backgrounds/small/background_hamon.webp`，深淺同冒險、競速兩張模式卡一致。入到波紋對決會播 `theme.audio.hamonBgm`（`https://pba-stand.pages.dev/audio/bgm/bgm_hamon.mp3`）；離開後恢復一般 BGM。呢首歌唔放入一般輪播，亦唔佔鋼鐵球競速最後一首嘅位置。音檔只放 Cloudflare Pages，唔入 git。

**載入：** 唔喺開頁時載入。`app.js` `startHamonMatch()` 先 `import(new URL('js/hamon/main.js?v=13', document.baseURI).href)`，再叫 `mountHamon(#screen-hamon, config)`。用 `document.baseURI` 係為咗 Safari（commit `2685200`）。Three.js 用同一個 import map（`js/vendor/three.module.js`），冇新 CDN。

**題目：** 由 `app.js` 用 `makeHamonQuestionProvider(topics)`（包 `buildRoutePool()`，雲端題庫優先，冇就用 theme.js 內建題）砌題池，經 `questionProvider` / `buildQuestionProvider` 傳入；加入聯機房間時按 `room.topics` 動態切換題池，題池用完會重新洗牌再循環。`js/hamon/questions.js` 只係冇 provider 時嘅後備。每題 10 秒，逾時換下一題（桌面支援 `Z/X/C/V` 作答）。

**儲能與戰鬥手感：** **已移除普通攻擊，開局初始能量 0 格，必須先答題儲能先可以出招攻擊**。答對 +1 格（最多 3 格；被「暗夜突襲」打中後下一次只得半格）並獲得 1.2 秒金色霸體護盾（減傷 50%、免疫硬直），答錯唔扣生命、連啱歸零。連啱每題令下一招 +10% 傷害（上限 +30%）。近戰支援主動前衝掃擊與 160ms 輸入緩衝，成功在無敵幀閃避攻擊觸發「完美閃避」獎勵 +0.5 格。AI 約每 10 秒自己 +1 格並分流目標避免集火。絕招（配合 `0.7×` 角色比例已加大攻擊範圍）：波紋使者「波紋連擊拳」（1 格，range 7.5）／「黃之波紋」（2 格 AoE，range 11.5）；吸血鬼「暗夜突襲」（1 格突進，range 12.5）／「空裂眼刺驚」（2 格雷射，range 25.0）。PBA 題目卡**冇**「自由回能」掣（`index.html` 冇 `#hamon-btn-q-practice`）。

**勝負與復活：** 打滿 180 秒限時擊倒積分制。角色倒下後相手陣營 KO +1 分，5 秒後自動於安全出生點滿血復活並獲 3 秒保護護盾；倒下期間短暫觀戰隊友。時間到以 KO 比分決勝，同分則比雙方當下剩餘生命總和，再相同為平手。

**紀錄：** 完場只經 `persist()` 寫入當前 `save`（訪客或 `pba_save_u_<uid>`）：`hamonMatches`、`hamonWins`、`hamonBestStreak`、`hamonTotalCorrect`、`hamonTotalQuestions`（首頁卡顯示對戰／勝場／連對），並加 EXP：勝 90／其他 35，另每題答對 +6、最高連啱每題 +5。已登入時會一併鏡像到 `save_data`。**唔寫** `results`、唔寫排行榜。

**檔案**
| 檔案 | 角色 |
|---|---|
| `js/hamon/main.js` | 入口 `mountHamon()`：場景、鏡頭、迴圈、畫質上限、`destroy()` |
| `js/hamon/game.js` | 規則：陣營、技能數值、計時、題目、儲能、勝負 |
| `js/hamon/ui.js` | HUD、題目卡、搖桿、結算畫面 |
| `js/hamon/arena.js` | 羅馬鬥獸場場景 |
| `js/hamon/characters.js`、`fighters.js` | 角色模型、動作 |
| `js/hamon/player.js`、`ai.js` | 玩家操作、AI |
| `js/hamon/skills.js`、`effects.js` | 出招判定、特效 |
| `js/hamon/audio.js` | WebAudio 合成音效 |
| `js/hamon/questions.js` | 後備題目（冇 provider 先用） |
| `js/hamon/online.js`、`sql/hamon_online_setup.sql` | 聯機房間 RPC、Realtime Broadcast 同步與 Supabase schema |
| `css/hamon.css` | 波紋對決樣式（限 `#screen-hamon`） |
| `js/app.js`、`index.html` | 入口卡、課題頁切換、載入、紀錄與 EXP；`#screen-hamon` DOM |

`js/hamon/arena.js`、`characters.js` 共用 `js/race3d/shade.js` 嘅卡通著色。`tools/deploy_pages.sh` 會複製成個 `js/`、`css/`，`required` 另檢查 `css/hamon.css`、`js/hamon/main.js`、`game.js`、`ui.js`。測試：`tests/pbr/hamon_integration.test.js`、`tests/pbr/hamon_align_v735.test.js`（檔名有 v735，但產品未有版本號）。

---

### 22. 現行玩法重點 Current gameplay rules（2026-12-11 核對程式）

> 玩法以本節為準。數字後面括號係程式位置，改玩法前以程式為準再更新本節。

**模式：** 首頁三張大卡 — 冒險 Adventure、鋼鐵球競速 Ball Run（單人／聯機）、波紋對決 Hamon Arena。

**冒險對戰（領域戰鬥）**
- **領域選擇**（`#screen-adv`，ADV 分頁／首頁冒險卡）：橫向／iPad 為左側領域列表、右側該領域 `img/groups/` 群像大圖；直向手機為上方群像（略為加寬加高）、下方列表。區塊標題為「基礎領域」「進階領域」。列表列顯示「英文 Cinzel 金名 + 中文金名（無括號）」；若同一行放不下則整段中文改為下一行（唔拆開半句）。右欄（手機為上方區）群像圖卡**之上**固定「進入此領域」主按鈕，首屏唔使捲動即可見。右側為每位科學家一顆進度燈（對齊科學家選擇頁 `.zp-pip` 概念）：擊破則亮燈（`zonePickerAccent`／領域主色，天文 E1 略提亮），未擊破灰色；**點列只預覽**（更新選中列與右／上大圖），預設選中第一個基礎領域（熱和氣體）。**進入科學家選擇**須按「進入此領域」。未選中列為深色中性邊框；僅選中列與群像外框使用各領域 `theme.zones[].color`（天文略提亮）。退役 `#modal-domain` 仍保留舊圖卡網格、點擊即入領域。
- **科學家圖卡（2026-12-19）**：科學家選擇卡、科學家資料彈窗（包括未解鎖剪影），以及 Ball Run／波紋對決揀課題卡，用新橫向圖 `img/scientists/card-h/`。戰鬥畫面只要科學家圖在左邊，就用 9:16 直圖 `img/scientists/battle-v/`，闊但唔夠高的瀏覽器也一樣。手機直向同橫向時，科學家圖在頂部橫帶，用新橫向圖 `img/scientists/card-h/`。圖鑑格仔仍用舊圖 `img/scientists/`。
- 每題限時 30 秒（`QUESTION_TIME`）。10 秒內答對（`SPEED_BONUS_TIME`）傷害 15，其餘答對傷害 10；連擊 2 次 ×1.2、3 次起 ×1.6；King Crimson ×1.5（該題）；Made in Heaven ×1.5（整場）。倍率可疊加。
- 答錯扣我方 20 HP，同一場累計第 2 次答錯起 ×1.2；Made in Heaven 期間再 ×1.5。超時扣我方 15 HP、連擊歸零。
- 敵方 HP 按該科學家課題數：1 課題 120／2 課題 100／3 課題 80。我方 HP 上限 = 100 +（等級 − 1）× 5。敵方 HP 歸零勝，我方 HP 歸零敗。
- 評價按答錯次數：S 0／A 1／B 2／C 3 次以上。
- 勝利 EXP =（40 + 最高連擊 × 10 + 評價加成 S40／A25／B15／C5 + 首勝 30）÷ 該科學家課題數，向上取整。升級需要 100 +（等級 − 1）× 60 EXP。
- 技能：每場開打前由 6 個揀 2 個，各用 1 次。The Hand 刪走兩個錯誤選項；The World 暫停計時 6 秒；King Crimson 計時多行 8 秒、該題傷害 ×1.5；D4C 換一題；Bite the Dust 本題重答；Made in Heaven 計時 ×2、攻守傷害 ×1.5，持續整場（見 §10）。
- 每位科學家分多個課題戰；完成全部課題先算擊倒。

**鋼鐵球競速 Ball Run**
- 單人：180 秒、終點 130 KM、巡航 0.56 km/s（`RUN_RACE_TIME`、`RUN_DIST_GOAL`、`RUN_PLAYER_BASE_SPEED`）。自選 2–10 個科學家課題。
- 馬會自動向前；答題係主要推進力。答錯唔後退，但連擊歸零並短暫減速。技能只有冷卻、冇次數。
- 聯機：規則由伺服器決定，同樣 180 秒／130 KM；真人最多 20 位（§19）。
- 單人同聯機一律用 3D 畫面（舊版 2D 跑道已移除，§20）。

**波紋對決 Hamon Arena**
- 對齊 Ball Run 先入模式頁（原生遊戲背景＋雙圖卡＋下方 `.pbr-look` 收合人數設定）：4 位房號直入或 `?hamon=XXXX` 邀請，未結束房間可返回或離開；單人／開房主各自選 2–10 個課題（加入者自動同步房主題庫）。支援 2v2–5v5（每陣營 5 款造型、全頁聯機大廳投射 QR Code＋電腦補位；房主免就緒、非房主隱藏電腦補位）。180 秒限時擊倒積分制，5 秒復活＋3 秒復活護盾。**無普攻、開局 0 能量**，必須答對題目儲能（並獲得 1.2s 護盾）先可施放技能，完美閃避獎勵 +0.5 格。角色縮放 `0.7×`、技能範圍加大，地圖按人數擴大（半徑 `74/88/104/120`）。完場只記本機存檔 + EXP，唔寫成績入 Supabase。詳見 §21。

---

### Appendix — migration SQL（已搬出）

> 原本喺呢度嘅「Appendix — migration_v3.sql」「Appendix — migration_v4_privacy.sql」，同檔尾「附錄：v7.6.0 … v7.17.0 SQL migration」，已整段原文搬去 [`sql/archive/ARCHITECTURE-sql-appendix.md`](../sql/archive/ARCHITECTURE-sql-appendix.md)。**唔好重跑**；是否已套用以 [`sql/README.md`](../sql/README.md) 為準。

---

## PART II — Simplified Guide 簡化指南
**Target audience**: Teachers, non‑technical users
**目標讀者**：老師、非技術用戶

---

### 你的遊戲平台有三個服務在運作 Your platform runs on 3 services

| 服務 Service | 做什麼 What it does | 比喻 Analogy |
|-------------|-------------------|-------------|
| **Cloudflare Pages** | 放遊戲網頁檔案（主站） Hosts the game files (primary) | 店鋪 Storefront |
| **Vercel** | 備援鏡像。網頁檔同 Pages 相同；BGM 只放 Pages，Vercel 外連 `pba-stand.pages.dev` | 分店 Branch store |
| **Supabase** | 處理登入 + 存成績 + 存暱稱 + 計排行榜 Handles login, scores, nicknames, leaderboard | 後台辦公室 Back office |
| **Google Sheet** | 放題目（你編輯的地方）Stores the quiz questions (your editing surface) | 題庫本 Question bank notebook |

---

### 遊戲內容來源一覽 Where all game content comes from

| 內容 Content | 存在哪裡 Where it lives | 你能否修改 Can you edit? |
|-------------|----------------------|:--:|
| 題目 Questions（舊 MC 855 題＋Adventure 793 題） | Google Sheet `questions`／`concept`／`calc` 分頁 | ✅ Yes 是 — 直接編輯即時生效（讀不到時自動回退內建題庫） |
| 學生成績 Scores | Supabase `results` 表 | ✅ Yes — Supabase 後台可查看 / 修改 |
| 學生暱稱 Nicknames | Supabase `user_profiles` 表 | ✅ Yes — 學生自行輸入 |
| 排行榜 Leaderboard | Supabase 自動計算 | ❌ No — 全自動 |
| 角色資料 Scientists | 遊戲檔案（前端） | ❌ No — 需改程式碼 |
| 技能 Skills | 遊戲檔案（前端） | ❌ No — 需改程式碼 |
| 成就 Achievements | 遊戲檔案（前端） | ❌ No — 需改程式碼 |
| 修練筆記 Notes | 遊戲檔案（前端） | ❌ No — 需改程式碼 |
| 圖片 / 音效 | 遊戲檔案（前端） | ❌ No — 需替換檔案 |
| 遊戲進度（課題、圖鑑、EXP、成就） | 瀏覽器（分帳號 key）+ 已登入時 `user_profiles.save_data`；登入合併 `results` 回填 | ❌ No — 老師勿手改 `save_data` |
| 首頁橫幅／戰績統計條 | 與遊戲進度同一 in-memory `save`（`bannerModel()`） | ❌ 自動 |

---

### 學生使用流程 Student flow

```
1. 打開 pba-stand.pages.dev（打不開才用 pba-stand.vercel.app）
2. 點右上角人像 → 用學校 Google 帳號登入 (s2xxxxx@lstyoungkhl.edu.hk)
3. 選對手，答物理題，打贏
4. 成績自動記錄到 Supabase 雲端
5. Records 頁面看全班排行榜
6. 可自訂暱稱（如「陳大明」），取代學號顯示
7. 下次登入 → 暱稱保留、排行榜即時更新；換裝置或本機進度較舊時，`syncAccountSave` 會合併雲端 `save_data` 與已上傳 `results`，還原課題地圖、圖鑑、等級與成就（§12）
```

---

### 老師日常操作 Teacher daily operations

| 你想做什麼 | 去哪裡操作 | 多久生效 |
|-----------|-----------|:--:|
| 改題目 Edit questions | Google Sheet `questions`／`concept`／`calc` 分頁 | 學生重整頁面即生效（10 分鐘 sessionStorage 快取） |
| 看成績 View scores | Supabase 後台 → Table Editor → `results` | 即時 |
| 看排行榜 View leaderboard | 遊戲內 Records 頁面（或 Supabase 後台） | 每 30 秒自動刷新 |
| 教師後台 Teacher admin | 用老師帳號登入 → 遊戲內 Records 頁頂 TEACHER ADMIN（錯題榜/活躍/進度） | 即時（錯題榜由 v6.3 對戰開始累） |
| 更新遊戲功能 Update game features | 改程式碼 → `git push` + `./tools/deploy_pages.sh` | 幾分鐘 |
| 換 BGM Replace BGM | 改本機 `audio/bgm/` → **只** `./tools/deploy_pages.sh`（不要 `git add`） | Pages 部署完成即兩站生效 |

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

### §23 七大核心領域、全幅 RPG 地圖、底部導航與獨立科學家專頁（2026-12-23）

- **七大核心領域（Bonus 領域雪藏，2026-12-23）**：
  - 主線七大核心領域（32 位科學家：必修 26 位＝原 18＋新增 8，另加 `E2` Atomic World 3 位、`E3` Energy and Use of Energy 3 位；作為 100% 主線進度、圖鑑基準與「物理帝王」稱號／`full_dex` 成就判定基準）。
  - 額外 Bonus 領域（6 位科學家）：`E1` Astronomy and Space Science、`E4` Medical Physics（`BONUS_ZONE_IDS`）保留底層資料與題庫檔以備日後重開，但已於全站 UI 雪藏（世界地圖、領域列表、Ball Run／波紋自選課題、Stand Dex 圖鑑、筆記均隱藏），全站統一呈現 **7 大核心領域 / 32 位科學家**。
  - 科學家顯示次序嚴格依照 `js/theme.js` 內 `characters` 陣列（跟足 `01_allocation_table.md`：1E 在 1A 後、2E/2F/2G 在 2B 後、3D/3E 在 3C 後、4E 在 4A 後、4F 在 4D 後）。
- **直入領域地圖與全平台底部導航**：
  - 登入後直接進入 `#screen-adv`（`showScreen('home')` 與 `goHome()` 導向 `'adv'`），頂部設有精簡浮動膠囊 `.adv-player-bar`（等級環、稱號、EXP 條、主線擊破數／S 評價／最高連打）。
  - `#bottom-tab` 於手機、iPad 與電腦版全面顯示，高度壓縮為 `48px`（手機 `<=480px` 為 `44px`），純英文圖示＋細字 6 格：`ADVENTURE`、`RUN`、`HAMON`、`DEX`、`NOTES`、`RECORDS`（鍵盤快捷鍵 `1–6`；`<=360px` 改用 `flex: 1 0 auto` 防止 `ADVENTURE` 截字）。
- **全幅 RPG 旅程地圖與關卡簡報彈窗（2026-12-23）**：
  - 世界地圖（`#map-world`）與領域地圖（`#map-zone`）均採全幅無邊框 RPG 設計（`#screen-adv.map-full`／`#screen-zone.map-full` 固定貼合「頂部 → `#bottom-tab` 上方」，`body.in-map-full` 鎖死垂直捲動，`.map-scroll` 設 `touch-action: pan-x` 只允許左右拖曳）。
  - 全地圖統一英文主導、中文輔助（例：`Heat and Gases` / `熱和氣體`、`Concept 概念`、`Formula 公式`、`Cleared 已過關`、`☰ List 列表`、`← World Map`；`<=380px` 頂部筆記掣收為純書本圖示按鈕並保留 `aria-label`）。
  - 世界地圖島嶼牌仔頂部嵌有 7 個物理 SVG 徽章（征服後轉為 `👑` 與 `✓ Cleared · done / total`）；領域地圖使用與左下角圖例 1:1 對應的 Stand-Crest 節點（原子菱形＝`Concept`、六角形 `Σ`＝`Formula`、翠綠打勾菱形＝`Cleared`）、`CH.XX Surname` 簡潔章節牌＋垂直虛線分隔，Boss 頭像以幼金色連線連落最後一個 checkpoint（`BOSS · LOCKED / CHALLENGE / CLEARED`）。
  - 關卡簡報彈窗（`#modal-map`）採 `min(500px, 90vw)` 緊湊版面與完整 `16:9` 科學家圖卡（零裁切、零黑邊），上方顯示彩色題型徽章（`CONCEPT` / `FORMULA CALCULATION` / `BOSS BATTLE`），主標題突出課題名、副標為科學家與領域；`Concept` 關卡隱藏公式，`Formula Calculation` 顯示對應公式／概念名；並已接駁 `ModalFocus` 焦點鎖定、`Escape` 關閉及 `overscroll-behavior: contain`。
  - `#btn-retreat`（暫離／撤退）與戰勝／戰敗返回鍵統一跟隨 `mapReturnZone`：由地圖進入返回地圖，由列表／科學家頁進入返回科學家頁。
- **獨立科學家專頁（`#screen-scientist`）與 Stand Dex 圖鑑（`#screen-dex`）**：
  - `#screen-zone`（地圖與列表）及 `#screen-scientist` 隱藏左上角重複的浮動 `#home-btn`，壓縮為單一頂部列（`← {z.en}`／`← Back to DEX` ＋筆記掣）。
  - `.sci-hero` 採緊湊 `16:9` 人物橫幅（`height: auto; aspect-ratio: 16/9`），英／中長簡介收於 `<details class="sci-bio-toggle">`（`About 科學家簡介`）摺疊區，令 iPad 橫向開頁即見全部 `CONCEPT` 與 `CALC` 關卡。
  - Stand Dex 圖卡採零文字遮擋設計：`16:9` 圖卡僅於右上角保留細徽章（`★ S`／`✓`／`done/total`），科學家名、替身名與進度點（`.dc-pips`）移至下方 `.dc-footer`；領域與狀態篩選均統一英文（`All` / `Heat and Gases`…、`All Status` / `Unlocked` / `Locked` / `Not S`）；iPad／電腦（`>=760px`）固定一行 3 張圖卡（`540–759px` 2 張、手機 1 張）。
  - 預留多題型關卡分類（`STAGE_TYPE_ORDER = ['concept', 'calc', 'interactive']`、`STAGE_TYPE_META`）。`topicsOf(s)` 會自動過濾 `enabled === false`／`comingSoon === true` 關卡，確保未上架題型唔會顯示。
  - 擊破判定維持完成該科學家**所有已上架課題／題型**先算 `cleared: true`（舊存檔向下兼容）。
- **計算機戰鬥引擎（`js/calc-engine.js` → `window.PBACalc`）**：
  - 無 `eval()`／`new Function()` 遞迴下降算式解析器（支援四則運算、次方、括號、科學記號、三角函數以度計算、`sqrt`/`cbrt`/`log`/`ln`/`abs`/`exp`/`pi`）。
  - 內建 SI 單位家族換算與 ±2% 容差批改；計算關卡限時 60 秒（快答 25 秒），支援觸控／鍵盤計算機、`The Hand` 顯示核心公式提示、`D4C` 換題；**不顯示解題步驟亦不顯示參考答案**，答對答錯均自動進下一題（延遲封頂約 2 秒）。
  - 題庫註冊介面：`PBACalc.register(sid, topicId, list)`。
  - **七大核心領域全面完成（`mode: 'check'` + `type: 'boss'`）**：定版題庫共 **793 題**（**Concept 362＋Calc 431**），劃分為 **142 個關卡（78 Concept＋64 Calc）**，每關 `pool <= 6`、每次入關隨機抽 **4 題**，其餘 surplus 題（`*-boss-surplus`）專留予該科學家 **BOSS 綜合替身對決**（`5A` 居禮專考 Concept、無 Calc 關）。題序／選項每次打散；Calc 單位空白起步自選、選項跟課題與數量級合理性（40 J 不給 kJ、30000 J/30 kJ 皆可），數字＋單位一齊判，空白/格式錯誤不計次，零答案絕對容差 ±0.01；全部 **32 位核心科學家** 各附最終 **綜合替身對決（`BOSS`）**（交錯概念 MC＋計算題、保留雙血條與替身技能、**敵血固定 100／基礎每題傷害 20** 並套用冒險模式快答 ×1.5 與連擊 ×1.2／×1.6 倍率；計算提交後自動收起鍵盤）。`E1`/`E4` Bonus 暫緩。
- **精簡英文概念檢核關（`js/concept-bank.js` → `window.PBAConcept`，2026-12-20；2026-12-21 特效與兩次機會規則定案）**：
  - 採**方案 A**：保留原有 `js/theme.js` 題庫、`docs/questions_v2.csv` 與 Google Sheet 雲端題庫（繼續供應 `BOSS` 綜合對決、Ball Run、波紋對決）。
  - 獨立模組 `js/concept/{heat,force,wave,em,nuclear_electives}.js` 提供 **78 個精簡英文 Concept Checkpoint（連 4 個 `*-boss-surplus` 共 362 條 MC 題，每關抽 4 題）**；配合 `js/calc/*.js`（64 個 Calc Checkpoint＋36 個 `*-boss-surplus`，共 431 題）合共 **793 題／142 關**。開頁時 `js/gas-sync.js` 自動由 Google Sheet `concept`／`calc` 分頁（公開 gviz API，嚴格表頭驗證、10 分鐘 `sessionStorage` 快取）覆蓋內建題庫，雲端讀不到或表頭不符時自動回退內建 793 題（舊 `questions` 分頁維持供應舊 MC／Ball Run／波紋／E1／E4）。關卡以 `mode: 'check'` 無血條檢核運作（共用冒險模式 `attackFX`/`hurtFX` 特效與音效，無浮字；Concept／Calc／超時答錯均不顯示正確答案，每題最多答兩次——第一次答錯排回隊尾再問，第二次再錯則不再排隊、該題未掌握且該關不算過關）。Boss 須完成該科學家全部 Concept＋Calc 先解鎖（已擊敗不重新鎖），題池為新 Concept＋新 Calc 交錯；快答/連擊只影響 Boss，學習關 rank/EXP 不受速度影響；存檔 `saveVersion: 2` 遷移保留帳戶/圖鑑/已擊敗/等級 EXP、學習進度重置（遷移前備份、只行一次）；中途離開暫存該關進度；於 `#screen-scientist` 顯示精簡英文標題與 `.tb-count-pill`（`3Q`／`5Q`）。`runTopicGroups()` 僅列出 `concept` 關卡供競速／波紋選擇。`E1`/`E4` Bonus 維持不變。

---

### 一句話總結 One‑sentence summary

> 學生打開網頁 → Google 登入 → 答物理題 → 成績自動記錄到雲端 → 全班排行榜即時顯示。題目你在 Google Sheet 隨時改。登入後遊戲進度會同步到 `save_data` 並在換裝置時與 `results` 合併回填。
>
> Students open a webpage → Google login → answer physics questions → scores auto‑saved to cloud → real‑time class leaderboard. You edit questions anytime in Google Sheet. Logged-in progress mirrors to `user_profiles.save_data` and merges with uploaded results on login.
