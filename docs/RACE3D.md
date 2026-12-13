# RACE3D — 單人 Ball Run 3D 交接文件（起源 v7.0；之後有 v7.34.0、v7.34.1，2026-12-11 起波紋對決共用 `race3d/shade.js`）

> **參考文件（2026-12-11 起）：** 本文件留俾老師自己睇，agent 唔使每次改動都同步佢。如果同 [`ARCHITECTURE.md`](ARCHITECTURE.md) 唔一致，以 `docs/ARCHITECTURE.md` 為準。

> 給下一位 agent／將來的自己。正式說明在 `ARCHITECTURE.md` §20（玩法 §22）。
> 改 3D 前可參考本文件，避免破壞 fallback。

## 1. 這是什麼

單人 Steel Ball Run 由 2D 車道改為 Three.js r170 第三人稱 3D 賽道。
聯機自 v7.3.0 起亦共用同一個 3D 場景（`PBROnline` adapter）；server 規則仍權威。2D lane 只作 fallback。

## 2. 檔案地圖

```
js/pbr-3d.js             場景／相機／PMREM／粒子與碎片／音效／輸入／PBR3D API
js/race3d/track.js       世界：暖沙路、層岩峽谷、路牌、仙人掌、直立金馬蹄、旗幟
js/race3d/horse.js       11 款西部造型；Lathe 馬身、雙關節四肢、彎簷帽＋波動披風＋3D 金光環
js/race3d/drive.js       慣性、轉向、進度、步態
js/race3d/course.js      路線長度、賽段表
js/race3d/frame.js       鏡頭跟拍
js/race3d/particles.js   卡通雲塵土 InstancedMesh（520）＋ 3D 破碎飛濺池（DEBRIS_MAX=96）
js/race3d/shade.js       3／4 階 MeshToonMaterial + DataTexture 卡通著色與共用墨線（金屬保留 PBR）
js/vendor/three.module.js Three.js r170（1.28 MB，必須入 git）
```

相關但不屬於 3D 的檔案：`js/app.js`（橋接與玩法）、`index.html`（import map、
3D DOM）、`css/style.css`（`body.race3d-on` 區塊）。

共用：`js/hamon/arena.js`、`js/hamon/characters.js`（波紋對決，見 `ARCHITECTURE.md` §21）亦 import `race3d/shade.js`，但**冇帶 `?v=`**。改 `shade.js` 會同時影響波紋對決。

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

## 3.5 v7.7.0 賽道與效能更新

- 跑道收窄：`ROAD_HALF 22`／`SHOULDER_HALF 30`／`PLAY_HALF 20`／`POST_LAT 26`；
  `pbr-3d.js LANES ±16`（10 條）、`GRIP_HALF 12`／`SAND_HALF 19`。
  所有 obstacle／boost／風旗／地標 lateral 已按比例重新分佈，**改數字要一齊改**。
- 新增場景 kit（`track.js`）：`addTrackEdges`（路緣＋16m 木樁＋繩）、
  `addGates`（START／兩段／FINISH）、`addLandmarks`（風車／岩拱／廢鎮）、
  `addRidge`／`addClouds`（遠山＋雲）。`buildWorld()` 回傳 `ridge`/`clouds`，
  `pbr-3d.updateAtmosphere()` 按 stage 著色。
- 金馬蹄加垂直光柱（`boostKit.beam`），pbr-3d 更新與拾取時一齊隱藏。
- 相機：back 6.6／height 2.8／lookAhead 8.0／FOV 54 + 9×speedNorm。
- 對手：3D 最多 6 匹（`host.maxOpponents`），HUD 名次仍是 10+1；
  `createHorse(THREE, i, i !== 0)` — 對手用 low-detail rig；
  `setInk(index === 0)` 只玩家有墨線。
- 幾何快取：`horse.js` 的 box/cyl/cap/sph 以參數 memoize；金環／pulse 共用 geometry。
- 陰影：只有馬身／腿／騎手／帽／披風 cast shadow。
- 實測活躍畫面（1072×922、DPR2、desktop）：calls 125 avg／153 max、
  tris 225k、geometries 65、textures 19、60fps。iPad 實際幀率仍由用家確認。
- `finishRun()` XP table 必須有 11 項（solo 10 對手）；`PERFECT` 要有作答；
  `rr-stamp` r1–r11 都要有樣式。

## 3.6 v7.8.0 技能與充能

- 黃金回旋／替身攻擊開場各 **1 次**，上限 3 次；**每次答啱各 +1**，
  移除所有計時回充（`rechargeGolden`/`rechargeStand` 已刪）。
  答錯唔儲力，但**開題用咗嗰次黃金會即時退回**（已有次數唔扣）；
  聯機由 `sql/pbr_answer_no_penalty.sql` 處理。
- 兩個按button放大並固定右下角 `.race-skill-stack`；聯機按鈕唔再喺題目卡入面。
- 開跑前 `#modal-race-brief` 說明技能用途（v7.11.1 起：單人喺按「開始比賽」後顯示、聯機喺首次入大廳顯示；每節 session 一次，右上 `?` 可重開；已移除「下次不再顯示」及 `save.raceBriefSeen`）。
- 聯機充能由 server 決定：`state_json.you.stand_left` 係權威數值，
  `submit_answer_guarded()` 答啱時同時回充 golden/stand；需執行
  `sql/pbr_skills_recharge.sql`。**答錯唔回充** — 若 gold 用盡，
  單人模式下題目只由黃金回旋觸發，該場剩餘時間不能再答題（刻意設計）。

## 3.7 v7.9.0 手感和技能

- 轉向：`MAX_YAW .52`、`YAW_RATE 12`、`GRIP 7.5`、`STEER_SPEED 24`；
  搖桿死區 8%、幅度 42%。44m 賽道下約 0.7 秒可橫越半幅。
- 起點龍門文字「STEEL BALL RUN」，分段「第二段／第三段」，終點「終點」。（v7.13.1 已移除起點／分段龍門，只留終點拱門。）
- 題目：每場 `served` 記錄用 `qid` 防重複；全部出完先 reshuffle；`retryQueue` 已停用。
- 單人自選科學家：`#screen-run-sci`，2–10 位，`route.custom=true`、
  `route.sids` 餵 `buildRoutePool()`；標題 MIXED；對手以所選科學家打頭。
- 技能：`RUN_STATE.pendingSkill` 決定答啱後生效邊個技能。Golden Spin 先播
  `playRaceGoldenFX('race-golden-fx')` 0.9s 才開題；Stand Attack 立即開題，
  答啱先 `executeStandAttack()`。答錯退回扣咗嗰次，任何答啱兩技能各 +1。
