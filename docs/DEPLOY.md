# Physics Bizarre Adventure — 部署指南 (Supabase + Cloudflare Pages + Vercel)

> **參考文件（2026-12-11 起）：** 本文件留俾老師自己睇，agent 唔使每次改動都同步佢。如果同 [`ARCHITECTURE.md`](ARCHITECTURE.md) 唔一致，以 `docs/ARCHITECTURE.md` 為準。

架構：純前端靜態網站 + **Supabase 雲端後端** + **Google Sheet 試題庫**。**不需伺服器、不需部署任何後端程式碼**。

```
學生瀏覽器 (pages.dev / vercel.app)
    │
    ├──Supabase─────> Google OAuth 登入 → auth.users
    │               > 成績 / 排行榜 → results 表
    │               > 暱稱 → user_profiles 表
    │
    └──Google Sheet ─> questions 分頁 (gviz 公開 API 讀取)
```

**所需時間**：約 20 分鐘。**所需帳號**：GitHub（private repo `pba-stand`）+ Supabase（免費）+ Vercel（免費）+ Cloudflare（免費）+ 學校 Google Workspace。

**重要順序**：先建後端（Supabase 步驟 1–2 + Google Sheet 步驟 3），填入設定（步驟 4），最後才部署前端（步驟 5）。這樣只需部署一次。

---

## 步驟 1：建立 Supabase 專案 + Google 登入（5 分鐘）

1. 到 <https://supabase.com> 登入（GitHub / Google 註冊，免費）。
2. **New project** → 命名如 `pba-stand` → 選離學校近的地區 → 記下 Database Password（可隨時重置）。
3. 左欄 **Authentication → Providers → Google** → Enable：
   - 需先在 <https://console.cloud.google.com> 建立 OAuth 2.0 憑證（類型「Web 應用程式」），取得 **Client ID / Client Secret** 填入；
   - **Authorized redirect URIs** 填 `https://<專案>.supabase.co/auth/v1/callback`。
4. **Authentication → URL Configuration**：
   - **Site URL**：`https://pba-stand.pages.dev`
   - **Redirect URLs**：同時加入 `https://pba-stand.pages.dev` **與** `https://pba-stand.vercel.app`（白名單，兩站都須有，見「SSO 備註」）。
5. **Authentication → API**：複製 **Project URL** 與 **anon key** → 填入 `js/theme.js` 的 `supabase.url` / `supabase.anonKey`（步驟 4）。

## 步驟 2：建立資料表（2 分鐘）

1. Supabase Dashboard → **SQL Editor** → New query。
2. 貼上 `supabase/migration_v2.sql` 全部內容 → Run。
3. 再貼上 `supabase/migration_v3.sql` 全部內容 → Run（教師後台逐題表；內容見 `docs/ARCHITECTURE.md` 附錄）。
4. 左欄 Table Editor 確認 `results`、`user_profiles`、`question_attempts` 三張表已建立。

> 若日後執行 `supabase/cleanup_unused.sql` 清理舊版殘留（含指向已刪除 `student_profiles` 表的 auth trigger），可避免新使用者註冊失敗。

## 步驟 3：建立題庫試算表（3 分鐘）

1. Google Drive 建立新試算表，命名例如 `PBA Questions`；**不需分享給任何人**（只用公開 gviz API 讀取）。
2. 新增分頁並命名為 **`questions`**（欄位格式見下方「雲端題庫」）。
3. 複製試算表網址中的 **ID**（`/d/` 與 `/edit` 之間那串英數字）→ 填入 `js/theme.js` 的 `sheets.sheetId`（步驟 4）。

## 步驟 4：填入遊戲設定（1 分鐘）

開啟 `js/theme.js`，找到 `supabase:` 與 `sheets:` 區段：

```js
supabase: {
  url: '...',            // ← 步驟 1-5 的 Project URL
  anonKey: '...',        // ← 步驟 1-5 的 anon key
  allowedDomain: '@lstyoungkhl.edu.hk',
  teachers: ['tkchan@lstyoungkhl.edu.hk'],  // ← 教師後台可見名單(小寫 email)
},
sheets: {
  sheetId: '...',        // ← 步驟 3 的試算表 ID（questions 分頁）
  authUrl: '...',        // ← 保留原值，勿刪（見附錄）
  storeUrl: '...',       // ← 保留原值，勿刪（見附錄）
}
```

## 步驟 5：部署前端（Vercel Git 自動部署 + Cloudflare Pages Direct Upload）

**5a. Vercel（日常：`git push`）**

- Git root = 本資料夾。branch `main`，remote `origin` = `https://github.com/KuenChan20/pba-stand.git`。不要把 `/Users/kuenchan/Desktop` 當 git root，也不要 push Desktop-root repo。
- Vercel 專案 `pba-stand` 已接 GitHub；`git push origin main` 會自動 production deploy → `https://pba-stand.vercel.app/`。
- Commit author 必須是 `Tat Kuen Chan <kuenchanphy@gmail.com>`（Hobby plan 會擋 `kuenchan@Kuens-MacBook-Pro.local`）。
- 日常不要用拖資料夾、`vercel --prod`、或 OpenCode package-upload。本機資料夾請保留。
- 不要 commit `.env` / `.env.local` / Word/Pages / 學生名單 / 安裝檔 / `.wrangler/` / `.deploy/` / `.pages_staging/` / `client_secret*.json` / `audio/bgm/`（BGM 只經 Pages Direct Upload；Vercel 站外連 `pba-stand.pages.dev`）。

**5b. Cloudflare Pages（仍是 Direct Upload；`git push` 不會更新 Pages）**

1. 安裝並登入 wrangler CLI：`npm install -g wrangler` → `wrangler login`（會開瀏覽器授權）。
2. 建立專案（僅首次）：`npx wrangler pages project create pba-stand --production-branch=main`
3. Vercel push 之後部署：`./tools/deploy_pages.sh`（⚠️ **不要用 `wrangler pages deploy .`**）
4. 完成 → `https://pba-stand.pages.dev`

