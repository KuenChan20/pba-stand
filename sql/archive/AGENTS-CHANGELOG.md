# PBA — Ball Run 改動紀錄（摘自 AGENTS.md，原文）

> 由根目錄 `AGENTS.md` 第 36 行「Ball Run」一段原文搬出（2026-12-10 文件整理），內容未經刪改（只將原本一段拆成多個段落方便閱讀）。
> 呢度係**歷史紀錄**。現行規則睇 `docs/RACE3D.md`、`docs/ARCHITECTURE.md` §19–§20；SQL 是否已套用、可唔可以重跑，一律以 [`sql/README.md`](../README.md) 同 `docs/DEPLOY.md`「Ball Run 聯機」為準。
> 快取號：以 `index.html` 現況為準（下面「Current cache」係寫嗰陣嘅數字，已過時）。

- **Ball Run:** Solo is already 180s / 130 KM in `raceTick()` (`RUN_RACE_TIME`, `RUN_DIST_GOAL`, cruise `RUN_PLAYER_BASE_SPEED` 0.56). Online matches that base after `sql/pbr_online_180s_130km.sql` (applied 2026-11-25; do not re-run). Labels stay 「單人模式」／「聯機模式」; typography stays Noto Serif TC body/Chinese and Cinzel for display English/numbers/room codes; spelling is **黃金迴旋**. Skills are cooldown-only since v7.12.0 (no charge counts): golden CD 3s correct / 5s wrong; stand CD 6s. Solo bursts: golden ×3.0 for 3.6s, normal correct ×2.2 for 2.2s; questions open from **黃金迴旋 or 替身攻擊** since v7.14.0. Do not re-run `sql/pbr_setup.sql`, `sql/pbr_bot_fill_upgrade.sql`, or `sql/pbr_score_tighten.sql` afterwards; they still contain the old 120s / 60 KM rules. Computer fill is already the live `pba_pbr.bots` path. Cap 20 humans / bot-fill-to-6 from `sql/pbr_cap20.sql` (applied 2026-11-26).

**v7.18.0** archive hooks from `sql/pbr_race_archive.sql` (applied 2026-11-26; teacher Records 「鋼鐵球競速 · 場次」).

**v7.19.0** (`sql/pbr_skill_align.sql`, applied 2026-11-26; do not re-run; DEPLOY step 21): online skills officially match solo — left/first button 黃金迴旋, right/second 替身攻擊; instant `score_answer` = `1 + combo + quick + (golden?4:0)` (no baked 2.5/6.5); live golden ×3.0/3.6s and normal ×2.2/2.2s via piecewise `motion_km` accrue; stand slows official cruise ×0.55 for 2.5s on humans **and** fill-bots (range on official KM ≤25; human writes stay `race_id+user_id`); horseshoe pickup claim RPC grants ×1.6/3s (per-user pad claims, one active window, proximity + rate limit).

**v7.26.0** (`sql/pbr_drive_align.sql`, DEPLOY step 22 — applied 2026-11-29; do not re-run 1–21): online wind / soft-sand / obstacle+bump contact enter official cruise via `pba_pbr_drive_sync`; horseshoe arc clear +1 KM; draft still removed.

**v7.27.0** (`sql/pbr_results_achv.sql`, DEPLOY step 23 — applied 2026-11-29; do not re-run 1–22): online humans export to `public.results` / `pba_leaderboard_run` and local run achievements (quit/DNF by distance place); no course unlock; bots stay off the cumulative board.

**v7.28.0** (`sql/pbr_stand_no_self_burst.sql`, DEPLOY step 24 — applied 2026-12-01; do not re-run 1–24): stand correct answers grant no self scored_km / burst; solo client matches; wider corridor; rank #1/#2 chips; larger iPad stick; single golden ring FX.

**v7.20.0** (client-only): rank rail syncs the legacy POS badge; rail bottom 196/188px; answer verdict stays until `raceAdvance()` (`style.css?v=103`, `app.js?v=104`).

**v7.21.0** (client-only, no SQL/score changes): horseshoe pads are 6 arcs × 3 = 18, near-miss +0.2 KM with whoosh, burst FOV/fog/dust, WebAudio hoof, wrong-answer camera dip, three SKY palettes, closer landmarks, road markings + finish flags, bigger horse barrel/neck (`app.js?v=105`, `pbr-3d.js?v=40`, `course.js?v=29`, `track.js?v=31`, `horse.js?v=32`).

**v7.21.1** (client-only): `useGoldenSpin()` / `useStandAttack()` guard `!RUN_STATE.route` so a skill triggered outside a race cannot reach `buildRoutePool(null)` (`app.js?v=106`).

**v7.22.0** (client-only, no SQL/score changes): per-stage corridor 26/22/19 via `course.js playHalfAt()`, outer sand 0.78×, near-miss +0.3 with +0.1 streak (cap 3), all 3 pads in an arc give +1 KM solo, crosswind drift 1.15 m/s along track-right, and one-click same-topic retry plus a change-topic button (`app.js?v=107`, `pbr-3d.js?v=42`, `course.js?v=30`, `drive.js?v=31`, `track.js?v=32`).