- 紫色射線：`pbr-3d.js` 的 `standBeam` CylinderGeometry（additive），
  `standBurst(index)` 由玩家指向對手，0.48s 淡出；命中 `standFx` 衝擊環。
- 音效：`audio/sfx/stand_attack.mp3`（2.016s），theme `audio.sfx.stand_attack`、
  `SFX_DUR.stand_attack`；聯機收到 `stand` broadcast 時全場撥放。

## 3.8 v7.9.1 開跑前說明與文案

- `#modal-race-brief` 由 `PBARunBrief.show()` 每次手動開啟，不再記錄已讀。
  v7.11.1 修正：唔再喺入 Ball Run 模式選單時自動彈；改用
  `PBARunBrief.maybeShow(onConfirm)` + session flag `raceBriefSeen` —
  單人喺 `startRunTopics()` 按開始後、聯機喺首次進大廳時各顯示一次。
  自動模式只有確認按鈕會 `onConfirm()`（開始單人賽事）；背景／Esc 只關閉。
  聯機房離開 `lobby` 時 `PBARunBrief.close()` 避免遮住 3 秒倒數。
- 說明文案改書面語；同步清理 Ball Run 周邊口語（tooltip、賽道選擇、
  自選科學家、3D fallback、場內提示、聯機錯誤）。
- 賽道選擇說明不再寫死 60 KM（單人終點由 `RUN_STATE.goal` 決定，現為 130 KM）；
  `updateRaceDist()` fallback 改用 `RUN_DIST_GOAL`。
- `app.js?v=92`、`pbr-online.js?v=15`；無 SQL／玩法數值改動。

## 3.9 v7.10.0 自選課題與 Online HOST

- 單人 Ball Run 不再顯示 9 張領域路線卡；`#screen-routes` 改為按 9 個 `ZONES`
  分組的 43 張課題卡，資料來自 `theme.js` 的 `topics`（每位科學家 1–3 個課題，
  例如焦耳 `1B-1 內能`、`1B-2 物態變化`）。
- 每張卡顯示課題編號／中英文名／科學家／題數；可跨領域選 2–10 個，
  已選卡有 `.picked` 狀態，`#run-topic-note` 即時顯示數量。
- `startRunTopics()` 建立 `route.topics`（所選課題）＋去重 `route.sids`；
  `buildRoutePool()` 以 `q.topic` 過濾題目，無 topic 標記時 fallback 該科學家全池。
- 賽道主題跟第一個課題所屬領域；賽事標題顯示
  `MIXED · N 個課題 · 130 KM` 及頭 3 個課題名。
- 移除 `#screen-run-sci`、`#modal-route`、舊 `renderRouteGrid()`／route card
  選擇邏輯；HOME CTA 改「選擇課題」。
- Online HOST 修正：`#screen-pbr-sci` 係獨立 `.screen`，已加入 `SCREENS` 及
  bottom tab map；HOST → `go('pbr-sci')`、返回 → `show('pbr-join'); go('pbr')`、
  用領域開房 → `show('pbr-routes'); go('pbr')`。
- `style.css?v=89`、`app.js?v=93`、`pbr-online.js?v=16`；無 SQL／玩法數值改動。

## 3.10 v7.11.0 聯機課題房與課題卡

- 新增 SQL migration `sql/pbr_topic_rooms.sql`（需人手執行，內容見
  `ARCHITECTURE.md` 附錄）：`rooms.topics text[]`、
  `pba_pbr_create_topic_room(p_route,p_sids,p_topics)`、`state_json.room.topics`。
- 聯機 HOST 只保留課題制：`#screen-pbr-sci` 改用 `PBARunBridge.getTopicGroups()`
  與 `topicCardHTML()`，2–10 個課題；移除科學家 picker、9 路線 host 及
  `#pbr-routes` panel。
- `localBank()` 若有 `room.topics`，以 `{sids, topics}` 交 `collectRouteBank()`
  過濾；舊 route room（無 topics）仍用原本 route/sids 邏輯。
- 單人＋聯機共用課題卡：英文名主標題、中文名副標題、`SCIENTIST · English Name`
  標記、移除題數；科學家 `thumbOf(file)` 作半透明背景圖，加深色漸變。
- 英文領域名作分組主標題、中文作副標題。
- `style.css?v=90`、`app.js?v=94`、`pbr-logic.js?v=6`、`pbr-online.js?v=17`。

## 3.11 v7.11.1  Ball Run UX

- 須知時機見 §3.8；`PBARunBrief` 公開 `show()` / `maybeShow(onConfirm)` / `close()`。
- 課題卡頁 `#screen-routes` 同 `#screen-pbr-sci` 的數量說明＋CTA 仍然包在 `.picker-actions`。
  v7.15.0 起這個 wrapper 放在頂部 `.picker-toolbar`（返回在左，數量同 CTA 在右），不再貼底。
  改版面時保留 toolbar 同 `.picker-actions`，否則 iPad 又要捲動先見到開始／開房。
- `.tut-title` 字型加入 `'Noto Serif TC'`；中文標題唔好再 fallback 去 generic serif。
- `style.css?v=91`、`app.js?v=95`、`pbr-online.js?v=18`。

## 3.12 v7.12.0  技能閘門與特效

- **技能冇次數**：單人同聯機都移除 `goldenLeft`／`standLeft`／`golden_left`／`stand_left` 的前端依賴。按掣即出題；答對即刻發動，答錯即刻 CD。
  - 單人：黃金答對 3 秒／答錯 5 秒；替身答對／答錯 6 秒（`RUN_GOLDEN_COOLDOWN`、`RUN_GOLDEN_WRONG_COOLDOWN`、`RUN_STAND_COOLDOWN_MS`、`RUN_STAND_WRONG_COOLDOWN_MS`）。
  - 聯機：server 權威 `runners.golden_ready_at/stand_ready_at` 經 `state_json.you` 傳出；client `updateGoldenUI()`／`updateStandUI()` 每秒 4 次更新 button label 同 disabled。SQL 見 `sql/pbr_cooldown_skills.sql`（附錄）。