> 不要把 GitHub 接到 Cloudflare Pages，除非 build command 就是 `tools/deploy_pages.sh` 這套 staging。wrangler **不吃** `.vercelignore`。

> ⚠️ **重要**：`wrangler pages deploy .` 會把整個資料夾上傳，包括 `docs/`、`data/`（含舊版 GAS `client_secret_*.json`）、`tools/`、`gas/`、`supabase/`、`sql/`、`tests/`、`.env*`、`*.py`。Pages 的上傳器**不讀** `.gitignore`、`.vercelignore`、`.assetsignore`（`.assetsignore` 只適用於 Workers static assets）。必須使用 `tools/deploy_pages.sh`：它把允許清單（`index.html`、`404.html`、`css/`、`js/`、`img/`、`fonts/`、`audio/` 含本機 BGM、`_headers`、robots/sitemap/manifest）複製到 `.pages_staging/`，再在 `docs/` `data/` `gas/` `supabase/` `tools/` `demo/` `sql/` `tests/` 只放 `404.html`。腳本在呼叫 wrangler 前會拒絕暫存區裡的 `.sql`、`.env`、`client_secret*`。若 pull 被本機舊的 `tools/deploy_pages.sh` 擋住，先把舊檔移走再 pull，然後用 repo 裡的版本。

> 兩個站共用同一份 Supabase 後端與 Google Sheet，**成績與排行榜完全互通**。`_headers` 與 `vercel.json` 等價（全站 no-cache、audio 1hr、img/fonts 1 週、CSP `media-src 'self' https://pba-stand.pages.dev`）。

### BGM（v6.5）— 只放 Cloudflare Pages

- **為什麼：** Vercel Hobby **Static File uploads = 100 MB**。6 首 BGM 另加波紋對決 `bgm_hamon.mp3`，約 37 MB，跟站一起上傳會逼近上限。Pages 免費計劃**沒有**同等總量 cap（單檔 25 MB；現時最大曲 ~7 MB）。
- **檔案：** 本機保留 `audio/bgm/`。`.gitignore` + `.vercelignore` 排除；`git push` **不會**把 BGM 送到 GitHub / Vercel。`./tools/deploy_pages.sh` 的 rsync **會**把本機 BGM 上傳 Pages。
- **播放：** `js/theme.js` → `audio.bgm` 用絕對網址 `https://pba-stand.pages.dev/audio/bgm/….mp3`（檔名空白寫 `%20`，例如 `bgm_ball%20run.mp3`）。SFX 仍用相對路徑 `audio/hit|fail|skill|sfx/…`，兩站都打包（~1.2 MB）。
- **換曲：** 改本機檔 → **只**跑 `./tools/deploy_pages.sh`。不要 `git add audio/bgm/`。兩站都外連 Pages，所以換曲不必 push Vercel。
- **新 BGM 網址 / 換 host：** 改 `theme.audio.bgm`、兩站 CSP `media-src`、bump `theme.js?v=`，然後 `git push` + `./tools/deploy_pages.sh`。

> **為何雙站**：香港某些 ISP 會對 `*.vercel.app` 做 DNS 封鎖（iOS Safari 特別常見，開 VPN/Private Relay 才連得上）。`*.pages.dev`（Cloudflare 基礎設施）極少被封。若學生反映 `pba-stand.vercel.app` 打不開，請改用 `https://pba-stand.pages.dev`。

### Ball Run 3D（v7.0）— 本地 Three.js，無 CDN

- **檔案：** `js/pbr-3d.js`、`js/race3d/*`（7 個模組）、`js/vendor/three.module.js`（r170，約 1.28 MB）。三者都要部署；`tools/deploy_pages.sh` 的 `required` 已包含，缺檔會直接 fail。
- **載入：** `index.html` 尾部的 inline import map + `<script type="module">`。現有 CSP `script-src 'self' 'unsafe-inline'` 已足夠。**不要把 Three.js 改成 CDN**。
- **開關：** `theme.race3d`（預設 `true`）。`?race3d=0` 或 `localStorage.pba_race3d = '0'` 可強制 2D；舊 Safari（< 16.4，不支援 import map）、冇 WebGL、或 3D 啟動失敗會自動切回 2D，數值相同。
- **只影響單人畫面：** 聯機自 v7.3.0 起共用 3D 視覺層（`#pbr-track` 只作 2D fallback），SQL／排行榜欄位不變。聯機的轉向／障礙／風早期只係畫面，v7.26.0（步驟 22）起已計入官方距離。
- **驗收：** 3D 一場（題目由玩家按黃金迴旋或替身攻擊開啟，冇自動題目閘）、黃金回旋 3 次、答錯減速、`?race3d=0` 回 2D、iPad 直向 ≥30fps、完賽結算、BGM／SFX 正常。

## 步驟 6：驗收（2 分鐘）

1. 開啟 Vercel 網址 → 點標題畫面的「以學校 Google 帳號登入」→ Google 登入（學校帳號）→ 導回後右上角顯示你的帳號名 ✓
2. 隨便贏一場戰鬥 → Supabase Table Editor 的 `results` 表出現一列 ✓
3. RECORDS 頁 → LEADERBOARD 顯示排行榜與你的排名 ✓
4. 重複 1–3 於 `https://pba-stand.pages.dev`（確認主站登入與成績也正常）。
5. 兩站開音樂：BGM 應從 `pba-stand.pages.dev/audio/bgm/…` 載入（Vercel 站外連主站；Pages 掛了則 Vercel 無 BGM、SFX 仍有）。
6. 開一場單人 Ball Run：應見到 3D 賽道；`?race3d=0` 應回到 2D 車道（fallback 驗收）。
7. 首頁撳「波紋對決」→ 進入模式選擇（單人／聯機／輸房號加入）→ 揀「單人模式」並選 2–10 個課題 → 選規模／陣營／造型 → 打一場：應見到 3D 鬥獸場同題目卡；完場後首頁卡嘅對戰數 +1（只記本機，唔寫 Supabase）。**Safari／iPad 都要試**，因為載入模組曾在 Safari 失敗。`css/hamon.css` 同 `js/hamon/*` 由 `tools/deploy_pages.sh` 一併上傳，`required` 會檢查 `css/hamon.css`、`js/hamon/main.js`、`game.js`、`ui.js`。