**v7.22.1** (client-only classroom UX): close question card immediately after answer; verdict toast + VFX on 3D stage; cancel stale close timers; online `fail()` re-enables options (no auto-solo); `ERR.unknown` points at ⋯「撤退」 (`style.css?v=104`, `app.js?v=108`, `pbr-online.js?v=33`).

**v7.25.0** (client-only feel): obstacle hit ×0.55/~0.8s +「撞到 — 減速」; near-miss no longer +KM; draft removed; lean/cadence run; golden triple-ring.

**v7.25.1**: diagonal-trot legs; denser props / fewer boosts; horse pool 7.

**v7.25.2**: race toasts = 加速／受擊減速／對手減速; designed golden-spin emblem; no rut pits; denser obstacles (`app.js?v=115`, `pbr-online.js?v=34`, `pbr-3d.js?v=45`, `horse.js?v=35`, `course.js?v=32`, `track.js?v=34`).

**v7.29.0** (`sql/pbr_leave_immediate.sql`, DEPLOY step 25 — applied 2026-12-02 after dropping the leftover 11-arg `human_official_km`; do not re-run 1–25): confirmed leave deletes the seat first, then ticks, falling back to `finalize_open_race` if tick fails; the client clears the local room immediately. Gold pads follow server `boost_pad_s`; race briefing is per-session (`sessionStorage`) and resets on account change; mid-race leave wording is 撤退 RETREAT; typo 黃金迴旋.

**v7.29.1** (client-only; `sql/pbr_drop_short_overloads.sql` records DROPs already applied 2026-12-02/03 — do not re-run, do not run on MSA): topic-screen HOST passes `createTopicRoom(false)` so a click Event is not treated as an already-retried `already_in_room`; finished-race seats last until leave or the 15-minute results window, not the 30s racing disconnect grace.

**v7.29.2** (client-only): phone rank rail keeps #1/#2 names; the online question card opens only while 黃金迴旋 or 替身攻擊 is armed; leaving an online race does not reveal the 2D lanes; the race briefing is once per signed-in user.

**v7.29.3**: answering/skill failures show game copy only (no overload/RPC jargon); tab close/kill calls `pba_pbr_leave` via `pagehide`/`beforeunload` + fetch keepalive; new `sql/pbr_leave_on_disconnect.sql` (5s disconnect cleanup in all phases — applied 2026-12-04 on official PBA only; do not re-run; never on MSA).

**v7.29.4**: tapped answers resolve to 答啱／答錯 (`applyFeedback`) or a play gate (減速中／比賽已完結); client silently retries submit once on transient failure; new `sql/pbr_submit_commit_first.sql` locks the submissions verdict before trailing tick/stand/publish (**applied 2026-12-04 on official PBA only**; do not re-run; never on MSA; do not recreate short overloads). **Batch 1 (client-only, no marketing bump):** classroom iPad stick/HUD — `.race-controls` z-index 9 above the open question card; short landscape keeps clearance via `--race-controls-h` (coarse+≥768 fallback 200px) instead of covering the stick/skills; `qualityCap` also scales dust budget (520→160) and toggles antialias (off when cap≤1.05). **Batch 2 (client-only feel polish, no marketing bump):** clearer FOV kick on 黃金迴旋 / correct-answer burst start+end; hoof/burst dust stretch + motion (still `DUST_MAX` 520 + `setBudget`); sharper obstacle/stand hit shake with same「撞到 — 減速」copy. **Heartbeat / rate-limit (v7.29.7 client + SQL applied 2026-12-06 on official PBA only; do not re-run; never on MSA):** coalesce Realtime+poll `pba_pbr_state` (one in-flight, ~1.6s gap, quiet retry); drive_sync idle ~2.1s; mid-race never toast 「操作過於頻繁」 for background sync; accepts `presence_only`. `sql/pbr_presence_rate_coord.sql` (DEPLOY step 29, applied 2026-12-06 on official PBA only) soft-acks presence when state/drive budgets are full — **do not re-run; never on MSA**. 

**v7.29.7** also: 擊破（非撃）、2D 賽道統一、冷卻 N 秒、未完賽、「請稍候再試」、底欄／側風／名次加大、viewport-fit=cover；刪死頁 `#pbr-join`。

Current cache: `style.css?v=119`, `app.js?v=122`, `theme.js?v=28`, `supabase.js?v=18`, `pbr-logic.js?v=9`, `pbr-online.js?v=45`, `pbr-3d.js?v=51`; race3d `frame.js?v=29`, `course.js?v=34`, `horse.js?v=36`, `particles.js?v=29`, `track.js?v=36`, `drive.js?v=35`.

## 附：原 AGENTS.md「Docs sync」舊規矩（2026-12-10 放寬前，原文）

> 2026-12-10 起改為「只有架構本身改變先更新 ARCHITECTURE 相關一節」。以下保留舊原文作紀錄。

## Docs sync (required after every functional/architecture change)
After any feature, fix, schema, sheet-column, or flow change: update `docs/ARCHITECTURE.md` (affected sections + one version-history row) and `docs/DEPLOY.md` (if deploy/sheet/SQL/teacher steps change). Code without matching docs = incomplete. `supabase/*.sql` never enters git — paste new migration content into `docs/ARCHITECTURE.md` appendix so the repo records it.