- **冇中央圖片彈窗**：`#race-golden-fx`／`#pbr-golden-fx` 同 `.rg-*` CSS 已移除；`playRaceGoldenFX()`／`window.PBARunGoldenFX` 已刪。特效只喺 3D 世界入面、答對之後先出現。
- **按鈕文案**：ready 時只係「黃金迴旋」「替身攻擊」；CD 時「CD Ns」；答題中「答題中…」；任何 Race UI／verdict／briefing 都唔再寫 `×N`、`COMBO ×N`、`×3.0`。
- **3D 特效**：
  - 左右光圈：`pbr-3d.js` 的 `sideRings` Sprite pool（28 個）；v7.12.1 起**兩邊同時出**（巡航 220ms／爆發 90ms），唔再左右交替閃。
  - 金馬蹄拾取：`checkBoostPickups()` 額外發 3 個強光圈，`raceSnapshot.pickup`／`snapshot3D.pickup` 令馬匹金環著 3 秒。
  - 紫色箭嘴：`standArrow` ConeGeometry 由施術者飛向目標， beam／trail 同源同目標；`standBurst(fromHorse, toHorse)` 兩個 index 都係明確傳入（0 = 本地玩家）。
  - 聯機 `stand` broadcast payload 加 `attacker`；client 用 `rows3D()` 把 attacker/target 映射到 `horses[0..]`。未跑 v7.12.0 SQL 時，舊 payload 冇 attacker → client 唔畫 beam（唔會再畫成由自己飛出）。
- `style.css?v=92`、`app.js?v=96`、`theme.js?v=25`（成就名「黃金迴旋」）、`pbr-online.js?v=19`、`pbr-3d.js?v=29`；無 race3d 模組改動。

## 3.13 v7.12.1  跑步動畫

- **問題根源**：舊 `animate()` 將馬同騎師綁喺同一個 `body`，`body.rotation.z = sin(phase) * 0.15 * gait`（`gait` 上限 1.35 → **±11.6°**），而 `stepGait()` 嘅 phase 頻率隨 speed 由約 1.5Hz 升到 2.7Hz，所以衝刺時成個人左右晃得好明顯；前傾得 `-0.03 * surge`（1.7°），完全唔似騎師加速。
- **騎師獨立 pivot**：`horse.js` 新增 `riderPivot`（鞍位 `y=1.52, z=0.04`）。rider torso／頭／帽／帽帶／scarf／coat tails／cape／coat panels／sash／bandolier／手臂裝飾全部掛入 pivot；馬身、四腿、鬃毛、尾巴、鞍墊留喺 `body`。`placeRider()` 負責座標偏移，外觀同以前一樣。
- **晃動**：馬身 roll 改 `sin(phase + 0.45) * (0.075 - 0.02 * speedK) * min(1, gait)` → 巡航約 **3.8°**、爆發約 **3.1°**；bob 由 `0.075*gait` 減到 `0.065*stride`。騎師再 `rotation.z = -gaitRoll * 0.55 + 少量獨立擺動`，頭部保持穩定。Stumble 保留額外晃動。
- **前傾**：騎師 `leanTarget = -(0.05 + 0.12*speedK + 0.05*surge)`，馬身 `pitchTarget = -(0.01 + 0.04*speedK + 0.03*surge)`；以 `dt` 做 6/s／5/s 平滑。合計巡航約 **7–8°**、Golden／爆發約 **16–18°**。`riderPivot.position.y` 吸收 18% bob。
- **鏡頭**：`pbr-3d.js` 爆發時唔再升高，改為略降＋看遠（`height 2.8 - speedNorm*0.08 + flourish*0.04`、`lookAhead 8 + speedNorm*2 + flourish*0.7`、`back 6.6 + speedNorm*0.3 + flourish*0.45`、fov 微升至 `54 + speedNorm*10 + flourish*5`）。
- `debug()` 加 `bodyRoll`／`riderLean` 方便驗證；`js/race3d/horse.js?v=28`、`js/pbr-3d.js?v=30`。無 SQL／玩法／2D／聯機邏輯改動。

## 3.14 v7.13.0 聯機 180 秒／130 KM（正式庫已於 2026-11-25 套用）

- 單人玩法常數不變（180 秒、130 KM、巡航 0.56）。聯機客戶端 `js/pbr-logic.js` 改為同一組時間同終點：巡航 `DRIFT 0.56`、`GOAL 130`、`scoreCorrect` 見下。
- 伺服器腳本 `sql/pbr_online_180s_130km.sql` 已於 2026-11-25 套用。不要重跑。重跑 setup、bot fill 或 score tighten 會把 120 秒／60 KM 寫回去。
- 3D 仍然只畫伺服器距離。轉向、障礙、風向、尾流在聯機不是權威距離。
- `drive.js` 註釋由「60 KM」改為 130 KM（`drive.js?v=28`，`pbr-3d.js?v=31`）。`app.js` 未改。

## 3.15 v7.13.1 黃金金圈與路段龍門（純視覺）

- 黃金迴旋：角色中段（y=1.9）有一圈面向馬匹前方的金色圓環，另有水平金環從側面都睇到；發動時的擴散光圈同光暈都圍住腰際。移除 v7.12 左右兩側的 `sideRings` 光圈（巡航／爆發都唔再喺角色旁邊噴圓圈）。
- 賽道龍門：移除起點「STEEL BALL RUN」同分段「第二段／第三段」嘅 3D banner／柱；終點「終點」拱門保留。
- 單人同聯機共用同一 3D 層。無 SQL／計分／180 秒／130 KM 改動。`pbr-3d.js?v=32`、`horse.js?v=29`、`track.js?v=28`。

## 3.16 v7.14.0 進入與開房 UX、離房修正、遊玩打磨

- 答題框預設收起，先撳黃金迴旋或替身攻擊先打開（單人同聯機 `.race-console.open`）。
- 黃金迴旋只圍住角色腰際一個金圈；跑道更開闊、障礙更密、有輕微沙丘起伏。
- 進入頁改為兩張模式卡（單人／聯機）加同頁四位房號（Cinzel）。帳號仍在房時，頁頂橫幅可返回或離開，不再只出死路錯誤。
- 選課題：單一捲動、更密卡片、科學家肖像保留作淡底水印。聯機撳「聯機模式」直接去選課題開房。
- 無新 SQL。玩法仍是 180 秒／130 KM。`style.css?v=94`、`app.js?v=98`、`pbr-online.js?v=22`、`pbr-3d.js?v=33`，race3d import：`horse.js?v=30`、`track.js?v=29`、`course.js?v=28`、`frame.js?v=28`、`drive.js?v=29`。

## 3.17 v7.15.0 大廳、沙丘、水平金圈、題目框特效