### SSO 備註（重要）

- Supabase Dashboard → Authentication → **URL Configuration → Redirect URLs** 須同時包含 **兩個**網址：
  - `https://pba-stand.vercel.app`
  - `https://pba-stand.pages.dev`
- 兩站都是全功能鏡像（登入 / 成績 / 排行榜皆正常）；登入狀態與本機進度**各自獨立**（瀏覽器 localStorage 分站存儲），但雲端成績共用。

---

## 雲端題庫（questions 分頁）— 隨時更新，每次開戰隨機抽題

在試算表建立名為 **`questions`** 的分頁，遊戲會自動改用雲端題目：

1. 建立分頁後，**直接匯入最新的 855 題題庫 `docs/questions_v2.csv`**（43 課題；多數每課 20 題，1A-1 有 18 題、1A-2 有 19 題、3A-3 有 18 題。2026-12-12 已把 Heat、Force and Motion、Wave Motion、Electricity and Magnetism、Radioactivity and Nuclear Energy、Atomic World、Energy 改偏概念題；Astronomy 同 Medical Physics 未改）：「檔案 → 匯入 → 上傳 → 匯入位置：取代目前工作表（於 questions 分頁）」。**請勿用複製貼上**——超過一定長度時 Google Sheets 會把前數百列併入第一行，導致表頭黏連、題庫解析失敗。（`gas/questions_seed.csv` 為舊 221 題起點，僅備查。）
2. 之後**直接編輯/新增列**即可，學生端 10 分鐘內自動生效（重新整理頁面立即生效）。

### 欄位格式（第一列為標題，勿刪）

| scientist_id | question | opt_a | opt_b | opt_c | opt_d | answer | topic | question_id |
|---|---|---|---|---|---|---|---|---|
| 1A | Which ... ? | option | option | option | option | B | 1A-1 | 1A-q1 |

- `scientist_id`：關卡代號（見下表）
- `answer`：正解選項，填 **A / B / C / D**（或 1–4）
- `topic`：課題編號（如 `1A-1`，對應遊戲內課題）
- `question_id`：題號（教師後台錯題榜用，如 `1A-q1`，同一科學家內必須唯一；留空亦可，遊戲會用後備 key 照常運作，但錯題榜會顯示後備號）
- 四個選項與題目皆不可留空，否則該列自動略過
- **LaTeX 數學**：題目或選項內可使用 `\( ... \)` 包夾公式（如 `\(1.2 \times 10^{24}\)`、`\(m^{3}\)`、`°C`），遊戲內 KaTeX 自動渲染；純文字（無 `\(...\)`）也完全支援

### 抽題規則

- 每個課題建議維持 **20 題**（目前雲端 855 題：多數每課 20 題，1A-1 有 18 題、1A-2 有 19 題、3A-3 有 18 題；2026-12-12 起上述課題偏概念題），每場戰鬥**隨機抽題**（題池循環重洗，不限題數）
- 題池少於 5 題 → 全抽（戰鬥變短）；某科學家在表內**沒有任何題目** → 自動退回遊戲內建題庫（`js/theme.js`，自帶 855 題；2026-12-12 概念題改動後，與雲端只差 17 題 Astronomy／Medical Physics），不會卡關
- **題型（2026-12-12）**：已改寫的課題主要考物理定律同相關概念，干擾項用相關誤解。不要出只問公式符號代表邊個量的題，也不要出直接代入數字的簡單列式。純 1:1 比例題不要加回。定義題保留。適用條件題保留，例如氣體定律在甚麼條件才用得。每課最多留一兩條較深入的比例題。Astronomy 同 Medical Physics 未改寫。仍不設數值答案計算題。答案仍為 A–D。The Hand 對所有題目皆適用。
- 改題時請維持：干擾項用相關誤解，不要用無關填充。

### scientist_id 對照

| 領域 | ID | 領域 | ID |
|---|---|---|---|
| 1 熱和氣體 | 1A 1B 1C 1D | 4 電和磁 | 4A 4B 4C 4D |
| 2 力和運動 | 2A 2B 2C 2D | 5 放射現象和核能 | 5A 5B 5C |
| 3 波動 | 3A 3B 3C | E1 天文 | E1A E1B E1C |
| E2 原子世界 | E2A E2B E2C | E3 能量及能源 | E3A E3B E3C |
| E4 醫學物理 | E4A E4B E4C | | |

> 成功連線時，領域選擇頁副標題會顯示「雲端題庫 ✓」。

---

## 學生使用須知

- 首次登入會看到 Google 授權畫面（Supabase 標準畫面），按「允許」即可
- 學生可在 RECORDS 頁設定**排行榜暱稱**（預設為 Google 顯示名稱，最多 48 字；若資料庫裡的名稱是這個全名的截斷前綴，登入時會改回全名）
- 限學校網域登入（`supabase.allowedDomain` 控制）；其他網域帳號會被擋

## 日常更新

| 想做什麼 | 做法 |
|---|---|
| 改題目 / 加題 | 只改試算表 `questions` 分頁，免重新部署 |
| 看教師後台 | 用老師帳號（`theme.js` 的 `teachers` 名單）登入 → Records 頁頂 TEACHER ADMIN |
| 改成績表結構 | 不建議（欄位是程式固定的） |
| 改網站程式（雙站） | `git push origin main`（Vercel 自動 production）+ `./tools/deploy_pages.sh`（Cloudflare Direct Upload；`git push` 不會更新 Pages） |
| 換 BGM | 改本機 `audio/bgm/` → `./tools/deploy_pages.sh`。不要 commit。兩站即播新檔 |
| 查成績 / 排行榜資料 | Supabase Table Editor → `results` 表 |
| 登入設定（網域、Redirect URLs） | Supabase Dashboard → Authentication |

