# docs/ — 索引 Index

本資料夾存放文件、題庫工作檔、來源素材與參考資料。
大部分檔案**唔會**部署（`.vercelignore` 已排除 `docs/`），亦**唔會**全部入 git。

## 相關資料夾

- [`sql/README.md`](../sql/README.md)：聯機資料庫補丁紀錄。已執行嘅檔唔好再跑。
- `supabase/`：更早期嘅資料庫遷移，只留本機、唔入 git。唔好同 `sql/` 混用，亦唔好再跑。

## 進 git 追蹤（GitHub 備份）

| 檔案 | 角色 | 備註 |
|---|---|---|
| `ARCHITECTURE.md` | 主架構文件（含 DB schema、版本歷史、GAS/Supabase 流程） | 只有架構本身改變（檔案／模組、資料流、schema、部署）先更新相關一節；版本列寫入 [`../sql/archive/ARCHITECTURE-evolution.md`](../sql/archive/ARCHITECTURE-evolution.md) |
| `DEPLOY.md` | 部署與日常維護（Sheet/SQL/老師步驟） | 部署流程改動時更新 |
| `GAME_DESIGN.txt` | 遊戲設計與機制說明（戰鬥、技能、成長、Ball Run） | 玩法改動時更新 |
| `README.md` | 本索引 | — |
| `RACE3D.md` | **單人 Ball Run 3D 交接文件**（模組、常數、fallback、測試、TODO） | 改 3D 前必讀 |
| `questions_v2.csv` | **現行主題庫（canonical）**：860 題 = 43 課題 × 20 | 匯入 Google Sheet `questions` 分頁用 |

## 歷史紀錄（`sql/archive/`，有 git 追蹤、唔會部署）

- [`../sql/archive/AGENTS-CHANGELOG.md`](../sql/archive/AGENTS-CHANGELOG.md)：原 `AGENTS.md` 嘅 Ball Run 逐版紀錄
- [`../sql/archive/ARCHITECTURE-evolution.md`](../sql/archive/ARCHITECTURE-evolution.md)：原 `ARCHITECTURE.md` §17 架構演進表
- [`../sql/archive/ARCHITECTURE-sql-appendix.md`](../sql/archive/ARCHITECTURE-sql-appendix.md)：原 `ARCHITECTURE.md` 嘅 SQL 附錄

放喺 `sql/archive/` 係因為 `docs/` 只追蹤上面白名單；`sql/` 有 git 追蹤，而且 Vercel／Pages 都唔部署。

## 只留本機（唔入 git，仍會被工具／流程使用）

| 檔案 | 角色 | 用途 |
|---|---|---|
| `question_new.csv` | 離線題庫來源（theme.js 內建題） | `tools/build_15.py`、`tools/integrate_topics.js` 讀取 |
| `topic_codes.csv` | 課題 ↔ 科學家對照表 | `tools/build_15.py` 讀取；機讀 mapping |
| `scientist_bios.md` | 科學家生平素材 | 內容來源（人工） |
| `文案優化分析.md` | 文案優化分析 | 參考 |
| `_DSE Physics Formulae.docx` | DSE 公式表 | 參考（Word，AGENTS 禁止提交） |

## 工作流程提示

- **改題目**：編輯 `questions_v2.csv` → 匯入 Google Sheet `questions` 分頁（檔案 → 匯入 → 取代目前工作表）。學生重新整理即生效。
- **改離線題庫**：改 `question_new.csv` → 跑 `tools/build_15.py`（必要時）→ `tools/integrate_topics.js` 重新產生 `js/theme.js`。
- **改 docs 追蹤政策**：編輯根目錄 `.gitignore` 嘅 `docs/*` 白名單。
- **Ball Run 聯機 SQL**（setup、電腦補位、計分收緊均已在正式庫執行；見 `ARCHITECTURE.md` §19）：`sql/pbr_preflight.sql`、`sql/pbr_setup.sql`、`sql/pbr_rollback.sql`、`sql/pbr_bot_fill_upgrade.sql`、`sql/pbr_bot_fill_rollback.sql`。說明在 `ARCHITECTURE.md` §19 同 `DEPLOY.md`。這些檔不進靜態站。`supabase/` 仍然不入 git。
- 想加新 docs 檔案並入 git：喺 `.gitignore` 加 `!docs/<檔名>`，再 `git add -f docs/<檔名>`。