- 課題頁（單人 `#screen-routes`、聯機 `#screen-pbr-sci`）頂部工具列：返回在左，已選數量同 CTA 在右。科學家肖像淡底水印保留。
- 大廳房號改為 Cinzel 約 1.6–2rem，上方有「房號」。`#pbr-lobby-topics` 列出全部已選課題（中文優先，`topic.zh || topic.en`）。真人座位約 32px 頭像；`#pbr-computers` 是更小的橫向換行。就緒／開賽在 `#pbr-lobby` 底部固定列，離開房間仍在頂部。開賽仍要房主同至少兩名真人就緒。
- 沙丘（`js/race3d/frame.js` 的 `heightAt`／`slopeAt`）：主波長約 150 m，巡航約 3 秒爬完四分之一波。沿 2860 m 賽道掃描，峰值坡度約 **9.4°**（`atan(dy/ds)`），在 8–12° 內。路面最低點仍高於 y=0。官方距離參數 `s`、180 秒、130 KM、巡航 0.56 不變。聯機坡度只係畫面，不上傳伺服器。馬匹 `placeRider` 同鏡頭 `cameraRig` 仍然讀同一組 `poseOf`／`slopeAt`。`frame.js?v=29` 要同時出現在 `pbr-3d.js`、`track.js`、`drive.js`，否則路面同馬匹會各用一份高度。
- 黃金迴旋：`makeGoldRing` 的圓環子物件 `rotation.x = -π/2`，躺在馬匹局部 XZ；父物件 `rotation.y` 繞垂直軸轉。唔好在同一個物件上又傾側又加 `rotation.y`（Euler XYZ 會把環翻起）。沒有第二個環、左右側光圈或直立擴散光圈。金塵同馬蹄粒子 puff 保留。
- 答對／答錯的 オラ、+KM、GIF 掛在打開的題目框（聯機 `#pbr-console.open`，單人優先 `#race-console .race-qwrap`）。3D 下 `#pbr-track` 是 `display:none`，不能再拿它的矩形。題目框仍然要先發動黃金迴旋或替身攻擊先出現。
- SQL（已於 2026-11-25 在正式庫執行，見 `docs/DEPLOY.md` 步驟 12–13；不要重跑）：替身改為 25 KM 內最近的其他真人；每位真人自己的題序。客戶端 `ERR.no_target` 改為「沒有可攻擊的對手。」單人替身同樣改為 25 KM 內最近對手（前方或後方；電腦對手仍可打）。
- `style.css?v=95`、`app.js?v=99`、`pbr-online.js?v=23`、`pbr-3d.js?v=34`、`horse.js?v=31`、`frame.js?v=29`、`track.js?v=30`、`drive.js?v=30`。`course.js?v=28`、`theme.js?v=25`、`pbr-logic.js?v=7` 未改。

## 3.18 v7.16.0 Ball Run UI 對齊（純客戶端）

- **進入大廳**：≤860px 用 flex `order` 把加入房號表單放到兩張模式卡之上，卡片收到 138–150px；`#pbr-look` 造型picker 用 `<details>` 摺疊，6 個 preset 對應既有 11 個 LOOKS 的 0–5；`localStorage.pba_race_look` 是資料來源，`pbr-3d.js riderLook()` 在建 11 匹馬時把 index 0 改用該 palette。聯機 v1 只在本機生效，好友看到的是座位次序 palette。
- **賽中 HUD**：≤700px 長條退出／`?` 隱藏，改用 44×44 `.race-menu-btn` + `.race-menu-pop`（技能說明／撤退）；≤480px 隱藏 `.race-stage`，POS + 差距不再溢出或被遮。`race-combo-chip` 常駐。聯機新增 `#pbr-dist` + `#pbr-dist-fill`（`paintMotion()` 用 `youRunner()`／`L.GOAL` 更新）；單人 `updateRaceDist()` 改「已跑 X / 130 KM」，不再講剩餘。
- **題目卡**：3D 手機 `max-height:min(80dvh,700px)`、背景不透明度 0.86–0.88、≥360px 2×2 選項；實測 320px 四個選項全部一屏可見。聯機出題設 `role=dialog`／`aria-modal` 並 focus 第一個選項（之前只有單人有）。
- **流程／一致性**：`requireClient(noteId)` 讓開房失敗寫到可見的 `pbr-sci-note`；單人課題頁返回回 hub；簡報可鉤「下次不再顯示」；lobby START 金色、READY 改 alt，房號可複製；online results 加 `rr-stamp` + 個人成績 hero；課題卡改 lazy `<img loading="lazy">`（原本 30 張背景圖即載）；`.sci-card:focus-visible`；320px 標題 logo／CTA 不再溢出。
- 無 SQL／玩法改動。`style.css?v=98`、`app.js?v=100`、`pbr-online.js?v=28`、`pbr-3d.js?v=36`。`shuffleHorses()` 在已選造型時只洗對手（slot 0 保留），未選時維持舊行為。

## 3.19 v7.17.0–v7.19.0 現行聯機對齊（摘要）

- **v7.17.0**：聯機真人上限 20；電腦仍只補到 6；單人你 + 18 電腦；右側 live 名次軌道。`sql/pbr_cap20.sql` 已於 2026-11-26 套用，不要重跑。
- **v7.18.0**：完賽場次存檔 + 教師「鋼鐵球競速 · 場次」。`sql/pbr_race_archive.sql` 已於 2026-11-26 套用，不要重跑。
- **v7.19.0**：聯機技能對齊單人。按鈕左／先＝黃金迴旋、右／後＝替身攻擊。即時分改為 1＋連打＋快答＋（黃金 +4），去掉烘焙 2.5／6.5。官方距離分段累積：黃金 ×3.0／3.6s、普通 ×2.2／2.2s、替身 ×0.55／2.5s（真人＋補位電腦，官方 KM ≤25）、馬蹄 pickup 經 `pba_pbr_claim_pickup` ×1.6／3s。`sql/pbr_skill_align.sql` 已於 2026-11-26 套用，不要重跑。當時 cache：`style.css?v=101`、`theme.js?v=26`、`supabase.js?v=18`、`app.js?v=103`、`pbr-logic.js?v=8`、`pbr-online.js?v=32`、`pbr-3d.js?v=39`。現值以 `index.html` 為準（2026-12-13：133／32／18／132／10／50／57）。

## 3.20 v7.20.0  HUD 準確性與回饋（Phase 1）