## 故障排除

| 現象 | 原因與解法 |
|---|---|
| 按登入沒反應 | `supabase.url` / `anonKey` 未填或填錯；或 Supabase 專案暫停 |
| 導回後仍未登入 | 本站網址未加入 Redirect URLs（兩站都須加） |
| 登入後 URL 出現 `Database error saving new user` | Supabase 有殘留的 `on_auth_user_created` trigger 指向已刪除的 `student_profiles` 表；在 SQL Editor 執行 `DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users; DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;` |
| 排行榜空白 | 未登入，或 `results` 表還沒有任何資料 |
| 領域頁無「雲端題庫 ✓」 | `questions` 分頁名稱打錯、欄位錯誤，或試算表 ID 填錯 |
| 學生看到 file:// 提示 | 請用 Vercel / Cloudflare 網址開啟，不要直接雙擊 `index.html` |
| iOS 打不開 vercel.app | 可能是 ISP DNS 封鎖 `*.vercel.app` — 改用 `pba-stand.pages.dev` |
| Vercel 站無 BGM | BGM 外連 `pba-stand.pages.dev`；若 Pages 掛了或 CSP 未含 `media-src`，備援站只有 SFX。確認 Pages 可開 `…/audio/bgm/bgm1.mp3`，且兩站 header 都有 `media-src 'self' https://pba-stand.pages.dev` |
| 改完題庫學生端沒變 | 請學生重新整理頁面；gviz 公開資料有快取，最遲約 10 分鐘內生效 |

---

## Ball Run 聯機（SQL 已套用，入口打開）

**不要再貼舊 SQL。** 正式庫已經跑過 setup 同其後的增量。現行賽事係 180 秒／130 KM／巡航 0.56。`sql/pbr_setup.sql`、`sql/pbr_bot_fill_upgrade.sql`、`sql/pbr_skills_recharge.sql`、`sql/pbr_score_tighten.sql` 再跑會寫回 120 秒／60 KM 或技能次數。下面步驟 1–10 只留作當時次序，不是而家要做的動作。狀態以 `sql/README.md` 為準。不要改 Realtime 的 “Allow public access”，不要把 `pba_pbr` 加進 Exposed schemas。快取號以 `index.html` 為準（2026-12-13：`theme.js?v=32`，不是 26）。

