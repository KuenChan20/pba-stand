# Physics Bizarre Adventure

教學站官方本機資料夾。線上：[pba-stand.vercel.app](https://pba-stand.vercel.app)、[pba-stand.pages.dev](https://pba-stand.pages.dev)。GitHub：`KuenChan20/pba-stand`。

- 說明同部署步驟：[`docs/README.md`](docs/README.md)、[`docs/DEPLOY.md`](docs/DEPLOY.md)、[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- 聯機資料庫補丁紀錄：[`sql/README.md`](sql/README.md)（已執行嘅檔唔好再跑，亦唔好喺 MSA 執行）
- 確認後先 `git push origin main`（Vercel 自動上線），再跑 `./tools/deploy_pages.sh`。唔好用 `wrangler pages deploy .`

本機、GitHub 同線上要保持一致。