- `paintRankRail()` 同步更新 legacy POS badge（`#race-rank`／`#pbr-rank`＋`.r1`）；之前 badge 只喺 `renderRaceTrack()` 開場更新一次，3D／聯機成場顯示開場名次，同右側 rank rail 矛盾。
- `.race-rank-rail` bottom 156→196px（≤700px 118→188px），避免「你」marker 壓喺 `.race-skill-stack` 兩個技能鈕上面。
- `runAnswer()` 唔再即刻 remove `#race-console.open`；收卡搬到同 `raceAdvance()` 同一個 timer，verdict 成個回饋視窗可見。`finishRun()` 結算仍收卡。
- `style.css?v=103`、`app.js?v=104`。無 SQL／計分／常數改動。

## 3.21 v7.21.0  手感＋場景（Phase 2+3，純客戶端）

- **轉向回報**：`course.js boosts` 13 個隨機 → 6 組弧線共 18 個（組距 430–470m，lat 交替左右），gold pad 仍 ×1.6／3s。
- **Near-miss**：`checkObstacleHits()` lat 命中 1.15→0.95m；0.95–2.2m 掠過設 `nearMissPending`，`PBR3D.consumeNearMiss()` → `raceTick()` 給 +0.2 KM、`playWhoosh()`、`runFloat3D('CLOSE +0.2 KM')`；500ms 節流，減速中唔給。
- **爆發感官**：golden dash 期 FOV +3、fog near −24m、蹄塵 3→5 粒；蹄聲改 WebAudio `playHoof()` 跟 `rider.hoof`（零 mp3）；答錯鏡頭下沉 0.08m。
- **場景**：`SKY[]` 三段大氣色盤分立（冷晨光／熱正午／橙午後）；地標 lat 48–58m、scale 2.0–2.5；新增車轍／中線／終點金旗；馬匹 barrel 0.30×0.52→0.34×0.72、頸 0.56→0.64。
- 實測桌面 98–178 calls／189–269k tris／121fps；無 SQL／計分改動。Cache：`app.js?v=105`、`pbr-3d.js?v=40`、`course.js?v=29`、`track.js?v=31`、`horse.js?v=32`；`style.css?v=103`、`theme.js?v=26` 未改。

## 3.22 v7.22.0 玩法深度（純客戶端）

- **分段走廊**：`course.js` `STAGE_PLAY_HALF [26,22,19]`，`playHalfAt(s)` 在每段前 70m 由上一段寬度平滑過渡；`drive.js stepSteer(..., halfLimit)` 夾在該段半寬，`pbr-3d.js` 每格用 `playerS` 計算。可視路面仍 ±34，AI 不受影響。
- **路肩**：`surfaceFactor()` 過渡 0.07→0.09、外側 0.85→**0.78**；stage 3 走廊只有 19m，貼邊已開始掉速。
- **Near-miss**：基礎 +0.3 KM；3 秒內連續掠過 +0.1／次（上限 3 次）；500ms 節流、踉蹌期間不給。`resetMotion()` 會重設 `prop.nearMissed`，跨場不會失效。
- **馬蹄弧線**：6 組 ×3 個，spec 加 `group`；`checkBoostPickups()` 完成一組設 `arcPending`，`consumeBoost()` 回傳 `{index, group, arc}`；solo `raceTick()` +1 KM 及 `ARC +1 KM` 浮字。Online 仍只 claim 單個 pad，`arc` 被忽略。
- **側風**：`stepFrame()` 用 wind 在 track-right 的分量 ×1.15 m/s 橫移（順／逆風為 0），夾在分段走廊內；純視覺 lateral，官方 KM 不變。
- **重跑**：`LAST_RUN_CUSTOM` 保存上次課題組；`#btn-run-again` 直接 `initRace(-1, LAST_RUN_CUSTOM)`，`#btn-run-change` 回課題頁。
- 測試：`tests/pbr/gameplay_tuning.test.js`；`ui_fix.test.js` 的舊斷言已對齊現行 markup。Cache：`app.js?v=107`、`pbr-3d.js?v=42`、`course.js?v=30`、`drive.js?v=31`、`track.js?v=32`。

## 3.22.1 v7.22.1 答題卡即關＋舞台 verdict（課堂 UX）

- 答完即關題目卡（約 180ms 選項閃一下），verdict 改 `.race-verdict-toast` 舞台 chip；オラ／+KM／standBurst 在關卡後打，`raceFxRect()`／`questionBox()` 回退到 3D stage。
- 取消舊 close／hold timer（新 arm／新 answer）；`raceAdvance()` 清 `questionOpen`；聯機 `fail()` 重開選項、唔自動單人；`answer()` 把 paint 例外與 RPC 失敗分開。
- Cache：`style.css?v=104`、`app.js?v=108`、`pbr-online.js?v=33`。無 SQL／計分改動。

## 3.23 v7.25.0 手感：障礙／去尾流／奔馳動畫／黃金特效

- **障礙**：near-miss **不再**加距離（舊 +0.3 KM 令擦過讀成加速）；真命中 ×0.55／~0.8s＋「撞到 — 減速」浮字；木箱命中略大／shake 略強。
- **尾流**：刪除 `draftFactor` 1.08 倍率同 `#race-draft` HUD（CSS `display:none`）。
- **跑步**：`horse.js` 大幅削弱 `rotation.z`；加速用前傾＋步頻＋bob；`drive.js stepGait` cadence 跟 speed 更明顯。
- **黃金迴旋**：三層水平金環不同速旋轉；發動瞬間金塵／環爆＋FOV punch；持續期雙環尾跡＋地面淡金掃光。
- Cache：`style.css?v=111`、`app.js?v=113`、`pbr-3d.js?v=43`、`horse.js?v=33`、`drive.js?v=32`。無 SQL。

## 3.23.1 v7.25.1 手感跟進（試玩 feedback）

- **腿**：改對角小跑 `legOffset [0, π, π, 0]`（LF+RH／RF+LH），修「前＋後同時同向拉」。
- **黃金**：pulse 擴散環＋螺旋金塵／更密尾跡。
- **關卡**：障礙 ~12–18 m；馬蹄 4 弧 ×2（舊 6×3）。
- **效能**：馬池 20→7；對手唔 castShadow；陰影圖一律 1024。
- Cache：`app.js?v=114`、`pbr-3d.js?v=44`、`horse.js?v=34`、`course.js?v=31`、`track.js?v=33`、`drive.js?v=33`。

## 3.23.2 v7.25.2 回饋語境／黃金徽章／去車轍坑