1. （已執行，不要再跑）初次安裝時先跑 `sql/pbr_preflight.sql` 的 BEFORE 段，通過後才貼 `sql/pbr_setup.sql`。該檔會把賽事寫回 120 秒／60 KM。腳本要求現有的 `public.pba_is_school()`，不會改寫該函數，亦不會改 `results` / `question_attempts` / `user_profiles` 的 policy，也不會動 `public.rooms` / `players` / `matches` / `answers` / `bot_matches`。
2. **不要**把 schema `pba_pbr` 加進 Exposed schemas。
3. 腳本只會**新增** `pba_pbr_realtime_recv`（收 broadcast / presence）同 `pba_pbr_realtime_presence`（只准 presence 寫入）。客戶端不能發比賽 broadcast。**不要**改 Realtime 的 “Allow public access”。這個開關只決定還能不能開**公開**頻道：開著時，公開頻道不做 policy check；關掉時，沒有 `private: true` 的 join 會被拒（`PrivateOnly`），而且改設定會踢走現有 Realtime 連線。`private: true` 的 join 不論開關開或關，都會查 `realtime.messages` 的 RLS。PBR 只用私人頻道，所以不需要為了授權而去關這個專案級開關。
4. e-Phy 現時網站沒有 Supabase、沒有 Realtime。它的說明寫舊表 `ephy_attempts` / `ephy_quiz_results` 留在同一個 PBA 專案而且不要動。Preflight 只報告這兩張表在不在，不讀列。Realtime 配額仍是整個 project 共用。
5. 畫面開關已經是 `true`。CSP 已預留 `wss://*.supabase.co`（`_headers` 同 `vercel.json`）。過期房只會在有人呼叫 create / join / state 時順便清理，沒有 cron，不是保證到時刪。
6. 要拆除整套聯機：貼上 `sql/pbr_rollback.sql`。它只刪 `pba_pbr`、`public.pba_pbr_*`，同上面兩條 Realtime policy。
7. （已執行，不要再跑）電腦補位和四位數字房號是同一個增量：`sql/pbr_bot_fill_upgrade.sql`。不要因為檔內寫「可重複執行」就再貼；它仍是舊的 120 秒／60 KM。它加 `rooms.bot_fill`、`pba_pbr.bots`，把房號改成 4 位數字。要拆除這部分先先看 `sql/pbr_bot_fill_rollback.sql`，不要順手再跑 setup。不要改 Realtime 設定或 Exposed schemas。
8. （已執行，不要再跑）技能增量當時的次序：`sql/pbr_scientist_stand.sql` → `sql/pbr_skills_recharge.sql`（答啱回充，仍有次數欄）→ `sql/pbr_answer_no_penalty.sql` → `sql/pbr_stand_answer_gate.sql`。現行技能只有冷卻，次數檔不要再貼。全部唔改 Realtime 設定或 Exposed schemas。
9. v7.11.0 課題房（已執行，不要因為「可重複執行」再貼）：`sql/pbr_topic_rooms.sql` 新增 `rooms.topics`、`pba_pbr.create_topic_room`、公開 RPC `pba_pbr_create_topic_room`，並更新 `state_json` 回傳 `room.topics`。當時未執行的話，聯機 HOST 的課題房會回 backend 錯誤。舊的 scientist／route rooms 仍可加入。
10. （已執行，不要再跑）v7.12.0 技能冷卻：當時在步驟 9 之後貼上 `sql/pbr_cooldown_skills.sql`。檔內寫「可重複執行」，不要因此再貼。它加 `runners.golden_ready_at/stand_ready_at`、remove 技能次數門檻、喺答題時寫入 server 權威 CD，並喺 `stand` broadcast 加 `attacker`（紫色箭嘴的起點）。同時更新 `state_json` 回傳 `golden_ready_at/stand_ready_at`。當時未執行的話，聯機技能仍有次數限制、紫色箭嘴可能由錯誤起點飛出；單人模式不受影響。詳情見 `docs/ARCHITECTURE.md` 附錄。正式庫已在 2026-11-25 執行這份，並且 `state_json` 的 stand_left 子查詢已是 `p_uid`（不是 `v_uid`）。不要為這個錯字再跑整份冷卻腳本。錯字記錄在 `sql/pbr_state_json_stand_left_p_uid.sql`，只是可重複的單函數替換。
11. v7.13.0 聯機 180 秒／130 KM（正式庫已於 2026-11-25 套用，不要重跑）：當時在步驟 10 之後、**沒有人正在比賽時**，貼上 `sql/pbr_online_180s_130km.sql`。它改 `start_race`、`tick`、`official_km`、`score_answer`、`bot_km`、`bot_pace`、`bot_finish_seconds`、`submit_answer` 的終點判斷。巡航 0.56 km/s，終點 130 KM，180 秒不答題 100.8 KM。**先跑這份 SQL，再發佈** `pbr-logic.js?v=7` 同 `pbr-online.js?v=20`。未跑 SQL 就發佈的話，畫面會用 130 KM／0.56，伺服器仍是 60 KM／0.05。不要在這份之後再跑 `sql/pbr_setup.sql`、`sql/pbr_bot_fill_upgrade.sql`、`sql/pbr_bot_fill_rollback.sql` 或 `sql/pbr_score_tighten.sql`，它們會把 120 秒／60 KM 或舊分數寫回去。不改 Realtime、Exposed schemas、登入或題庫。轉向、障礙、風向、尾流仍然只是畫面。
12. v7.15.2 清理卡住的比賽／座位（**已於 2026-11-25 在正式庫執行；不要重跑**）：步驟 11 之後、**沒有人正在進行中、你仍想保留的 countdown／racing 時**，以 postgres 在 SQL Editor 先貼上 `sql/pbr_cleanup_stuck_races.sql` 一次（可重複）。它只完結「房間已關、或已過 `ends_at`、或已經沒有真人座位」但仍是 countdown／racing 的比賽（寫 `finished_at`、`apply_ranking` 只會 upsert `results`，不刪戰績），並刪掉已關房的殘餘座位，以及最新一場已是 dnf／quit 的座位（這些座位會擋 `already_in_room`）。房間仍開、未過時、仍有真人在場的比賽不會動。不要重跑 setup、bot fill、score tighten、整份 cooldown 或 180 秒檔。不要把這份同步驟 14–15 混成一檔。
13. v7.15.2 最後一位真人離開時完賽（**已於 2026-11-25 在正式庫執行；不要重跑**）：步驟 12 之後貼上 `sql/pbr_leave_finish_race.sql` 一次。它新增 `pba_pbr.finalize_open_race`，並替換 `tick`、`leave_room`、`sweep_limited`。最後一個真人座位離開時先完賽再關房（倒數走光也一樣；電腦不佔座位、不留住房間）。`tick` 即使房間已 `closed`，只要最新一場仍是 countdown／racing 也會收尾。這份檔當時的斷線寬限是 30 秒。其後 `sql/pbr_leave_on_disconnect.sql` 已於 2026-12-04 把寬限改為約 5 秒，不要重跑，也不要為了恢復 30 秒而重跑本檔。寬限過後標 `dnf` 並刪座位，之後不會再被 `already_in_room` 擋住。`already_in_room` 本身不變（仍忽略已關房的座位）；`race_locked` 仍不准用房號加入已開賽的房。賽程仍是 180 秒／130 KM／巡航 0.56。不要重跑步驟 11 或更早的 SQL。
14. v7.15.0 替身最近真人（**已於 2026-11-25 在正式庫執行；不要重跑**）：步驟 13 之後、**沒有人正在比賽時**，貼上 `sql/pbr_stand_nearest.sql` 一次。它只替換 `pba_pbr.arm_stand` 同 `pba_pbr.submit_answer_guarded`：25 KM 內最近的其他真人（前方或後方，`abs(scored_km - my_km) <= 25`），不含 `pba_pbr.bots`。冷卻、`stand_pending`、2.5 秒減速、`stand` 廣播（attacker＋target）不變。不要重跑 setup、bot fill、score tighten、整份 cooldown 或 180 秒檔。檔案本身未改。
15. v7.15.0 每人自己的題序（**已於 2026-11-25 在正式庫執行；不要重跑**）：步驟 14 之後、**沒有房間處於 countdown 或 racing 時**，貼上 `sql/pbr_per_player_shuffle.sql` 一次。務必先跑步驟 12：卡住、房間已關但仍是 `racing` 的列會令這份拒絕並不改資料。通過後它改 `snapshot_items` 主鍵為 `(race_id, user_id, ord)`（舊的共用牌組、`user_id` 為空的已結束賽事列會刪掉），並替換 `shuffle_snapshot`、`start_race`、`submit_answer`、`state_json`。開賽仍是 180 秒、終點仍是 `official_km >= 130`、巡航仍是 0.56。`state_json` 的 `stand_left` 子查詢保持 `p_uid`。題目公開列表仍然沒有 `answer_idx`。不要重跑步驟 11 或更早的 SQL。檔案本身未改。
16. v7.15.4 替身答對後減速寫入修復（**已於 2026-11-26 在正式庫執行；不要重跑**）：步驟 12–15 的四份檔已於 2026-11-25 在正式庫套用，**不要重跑**。之後已貼上 `sql/pbr_stand_guarded_fix.sql` 一次。它只替換 `pba_pbr.submit_answer_guarded`：把目標減速改為按 `race_id` + `user_id` 更新（`pba_pbr.runners` 沒有 `id` 欄）。未修前，替身已準備且答對、25 KM 內有其他真人時會整筆回滾，畫面會出現通用連線失敗、答對特效也不會出現。不要改或重跑 `sql/pbr_stand_nearest.sql` 或其他更早的 SQL。公開 RPC `pba_pbr_submit` 不用再改。
17. v7.15.5 狀態查詢提交已刪座位（**已於 2026-11-26 在正式庫執行；不要重跑**）：步驟 12–16 已套用，**不要重跑**，尤其不要重跑 `sql/pbr_stand_nearest.sql`（會蓋掉步驟 16 的 guarded 修復）。已貼上 `sql/pbr_read_state_left_fix.sql` 一次。它只替換 `pba_pbr.read_state`：`tick` 若已刪掉這位玩家的座位，回傳 `{ left: true }` 讓刪座位與關房提交。公開 RPC `pba_pbr_state` 不用再改。
18. 可選：清理已閒置過久、仍佔座位的大廳：若步驟 17 之前已留下這類 `lobby`，在只讀確認它們仍是閒置 lobby、且沒有 countdown／racing 要保留之後，以 postgres 貼上 `sql/pbr_cleanup_idle_lobbies.sql` 一次（可重複）。它不改任何函數，只關閉符合條件的閒置大廳並刪座位。不要把它與步驟 17 或其他舊檔混成一檔。
19. v7.17.0 真人上限 20（**已於 2026-11-26 在正式庫執行**）：步驟 17（與可選 18）之後已在正式庫貼上 `sql/pbr_cap20.sql` 一次，**不要重跑**。它把 `rooms.cap` 改為 20、`seats`／`runners` 的 `seat_no` 改為 1–20、`join_room` 空位分配改到 20，並更新 `state_json.room.cap`。**電腦補位目標仍是補到 6**（2–5 真人時 `6−humans`；6–20 真人不補；`bots.bot_no` 仍可是 1–5）。不要重跑步驟 1–18 的舊檔，尤其不要重跑 setup、bot fill、score tighten、180 秒檔、nearest／shuffle、read_state 修復。不改 Realtime、Exposed schemas、登入或題庫。單人你＋18 電腦、大廳 20 座網格、右側 live 名次軌道、替身命中原地微震（無後退跳）都是客戶端改動，無需新 SQL；可在套用本 SQL 前後預覽。
20. v7.18.0 Phase 1 聯機場次存檔（**已於 2026-11-26 在正式庫執行**）：步驟 19 之後已在正式庫貼上 `sql/pbr_race_archive.sql` 一次，**不要重跑**。它新增 `pba_pbr.archive_races`／`archive_roster`／`archive_submissions`／`archive_snapshot_items`／`race_nicknames`（**不**對 live rooms／races 做 ON DELETE CASCADE），並以現行 `pbr_leave_finish_race.sql` 的 `finalize_open_race` 為底加上冪等 `archive_finished_race`；`leave_room`／`tick` 在刪座位前記下暱稱。公開 RPC：`pba_pbr_teacher_races`、`pba_pbr_teacher_race_roster`（內部 `pba_is_teacher()`；EXECUTE 只給 `authenticated`，不給 `anon`；回傳暱稱，無 email／user_id）。不寫入累計「鋼鐵球競速」榜、不計成就、不解鎖課程；無短 TTL 自動刪存檔；本階段無逐題／學生「我的場次」UI。不要重跑步驟 1–19 的舊檔。不改 Realtime、Exposed schemas、登入或題庫。前端：`style.css?v=101`、`app.js?v=103`、`supabase.js?v=18`、`pbr-online.js?v=31`。
21. v7.19.0 聯機技能對齊單人（**已於 2026-11-26 在正式庫執行**）：步驟 20 之後已在正式庫貼上 `sql/pbr_skill_align.sql` 一次，**不要重跑**。**不要重跑步驟 1–20**，尤其不要重跑 archive、cap20、leave_finish、nearest、guarded stand、180s、shuffle、read_state。賽程基線仍是 **180 秒／130 KM／巡航 0.56**；本檔在基線之上加即時倍率視窗，並用分段累積（`motion_km`／`motion_at` + 視窗邊緣積分）避免視窗結束時距離跳動。

   行為摘要：
   - `score_answer` 改為即時分：`1.0 + least(greatest(combo−1,0)×0.3, 1.5) + (≤4s ? 0.5 : 0) + (黃金 ? 4.0 : 0)`（去掉舊的 2.5／6.5 烘焙爆發）。
   - 答對後開 live burst：黃金 ×3.0／3.6s；非黃金 ×2.2／2.2s。
   - 替身命中官方減速 ×0.55／2.5s（真人＋補位電腦）；距離用官方 KM 找最近目標（前後 ≤25 KM）；真人寫入仍是 `race_id + user_id`。
   - 金馬蹄鐵 pickup：公開 RPC `pba_pbr_claim_pickup`（內部 `pba_pbr.claim_pickup`）；每用戶每場每 pad 一次；同時只准一個 `pickup_until`；×1.6／3s；有速率限制與軌道進度接近檢查。
   - 新欄／表：`runners`／`bots` 的 burst／pickup／motion／slow 欄；`pba_pbr.pickup_claims`。
   - 替換：`score_answer`、`human_official_km`／`accrue_cruise`／`finish_cross_at`、`bot_official_km`、`submit_answer`、`submit_answer_guarded`、`arm_stand`、`state_json`、`tick`、`finalize_open_race`、`leave_room`（保留 archive／nickname hooks 與 cap20／fill-to-6）。
   - 公開新 RPC：`pba_pbr_claim_pickup` — `SECURITY DEFINER`，`EXECUTE` 只給 `authenticated`，revoke `public`／`anon`。
   - （步驟 21 當日）風／尾流／碰撞／轉向仍只是畫面；步驟 22 起改為官方距離。聯機仍不寫 `public.results`／累計榜、不計成就、不解鎖課程。
   - 前端（套用 SQL 後一併發佈）：`pbr-logic.js?v=8`、`pbr-online.js?v=32`、`pbr-3d.js?v=39`；聯機技能鈕順序改為左／上＝黃金迴旋、右／下＝替身攻擊。

