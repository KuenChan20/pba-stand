# docs/ — 索引 Index

本資料夾存放文件、題庫工作檔、來源素材與參考資料。

## 文件分工（2026-12-11 起）

- **唯一入口：** 根目錄 [`../AGENTS.md`](../AGENTS.md)。任何 agent 開工先睇呢份。
- **「而家係點」嘅唯一詳細說明：** [`ARCHITECTURE.md`](ARCHITECTURE.md)（檔案、資料流、現行玩法 §22、現行部署）。
- 改完通常**只需要對齊上面兩份**，唔使每次同步晒所有文件。
- **老師參考用：** `GAME_DESIGN.txt`、`DEPLOY.md`、`RACE3D.md`。agent 唔使每次更新；同 `ARCHITECTURE.md` 唔一致時，以 `ARCHITECTURE.md` 為準。
- **歷史紀錄：** `sql/archive/`，唔係現行說明。
- **資料庫安全提醒：** [`../sql/README.md`](../sql/README.md)，講邊啲 SQL 唔好再跑。
- 根目錄 `README.md` 同本索引只係指路。

大部分檔案**唔會**部署（`.vercelignore` 已排除 `docs/`），亦**唔會**全部入 git。

## 相關資料夾

- [`sql/README.md`](../sql/README.md)：聯機資料庫補丁紀錄。已執行嘅檔唔好再跑。
- `supabase/`：更早期嘅資料庫遷移，只留本機、唔入 git。唔好同 `sql/` 混用，亦唔好再跑。

## 進 git 追蹤（GitHub 備份）

| 檔案 | 角色 | 備註 |
|---|---|---|
| `ARCHITECTURE.md` | **「而家係點」嘅唯一詳細說明**（檔案、資料流、DB schema、GAS/Supabase 流程、現行玩法 §22、現行部署） | 檔案／模組、資料流、schema、部署或玩法規則改變時更新相關一節；版本列寫入 [`../sql/archive/ARCHITECTURE-evolution.md`](../sql/archive/ARCHITECTURE-evolution.md) |
| `DEPLOY.md` | 老師參考：部署與日常維護（Sheet/SQL/老師步驟） | 唔使每次同步；以 `ARCHITECTURE.md` 為準 |
| `GAME_DESIGN.txt` | 老師參考：遊戲設計與機制說明（戰鬥、技能、成長、Ball Run、波紋對決） | 唔使每次同步；以 `ARCHITECTURE.md` 為準 |
| `README.md` | 本索引（只係指路） | — |
| `RACE3D.md` | 老師參考：Ball Run 3D 交接文件（模組、常數、fallback、測試、TODO） | 改 3D 前可參考；唔使每次同步；以 `ARCHITECTURE.md` 為準 |
| `questions_v2.csv` | **現行主題庫（canonical）**：855 題，43 課題；多數每課 20 題，1A-1 有 18 題、1A-2 有 19 題、3A-3 有 18 題。內容跟雲端題庫一致 | 匯入 Google Sheet `questions` 分頁用 |

## 歷史紀錄（`sql/archive/`，有 git 追蹤、唔會部署）

- [`../sql/archive/AGENTS-CHANGELOG.md`](../sql/archive/AGENTS-CHANGELOG.md)：原 `AGENTS.md` 嘅 Ball Run 逐版紀錄
- [`../sql/archive/ARCHITECTURE-evolution.md`](../sql/archive/ARCHITECTURE-evolution.md)：原 `ARCHITECTURE.md` §17 架構演進表
- [`../sql/archive/ARCHITECTURE-sql-appendix.md`](../sql/archive/ARCHITECTURE-sql-appendix.md)：原 `ARCHITECTURE.md` 嘅 SQL 附錄

放喺 `sql/archive/` 係因為 `docs/` 只追蹤上面白名單；`sql/` 有 git 追蹤，而且 Vercel／Pages 都唔部署。

## 只留本機（唔入 git，仍會被工具／流程使用）

| 檔案 | 角色 | 用途 |
|---|---|---|
| `question_new.csv` | 舊 645 題離線稿（43×15）。不是現行題庫 | `tools/integrate_topics.js` 仍讀它來改課題歸屬，不會用 855 題重生 `theme.js`。不要當來源 |
| `topic_codes.csv` | 課題 ↔ 科學家對照表 | `tools/build_15.py` 讀取；機讀 mapping |
| `scientist_bios.md` | 科學家生平素材 | 內容來源（人工） |
| `文案優化分析.md` | 文案優化分析 | 參考 |
| `_DSE Physics Formulae.docx` | DSE 公式表 | 參考（Word，AGENTS 禁止提交） |

## 工作流程提示

- **改題目**：編輯 `questions_v2.csv` → 匯入 Google Sheet `questions` 分頁（檔案 → 匯入 → 取代目前工作表）。學生重新整理即生效。
- **改離線題庫**：改 `docs/questions_v2.csv`（855 題），再同步 `js/theme.js` 的對應題。不要跑 `tools/build_15.py` 或 `tools/integrate_topics.js` 去重生 `theme.js`。`data/_sync_theme.py` 仍指向舊資料夾 `/Users/kuenchan/Desktop/Project/Physics Bizarre Adventure` 同 860 題的 `data/question_bank_v2.csv`，未改路徑之前不要跑。
- **改 docs 追蹤政策**：編輯根目錄 `.gitignore` 嘅 `docs/*` 白名單。
- **Ball Run 聯機 SQL**：正式庫已套用，包括其後的 180 秒／130 KM。不要重跑 `sql/pbr_setup.sql`、`sql/pbr_bot_fill_upgrade.sql`、`sql/pbr_score_tighten.sql`（會寫回 120 秒／60 KM）。完整「不要重跑」清單見 `sql/README.md`。說明在 `ARCHITECTURE.md` §19 同 `DEPLOY.md`。這些檔不進靜態站。`supabase/` 仍然不入 git。
- 想加新 docs 檔案並入 git：喺 `.gitignore` 加 `!docs/<檔名>`，再 `git add -f docs/<檔名>`。