- Toast：答對＝加速／黃金加速／替身令對手減速；答錯＝受擊減速；聯機被打＝受替身攻擊減速。
- 黃金：canvas 螺旋徽章＋鋼玉核心＋三粒軌道金珠（取代同心圓 Ring 堆疊）。
- 路面：移除 heightmap 車轍凹槽同深色 rut strip；只留淡中線虛線。
- 障礙：再加密至 ~7–12 m。
- Cache：`app.js?v=115`、`pbr-online.js?v=34`、`pbr-3d.js?v=45`、`horse.js?v=35`、`course.js?v=32`、`track.js?v=34`。

## 3.28 v7.29.0 撤退即時清座／馬蹄墊／文案

- SQL：`sql/pbr_leave_immediate.sql`（DEPLOY 步驟 25，已於 2026-12-02 套用；先刪 11 引數 `human_official_km`）— 確認離開先清座，tick 失敗則 `finalize_open_race`。
- 客戶端：離開即清本機房間；金馬蹄墊 s／index 對齊伺服器 `boost_pad_s`；須知改 session、換帳重看；賽中「撤退 RETREAT」；錯字「黃金迴旋」。
- Cache：`style.css?v=115`、`app.js?v=120`、`pbr-online.js?v=39`、`pbr-3d.js?v=48`、`course.js?v=34`、`track.js?v=36`、`drive.js?v=35`。

## 3.28.1 Batch 2 手感輕打磨（純客戶端；無 marketing bump）

- **FOV**：黃金迴旋／答對爆發／pickup 開始一次 `fovKick`（snap in + soft ease out）；持續 FOV `flourish×5.5`／`dash×3.8`。
- **塵土**：軟 puff、老化橫向拉伸、蹄塵／爆發尾跡略向後；仍 `DUST_MAX` 520 + `setBudget()`／qualityCap。
- **碰撞**：障礙命中 shake trauma²＋短 `hitShake`；文案仍「撞到 — 減速」。
- Cache：`pbr-3d.js?v=50`、`particles.js?v=29`（`style.css?v=118` 未改）。

## 3.27 v7.28.1 進入流／介面修正

- 聯機結果／棄權文案對齊 v7.27 累計榜；確認框 inert；須知兩步＋A/D；名次 live 播報；reduced-motion 賽中 urgency。
- Cache：`style.css?v=114`、`app.js?v=119`、`pbr-online.js?v=38`。

## 3.26 v7.28.0 手感／UI

- 走廊 `STAGE_PLAY_HALF` → 32/30/28；黃金單圓 pulse；替身唔自己加速（SQL 步驟 24）。
- 名次欄 #1/#2 名稱；粗指針搖桿；Cache：`style.css?v=113`、`app.js?v=118`、`pbr-online.js?v=37`、`pbr-3d.js?v=47`。

## 3.25 v7.27.0 聯機累計榜＋成就

- SQL：`sql/pbr_results_achv.sql`（DEPLOY 步驟 23，已於 2026-11-29 套用）— 真人導出 `public.results` RUN 列；棄權用距離名次；不解鎖課程。
- 客戶端：完賽／退出成就 toast（`applyOnlineRunFinish`）。
- Cache：`app.js?v=117`、`pbr-online.js?v=36`。

## 3.24 v7.26.0 聯機駕駛對齊單人

- SQL：`sql/pbr_drive_align.sql`（DEPLOY 步驟 22）— 風／軟沙／障礙／bump 入官方 cruise；`pba_pbr_drive_sync`；馬蹄弧 +1 KM。
- 客戶端：`flushDriveSync`、聯機風向 HUD、撞車 toast、簡報「駕駛與單人相同」。
- Cache：`style.css?v=112`、`app.js?v=116`、`pbr-logic.js?v=9`、`pbr-online.js?v=35`、`pbr-3d.js?v=46`。

## 3.29 v7.32.1–v7.33.1 iPad 畫質對齊、卡通 3D 與動態手感升級

- **WebGL 與畫質對齊（v7.32.1）**：移除降質時的 `forceContextLoss()` 與 antialias 重建；失敗或 context lost 改以 `replaceCanvasNode()` 替換乾淨 `<canvas>`；統一 `BASE_PIXEL_CAP = 1.5`、`MIN_PIXEL_CAP = 1.25`、塵土下限 `360`；`hasWebGL()` 改探測 `webgl2` 並即時釋放。
- **低位緊湊答題卡（v7.32.2）**：iPad / 平板（`min-width: 768px`）作答時題目卡貼底避開 `192px` 左下搖桿並暫隱藏禁用技能掣，限制 `max-height: min(35dvh, 260px)` 與 2×2 選項，上方 ~65–70% 視野保持清楚。
- **Route A 卡通 3D 美術（v7.33.0）**：`shade.js` 改用 `MeshToonMaterial` + `NearestFilter` 階調貼圖與 `celOutlineMat`；`horse.js` 重塑 `LatheGeometry` 馬身、漸細拱頸與長尾、彎簷牛仔帽、波動披風與 3D 黃金迴旋光環；`track.js` 啟用層岩大峽谷、路牌與直立金馬蹄。
- **動作與撞擊手感（v7.33.1）**：`horse.js` 四肢改為 `upperPivot` → `lowerPivot` 雙關節屈伸，加入轉彎傾側（`bankAngle`）、撞擊上揚後座力（`recoil`）與獨立複製材質驅動嘅受擊閃爍（`hitFlash`）；`particles.js` 新增 `createDebris()`（`DEBRIS_MAX = 96`）實作木箱／仙人掌／枯木撞碎飛濺與金／紫晶粒子；`pbr-3d.js` 全障礙撞後隱藏碎片化、接駁 WebAudio 撞擊聲與金馬蹄音效、可見馬匹統一保留墨線（`setInk(true)`），`style.css` 新增 `.race-stage3d.hit-flash::before` 紅閃邊框。

## 4. 玩法常數（`js/app.js`；現行至 v7.25.0）