22. v7.26.0 聯機駕駛對齊單人（**已於 2026-11-29 在正式庫執行**）：步驟 21 之後已在正式庫貼上 `sql/pbr_drive_align.sql` 一次，**不要重跑**。**不要重跑步驟 1–21**。基線仍是 **180 秒／130 KM／巡航 0.56**。

   行為摘要：
   - 新欄：`runners.surface_mult`／`contact_until`／`contact_mult`；`races.wind_angle`／`wind_until`。
   - `tick` 每 18 秒換共用風向；官方 cruise 乘 `race_wind_mult`（約 ±10%）。
   - 公開 RPC `pba_pbr_drive_sync(p_lat, p_hit)`：軟沙倍率＋障礙 `prop`（×0.55／0.8s）／騎手 `bump`（×0.9／0.3s）；`EXECUTE` 只給 `authenticated`。
   - `claim_pickup`：同一弧兩 pad 都 claim 後 `scored_km + 1`。
   - 替換／擴充：`cruise_rate`、`accrue_cruise`、`human_official_km`、`finish_cross_at`、`tick`、`state_json`、`submit_answer`、`claim_pickup`。
   - 前端一併發佈：`style.css?v=112`、`app.js?v=116`、`pbr-logic.js?v=9`、`pbr-online.js?v=35`、`pbr-3d.js?v=46`。未跑本 SQL 前，聯機 `drive_sync` 會失敗並回落為舊行為（距離唔受駕駛影響）。

