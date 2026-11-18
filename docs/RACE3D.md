# RACE3D — 單人 Ball Run 3D 交接文件（v7.0）

> 給下一位 agent／將來的自己。正式架構說明在 `ARCHITECTURE.md` §20，玩法在
> `GAME_DESIGN.txt` §11。改動前先讀本文件，避免破壞 fallback 或版本號。

## 1. 這是什麼

單人 Steel Ball Run 由 2D 車道改為 Three.js r170 第三人稱 3D 賽道。
**聯機模式仍然是 2D**（`js/pbr-online.js` 未改），不要順手把 3D 套入聯機。

## 2. 檔案地圖

```
js/pbr-3d.js             場景／相機／PMREM／粒子／輸入／PBR3D API
js/race3d/track.js       世界：泥路、台地、仙人掌、石、旗；程序化 albedo+normal
js/race3d/horse.js       8 匹原創西部造型；v7.0 起主體用 CapsuleGeometry
js/race3d/drive.js       慣性、轉向、進度、步態
js/race3d/course.js      路線長度、賽段表
js/race3d/frame.js       鏡頭跟拍
js/race3d/particles.js   塵土 InstancedMesh
js/race3d/shade.js       MeshStandardMaterial 快取（`toonMat` 名稱保留）
js/vendor/three.module.js Three.js r170（1.28 MB，必須入 git）
```

相關但不屬於 3D 的檔案：`js/app.js`（橋接與玩法）、`index.html`（import map、
3D DOM）、`css/style.css`（`body.race3d-on` 區塊）。

## 3. 開關與 fallback（改動時必看）

優先次序：

1. `?race3d=0`（URL 參數）
2. `localStorage.pba_race3d = '0'`
3. `theme.race3d === false`
4. 自動檢查：`HTMLScriptElement.supports('importmap')`、WebGL context

任何一項失敗 → `setRace3dMode(false)`，`body` 變成 `race3d-off`，2D 車道
`#race-track` 會顯示。**`#race-track`、`#race-console`、`#race-topbar` 不能刪**，
它們是 fallback 的本體。

3D 中途失敗：
- `PBR3D.start()` 回 `false` → `kickRace3D()` 立即切 2D
- module 5 秒內未載入 → `kickRace3D()` timeout 切 2D
- WebGL context lost → `pbr-3d.js` 顯示 fail 面板，賽事仍可繼續

## 4. 玩法常數（`js/app.js`）

| 常數 | 值 | 意義 |
|---|---|---|
| `RUN_PLAYER_BASE_SPEED` | 0.30 | km/s，120 秒約 36 KM |
| `RUN_DIST_CORRECT` | 1 | 每題即時 KM |
| `RUN_COMBO_KM` / `CAP` | 0.3 / 1.5 | 連打加成 |
| `RUN_BURST_MULT` / `DURATION` | 2.0 / 2s | 普通答對爆發 |
| `RUN_GOLDEN_BURST_MULT` / `DURATION` | 2.2 / 3s | 黃金回旋爆發 |
| `RUN_GOLDEN_CHARGES` / `COOLDOWN` | 3 / 3s | 每場次數／冷卻 |
| `RUN_STUMBLE_MS` / `MULT` | 1200ms / 0.5 | 答錯減速 |
| `RUN_GATE_EVERY` / `COUNT` | 10 / 5 | 題目閘（10–50 KM） |
| `RUN_AI_*` | 見檔案 | AI 速度、答題間隔、+1.5 KM、15% skip |

題目閘流程：
`raceTick()` → `maybeOpenGate()` → `openGateQuestion()` → `renderRunQuestion()`
→ `runAnswer()` → `raceAdvance()`（若 `gatePending` 再開下一閘）。

**不要**改回固定秒數出題；空間觸發是刻意設計（避免打斷轉向節奏）。

## 5. HUD 元素（不要改 ID）

`#race-timer`、`#race-rank`、`#race-rank-badge`、`#race-gap`、`#run-qnum`、
`#run-combo`、`#run-combo-num`、`#tusk-act`、`#btn-golden-spin`、
`#golden-spin-left`、`#race-btn-burst`、`#race-btn-left`、`#race-btn-right`、
`#race-status`（sr-only live region）、`#race-console`、`#race-track`。

## 6. 渲染／效能

- `MeshStandardMaterial` + `scene.environmentIntensity = 0.85`（PMREM 由程序化天空生成）
- 陰影：`PCFSoftShadowMap`，桌面 2048／觸控 1024
- 自適應 DPR：`qualityCap` 1.25 → 0.72，frame-time EMA
- 預算：draw calls < 90、triangles < 150k、iPad 9 ≥30fps
- 測試 hook：`PBR3D.renderOnce()` 同步畫一格；`PBR3D.debug()` 回傳狀態

## 7. 本機驗證

```bash
node --check js/app.js
node --check js/theme.js
for f in js/pbr-3d.js js/race3d/*.js; do node --input-type=module --check < "$f"; done
python3 -m http.server 8811
```

登入 gate 的本機繞道（**只在 console，不要入 code**）：

```js
SupabaseAuth.user = { email: 'test@lstyoungkhl.edu.hk' };
SupabaseAuth.isConfigured = false;
initRace(0);
```

檢查：5 道閘、黃金回旋 3 次、答錯減速、`?race3d=0` 2D fallback、完成結算。

## 8. 版本號／部署

改 `css/style.css` → bump `index.html` 的 `css/style.css?v=`；
改 `js/app.js` → bump `app.js?v=`；
改 `js/pbr-3d.js` 或 `js/race3d/*` → bump `pbr-3d.js?v=` 及 import 內的 `?v=`；
改 `js/theme.js` → bump `theme.js?v=`。

`tools/deploy_pages.sh` 的 `required` 已包含 3D 檔案；不要把 `three.module.js` 改成 CDN
（CSP 與離線可靠性都會變差）。

## 9. 未完成 / 下一步（M3、M4）

- 超車慢鏡、名字 callout
- 尾流 Draft 計量
- 路邊鋼球拾取（+1 黃金回旋）
- 最佳成績鬼影
- 新成就：`run_overtake5`、`run_draft`、`run_nowrong`、`run_sub90`
- 聯機 3D（要另外評估，現時聯機 2D 正常）
- 更豐富的 PBR 貼圖與馬匹動畫

## 10. 禁區

- 不要 `git add -f` `supabase/`、`data/`、`docs/`（除白名單）
- 不要把 Three.js 改成 CDN；不要加新 CDN 而不更新 `_headers` / `vercel.json`
- 不要刪 `#race-track` / `#race-console`（fallback）
- 不要在 `pbr-3d.js` 內結束賽事；60 KM／120 秒仍由 `app.js` 控制
- 不要改聯機 `js/pbr-online.js` 當作 3D 的一部分