| 常數 | 值 | 意義 |
|---|---|---|
| `RUN_PLAYER_BASE_SPEED` | 0.56 | km/s，180 秒 100.8 KM（v7.5.0） |
| `RUN_RACE_TIME` / `RUN_DIST_GOAL` | 180 / 130 | 3 分鐘、130 KM |
| `TOTAL_LENGTH` | 2860 | 824+954+1082；1 KM = 22 m，base 0.56 km/s = 12.32 m/s 畫面速度 |
| `RUN_DIST_CORRECT` | 1 | 每題即時 KM |
| `RUN_COMBO_KM` / `RUN_COMBO_KM_CAP` | 0.3 / 1.5 | 連打加成 |
| 快答 | ≤4 秒 +0.5 KM | 與連打、黃金即時分疊加 |
| `RUN_BURST_MULT` / `RUN_BURST_DURATION` | 2.2 / 2.2s | 普通答對爆發 |
| `RUN_GOLDEN_BURST_MULT` / `RUN_GOLDEN_BURST_DURATION` | 3.0 / 3.6s | 黃金迴旋爆發；答對另即時 +4 KM |
| 技能次數 | 無 | 自 v7.12.0 起只看冷卻，已無 `RUN_GOLDEN_START`／`MAX` |
| `RUN_GOLDEN_COOLDOWN` / `RUN_GOLDEN_WRONG_COOLDOWN` | 3s / 5s | 黃金迴旋答對／答錯後冷卻（由答題計） |
| `RUN_STAND_COOLDOWN_MS` / `RUN_STAND_WRONG_COOLDOWN_MS` | 6s / 6s | 替身攻擊答對／答錯後冷卻 |
| `RUN_STAND_SLOW_MULT` / `RUN_STAND_SLOW_MS` / `RUN_STAND_RANGE` | 0.55 / 2.5s / 25 KM | 命中減速；單人最近對手，聯機用官方 KM |
| 金馬蹄 pickup | ×1.6 / 3s | 單人 `RUN_STATE.pickupUntil`；聯機經 `pba_pbr_claim_pickup` |
| `RUN_COUNTDOWN_MS` | 3200 | 3・2・1・GO |
| `RUN_STUMBLE_MS` / `MULT` | 900ms / 0 | 答錯原地停 |
| `RUN_AI_*` | 見檔案 | 單人 18 名電腦、巡航 1.14–1.21×、答題 6–9s、2.0s ×2.8、12% skip、末段 ×1.10 |

聯機（`js/pbr-logic.js`，配合已套用的 `sql/pbr_online_180s_130km.sql` 與 `sql/pbr_skill_align.sql`）同樣 **180 秒、130 KM、巡航 0.56 km/s**。不答題 100.8 KM。即時答對 `1.0 + min(0.3×(combo−1), 1.5) + (≤4 秒 ? 0.5 : 0) + (黃金 ? 4.0 : 0)`，另加官方 live 視窗（黃金 ×3.0／3.6s、普通 ×2.2／2.2s、替身命中 ×0.55／2.5s、pickup ×1.6／3s）。舊聯機烘焙 2.5／6.5 已不再使用。3D 不負責結束賽事。

題目流程（玩家觸發，冇自動閘）：
`useGoldenSpin()`／`useStandAttack()` → `renderRunQuestion()` → `runAnswer()` → `raceAdvance()`。
答對：+1 KM 即時＋連打加成＋（黃金 +4）＋（快答 +0.5）＋2.2 秒 ×2.2（黃金 3.6 秒 ×3.0）；技能只進入冷卻，無次數回充。
答錯：不獲即時分，連打歸零，原地停 0.9 秒；該技能進入冷卻。

**不要**加回固定秒數或 10 KM 自動出題；節奏必須由玩家控制。

## 5. HUD 元素（不要改 ID）

`#race-timer`、`#race-rank`、`#race-rank-badge`、`#race-gap`、`#run-qnum`、
`#run-combo`、`#run-combo-num`、`#tusk-act`、`#btn-golden-spin`、
`#golden-spin-left`、`#race-btn-burst`、`#race-stick`、`#race-stick-knob`、
`#race-count3d`、`#race-status`（sr-only live region）、`#race-console`、`#race-track`。

## 6. 渲染／效能（現行至 v7.21.0）