23. v7.27.0 聯機累計榜＋成就（**已於 2026-11-29 在正式庫執行**）：步驟 22 之後已在正式庫貼上 `sql/pbr_results_achv.sql` 一次，**不要重跑**。**不要重跑步驟 1–22**。基線仍是 **180 秒／130 KM／巡航 0.56**。

   行為摘要：
   - `finalize_open_race` 完賽後把每位**真人**寫入 `public.results`（`scientist_id='RUN'`），累計榜 `pba_leaderboard_run` 與雲端橫幅會算入；棄權／DNF 跟 `apply_ranking` 一樣用距離名次。
   - 冪等表 `pba_pbr.public_run_exports(race_id,user_id)`；電腦不寫入。
   - `pba_identity_guard` 在交易 GUC `pba.allow_run_export=on` 時允許代寫其他學校帳的 RUN 列（仍檢查 `@lstyoungkhl.edu.hk`），否則 JWT 會把全場列改成呼叫者。
   - 同時把 finalize 的凍結距離改為帶風／軟沙／碰撞的 `human_official_km`（對齊步驟 22）。
   - **不解鎖課程**、不寫 `public.question_attempts`、不加 XP。
   - 前端：完賽／中途退出解鎖本機成就 toast（`run_first` 等）；`app.js?v=117`、`pbr-online.js?v=36`。未發佈前端前，新場已會寫入雲端累計榜，但舊頁面仍無成就 toast。

24. v7.28.0 替身唔再自己加速（`sql/pbr_stand_no_self_burst.sql`，**已於 2026-12-01 套用**）：步驟 23 之後已執行一次。**不要重跑步驟 1–24**。只改 `submit_answer`：`stand_pending` 答對時不加 `scored_km`、不開 live burst；對手減速仍由 `submit_answer_guarded` 處理。前端另有單人同款修正、名次欄 #1/#2、搖桿加大、走廊加闊、黃金單圓特效、首頁 mini 卡可讀性，以及 v7.28.1 進入流／介面修正：`style.css?v=114`、`app.js?v=119`、`pbr-online.js?v=38`、`pbr-3d.js?v=47`。

25. v7.29.0 撤退即時清座（`sql/pbr_leave_immediate.sql`，**已於 2026-12-02 套用**）：步驟 24 之後已執行一次。執行前先刪多餘的 11 引數 `pba_pbr.human_official_km`（與 15 引數版並存時，11 引數呼叫會 42725），再原封不動套用本檔。**不要重跑步驟 1–25**，亦不要重跑本檔。`leave_room` 改為先刪座位並標 quit，再 `tick`；tick 失敗則用已存在的 `finalize_open_race` 收束。本步當時的斷線寬限仍是 30 秒；步驟 27 已改成約 5 秒，不要靠重跑本檔恢復 30 秒。前端：確認離開即清本機房間；金馬蹄墊對齊伺服器 `boost_pad_s`；開跑須知改 session、換帳重看；賽中文案「撤退 RETREAT」；錯字「黃金迴旋」。Cache：`style.css?v=115`、`app.js?v=120`、`pbr-online.js?v=39`、`pbr-3d.js?v=48`、`course.js?v=34`、`track.js?v=36`、`drive.js?v=35`。

26. v7.29.1 短函數重載紀錄＋課題頁離開（**DROP 已在正式庫做完；不要重跑，不要在 MSA 執行**）：2026-12-03 已在正式 PBA 手動刪除 `accrue_cruise`（9 引數）、`cruise_rate`（5 引數）、`finish_cross_at`（10 引數）的短重載；11 引數 `human_official_km` 已在步驟 25 之前刪除。`sql/pbr_drop_short_overloads.sql` 只是這次手動 DROP 的紀錄，**不要再貼進 SQL Editor**。`CREATE OR REPLACE` 不會拆掉較短的重載；之後若有人重跑 `sql/pbr_skill_align.sql`，答對路徑的 9 引數 `accrue_cruise` 會再變 42725（答錯不經這條，所以只會答對失敗）。新的 migration 若要加帶預設值的較長簽名，必須在同一檔先 `DROP` 舊簽名。客戶端不需要新 SQL：課題頁「開設房間」改為真正呼叫離開再重試，橫幅旁補「返回房間」「離開房間」。Cache：`style.css?v=116`、`pbr-online.js?v=40`。前端要發佈才會生效；這一步本身不要部署，也不要重跑步驟 1–25。

