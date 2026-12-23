# sql/ — 聯機資料庫改動紀錄

> **封存位置（2026-12-24）：** 所有歷史 `.sql` 檔已統一歸入 [`archive/`](archive/)；以下檔名均位於 `sql/archive/`。

呢個資料夾係已經喺官方 PBA 資料庫執行過嘅補丁紀錄，**唔係**而家要逐份再跑嘅清單。網站上線唔會用呢啲檔（唔會傳到 Vercel／Cloudflare）。

執行次序同已套用日期見 [`docs/DEPLOY.md`](../docs/DEPLOY.md)「Ball Run 聯機」步驟。

## 重要

- 只可喺官方 PBA 專案執行（`rfmzuojgofcmjbestzfn`）。**絕對不要**喺 MSA（`uzblgjlppsoiweecbvln`）執行。
- 幾乎全部都已經執行過，**不要重跑**。舊檔再跑可能會把過時規則寫返去（例如 120 秒／60 KM、舊計分），或蓋掉後來嘅修復。

## 特別檔案

| 檔案 | 說明 |
|---|---|
| `pbr_preflight.sql` | 只讀檢查，唔會改資料。核對資料庫時先睇呢份。 |
| `pbr_rollback.sql` | 拆除成套聯機先用。平時唔好跑。 |
| `pbr_bot_fill_rollback.sql` | 拆除電腦補位；再跑會把舊嘅 120 秒／60 KM 寫返去。平時唔好跑。 |
| `pbr_setup.sql`、`pbr_bot_fill_upgrade.sql`、`pbr_score_tighten.sql`、`pbr_stand_nearest.sql` | 已過時，或會蓋掉後續修復。絕對不要重跑。 |
| `pbr_drop_short_overloads.sql` | 短函數重載已刪除嘅紀錄。不要重跑。 |
| `pbr_cleanup_idle_lobbies.sql` | 可選清潔工具（DEPLOY 步驟 18）。正式庫未必跑過；只關閒置大廳，唔改遊戲規則。 |
| `pbr_presence_rate_coord.sql` | 心跳／限速協調。已於 2026-12-06 在正式 PBA 執行。不要重跑。 |
| `pbr_online_stability.sql` | Ball Run 穩定性補丁（15 秒斷線寬限、提高技能限速、優先鎖定前方 25 KM 對手）。已於 2026-12-17 在正式 PBA（`rfmzuojgofcmjbestzfn`）執行。不要重跑，絕不要於 MSA 執行。 |
| `hamon_online_setup.sql` | **已封存歷史**（波紋對決已於 2026-12-23 移除）。保留作歷史紀錄，不要重跑。 |

其餘 `pbr_*.sql` 都係已套用嘅增量補丁，留低做紀錄。
