# Physics Bizarre Adventure

教學站官方本機資料夾。線上：[pba-stand.vercel.app](https://pba-stand.vercel.app)、[pba-stand.pages.dev](https://pba-stand.pages.dev)。GitHub：`KuenChan20/pba-stand`。

- Agent 開工先睇：[`AGENTS.md`](AGENTS.md)（唯一入口）。「而家係點」嘅詳細說明：[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)。改完通常只需要對齊呢兩份。
- 老師參考用：[`docs/GAME_DESIGN.txt`](docs/GAME_DESIGN.txt)（玩法）、[`docs/DEPLOY.md`](docs/DEPLOY.md)（部署步驟）、[`docs/RACE3D.md`](docs/RACE3D.md)（Ball Run 3D）。同架構說明唔一致時，以架構說明為準。
- 文件分工：[`docs/README.md`](docs/README.md)
- 聯機資料庫補丁紀錄：[`sql/README.md`](sql/README.md)（已執行嘅檔唔好再跑，亦唔好喺 MSA 執行）
- 確認後先 `git push origin main`（Vercel 自動上線），再跑 `./tools/deploy_pages.sh`。唔好用 `wrangler pages deploy .`

本機、GitHub 同線上要保持一致。