27. v7.29.3 關頁即離開＋短斷線清座（`sql/pbr_leave_on_disconnect.sql`，**已於 2026-12-04 在正式 PBA 套用；不要重跑；絕對不要在 MSA `uzblgjlppsoiweecbvln` 執行**）：步驟 26 之後的檔。取消 `tick` 內約 30 秒賽中斷線寬限，改 5 秒心跳；大廳／倒數／比賽／結算都會刪失聯座位與暱稱；`sweep_limited` 會掃 stale seat；一併帶上 `read_state` 的 left 提交修正。不改動已套用的 `leave_room`（撤退仍即時清座）。前端：答題失敗改遊戲句；`pagehide`／`beforeunload` keepalive 呼叫 `pba_pbr_leave`。Cache：`pbr-online.js?v=42`。已隨 v7.29.3 一併上線；**不要重跑此檔或步驟 1–26**。

28. v7.29.4 答題先鎖定對錯（`sql/pbr_submit_commit_first.sql`，**已於 2026-12-04 在正式 PBA 套用；不要重跑；絕對不要在 MSA `uzblgjlppsoiweecbvln` 執行**）：步驟 27 之後的新檔（步驟 27 已於 2026-12-04 套用；本檔不取代 disconnect SQL）。只替換 `submit_answer`／`submit_answer_guarded`／`public.pba_pbr_submit`：先寫入 submissions 與 runner 判決，再把 trailing `tick`／替身減速／`publish` 放進 exception 子交易；失敗仍回已記錄狀態，唔回滾對錯。顯式傳 13／15 引數 `accrue_cruise`／`human_official_km`；**不要**重建短重載，亦**不要**重跑 `pbr_skill_align.sql`／`pbr_drop_short_overloads.sql`。不改 `leave_room`、`tick`、disconnect 5 秒寬限、計分公式。前端：點選後靜默重試一次暫態失敗；減速／完賽用玩法句；成功必走 `applyFeedback`。Cache：`pbr-online.js?v=43`。前端同 SQL 都已隨 2026-12-04 套用。不要再貼本檔，也不要重跑步驟 1–27。

29. 心跳／限速協調（`sql/pbr_presence_rate_coord.sql`，**已於 2026-12-06 在正式 PBA `rfmzuojgofcmjbestzfn` 套用；不要重跑；絕對不要在 MSA `uzblgjlppsoiweecbvln` 執行；不要重跑步驟 1–28**）：步驟 28 之後已執行。已入座時，`read_state`／`drive_sync` 先更新 `last_seen_at`；若該動作每分鐘額度已滿，回 `{ ok: true, presence_only: true }` 而非 `rate_limited`，避免 5 秒斷線清座誤踢仍在比賽／答題的學生。不恢復約 30 秒寬限；關頁仍靠前端 `pagehide` leave。前端（v7.29.7 已上線）：合併短時間重複的 state／Realtime refresh、drive_sync 空閒約 2.1 秒、比賽中背景同步唔彈「操作過於頻繁」。Cache：`pbr-online.js?v=45`、`style.css?v=119`、`app.js?v=122`、`pbr-3d.js?v=51`。同版課堂用字：擊破、2D 賽道、冷卻 N 秒、未完賽、「請稍候再試」；底欄／側風／名次加大；viewport-fit=cover；刪死頁 `#pbr-join`。

本機驗證用獨立資料庫 `pba_pbr_test`，見 `tests/pbr/`。那些測試不是正式多帳號、iPad 或 Wi‑Fi 驗收。`sql/` 同 `tests/` 留在 git，不會進 Vercel 或 Pages 的靜態檔；這兩個前綴在 `vercel.json` 直接回 HTTP 404。

## 波紋對決聯機（初次啟用執行一次）

1. 只可於官方 PBA Supabase 專案（`rfmzuojgofcmjbestzfn`）→ **SQL Editor** 執行 `sql/hamon_online_setup.sql` 一次（**絕對不要**於 MSA `uzblgjlppsoiweecbvln` 執行）。
2. 會建立獨立 schema `pba_hamon`、`public.pba_hamon_*` security-invoker RPC 及 `realtime.messages` 私人頻道 RLS；**不要**將 `pba_hamon` 加進 Exposed schemas，亦**不要**改動 Realtime「Allow public access」。
3. 兩部以上裝置登入學校帳號後，用房號、`?hamon=XXXX` 邀請連結或投射 QR Code 即可於大廳（含課題同步、電腦補位）展開 2v2–5v5 即時對決。

## 附錄：舊版 GAS 架構（已停用，僅供歷史參考）

v5 之前，後端是兩支 Google Apps Script：`Code1_Auth.gs`（SSO 登入閘道）與 `Code2_Store.gs`（成績/題庫/排行榜）。**現已全面由 Supabase 取代，不需要再部署任何 Apps Script**；`gas/` 資料夾保留僅供參考，不回檔也無需改動。

- 對應的指令碼專案（Code1 / Code2 的 Web app URL）可保留不動；若日後重架，也可從 Apps Script 專案清單刪除，不影響現行網站。
- `js/gas-sync.js` 現僅為 gviz 題庫載入器（GAS SSO/成績/排行榜已退役，`v6` 精簡至 75 行）；`js/vendor/supabase.min.js` 為本地 SDK（不再從 CDN 載入，避免 GAS fallback）。
- `modal-domain` / `modal-route` 已退役（`v6` 改獨立頁 `screen-adv` / `screen-routes`，`screen-zone` / `screen-race` 仍為對戰細節頁）；`demo/` 僅本地預覽，永不提交/部署（`.gitignore` / `.vercelignore` / `deploy_pages.sh` 已排除）。
- ⚠️ **勿刪 `js/theme.js` 中的 `authUrl` / `storeUrl`**：現行 `isConfigured()` 僅檢查 `storeUrl` 用於題庫開關（實際資料走公開 gviz API，不會呼叫 GAS 伺服器）。待日後程式碼移除這層依賴後，才可清空。

完成。オラオラ！