- `MeshStandardMaterial` + `scene.environmentIntensity = 0.85`（PMREM 由程序化天空生成）；ACES Filmic、sRGB 輸出
- 陰影：`PCFSoftShadowMap`，桌面 2048／觸控 1024；只馬身／腿／騎手／帽／披風剪影 castShadow
- 自適應品質（v7.32.1）：`BASE_PIXEL_CAP = 1.5` → `MIN_PIXEL_CAP = 1.25`、塵土預算 `360–520`、MSAA 維持開啟（手機與 iPad 對齊同一畫質基準）；移除場中 `forceContextLoss()` 切換 antialias 重建，免 iPadOS Safari 永久失去 WebGL context；真遇 context lost 時經 `replaceCanvasNode()` 自動重建並可 fallback 至非 MSAA 建立
- 課堂 iPad HUD：`.race-controls` z-index 9（高過題目卡），短 landscape 用 `--race-controls-h` 清底（coarse+≥768 fallback 200px）而唔再覆蓋搖桿／技能鈕；桌面鍵盤／滑鼠轉向不變
- 路面：`ROAD_HALF 34`、肩 56、可玩 32；外側軟沙 `PBR3D.surfaceFactor()`（1 → 0.93 → 0.85）；`GRIP_HALF 12`／`SAND_HALF 19`
- 清晰度：fog near/far 270–290/900–980（v7.21 三段各異：240/900、270/1000、250/820；爆發再 −24m）；hemi 0.55；路面 1024px、aniso 16／布料 8
- 三段大氣：`SKY[]` 的 top/horizon/bottom/fog/sun/hemi/ground/elev/lightElev 按 stage lerp（v7.21 冷晨光／熱正午／橙午後）
- 材質：全沙地（路面 216,182,130、中心帶 203,168,118、沙丘 0xd8bb86/0xcfae78/0xc4a06c），`normalScale 0.34`
- 路面標記（v7.21）：兩道車轍 ±3.2m、中線虛線每 12m；終點前 180m 兩側金旗（`addRoadMarkings()`／`addFinishFlags()`，共 3 個 draw call）
- 沙丘：`frame.js heightAt/slopeAt`，主波長 ~150m、峰值 ~9.4°，只影響畫面不影響官方距離
- 風向：每 18 秒；`windInfo()` ±10%，玩家與 AI 同時；路邊每 90m 風旗；`#race-wind`
- 場景 kit：低沙唇路緣、終點龍門、風車／岩拱／廢鎮（v7.21 lat 48–58m、scale 2.0–2.5）、遠山／雲
- 角色（`horse.js`）：11 組 palette/look、程序化布料、膠囊四肢、金銀飾；v7.21 barrel r0.34/len0.72、頸 0.64；只有玩家有墨線，對手 low-detail rig
- 騎手（v7.12.1）：`riderPivot` 獨立，gait roll 約 3–4°、前傾巡航 7–8°／爆發 16–18°
- 相機：back 6.6／height 2.8／lookAhead 8.0；FOV `54 + speedNorm×10 + flourish×5.5 + dash×3.8`＋`fovKick`（爆發開始 snap in、結束 soft ease）；答錯下沉 0.08m；爆發唔升高、只向前衝；答題 22–88m 跳躍平滑 lerp
- AI boost：金環 `makeGoldRing()`，玩家與 AI 共用；普通答對唔亮
- 障礙物：`course.js roadProps` 密佈（四種 InstancedMesh）；命中 lat ~0.85–1.05m、`latVel` 彈開、~0.8s ×0.55＋「撞到 — 減速」；shake trauma²＋短 `hitShake`；風滾草碌走；`consumePropHit()`。v7.25.0 起 near-miss **唔再**加距離
- 騎手碰撞：`bumpActive()`／`consumeBumpHit()`，平滑互相彈開
- 塵土（Batch 2）：`particles.js` 軟 puff＋老化橫向拉伸；蹄塵／爆發尾跡略向後；仍 `DUST_MAX` 520，live budget 跟 `qualityCap`／`setBudget()`
- 音效：撞擊 `playThud()` WebAudio 165→62Hz、蹄聲 `playHoof()` triangle 180→90Hz；全部即時合成，零新 mp3
- 黃金特效（v7.25.0 / v7.31.0）：雙段式黃金波紋（`pulseRing` + `rippleRing`）＋地面掃光＋光暈＋純 CSS `.golden-burst` 邊緣速度光暈；爆發期蹄塵 ×2、FOV punch；技能無次數只有冷卻（黃金 3s/5s、替身 6s/6s）
- 單人 PB 鬼影（v7.31.0）：`horse.js?v=37` `createGhostHorse()` 淡金半透明殘影＋`pba_run_ghost_v1` 記錄／抽樣，`#race-pb-chip` 顯示即時差距
- 超車 Callout（v7.31.0）：單人＋聯機共用的 `.race-rank-callout`＋WebAudio `playOvertakeTone()`（3 秒開賽保護＋2.5 秒冷卻）
- 跑步動畫（v7.25.0）：減 body roll；奔馳腿相位；加速讀前傾／cadence／bob（唔係加大左右晃）
- 題目卡：3D 半透明、桌面 max-height 46dvh／手機 min(80dvh,700px)、無 backdrop-filter；v7.22.1 起答完即關，verdict 改舞台 toast
- 開場：`introStart` + `INTRO_MS 1400`，對手每 90ms 滑入；距離讀數「已跑 X / 130 KM」；`sampleProgress()` exp(-8×dt) + 22 m/s 上限
- 金馬蹄（v7.21）：18 個／6 組弧線，`addBoostPads()`、`consumeBoost()` → 3 秒 ×1.6；聯機 pickup 經 `pba_pbr_claim_pickup`
- 尾流：v7.25.0 已移除（舊 `draftFactor` 1.08／`#race-draft`）
- 聯機 3D（v7.3）：`PBR3D.start(snap, ONLINE_HOST)`、canvas reparent `#pbr-stage3d`；名牌 `host.onFrame` → DOM `.pbr-nameplate`；2D fallback 保留
- 距離平滑／測試 hook：`sampleProgress()` view-based easing；`PBR3D.debug()`／`renderOnce()`；`renderer.forceContextLoss()/forceContextRestore()` 驗證復原
- **關鍵規則：所有 race3d 內部 import 必須帶對應 `?v=N`**（2026-12-11 現值：`course.js?v=34`／`track.js?v=37`／`horse.js?v=40`／`frame.js?v=29`／`shade.js?v=28`／`drive.js?v=35`／`particles.js?v=31`）。無版本號或新舊混用會令 `TOTAL_LENGTH` 出現兩份，畫面速度腰斬（v7.1.1 bug）

**效能實測：** 2026-11-26 桌面（含陰影 pass）drawCalls 98–178、triangles 189–269k、121fps；v7.7 曾測 125/153 calls、225k。iPad 實測流暢度仍由用家確認；budget 目標 ≤200 calls／≤350k tris。舊「<90／<150k」係早期目標，唔再作準。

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

檢查：
- 倒數期間 dist = 0；GO 之後才推進
- 技能冇次數：連續撳黃金／替身都即時出題；答對即刻見到爆發／紫箭，答錯按鈕顯示 CD 5s／6s
- 全程無自動彈題
- 用 `window.playSfx` spy 確認只有 `ball_run_start`、`golden_spin`、`hit*`、`win/lose`
- 搖桿左右改變 `playerX`；鍵盤 A/D 仍有效
- `?race3d=0` 2D fallback、完成結算

## 8. 版本號／部署

改 `css/style.css` → bump `index.html` 的 `css/style.css?v=`；
改 `js/app.js` → bump `app.js?v=`；
改 `js/pbr-3d.js` 或 `js/race3d/*` → bump `pbr-3d.js?v=` 及 import 內的 `?v=`；
改 `js/theme.js` → bump `theme.js?v=`。

`tools/deploy_pages.sh` 的 `required` 已包含 3D 檔案；不要把 `three.module.js` 改成 CDN
（CSP 與離線可靠性都會變差）。

## 9. 未完成 / 下一步（M3、M4）

- 超車慢鏡（名字 callout＋音效冷卻已於 v7.31.0 實作）
- 尾流 Draft 計量（已移除）
- 路邊鋼球拾取（+1 黃金迴旋）— 已改為金馬蹄鐵 pickup（單人／聯機官方 ×1.6／3s），不是回充次數
- 最佳成績鬼影（單人路線 PB 鬼影已於 v7.31.0 實作）
- 新成就：`run_overtake5`、`run_nowrong`、`run_sub90`（已於 v7.31.0 實作；`run_draft` 隨尾流移除不採用）
- 聯機 3D — 自 v7.3.0 起聯機已共用 3D，2D 只作 fallback
- 更豐富的 PBR 貼圖與馬匹動畫 — Route A 卡通著色、重塑馬身、雙關節跑姿與破碎特效已於 v7.33.0–v7.33.1 實作

## 10. 禁區

- 不要 `git add -f` `supabase/`、`data/`、`docs/`（除白名單）
- 不要把 Three.js 改成 CDN；不要加新 CDN 而不更新 `_headers` / `vercel.json`
- 不要刪 `#race-track` / `#race-console`（fallback）
- 不要在 `pbr-3d.js` 內結束賽事；單人 130 KM／180 秒由 `app.js` 控制，聯機 130 KM／180 秒由伺服器控制（`sql/pbr_online_180s_130km.sql`）
- 不要改聯機 `js/pbr-online.js` 當作 3D 的一部分
