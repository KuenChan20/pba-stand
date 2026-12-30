'use strict';
/* ==========================================================================
   PHYSICS BIZARRE ADVENTURE — Stand Syllabus
   Game engine: save system · adventure map · turn-based stand battles ·
   stand dex · training notes · records & achievements
   ========================================================================== */

/* ============================== HELPERS ============================== */
const $  = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));

/* ── 卡圖縮圖(v6.x 效能):格仔/圖鑑/彈窗用 960px 縮圖,戰鬥大圖與放大畫廊保留原圖 ──
   img/scientists/X.webp → img/scientists/thumb/X.webp(由 tools/make_thumbs.sh 產生)
   非 img/scientists/*.webp 的路徑原樣返回;縮圖載入失敗時自動退回原圖(data-full)。 */
const THUMB_W = 960, THUMB_H = 536;
function thumbOf(file){
  /* scientists/ → 960px 縮圖;skills/ → 480px 縮圖(v6.11,技能選擇卡/戰鬥技能鈕)。全螢幕技能特效仍用原圖 */
  const f = String(file || '');
  /* 新橫向科學家卡(card-h/)與領域群像(img/groups/)的縮圖放在各自的 thumb/ 子資料夾 */
  const sub = /^(.*\/(?:scientists\/card-h|groups)\/)([^\/]+\.webp)$/.exec(f);
  if (sub) return sub[1] + 'thumb/' + sub[2];
  const m = /^(.*\/(?:scientists|skills)\/)([^\/]+\.webp)$/.exec(f);
  return m ? m[1] + 'thumb/' + m[2] : f;
}
/* 卡圖 <img> 共用屬性:縮圖 src + 原圖 data-full + 尺寸 + 非同步解碼;eager=首行(高優先),其餘 lazy */
function cardImgAttrs(file, eager){
  return 'src="'+esc(thumbOf(file))+'" data-full="'+esc(file || '')+'" width="'+THUMB_W+'" height="'+THUMB_H+'" decoding="async" '+
    (eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"');
}
/* 縮圖失敗 → 退回原圖(只退一次;error 事件不冒泡,用 capture 監聽) */
document.addEventListener('error', function(e){
  const img = e.target;
  if (!img || img.tagName !== 'IMG' || !img.dataset || !img.dataset.full) return;
  if (img.dataset.fellBack || img.getAttribute('src') === img.dataset.full) return;
  img.dataset.fellBack = '1';
  img.src = img.dataset.full;
}, true);
/* ── 新圖卡(本機預覽 2026-12-19):
   領域選擇卡 → img/groups/ 群像圖;選擇科學家卡 → img/scientists/card-h/ 新橫向圖;
   戰鬥圖 → iPad／電腦左側用 img/scientists/battle-v/ 新直向圖,
   手機(科學家圖在頂部橫帶)改用 card-h/ 新橫向圖。
   圖鑑、科學家資料彈窗、Ball Run／Hamon 課題細圖仍用 s.file 舊圖。 ── */
const GROUP_CARD_BY_ZONE = {
  '1':'img/groups/01_heat_group_v1.webp',
  '2':'img/groups/02_force_group_v1.webp',
  '3':'img/groups/03_wave_group_v1.webp',
  '4':'img/groups/04_electricity_group_v3.webp',
  '5':'img/groups/05_radioactivity_group_v1.webp',
  'E1':'img/groups/E1_astronomy_group_v1.webp',
  'E2':'img/groups/E2_atomic_group_v1.webp',
  'E3':'img/groups/E3_energy_group_v1.webp',
  'E4':'img/groups/E4_medical_group_v1.webp'
};
function groupCardFile(z, fallback){
  return (z && GROUP_CARD_BY_ZONE[String(z.id)]) || fallback;
}
function newArtFile(s, dir){
  if (!s || !s.file) return (s && s.file) || '';
  const m = /^(.*\/scientists\/)([^\/]+\.webp)$/.exec(s.file);
  return m ? m[1] + dir + '/' + m[2] : s.file;
}
function selectCardFile(s){ return newArtFile(s, 'card-h'); }
/* 與 css/style.css 一致:左側直欄 = 預設 row(width>860) 或 (min-width:700px) and (min-height:650px) 覆寫 max-width:860 堆疊 */
const BATTLE_SIDE_WIDE_MQ = window.matchMedia('(min-width:861px)');
const BATTLE_SIDE_TALL_MQ = window.matchMedia('(min-width:700px) and (min-height:650px)');
function battleLayoutSideBySide(){ return BATTLE_SIDE_WIDE_MQ.matches || BATTLE_SIDE_TALL_MQ.matches; }
function battleArtFile(s){ return newArtFile(s, battleLayoutSideBySide() ? 'battle-v' : 'card-h'); }
function syncBattleArt(){
  const img = $('#bt-enemy-img');
  if (!img || !BT || !BT.s || currentScreen !== 'battle') return;
  const want = battleArtFile(BT.s);
  if (img.getAttribute('src') !== want) img.src = want;
}
function bindBattleLayoutMq(mq){
  if (mq.addEventListener) mq.addEventListener('change', syncBattleArt);
  else if (mq.addListener) mq.addListener(syncBattleArt);
}
bindBattleLayoutMq(BATTLE_SIDE_WIDE_MQ);
bindBattleLayoutMq(BATTLE_SIDE_TALL_MQ);
/* 靜默預載原圖(進入戰鬥前),同一檔案只預載一次 */
const _fullPreloaded = {};
function preloadFull(file){
  if (!file || _fullPreloaded[file]) return;
  try { const im = new Image(); im.decoding = 'async'; im.src = file; _fullPreloaded[file] = im; } catch (e) {}
}
const systemReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
try { localStorage.removeItem('pba_quiet_mode'); } catch (e) {}
const reducedMotion = systemReducedMotion;
function isReducedMotion(){ return reducedMotion; }
window.isReducedMotion = isReducedMotion;
const isTouchDevice = window.matchMedia('(pointer:coarse)').matches;

function showError(msg){
  var el = document.getElementById('err-banner');
  if (!el) {
    el = document.createElement('div');
    el.id = 'err-banner';
    el.setAttribute('role', 'alert');
    el.setAttribute('aria-live', 'assertive');
    var txt = document.createElement('span');
    txt.className = 'err-banner-text';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'err-banner-close';
    btn.setAttribute('aria-label', '關閉錯誤訊息');
    btn.textContent = '✕';
    btn.onclick = function(){ el.hidden = true; };
    el.appendChild(txt);
    el.appendChild(btn);
    document.body.appendChild(el);
  }
  var span = el.querySelector('.err-banner-text');
  if (span) span.textContent = msg;
  else el.textContent = msg;
  el.hidden = false;
  el.style.display = '';
}

/* ── THEME SHIM: 所有內容來自 theme.js ── */
const T = window.PBA_THEME || {};
const scientists = T.characters || [];
const notesData = (T.notes && T.notes.data) || {};
const notesChapters = (T.notes && T.notes.chapters) || [];
const SCIENTIST_HISTORY = T.history || {};

/* ── v7.0 solo Ball Run 3D switch ──
   Default on. Force the 2D fallback with ?race3d=0 or localStorage pba_race3d=0
   (or theme.race3d = false). Import maps need Safari 16.4+/modern Chrome. */
const RACE3D_ENABLED = (function(){
  try {
    if (new URLSearchParams(location.search).get('race3d') === '0') return false;
    if (localStorage.getItem('pba_race3d') === '0') return false;
  } catch (e) {}
  return T.race3d !== false;
})();
let race3dMode = false;
function supportsImportMap(){
  try { return !!(window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('importmap')); }
  catch (e) { return false; }
}
function hasWebGL(){
  try {
    const c = document.createElement('canvas');
    const gl = window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'));
    if (!gl) return false;
    try {
      const ext = gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
    } catch (err) {}
    return true;
  } catch (e) { return false; }
}
function setRace3dMode(on){
  race3dMode = !!on;
  document.body.classList.toggle('race3d-on', race3dMode);
  document.body.classList.toggle('race3d-off', !race3dMode);
}

/* ============================== ICONS ============================== */
const I = {
  musicOn : '<span class="icon"><svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></span>',
  musicOff: '<span class="icon"><svg viewBox="0 0 24 24"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3l5 3V5l7-1v2"/></svg></span>',
  star    : '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  lock    : '<svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  trophy  : '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
  swords  : '<svg viewBox="0 0 24 24"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><line x1="14.5" y1="6.5" x2="17.5" y2="9.5"/></svg>',
  check   : '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
  book    : '<svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  bolt    : '<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  skull   : '<svg viewBox="0 0 24 24"><circle cx="12" cy="10" r="7"/><path d="M9 21v-3M15 21v-3M9 10h.01M15 10h.01"/></svg>',
  flame   : '<svg viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  wave    : '<svg viewBox="0 0 24 24"><path d="M2 12c1.5-3 3-3 4.5 0s3 3 4.5 0 3-3 4.5 0 3 3 4.5 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  atom    : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.5" fill="none" stroke="currentColor" stroke-width="1.5" transform="rotate(120 12 12)"/></svg>',
  user    : '<span class="icon"><svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>',
  target  : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>',
  force   : '<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><polyline points="13 6 19 12 13 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shield  : '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 6v7"/></svg>',
  crown   : '<svg viewBox="0 0 24 24"><path d="M2 5l4 4 6-6 6 6 4-4v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/></svg>',
  diamond : '<svg viewBox="0 0 24 24"><path d="M6 3h12l4 4-10 14L2 7z"/><path d="M2 7h20"/></svg>',
  medal   : '<svg viewBox="0 0 24 24"><circle cx="12" cy="14" r="6"/><path d="M9 9.5L8 2l4 3 4-3-1 7.5"/></svg>',
  burst   : '<svg viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2L19 19M19 5l-2.8 2.8M7.8 16.2L5 19"/><circle cx="12" cy="12" r="2.5"/></svg>',
  spiral  : '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 0 1 18 0 6 6 0 0 1-12 0 3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="12" r=".8" fill="currentColor" stroke="none"/></svg>',
  flag    : '<svg viewBox="0 0 24 24"><path d="M5 22V3"/><path d="M5 4h14l-3.5 4L19 12H5"/></svg>',
};

/* ============================== ZONES ============================== */
const ZONES = T.zones || [];
const PATH = T.zonePath || [];
const MAIN_ZONE_IDS = ['1', '2', '3', '4', '5', 'E2', 'E3'];
const BONUS_ZONE_IDS = ['E1', 'E4'];
const isBonusZone = zid => BONUS_ZONE_IDS.indexOf(zid) >= 0;
const zoneOf = id => ZONES.find(z => z.id === id);
const mainZones = () => MAIN_ZONE_IDS.map(id => zoneOf(id)).filter(Boolean);
const bonusZones = () => BONUS_ZONE_IDS.map(id => zoneOf(id)).filter(Boolean);
const WAVE_ORDER = ['3A','3B','3C','3E','3D'];
const scientistsInZone = zid => scientists.filter(s => s.zone === zid).sort((a,b)=> zid==='3' ? WAVE_ORDER.indexOf(a.id)-WAVE_ORDER.indexOf(b.id) : 0);
const mainScientists = () => scientists.filter(s => !isBonusZone(s.zone));
const bonusScientists = () => scientists.filter(s => isBonusZone(s.zone));

/* Deterministic stand stats (fills missing ones) */

/* ============================== STAGE HELPERS ============================== */
/* 課題／關卡分拆：支援多題型（concept / calc / interactive / boss）；未啟用關卡自動隱藏 */
const STAGE_TYPE_ORDER = ['concept', 'calc', 'interactive', 'boss'];
const STAGE_TYPE_META = {
  concept:     { badge: 'CONCEPT',     zh: '概念對決' },
  calc:        { badge: 'CALC',        zh: '計算特訓' },
  interactive: { badge: 'INTERACTIVE', zh: '互動挑戰' },
  boss:        { badge: 'BOSS',        zh: '綜合替身對決' },
};
const stageTypeOf = t => (t && STAGE_TYPE_META[t.type]) ? t.type : 'concept';
const topicsOf = s => {
  const raw = (T.topics && T.topics[s.id] && T.topics[s.id].length)
    ? T.topics[s.id]
    : [{ id: s.id + '-1', zh: '', en: '', type: 'concept' }];
  const active = raw.filter(t => t && t.enabled !== false && t.comingSoon !== true)
    .map(t => Object.assign({}, t, { type: stageTypeOf(t) }));
  return active.length ? active : [{ id: s.id + '-1', zh: '', en: '', type: 'concept' }];
};
const topicOf = (s, tid) => topicsOf(s).find(t => t.id === tid) || null;
/* Calc 關卡標籤：絕大部分寫式（LaTeX 渲染）；冗長/多條式/文字式先淨寫名 */
const CALC_LABEL_OVERRIDES = {
  '1A-calc-1': { title: 'Calibration Formula' },
  '1E-calc-1': { title: 'Q = ml_f, Q = ml_v' },
  '1B-calc-4': { title: 'Mixture Formula' },
  '1D-calc-2': { title: 'Average Kinetic Energy' },
  '3B-calc-4': { title: 'Interference Path Difference' },
  '3C-calc-3': { title: 'Maximum Order' },
  '5B-calc-4': { title: 'Background Correction' },
  'E3B-calc-1': { title: 'Cooling Capacity' },
  'E3B-calc-2': { title: 'Coefficient of Performance (COP)' },
  'E3C-calc-5': { title: 'Solar Power' },
};
function calcStageLabel(t){
  if (!t) return { title: '', formula: '' };
  const ov = CALC_LABEL_OVERRIDES[t.id];
  if (ov) return { title: ov.title, formula: ov.formula || '' };
  let raw = String(t.formula || t.en || '').trim();
  /* 尾括號只當名稱剝走：內容係英文詞（可含空格/句點）先算名；
     √(GM/r) 呢類公式括號唔可以剝，否則根號內容會俾人當名食咗 */
  const m = raw.match(/^(.*?)\s*\(([A-Za-z][A-Za-z .,'-]{3,})\)\s*$/);
  if (m) raw = m[1].trim();
  return { title: raw, formula: '' };
}

const checkpointTopicsOf = s => topicsOf(s).filter(t => {
  const tp = stageTypeOf(t);
  return tp === 'concept' || tp === 'calc';
});

/* ============================== SAVE ============================== */
const SAVE_KEY = 'pba_save_v2';
const SESSION_KEY = 'pba_save_sess_v2';
const SAVE_VERSION = 3;
let activeSaveUid = '';
let cloudSaveTimer = null;
let cloudSaveDirty = false;
let lastCloudSyncAt = 0;
const defaultSave = () => ({
  v:1, saveVersion: SAVE_VERSION, level:1, xp:0,
  defeated:{},            // sid -> {topics:{...}, cleared:bool}
  battles:0, wins:0, totalCorrect:0, totalWrong:0, bestCombo:0,
  achv:[], tutorialSeen:false,
  runRaces:0, runWins:0, runBestRank:null, runBestCombo:0,
  runTotalCorrect:0, runTotalQuestions:0, runState:null, routeRanks:{},
  hamonMatches:0, hamonWins:0, hamonBestStreak:0, hamonTotalCorrect:0, hamonTotalQuestions:0,
});
function saveKeysFor(uid){
  return uid
    ? { local: 'pba_save_u_' + uid, sess: 'pba_save_sess_u_' + uid }
    : { local: SAVE_KEY, sess: SESSION_KEY };
}
function _readStore(key){
  try{ const r = localStorage.getItem(key); return r ? JSON.parse(r) : null; }catch(e){ return null; }
}
function _readSessStore(key){
  try{ const r = sessionStorage.getItem(key); return r ? JSON.parse(r) : null; }catch(e){ return null; }
}
function _backupV1Once(backupKey, rawObj){
  if (!backupKey || !rawObj || typeof rawObj !== 'object') return;
  try {
    if (localStorage.getItem(backupKey) === null) {
      localStorage.setItem(backupKey, JSON.stringify(rawObj));
    }
  } catch (e) {}
}
function migrateSaveToV2(raw, backupKey){
  if (!raw || typeof raw !== 'object') return defaultSave();
  const curVer = Number(raw.saveVersion) || 0;
  if (curVer >= SAVE_VERSION) {
    return Object.assign(defaultSave(), raw, { saveVersion: SAVE_VERSION });
  }
  _backupV1Once(backupKey, raw);
  const out = Object.assign(defaultSave(), raw, { saveVersion: SAVE_VERSION, defeated: {} });
  const rawDef = (raw.defeated && typeof raw.defeated === 'object') ? raw.defeated : {};
  for (const sid of Object.keys(rawDef)) {
    const rawEntry = rawDef[sid];
    if (!rawEntry || typeof rawEntry !== 'object') continue;
    const s = scientists.find(x => x.id === sid);
    const bossTopics = s ? topicsOf(s).filter(t => stageTypeOf(t) === 'boss') : [];
    const bossIds = new Set(bossTopics.map(t => t.id));
    if (rawEntry.topics && typeof rawEntry.topics === 'object') {
      const keptTopics = {};
      for (const tid of Object.keys(rawEntry.topics)) {
        if (rawEntry.topics[tid] && (bossIds.has(tid) || /-boss$/.test(tid))) {
          keptTopics[tid] = Object.assign({}, rawEntry.topics[tid]);
        }
      }
      const hadBoss = Object.keys(keptTopics).length > 0;
      const wasCleared = rawEntry.cleared === true || hadBoss;
      if (wasCleared || hadBoss) {
        out.defeated[sid] = { topics: keptTopics, cleared: wasCleared };
      }
    } else {
      /* 舊平面存檔:保留圖鑑與 boss 結果 + cleared 標記,清除 concept/calc */
      const keptTopics = {};
      if (bossTopics[0]) {
        keptTopics[bossTopics[0].id] = {
          rank: rawEntry.rank || 'C',
          wrong: rawEntry.wrong || 0,
          maxCombo: rawEntry.maxCombo || 0,
          score: rawEntry.score || 0,
          total: rawEntry.total || 0,
        };
      }
      out.defeated[sid] = { topics: keptTopics, cleared: true };
    }
  }
  return out;
}
function loadSave(uid){
  /* 雙存儲:優先取 saveVersion >= 3 者,同版本取 battles 較高者;舊版 (<3) 一次性遷移並備份 */
  const keys = saveKeysFor(uid);
  const local = _readStore(keys.local);
  const sess  = _readSessStore(keys.sess) || _readStore(keys.sess);
  let best = null;
  if (local && sess) {
    const lv = Number(local.saveVersion) || 0;
    const sv = Number(sess.saveVersion) || 0;
    if (lv >= SAVE_VERSION && sv < SAVE_VERSION) best = local;
    else if (sv >= SAVE_VERSION && lv < SAVE_VERSION) best = sess;
    else best = (local.battles || 0) >= (sess.battles || 0) ? local : sess;
  } else {
    best = local || sess;
  }
  if (!best) return defaultSave();
  if ((Number(best.saveVersion) || 0) < SAVE_VERSION) {
    const migrated = migrateSaveToV2(best, keys.local + '_backup_v2');
    const data = JSON.stringify(migrated);
    try { localStorage.setItem(keys.local, data); } catch (e) {}
    try { sessionStorage.setItem(keys.sess, data); } catch (e) {}
    return migrated;
  }
  return Object.assign(defaultSave(), best, { saveVersion: SAVE_VERSION });
}
let save = loadSave('');
let lastPersistFailed = false;
/* ── 每日連續自學日數（香港時區，隨 save_data 雲端同步，免改 DB 表） ── */
function _hkDayKey(ts){
  const d = new Date((ts || Date.now()) + 8 * 3600 * 1000);
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}
function _dayDiff(a, b){
  return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
}
function currentStudyStreak(){
  const st = save && save.streak;
  if (!st || !st.last || !st.count) return 0;
  return _dayDiff(st.last, _hkDayKey()) <= 1 ? st.count : 0;
}
function bumpStudyStreak(){
  const today = _hkDayKey();
  const st = save.streak || { count: 0, last: '' };
  if (st.last === today) return st.count;
  const diff = st.last ? _dayDiff(st.last, today) : 999;
  st.count = diff === 1 ? (st.count || 0) + 1 : 1;
  st.last = today;
  save.streak = st;
  return st.count;
}
function _downloadCsv(filename, rows){
  const escCsv = v => { const s = String(v == null ? '' : v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  const csv = '\uFEFF' + rows.map(r => r.map(escCsv).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}
let _syncHideTimer = null;
function setSyncStatus(state, msg){
  const el = $('#sync-status-bar');
  if (!el) return;
  clearTimeout(_syncHideTimer);
  _syncHideTimer = null;
  if (!state || state === 'ok'){
    if (!msg){ el.hidden = true; el.className = 'sync-status-bar'; return; }
    el.textContent = msg;
    el.className = 'sync-status-bar is-ok';
    el.hidden = false;
    _syncHideTimer = setTimeout(() => { el.hidden = true; }, 2400);
    return;
  }
  el.textContent = msg;
  el.className = 'sync-status-bar ' + (state === 'offline' ? 'is-offline' : 'is-warn');
  el.hidden = false;
}
function _uploadCloudSave(snapshot, uid){
  if (typeof navigator !== 'undefined' && navigator.onLine === false){
    cloudSaveDirty = true;
    setSyncStatus('offline', '離線中：進度已暫存本機，連網後自動同步');
    return;
  }
  SupabaseAPI.saveCloudSave(snapshot).then(ok => {
    if (uid && activeSaveUid !== uid) return;
    if (ok === false){
      cloudSaveDirty = true;
      setSyncStatus('warn', '同步失敗：進度已暫存本機，稍後自動重試');
    } else if ($('#sync-status-bar') && !$('#sync-status-bar').hidden){
      setSyncStatus('ok', '雲端已同步 ✓');
    }
  }).catch(() => {
    if (uid && activeSaveUid !== uid) return;
    cloudSaveDirty = true;
    setSyncStatus('warn', '同步失敗：進度已暫存本機，稍後自動重試');
  });
}
function scheduleCloudSave(){
  if (!activeSaveUid || !(window.SupabaseAPI && SupabaseAPI.saveCloudSave)) return;
  cloudSaveDirty = true;
  clearTimeout(cloudSaveTimer);
  const uid = activeSaveUid;
  const snapshot = save;
  cloudSaveTimer = setTimeout(() => {
    cloudSaveTimer = null;
    if (activeSaveUid !== uid) return;
    cloudSaveDirty = false;
    _uploadCloudSave(snapshot, uid);
  }, 800);
}
function flushCloudSave(useKeepalive){
  if (!activeSaveUid || !window.SupabaseAPI) return;
  clearTimeout(cloudSaveTimer);
  cloudSaveTimer = null;
  if (useKeepalive){
    if (!cloudSaveDirty) return;
    cloudSaveDirty = false;
    if (SupabaseAPI.saveCloudSaveKeepalive) SupabaseAPI.saveCloudSaveKeepalive(save);
    return;
  }
  cloudSaveDirty = false;
  if (SupabaseAPI.saveCloudSave) _uploadCloudSave(save, activeSaveUid);
}
function persist(opts){
  const keys = saveKeysFor(activeSaveUid);
  var data = JSON.stringify(save), ok = false;
  try{ localStorage.setItem(keys.local, data); ok = true; }catch(e){}
  try{ sessionStorage.setItem(keys.sess, data); ok = true; }catch(e){}
  lastPersistFailed = !ok;
  if (opts && opts.skipCloud) return;
  if (opts && opts.immediate) flushCloudSave(false);
  else scheduleCloudSave();
}

/* 首頁／Records 統一讀取與帳戶同步的 save（user_profiles.save_data + results 回填） */
let cloudLoadGen = 0;
function bannerModel(){
  return {
    level: save.level, xp: save.xp,
    ko: defeatedCount(), sRank: sRankCount(), bestCombo: save.bestCombo,
    titleSave: save,
    battles: save.battles, wins: save.wins,
    totalCorrect: save.totalCorrect, totalWrong: save.totalWrong,
    runRaces: save.runRaces || 0, runWins: save.runWins || 0,
    runBestRank: save.runBestRank, runBestCombo: save.runBestCombo || 0,
    dexNum: defeatedCount(),
  };
}
function paintProgressSurfaces(){
  try { renderHome(); } catch (e) {}
  if (currentScreen === 'records') { try { renderRecords(); } catch (e2) {} }
  if (currentScreen === 'adv') { try { renderDomainGrid(); } catch (e3) {} }
  if (currentScreen === 'zone' && currentZone) { try { openZone(currentZone); } catch (e4) {} }
  if (currentScreen === 'dex') { try { renderDex(); } catch (e5) {} }
}
const RANK_ORDER = { S: 4, A: 3, B: 2, C: 1 };
function betterRank(a, b){
  return (RANK_ORDER[a] || 0) >= (RANK_ORDER[b] || 0) ? (a || b || 'C') : b;
}
function normalizeDefeatedEntry(s, raw){
  if (!raw || typeof raw !== 'object') return null;
  const topics = topicsOf(s);
  const out = { topics: {}, cleared: false };
  if (raw.topics && typeof raw.topics === 'object') {
    for (const k of Object.keys(raw.topics)) {
      if (raw.topics[k]) out.topics[k] = Object.assign({}, raw.topics[k]);
    }
    out.cleared = (raw.cleared === true) || (topics.length > 0 && topics.every(t => !!out.topics[t.id]));
  } else {
    /* 舊格式:保留 boss 成績與 cleared,不展開至 concept/calc */
    const bossT = topics.find(t => stageTypeOf(t) === 'boss');
    if (bossT) {
      out.topics[bossT.id] = {
        rank: raw.rank || 'C', wrong: raw.wrong || 0, maxCombo: raw.maxCombo || 0,
        score: raw.score || 0, total: raw.total || 0,
      };
    }
    out.cleared = true;
  }
  return out;
}
function mergeSaveData(a, b){
  const sa = (a && (Number(a.saveVersion) || 0) < SAVE_VERSION)
    ? migrateSaveToV2(a, null)
    : Object.assign(defaultSave(), a || {}, { saveVersion: SAVE_VERSION });
  const sb = (b && (Number(b.saveVersion) || 0) < SAVE_VERSION)
    ? migrateSaveToV2(b, null)
    : Object.assign(defaultSave(), b || {}, { saveVersion: SAVE_VERSION });
  const out = defaultSave();
  out.saveVersion = SAVE_VERSION;
  const la = Math.max(1, Math.floor(Number(sa.level) || 1));
  const lb = Math.max(1, Math.floor(Number(sb.level) || 1));
  out.level = Math.max(la, lb);
  out.xp = la > lb ? (Number(sa.xp) || 0) : lb > la ? (Number(sb.xp) || 0) : Math.max(Number(sa.xp) || 0, Number(sb.xp) || 0);
  const maxKeys = ['battles','wins','totalCorrect','totalWrong','bestCombo','runRaces','runWins','runBestCombo','runTotalCorrect','runTotalQuestions','hamonMatches','hamonWins','hamonBestStreak','hamonTotalCorrect','hamonTotalQuestions'];
  for (const k of maxKeys) out[k] = Math.max(Number(sa[k]) || 0, Number(sb[k]) || 0);
  const ra = Number(sa.runBestRank), rb = Number(sb.runBestRank);
  out.runBestRank = (ra >= 1 && rb >= 1) ? Math.min(ra, rb) : (ra >= 1 ? ra : (rb >= 1 ? rb : null));
  out.tutorialSeen = !!(sa.tutorialSeen || sb.tutorialSeen);
  const achvSet = {};
  (sa.achv || []).concat(sb.achv || []).forEach(id => { if (id) achvSet[id] = 1; });
  out.achv = Object.keys(achvSet);
  out.routeRanks = Object.assign({}, sa.routeRanks || {});
  for (const rid of Object.keys(sb.routeRanks || {})) {
    out.routeRanks[rid] = out.routeRanks[rid] ? betterRank(out.routeRanks[rid], sb.routeRanks[rid]) : sb.routeRanks[rid];
  }
  const sids = Object.assign({}, sa.defeated || {}, sb.defeated || {});
  for (const sid of Object.keys(sids)) {
    const s = scientists.find(x => x.id === sid);
    if (!s) continue;
    const ea = normalizeDefeatedEntry(s, (sa.defeated || {})[sid]);
    const eb = normalizeDefeatedEntry(s, (sb.defeated || {})[sid]);
    if (!ea && !eb) continue;
    const merged = { topics: {}, cleared: false };
    const tMap = Object.assign({}, ea ? ea.topics : {}, eb ? eb.topics : {});
    for (const tid of Object.keys(tMap)) {
      const ta = ea && ea.topics[tid], tb = eb && eb.topics[tid];
      if (ta && tb) {
        merged.topics[tid] = {
          rank: betterRank(ta.rank, tb.rank),
          wrong: Math.min(Number(ta.wrong) || 0, Number(tb.wrong) || 0),
          maxCombo: Math.max(Number(ta.maxCombo) || 0, Number(tb.maxCombo) || 0),
          score: Math.max(Number(ta.score) || 0, Number(tb.score) || 0),
          total: Math.max(Number(ta.total) || 0, Number(tb.total) || 0),
        };
      } else {
        merged.topics[tid] = Object.assign({}, ta || tb);
      }
    }
    const topics = topicsOf(s);
    merged.cleared = !!(ea && ea.cleared) || !!(eb && eb.cleared) || (topics.length > 0 && topics.every(t => !!merged.topics[t.id]));
    out.defeated[sid] = merged;
  }
  return out;
}
function backfillSaveFromResults(target, summary){
  if (!summary || !summary.hasData) return false;
  let changed = false;
  const isV2 = (Number(target.saveVersion) || 0) >= SAVE_VERSION;
  const sciRes = summary.scientistResults || {};
  for (const sid of Object.keys(sciRes)) {
    const s = scientists.find(x => x.id === sid);
    if (!s) continue;
    const topics = topicsOf(s);
    const info = sciRes[sid];
    if (isV2) {
      /* v2 存檔不可從舊 results 回填 concept/calc 進度,僅在完全無紀錄時保留 boss/cleared 圖鑑狀態 */
      if (!target.defeated[sid]) {
        const bossT = topics.find(t => stageTypeOf(t) === 'boss');
        const entry = { topics: {}, cleared: true };
        if (bossT) {
          entry.topics[bossT.id] = {
            rank: info.bestRank || 'C',
            wrong: info.bestRank === 'S' ? 0 : 1,
            maxCombo: info.maxCombo || 0,
            score: info.bestScore || 0,
            total: info.bestTotal || 0,
          };
        }
        target.defeated[sid] = entry;
        changed = true;
      }
      continue;
    }
    const norm = normalizeDefeatedEntry(s, target.defeated[sid]) || { topics: {}, cleared: false };
    let done = topics.filter(t => !!norm.topics[t.id]).length;
    const need = Math.min(Math.max(1, info.count || 1), topics.length);
    if (done < need) {
      for (const t of topics) {
        if (done >= need) break;
        if (!norm.topics[t.id]) {
          norm.topics[t.id] = {
            rank: info.bestRank || 'C',
            wrong: info.bestRank === 'S' ? 0 : 1,
            maxCombo: info.maxCombo || 0,
            score: info.bestScore || 0,
            total: info.bestTotal || 0,
          };
          done++;
          changed = true;
        }
      }
    }
    norm.cleared = norm.cleared || (topics.length > 0 && topics.every(t => !!norm.topics[t.id]));
    target.defeated[sid] = norm;
  }
  const bumps = [
    ['level', summary.level], ['battles', summary.victories], ['wins', summary.victories],
    ['totalCorrect', summary.correctSum], ['totalWrong', Math.max(0, (summary.answeredSum || 0) - (summary.correctSum || 0))],
    ['bestCombo', summary.bestCombo], ['runRaces', summary.runRaces], ['runWins', summary.runWins],
    ['runBestCombo', summary.runBestCombo],
  ];
  for (const [k, v] of bumps) {
    if ((Number(v) || 0) > (Number(target[k]) || 0)) { target[k] = Number(v); changed = true; }
  }
  if (summary.runBestRank >= 1 && (!(target.runBestRank >= 1) || summary.runBestRank < target.runBestRank)) {
    target.runBestRank = summary.runBestRank; changed = true;
  }
  const cloudAchv = achievementsFromCloud(summary);
  for (const aid of cloudAchv) {
    if (!target.achv.includes(aid)) { target.achv.push(aid); changed = true; }
  }
  return changed;
}
function syncAccountSave(uid, opts){
  if (!uid) return;
  const silent = !!(opts && opts.silent);
  const switched = activeSaveUid !== uid;
  activeSaveUid = uid;
  if (!silent) {
    clearTimeout(cloudSaveTimer);
    cloudSaveTimer = null;
    cloudSaveDirty = false;
  }
  if (!silent || switched) {
    save = loadSave(uid);
    paintProgressSurfaces();
  }
  if (!(window.SupabaseAPI && window.SupabaseAuth && SupabaseAuth.user)) return;
  const gen = ++cloudLoadGen;
  Promise.all([
    SupabaseAPI.loadCloudSave ? SupabaseAPI.loadCloudSave() : Promise.resolve(null),
    SupabaseAPI.myProgress ? SupabaseAPI.myProgress() : Promise.resolve(null),
  ]).then(function ([cloudSave, summary]) {
    if (gen !== cloudLoadGen) return;
    if (!(SupabaseAuth.user && SupabaseAuth.user.id === uid)) return;
    lastCloudSyncAt = Date.now();
    const prevStr = JSON.stringify(save);
    const cloudNeedsUpgrade = !!(cloudSave && (Number(cloudSave.saveVersion) || 0) < SAVE_VERSION);
    if (cloudNeedsUpgrade) {
      _backupV1Once(saveKeysFor(uid).local + '_backup_v2', cloudSave);
    }
    const merged = cloudSave ? mergeSaveData(save, cloudSave) : mergeSaveData(defaultSave(), save);
    const backfilled = backfillSaveFromResults(merged, summary);
    save = merged;
    persist({ skipCloud: true });
    const hasProgress = backfilled || save.battles > 0 || save.runRaces > 0 || Object.keys(save.defeated).length > 0;
    if (cloudNeedsUpgrade || (!cloudSave && hasProgress) || (cloudSave && JSON.stringify(merged) !== JSON.stringify(mergeSaveData(defaultSave(), cloudSave)))) {
      cloudSaveDirty = false;
      if (SupabaseAPI.saveCloudSave) SupabaseAPI.saveCloudSave(save);
    }
    if (!silent || JSON.stringify(merged) !== prevStr) paintProgressSurfaces();
  }).catch(function () {});
}

/* XP & levels */
const xpNeed = lvl => 100 + (lvl-1)*60;
const playerMaxHP = () => 100 + (save.level-1)*5;
function gainXP(amount){
  save.xp += amount;
  const ups = [];
  while (save.xp >= xpNeed(save.level)){
    save.xp -= xpNeed(save.level);
    save.level++;
    ups.push(save.level);
  }
  persist();
  return ups;
}

/* ============================== PROGRESS ============================== */
const topicResultsOf = sid => { const d = save.defeated[sid]; return (d && d.topics) ? d.topics : null; };
const topicDoneCount = (s, d) => {
  const res = d && d.topics;
  if (!res) return (d ? topicsOf(s).length : 0); /* 舊格式視為全清 */
  return topicsOf(s).filter(t => res[t.id]).length;
};
function hasDefeatedBoss(s, d){
  const entry = d !== undefined ? d : save.defeated[s.id];
  if (!entry) return false;
  if (!entry.topics) return true;
  if (entry.cleared === true) return true;
  return topicsOf(s).some(t => stageTypeOf(t) === 'boss' && !!entry.topics[t.id]);
}
function allCheckpointsCleared(s, d){
  const entry = d !== undefined ? d : save.defeated[s.id];
  const cps = checkpointTopicsOf(s);
  if (!cps.length) return true;
  if (!entry) return false;
  if (!entry.topics) return true;
  return cps.every(t => !!entry.topics[t.id]);
}
function isBossUnlocked(s, d){
  if (hasDefeatedBoss(s, d)) return true;
  return allCheckpointsCleared(s, d);
}
const pendingTopicId = s => {
  const res = topicResultsOf(s.id);
  const cps = checkpointTopicsOf(s);
  const nextCp = cps.find(t => !res || !res[t.id]);
  if (nextCp) return nextCp.id;
  const bossT = topicsOf(s).find(t => stageTypeOf(t) === 'boss');
  if (bossT && isBossUnlocked(s) && (!res || !res[bossT.id])) return bossT.id;
  const anyPending = topicsOf(s).find(t => (!res || !res[t.id]) && (stageTypeOf(t) !== 'boss' || isBossUnlocked(s)));
  return anyPending ? anyPending.id : topicsOf(s)[0].id;
};
function isDefeated(sid){
  const d = save.defeated[sid];
  if (!d) return false;
  if (d.topics){
    if (d.cleared === true) return true;
    const s = scientists.find(x => x.id === sid);
    return !!(s && topicsOf(s).every(t => !!d.topics[t.id]));
  }
  return true; /* 舊存檔兼容:視為已擊破 */
}
const zoneCleared = zid => scientistsInZone(zid).every(s => isDefeated(s.id));
function nextTarget(){
  const order = MAIN_ZONE_IDS.concat(BONUS_ZONE_IDS);
  for (const zid of order){
    const list = scientistsInZone(zid);
    const t = list.find(s => !isDefeated(s.id));
    if (t) return { zone:zid, s:t };
  }
  return null;
}
const defeatedCount = () => scientists.filter(s => isDefeated(s.id)).length;
const mainDefeatedCount = () => mainScientists().filter(s => isDefeated(s.id)).length;
const bonusDefeatedCount = () => bonusScientists().filter(s => isDefeated(s.id)).length;
const sRankCount = () => Object.values(save.defeated).filter(d => {
  if (d.topics){
    const rs = Object.values(d.topics);
    return rs.length > 0 && rs.every(r => r.rank === 'S');
  }
  return d.rank === 'S';
}).length;

/* ============================== TITLES ============================== */
function playerTitle(src){
  var s = src || save;
  var titles = T.titles || [];
  var mainList = mainScientists();
  for (var i = 0; i < titles.length; i++) {
    if (titles[i].check(s, mainList)) return [titles[i].zh, titles[i].en];
  }
  return ['新手','ROOKIE'];
}

/* ============================== ACHIEVEMENTS ============================== */
const ACHV = T.achievements || [];
let toastQueue = [], toastBusy = false;
/* 純顯示：由雲端橫幅摘要推成就，不寫入 pba_save_v2。空摘要 → 全鎖。 */
function achievementsFromCloud(summary){
  var out = [];
  if (!summary || typeof summary !== 'object') return out;
  var have = {};
  function add(id){
    if (!id || have[id]) return;
    if (!ACHV.some(function (a) { return a.id === id; })) return;
    have[id] = 1;
    out.push(id);
  }
  var ids = Array.isArray(summary.scientistIds) ? summary.scientistIds : [];
  var idSet = {};
  for (var i = 0; i < ids.length; i++) idSet[ids[i]] = 1;
  var mainList = mainScientists();
  var mainDex = mainList.filter(function (s) { return !!idSet[s.id]; }).length;
  var dex = ids.length;
  if ((summary.victories || 0) >= 1) add('first_win');
  if ((summary.sRanks || 0) >= 1) add('first_s');
  if ((summary.bestCombo || 0) >= 5) add('combo5');
  if (dex >= 15) add('half_dex');
  if (mainList.length > 0 && mainDex >= mainList.length) add('full_dex');
  var advIds = [];
  var advCleared = 0;
  for (var zi = 0; zi < ZONES.length; zi++) {
    var zid = ZONES[zi].id;
    var list = scientistsInZone(zid);
    var cleared = list.length > 0 && list.every(function (s) { return !!idSet[s.id]; });
    if (cleared) add('clear_' + zid);
    if (String(zid).charAt(0) === 'E' && !isBonusZone(zid)) {
      advIds.push(zid);
      if (cleared) advCleared++;
    }
  }
  if (advIds.length && advCleared === advIds.length) add('clear_adv');
  if ((summary.level || 0) >= 5) add('level_5');
  if ((summary.level || 0) >= 10) add('level_10');
  if ((summary.runRaces || 0) >= 1) {
    add('run_first');
    /* results 沒有衝線旗標；有上傳的競速列即視同 run_clear（含時間到） */
    add('run_clear');
  }
  if ((summary.runWins || 0) >= 1) add('run_win');
  if (summary.runBestRank != null && summary.runBestRank <= 3) add('run_podium');
  if ((summary.runBestCombo || 0) >= 10) add('run_combo10');
  /* run_spin / run_perfect 不在 results，雲端檢視維持鎖定 */
  return out;
}
function displayedAchvIds(){
  return save.achv || [];
}
function unlockAchv(id){
  if (save.achv.includes(id)) return;
  save.achv.push(id); persist();
  var a = ACHV.find(function(x){ return x.id === id; });
  if (a){ toastQueue.push(a); pumpToast(); }
}
function pumpToast(){
  if (toastBusy || !toastQueue.length) return;
  toastBusy = true;
  const a = toastQueue.shift();
  const el = $('#achv-toast');
  el.innerHTML = '<div class="at-icon">'+I[a.icon]+'</div><div><div class="at-label">ACHIEVEMENT UNLOCKED ‧ 成就解鎖</div><div class="at-name">'+a.name+'</div><div class="at-zh">'+a.zh+' — '+a.desc.split(' ').slice(0,6).join(' ')+'…</div></div>';
  el.style.display = 'flex';
  playSound('achv');
  setTimeout(() => { el.style.display = 'none'; toastBusy = false; pumpToast(); }, 3400);
}
function checkMilestones(){
  var d = defeatedCount();
  var md = mainDefeatedCount();
  if (d >= 1)  unlockAchv('first_win');
  if (d >= 15) unlockAchv('half_dex');
  if (mainScientists().length > 0 && md >= mainScientists().length) unlockAchv('full_dex');
  var coreElectives = ['E2', 'E3'];
  if (coreElectives.every(function(z){ return zoneCleared(z); })) unlockAchv('clear_adv');
  for (var zi = 0; zi < ZONES.length; zi++) {
    var zid = ZONES[zi].id;
    var achvId = 'clear_' + zid;
    if (ACHV.find(function(a){ return a.id === achvId; }) && zoneCleared(zid)) unlockAchv(achvId);
  }
  if (save.bestCombo >= 5) unlockAchv('combo5');
  if (save.level >= 5)  unlockAchv('level_5');
  if (save.level >= 10) unlockAchv('level_10');
}

/* ============================== SFX POOL (MP3) ============================== */
const SFX_FILES = (T.audio && T.audio.sfx) || {};
const SFX_POOL = {};
(function initSfx(){
  for (const [k, src] of Object.entries(SFX_FILES)){
    /* preload='none':首屏不與卡圖/字型爭頻寬;play() 由點擊觸發(iOS 可播),首次播放時才下載 */
    const a = new Audio(); a.preload = 'none'; a.src = src; SFX_POOL[k] = a;
  }
})();
/* 預熱指定音效(例如打開對手卡時預熱戰鬥音效):改回 preload='auto'(Chrome 會自動開始下載);
   若瀏覽器沒有因此開始載入,才補呼叫 load()(避免重複請求) */
function warmSfx(keys){
  (keys || Object.keys(SFX_POOL)).forEach(k => {
    const a = SFX_POOL[k];
    if (!a || !a.paused || a.readyState > 0 || a._warmed) return;
    try {
      a._warmed = true; a.preload = 'auto';
      setTimeout(() => { try { if (a.paused && a.readyState === 0 && a.networkState !== 2) a.load(); } catch (e) {} }, 50);
    } catch (e) {}
  });
}
const BATTLE_SFX = ['hit1','hit2','hit3','fail1','fail2','fail3','win','lose','retreat','d4c','kc','th','tw','btd','mih'];
const BGM_VOL = 0.22;
const BGM_DUCK_VOL = 0.05;
let bgmDuckTimer = null;
let bgmPendingSwitch = null; /* 特效播完後再切 BGM */
function restoreBgmVolume(){
  try{
    const bgm = $('#bgm');
    if (bgm && bgmPlaying) bgm.volume = BGM_VOL;
  }catch(e){}
}
function flushPendingBgm(){
  const fn = bgmPendingSwitch;
  bgmPendingSwitch = null;
  if (fn){ try{ fn(); }catch(e){} }
}
/* 特效播緊時壓低 BGM；播完還原，並執行排隊中的曲目切換 */
function duckBgmForSfx(key){
  const ms = Math.max(400, Math.round((SFX_DUR[key] || 1.2) * 1000) + 120);
  try{
    const bgm = $('#bgm');
    if (bgm && bgmPlaying) bgm.volume = BGM_DUCK_VOL;
  }catch(e){}
  if (bgmDuckTimer) clearTimeout(bgmDuckTimer);
  bgmDuckTimer = setTimeout(() => {
    bgmDuckTimer = null;
    restoreBgmVolume();
    flushPendingBgm();
  }, ms);
}
const VERDICT_SFX_KEYS = new Set(['hit1','hit2','hit3','fail1','fail2','fail3','single_ora']);
function stopVerdictSfx(exceptKey){
  for (const k of VERDICT_SFX_KEYS){
    if (exceptKey && k === exceptKey) continue;
    const a = SFX_POOL[k];
    if (!a) continue;
    try{ a.pause(); a.currentTime = 0; }catch(e){}
  }
}
let audioMuted = false;
try { audioMuted = localStorage.getItem('pba_muted') === '1'; } catch(e){}
function setAudioMuted(on){
  audioMuted = !!on;
  try { localStorage.setItem('pba_muted', audioMuted ? '1' : '0'); } catch(e){}
  if (audioMuted){ stopVerdictSfx(); }
}
function playSfx(key, vol, rate){
  if (audioMuted) return;
  try{
    const orig = SFX_POOL[key]; if (!orig) return;
    if (VERDICT_SFX_KEYS.has(key)) stopVerdictSfx(key);
    const a = orig;
    a.currentTime = 0;
    a.volume = Math.min(1, vol || 0.5);
    /* v7.2.0: slight pitch variance stops repeated hits sounding like a machine gun. */
    if (rate && a.playbackRate) a.playbackRate = rate;
    duckBgmForSfx(key);
    const p = a.play();
    if (p) p.catch(() => {});
  }catch(e){}
}
/* v7.5.0: short rising chime when a gold horseshoe is collected. */
let chimeCtx = null;
/* v7.21.0: short rising whoosh for a near miss; WebAudio, no mp3. */
function playWhoosh(){
  if (audioMuted) return;
  try{
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!chimeCtx) chimeCtx = new AC();
    if (chimeCtx.state === 'suspended') chimeCtx.resume();
    const t = chimeCtx.currentTime;
    const osc = chimeCtx.createOscillator(), gain = chimeCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(720, t + 0.14);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.06, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
    osc.connect(gain).connect(chimeCtx.destination);
    osc.start(t); osc.stop(t + 0.2);
  }catch(e){}
}

function playChime(){
  if (audioMuted) return;
  try{
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!chimeCtx) chimeCtx = new AC();
    if (chimeCtx.state === 'suspended') chimeCtx.resume();
    const t = chimeCtx.currentTime;
    [660, 880, 1180].forEach((hz, i) => {
      const osc = chimeCtx.createOscillator();
      const gain = chimeCtx.createGain();
      const at = t + i * 0.07;
      osc.type = 'sine';
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.08, at + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
      osc.connect(gain).connect(chimeCtx.destination);
      osc.start(at);
      osc.stop(at + 0.18);
    });
  }catch(e){}
}

function playOvertakeTone(isLead){
  try{
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!chimeCtx) chimeCtx = new AC();
    if (chimeCtx.state === 'suspended') chimeCtx.resume();
    const t = chimeCtx.currentTime;
    const notes = isLead ? [587, 784, 1046] : [523, 698];
    const step = isLead ? 0.09 : 0.08;
    const vol = isLead ? 0.065 : 0.055;
    notes.forEach((hz, i) => {
      const osc = chimeCtx.createOscillator();
      const gain = chimeCtx.createGain();
      const at = t + i * step;
      osc.type = 'triangle';
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(vol, at + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.15);
      osc.connect(gain).connect(chimeCtx.destination);
      osc.start(at);
      osc.stop(at + 0.17);
    });
  }catch(e){}
}

/* v7.6.0: short descending stand-hit tone (no audio asset needed). */
let standCtx = null;
function playStandHit(){
  if (SFX_FILES.stand_attack){ playSfx('stand_attack', .55); return; }
  try{
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!standCtx) standCtx = new AC();
    if (standCtx.state === 'suspended') standCtx.resume();
    const t = standCtx.currentTime;
    [520, 380, 240].forEach((hz, i) => {
      const osc = standCtx.createOscillator();
      const gain = standCtx.createGain();
      const at = t + i * 0.045;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(hz, at);
      osc.frequency.exponentialRampToValueAtTime(hz * 0.6, at + 0.12);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.09, at + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
      osc.connect(gain).connect(standCtx.destination);
      osc.start(at); osc.stop(at + 0.18);
    });
  }catch(e){}
}

function stopAllSfx(exceptKey){
  for (const k of Object.keys(SFX_POOL)){
    if (exceptKey && k === exceptKey) continue;
    try{ const a = SFX_POOL[k]; a.pause(); a.currentTime = 0; }catch(e){}
  }
}

/* ======================= GIF 特效(按音效對應,時長同步音效) ======================= */
const SFX_GIF = {
  hit2: { src: 'jojo-yes-yes', dur: 4550 },
  hit3: { src: 'ora ora', dur: 5900 },
  fail1: { src: 'muda muda', dur: 4300 },
  fail2: { src: 'jojo-no-no', dur: 3400 },
  lose: { src: 'jojo-oh-no', dur: 2950 },
  retreat: { src: 'retreat', dur: 4900 },
};

/* 音效時長(秒,ffprobe 實測)— 技能/答對答錯的圖示與文字需顯示至少此長度;更換 mp3 後須重測 */
const SFX_DUR = {
  tw: 7.08, th: 1.78, kc: 3.34, d4c: 6.24, btd: 3.74, mih: 8.66, golden_spin: 2.04, stand_attack: 2.016,
  hit1: 0.97, hit2: 4.23, hit3: 5.62,
  fail1: 4.02, fail2: 3.11, fail3: 2.93,
  ball_run_start: 1.70, win: 10.97, lose: 2.64, retreat: 4.57,
  adventure: 2.25, start: 2.32,
};
function sfxMs(key, buf){ return ((SFX_DUR[key] || 0) * 1000) + (buf === undefined ? 400 : buf); }
let _activeGifEl = null;
let _activeGifTimer = null;
function clearGifFX(){
  if (_activeGifTimer){ clearTimeout(_activeGifTimer); _activeGifTimer = null; }
  if (_activeGifEl){ _activeGifEl.remove(); _activeGifEl = null; }
  const layer = $('#fx-layer');
  if (layer) layer.querySelectorAll('.gif-fx-overlay').forEach(el => el.remove());
}
function gifFX(entry, side, box){
  if (!entry || reducedMotion) return false;
  clearGifFX();
  const el = document.createElement('div');
  el.className = 'gif-fx-overlay ' + (side || 'right');
  const img = document.createElement('img');
  /* Ball Run: GIF 放喺賽道範圍內,唔遮題目/選項 */
  if (box && box.height > 60){
    el.classList.add('in-track');
    el.style.top = (box.top + 6) + 'px'; el.style.bottom = 'auto';
    img.style.maxHeight = Math.max(60, box.height - 12) + 'px';
  }
  img.src = 'img/gif/' + entry.src + '.gif';
  img.alt = '';
  img.onerror = () => { if (_activeGifEl === el) _activeGifEl = null; el.remove(); }; /* 載入失敗退回純文字特效 */
  el.appendChild(img);
  $('#fx-layer').appendChild(el);
  _activeGifEl = el;
  _activeGifTimer = setTimeout(() => {
    if (_activeGifEl === el) _activeGifEl = null;
    _activeGifTimer = null;
    el.remove();
  }, entry.dur || 3400);
  return true;
}

/* 技能全屏特效(文字置於問答欄側邊,不遮擋圖卡) */
function skillFX(sk){
  flashScreen(sk.color);
  /* 桌面左右分割時,特效只出現在右欄(不遮圖卡);手機則隨機左右 */
  const isDesktop = window.innerWidth > 860;
  const side = isDesktop ? 'right' : (Math.random() < 0.5 ? 'left' : 'right');
  const el = document.createElement('div');
  el.className = 'skill-fx-overlay ' + side;
  el.innerHTML =
    '<div class="skill-fx-standimg"><img src="' + sk.img + '" alt=""></div>' +
    '<div class="skill-fx-text">' +
      '<div class="skill-fx-name" style="color:' + sk.color + '">' + sk.stand + '</div>' +
      '<div class="skill-fx-zh">' + sk.nameZh + '</div>' +
    '</div>';
  $('#fx-layer').appendChild(el);
  removeOnSfxEnd(el, sk.sfx, sfxMs(sk.sfx, 3000));
  for (let k = 0; k < 4; k++)
    setTimeout(() => spawnMenace(Math.random()*70+15, Math.random()*50+15, 2.8), k*100);
}

/* GOLDEN SPIN 全屏特效(圖片 + GOLDEN SPIN 字樣,同替身發動效果) */
function goldenFX(){
  flashScreen('#ffd700');
  const isDesktop = window.innerWidth > 860;
  const side = isDesktop ? 'right' : (Math.random() < 0.5 ? 'left' : 'right');
  const el = document.createElement('div');
  el.className = 'skill-fx-overlay ' + side;
  el.innerHTML =
    '<div class="skill-fx-standimg"><img src="img/skills/skill_golden spin.webp" alt=""></div>' +
    '<div class="skill-fx-text">' +
      '<div class="skill-fx-name" style="color:#ffd700">GOLDEN SPIN</div>' +
      '<div class="skill-fx-zh">黃金迴旋</div>' +
    '</div>';
  $('#fx-layer').appendChild(el);
  removeOnSfxEnd(el, 'golden_spin', sfxMs('golden_spin', 3000));
  for (let k = 0; k < 6; k++)
    setTimeout(() => spawnMenace(Math.random()*70+15, Math.random()*50+15, 2.6), k*90);
}

/* 音效播完即移除特效(精確同步;輪詢待音效真正 ended,不受 iOS 開播延遲影響;載入失敗時以後備時長兜底) */
function removeOnSfxEnd(el, sfxKey, fallbackMs){
  let removed = false;
  const remove = () => { if (removed) return; removed = true; if (el && el.parentNode) el.remove(); };
  const a = SFX_POOL[sfxKey];
  const cap = Math.max(4800, fallbackMs);
  if (!a){ setTimeout(remove, cap); return; }
  a.addEventListener('ended', remove, { once:true });
  const t0 = Date.now();
  (function poll(){
    if (removed) return;
    if (a.ended) return remove();
    if (a.paused && a.currentTime > 0) return remove();              /* 已開始播放並停止(播完/被打斷) */
    if (a.paused && a.currentTime === 0 && Date.now() - t0 > cap) return remove(); /* 從未開始(載入失敗) */
    if (Date.now() - t0 > cap + 4000) return remove();               /* 絕對上限 */
    setTimeout(poll, 200);
  })();
}

/* 撤退特效 */
function retreatFX(){
  flashScreen('#9e927c');
  const side = Math.random() < 0.5 ? 'left' : 'right';
  gifFX(SFX_GIF.retreat, side);
  const el = document.createElement('div');
  el.className = 'skill-fx-overlay ' + side;
  el.innerHTML = '<div class="skill-fx-name" style="color:#9e927c">RETREAT</div><div class="skill-fx-zh">撤退</div>';
  $('#fx-layer').appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

/* ======================= 題目內替身技能標示 (SVG + 名稱) ======================= */
const SKILL_BADGE_ICONS = {
  tw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><rect x="9" y="8.5" width="2.2" height="7" rx=".5"/><rect x="12.8" y="8.5" width="2.2" height="7" rx=".5"/></svg>',
  kc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  mih: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="12,4 15.5,12 11.5,10 8.5,12"/><line x1="12" y1="15" x2="12" y2="19"/></svg>',
};
const SKILL_BADGE_NAMES = { tw:'THE WORLD', kc:'KING CRIMSON', mih:'MADE IN HEAVEN' };
function showSkillBadge(type){
  const el = $('#bt-skill-badge');
  if (!el) return;
  el.className = 'skill-q-badge ' + type + '-badge';
  el.innerHTML = SKILL_BADGE_ICONS[type] + '<span>' + SKILL_BADGE_NAMES[type] + '</span>';
  el.style.display = 'inline-flex';
}
function clearSkillBadge(){
  const el = $('#bt-skill-badge');
  if (!el) return;
  el.style.display = 'none';
  el.innerHTML = '';
  el.className = 'skill-q-badge';
}

/* ============================== SKILLS ============================== */
const SKILLS = T.skills || [];
const skillById = id => SKILLS.find(function(s){ return s.id === id; });

/* ----- 技能選擇畫面 ----- */
let skillSelectSid = null, selectedSkills = [], skillSelectTopicId = null;
let _skillOpenSeq = 0;
function openSkillSelect(sid, topicId){
  const s = scientists.find(x => x.id === sid);
  const tid = topicId || (s ? topicsOf(s)[0].id : null);
  const tMeta = (s && tid) ? topicOf(s, tid) : null;
  if (s && tMeta && stageTypeOf(tMeta) === 'boss' && !isBossUnlocked(s)) return;
  skillSelectSid = sid; skillSelectTopicId = tid || null; selectedSkills = [];
  const seq = ++_skillOpenSeq;
  renderSkillSelect();
  playSound('open');
  document.body.classList.add('modal-open'); /* 立即加上,避免等待期間底部分頁列閃出 */
  setScreensInert(true);
  /* 等技能縮圖 decode 完再顯示(最多 150ms;開卡時已預載,通常即時),避免彈窗滑入時逐張跳出 */
  const imgs = $$('#skill-grid img');
  const decodes = imgs.map(im => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()));
  Promise.race([Promise.all(decodes), new Promise(r => setTimeout(r, 150))]).then(() => {
    if (seq !== _skillOpenSeq) return; /* 期間已關閉或重開 */
    startSkillBgRotation();
    const skillModal = $('#modal-skill');
    skillModal.style.display = 'flex';
    if (window.ModalFocus) ModalFocus.open(skillModal, $('#btn-skill-close'));
  });
}
/* 開對手卡時預載:6 張技能縮圖 + 下一次要顯示的背景元素 */
function preloadSkillSelect(){
  SKILLS.forEach(sk => preloadFull(thumbOf(sk.img)));
  if (_skillBgNext < 0) _skillBgNext = Math.floor(Math.random() * SKILL_BGS.length);
  preloadFull(SKILL_BGS[_skillBgNext]);
}
/* 背景元素輪播:每 6 秒淡入淡出輪替 3 張（降低干擾;opacity .10） */
let _skillBgTimer = null, _skillBgIdx = 0, _skillBgNext = -1;
const SKILL_BGS = ['img/backgrounds/element/background element 1.webp','img/backgrounds/element/background element 2.webp','img/backgrounds/element/background element 3.webp'];
const skillBgUrl = f => 'url("' + f + '")';
function startSkillBgRotation(){
  stopSkillBgRotation();
  _skillBgIdx = _skillBgNext >= 0 ? _skillBgNext : Math.floor(Math.random() * SKILL_BGS.length);
  _skillBgNext = -1;
  const a = $('#smb-a'), b = $('#smb-b');
  if (!a || !b) return;
  a.style.backgroundImage = skillBgUrl(SKILL_BGS[_skillBgIdx]);
  a.style.opacity = 1; b.style.opacity = 0;
  preloadFull(SKILL_BGS[(_skillBgIdx + 1) % SKILL_BGS.length]);
  let showA = true;
  _skillBgTimer = setInterval(() => {
    _skillBgIdx = (_skillBgIdx + 1) % SKILL_BGS.length;
    const nxt = skillBgUrl(SKILL_BGS[_skillBgIdx]);
    if (showA){ b.style.backgroundImage = nxt; b.style.opacity = 1; a.style.opacity = 0; }
    else { a.style.backgroundImage = nxt; a.style.opacity = 1; b.style.opacity = 0; }
    showA = !showA;
    preloadFull(SKILL_BGS[(_skillBgIdx + 1) % SKILL_BGS.length]);
  }, 6000);
}
function stopSkillBgRotation(){
  if (_skillBgTimer){ clearInterval(_skillBgTimer); _skillBgTimer = null; }
}
function renderSkillSelect(){
  const s = scientists.find(x => x.id === skillSelectSid);
  const t = topicOf(s, skillSelectTopicId || topicsOf(s)[0].id);
  $('#skill-select-enemy').innerHTML = 'VS <b>' + esc(s.englishName) + '</b> ' + esc(s.chineseName) +
    (t ? ' <span class="skill-select-topic">— TOPIC: ' + esc(t.en || t.zh) + '</span>' : '');
  $('#skill-grid').innerHTML = SKILLS.map(sk =>
    '<div class="skill-card' + (selectedSkills.includes(sk.id) ? ' selected' : '') + '" data-skill="' + sk.id + '" role="button" tabindex="0" style="--sk:' + sk.color + '">' +
      '<div class="skill-card-img"><img src="' + esc(thumbOf(sk.img)) + '" data-full="' + esc(sk.img) + '" width="480" height="270" decoding="async" alt="' + esc(sk.name) + '"></div>' +
      '<div class="skill-card-name">' + sk.name + '<span>' + sk.nameZh + '</span></div>' +
      '<div class="skill-card-desc">' + sk.desc + '</div>' +
    '</div>').join('');
  $$('#skill-grid .skill-card').forEach(card => {
    card.addEventListener('click', () => toggleSkill(card.dataset.skill));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggleSkill(card.dataset.skill); } });
    card.addEventListener('mouseenter', () => playSound('hover'));
  });
  updateSkillStartBtn();
}
function toggleSkill(sid){
  playSound('click');
  const idx = selectedSkills.indexOf(sid);
  if (idx >= 0) selectedSkills.splice(idx, 1);
  else if (selectedSkills.length < 2) selectedSkills.push(sid);
  syncSkillSelection();
}
/* 原地更新選取狀態(不重建 innerHTML → 圖片/焦點保留;renderSkillSelect 每次開啟只跑一次) */
function syncSkillSelection(){
  $$('#skill-grid .skill-card').forEach(card => card.classList.toggle('selected', selectedSkills.includes(card.dataset.skill)));
  updateSkillStartBtn();
}
function updateSkillStartBtn(){
  const btn = $('#btn-skill-start');
  const counter = $('#skill-counter');
  const n = selectedSkills.length;
  btn.disabled = n !== 2;
  btn.innerHTML = n === 2 ? '確認能力，開始對決' : '選擇 2 個能力後開始';
  if (counter){
    counter.textContent = '已選 ' + n + ' / 2';
    counter.classList.toggle('ready', n === 2);
  }
}
function closeSkillSelect(){
  _skillOpenSeq++; /* 取消尚未顯示的開啟 */
  stopSkillBgRotation();
  const skillModal = $('#modal-skill');
  skillModal.style.display = 'none';
  if (window.ModalFocus) ModalFocus.close(skillModal);
  else {
    document.body.classList.remove('modal-open');
    setScreensInert(false);
  }
}

/* ----- 戰鬥中技能 ----- */
function renderSkillBar(){
  const bar = $('#skill-bar');
  if (!bar) return;
  if (!BT.skills.length){ bar.innerHTML = ''; return; }
  bar.innerHTML = BT.skills.map(sid => {
    const sk = skillById(sid), used = BT.skillUsed[sid];
    return '<button class="skill-btn' + (used ? ' used' : '') + '" data-skill="' + sid + '"' + (used ? ' disabled' : '') + ' style="--sk:' + sk.color + '">' +
      '<img class="skill-btn-thumb" src="' + esc(thumbOf(sk.img)) + '" data-full="' + esc(sk.img) + '" decoding="async" alt="' + esc(sk.name) + '" loading="lazy">' +
      '<span class="skill-btn-icon">' + sk.svg + '</span>' +
      '<span class="skill-btn-name">' + sk.name + '</span>' +
      '<span class="skill-btn-count">' + (used ? '—' : '1x') + '</span></button>';
  }).join('');
  bar.querySelectorAll('.skill-btn:not(.used)').forEach(btn => {
    btn.addEventListener('click', () => useSkill(btn.dataset.skill));
  });
}
function useSkill(sid){
  if (BT.over || BT.skillUsed[sid]) return;
  const sk = skillById(sid); if (!sk) return;
  let ok = false;
  if (sid === 'th') ok = skillTheHand();
  else if (sid === 'tw') ok = skillTheWorld();
  else if (sid === 'kc') ok = skillKingCrimson();
  else if (sid === 'd4c') ok = skillD4C();
  else if (sid === 'btd') ok = skillBiteTheDust();
  else if (sid === 'mih') ok = skillMadeInHeaven();
  if (ok){
    BT.skillUsed[sid] = true;
    playSfx(sk.sfx, sk.vol || .42);
    skillFX(sk);
    renderSkillBar();
  }
}
function skillTheHand(){
  if (BT.answered) return false;
  const q = BT.questions[BT.q];
  if (isCalcBattle() && window.PBACalc){
    PBACalc.revealHint(q);
    return true;
  }
  const wrongIdx = [0,1,2,3].filter(i => i !== q.answer);
  for (let i = wrongIdx.length - 1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); const t=wrongIdx[i]; wrongIdx[i]=wrongIdx[j]; wrongIdx[j]=t; }
  const opts = $$('#bt-options .quiz-option');
  wrongIdx.slice(0, 2).forEach(i => {
    if (opts[i]){ opts[i].disabled = true; opts[i].classList.add('hand-erased'); }
  });
  return true;
}
function skillTheWorld(){
  if (BT.answered || BT.twActive) return false;
  /* The World — 停止計時 6 秒(暫停期間不計入 elapsed,恢復時補償) */
  BT.twActive = true;
  BT.twPauseDur = 6000;
  BT.twPauseUntil = Date.now() + BT.twPauseDur;
  BT.twCompensated = false;
  $('#bt-question').classList.add('tw-protected');
  showSkillBadge('tw');
  return true;
}
function skillKingCrimson(){
  if (BT.answered || BT.kcActive) return false;
  /* King Crimson — 時間刪除:已流逝 +8 秒(而非重設為 8 秒),答對傷害 ×1.5 */
  BT.qStart -= 8000 / Math.max(1, BT.timeScale || 1);
  BT.kcActive = true;
  $('#bt-question').classList.add('kc-active');
  showSkillBadge('kc');
  return true;
}
function skillMadeInHeaven(){
  if (BT.answered || BT.mihActive) return false;
  /* Made in Heaven — 時間加速 ×2:攻擊/受擊皆 ×1.5 */
  BT.timeScale = 2;
  BT.mihActive = true;
  $('#bt-question').classList.add('mih-active');
  showSkillBadge('mih');
  return true;
}
function skillD4C(){
  if (BT.answered) return false;
  const s = BT.s;
  const current = BT.questions[BT.q];
  const useCalcPool = window.PBACalc && ((BT.topicType === 'boss' && current && current.type === 'calc') || isCalcBattle());
  const bossConceptPool = (BT.topicType === 'boss' && window.PBAConcept) ? PBAConcept.getQuestions(s.id) : [];
  const pool = useCalcPool
    ? PBACalc.getQuestions(s.id, BT.topicType === 'boss' ? null : BT.topicId)
    : (bossConceptPool.length ? bossConceptPool
      : ((QUESTION_BANK[s.id] && QUESTION_BANK[s.id].length) ? QUESTION_BANK[s.id] : (s.questions || [])));
  /* 無限出題模式下題庫已在牌組中,只排除當前這一題即可 */
  const avail = pool.filter(q => (q.q && q.q.en) !== (current.q && current.q.en));
  if (!avail.length) return false;
  const picked = avail[Math.floor(Math.random() * avail.length)];
  BT.questions[BT.q] = picked.type === 'calc' ? Object.assign({}, picked) : shuffleQuestionOptions(picked);
  renderQuestion();
  return true;
}
function skillBiteTheDust(){
  /* Bite the Dust — 未作答:重設計時 30 秒;作答後:時間倒流回滾本題,同題重答(限答題後、下一題前) */
  if (BT.over) return false;
  if (!BT.answered){
    startTimer();
    return true;
  }
  if (!BT.snapshot || BT.snapshot.q !== BT.q) return false;
  const snap = BT.snapshot;
  BT.playerHP = snap.playerHP;
  BT.enemyHP = snap.enemyHP;
  BT.combo = snap.combo;
  BT.maxCombo = snap.maxCombo;
  BT.wrong = snap.wrong;
  BT.results = snap.results.slice();
  save.totalCorrect = snap.totalCorrect;
  save.totalWrong = snap.totalWrong;
  BT.answeredCount = snap.answeredCount;
  BT.correctCount = snap.correctCount;
  BT.snapshot = null;
  BT.answered = false; BT.twActive = false; BT.twPauseUntil = 0; BT.twPauseDur = 0; BT.twCompensated = true; BT.kcActive = false;
  clearTimeout(BT.nextTimer);
  BT.nextTimer = null;
  $('#bt-question').classList.remove('tw-protected','kc-active');
  if (!BT.mihActive) clearSkillBadge();
  persist();
  updateHPBars();
  renderQuestion(); /* 重繪選項(re-enable)+ 清 verdict + 重啟 30s 計時 */
  return true;
}

/* ============================== TAUNTS ============================== */
const TAUNTS = T.taunts || [];
function showTaunt(){
  const el = $('#enemy-taunt');
  if (!el) return;
  el.textContent = '「' + TAUNTS[Math.floor(Math.random() * TAUNTS.length)] + '」';
  el.style.display = '';
  el.classList.remove('taunt-in'); void el.offsetWidth;
  el.classList.add('taunt-in');
  setTimeout(() => { el.style.display = 'none'; }, 2600);
}

/* ============================== ZONE CLEAR CELEBRATION ============================== */
function openOverlay(id, preferredSel){
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'flex';
  const pref = preferredSel ? el.querySelector(preferredSel) : null;
  if (window.ModalFocus) ModalFocus.open(el, pref);
}
function hideOverlay(id){
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'none';
  if (window.ModalFocus) ModalFocus.close(el);
}
function showZoneClear(zid){
  const z = zoneOf(zid);
  $('#zc-name').innerHTML = z.en.toUpperCase() + '<span class="screen-title-zh">' + z.zh + '</span>';
  openOverlay('overlay-zone-clear', '#btn-zc-close');
    playSfx('win', .48);
  flashScreen(z.color);
  for (let k = 0; k < 8; k++) setTimeout(() => spawnMenace(Math.random()*80+10, Math.random()*60+10, 2.6), k*120);
}

/* ============================== AUDIO ============================== */
const bgmTracks = (T.audio && T.audio.bgm) || [];
const BGM_NORMAL_COUNT = Math.max(1, bgmTracks.length - 1); /* 最後一曲保留給 BALL RUN,不參與一般輪播 */
let bgmPlaying = false, bgmTrack = -1;
/* 首頁按 START 後延遲一小段才開始下載/播放 BGM(4.7–7.4 MB),讓首屏圖片先載入。
   延遲 ≤ 800ms(WebKit 會把 ≤1s 的 setTimeout 視為同一次點擊,iOS 仍可自動播放);
   若瀏覽器仍拒絕播放,則在下一次點擊/按鍵時自動重試。 */
const BGM_START_DELAY = 800;
let bgmDeferTimer = null, bgmRetryArmed = false;
function cancelDeferredBGM(){ if (bgmDeferTimer){ clearTimeout(bgmDeferTimer); bgmDeferTimer = null; } }
function startBGMDeferred(){
  if (bgmPlaying || bgmDeferTimer) return;
  bgmDeferTimer = setTimeout(() => { bgmDeferTimer = null; startBGM(); }, BGM_START_DELAY);
}
function armBGMRetry(){
  if (bgmRetryArmed) return;
  bgmRetryArmed = true;
  const retry = () => {
    document.removeEventListener('pointerdown', retry, true);
    document.removeEventListener('keydown', retry, true);
    bgmRetryArmed = false;
    if (bgmPlaying || bgmTrack < 0) return;
    const bgm = $('#bgm');
    if (!bgm.getAttribute('src')) return;
    const p = bgm.play();
    if (p !== undefined) p.then(() => { bgmPlaying = true; updateMusicBtn(); }).catch(() => {});
  };
  document.addEventListener('pointerdown', retry, true);
  document.addEventListener('keydown', retry, true);
}
function startBGM(){
  if (audioMuted) return;
  cancelDeferredBGM();
  if (bgmPlaying) return;
  const bgm = $('#bgm'); bgm.volume = BGM_VOL;
  /* 每次登入隨機選曲(避開上次播放的曲目) */
  let last = -1;
  try { last = parseInt(localStorage.getItem('pba_last_bgm_v2') || '-1', 10); } catch (e) {}
  bgmTrack = Math.floor(Math.random() * (BGM_NORMAL_COUNT - (last >= 0 && last < BGM_NORMAL_COUNT ? 1 : 0)));
  if (last >= 0 && last < BGM_NORMAL_COUNT && bgmTrack >= last) bgmTrack++;
  try { localStorage.setItem('pba_last_bgm_v2', String(bgmTrack)); } catch (e) {}
  bgm.src = bgmTracks[bgmTrack]; bgm.load();
  const p = bgm.play();
  if (p !== undefined) p.then(() => { bgmPlaying = true; updateMusicBtn(); }).catch(err => { if (err && err.name === 'NotAllowedError') armBGMRetry(); });
}
function updateMusicBtn(){
  const mute = $('#music-mute'), next = $('#music-next');
  /* 跟 MSA:左邊 BGM 1/2/3 切歌,右邊 ON/OFF(連 SFX 靜音) */
  const active = bgmPlaying && !audioMuted;
  mute.innerHTML = '<span class="mute-label">' + (active ? 'OFF' : 'ON') + '</span>';
  mute.classList.toggle('off', !active);
  mute.setAttribute('aria-pressed', audioMuted ? 'true' : 'false');
  const num = bgmTrack >= 0 ? bgmTrack + 1 : 1;
  next.innerHTML = 'BGM ' + (active ? num : 'OFF');
}
function toggleMute(){
  cancelDeferredBGM();
  const bgm = $('#bgm');
  if (bgmPlaying && !audioMuted){
    setAudioMuted(true);
    bgm.pause(); bgmPlaying = false; updateMusicBtn(); return;
  }
  setAudioMuted(false);
  if (bgmTrack < 0) bgmTrack = 0;
  bgm.src = bgmTracks[bgmTrack]; bgm.volume = BGM_VOL; bgm.load();
  const p = bgm.play();
  if (p !== undefined) p.then(() => { bgmPlaying = true; updateMusicBtn(); }).catch(() => { updateMusicBtn(); });
}
function nextTrack(){
  cancelDeferredBGM();
  const bgm = $('#bgm');
  if (bgmTrack < 0) bgmTrack = 0;
  bgmTrack = (bgmTrack + 1) % BGM_NORMAL_COUNT;
  bgm.src = bgmTracks[bgmTrack]; bgm.volume = BGM_VOL; bgm.load();
  const p = bgm.play();
  if (p !== undefined) p.then(() => { bgmPlaying = true; updateMusicBtn(); }).catch(() => {});
}
/* 直接切換到指定曲目(BALL RUN 專屬 BGM 等) */
function playBGMAt(idx){
  if (idx < 0 || idx >= bgmTracks.length || !bgmPlaying) return;
  /* 特效音播緊：等特效完先切曲，避免 dojyaaa／勝利曲同 BGM 撞聲 */
  if (bgmDuckTimer){
    bgmPendingSwitch = () => playBGMAt(idx);
    return;
  }
  const bgm = $('#bgm');
  bgmTrack = idx; bgm.src = bgmTracks[idx]; bgm.volume = BGM_VOL; bgm.load();
  const p = bgm.play();
  if (p !== undefined) p.then(() => { bgmPlaying = true; updateMusicBtn(); }).catch(() => {});
}
function playBallRunBGM(){
  playBGMAt(bgmTracks.length - 1);
}
/* 離開 BALL RUN 後恢復隨機一般曲目 */
function restoreNormalBGM(){
  if (!bgmPlaying) return;
  let last = -1;
  try { last = parseInt(localStorage.getItem('pba_last_bgm_v2') || '-1', 10); } catch (e) {}
  let idx = Math.floor(Math.random() * BGM_NORMAL_COUNT);
  if (last >= 0 && last < BGM_NORMAL_COUNT && idx === last) idx = (idx + 1) % BGM_NORMAL_COUNT;
  try { localStorage.setItem('pba_last_bgm_v2', String(idx)); } catch (e) {}
  playBGMAt(idx);
}
let audioCtx = null;
function getA(){ if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)(); if(audioCtx.state==='suspended') audioCtx.resume(); return audioCtx; }
window.PBA_GET_AUDIO_CTX = getA;
function tone(freq, start, dur, type, vol){
  const ctx = getA(), now = ctx.currentTime;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.connect(g); g.connect(ctx.destination);
  o.frequency.setValueAtTime(freq, now+start); o.type = type || 'sine';
  g.gain.setValueAtTime(vol || 0.06, now+start);
  g.gain.exponentialRampToValueAtTime(0.001, now+start+dur);
  o.start(now+start); o.stop(now+start+dur);
}
function playSound(t){
  if (audioMuted) return;
  try{
    if (t==='click')   tone(1500,0,.05,'square',.035);
    else if (t==='hover') tone(2400,0,.03,'sine',.012);
    else if (t==='open'){ const ctx=getA(),now=ctx.currentTime;const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();o.connect(f);f.connect(g);g.connect(ctx.destination);o.frequency.setValueAtTime(120,now);o.frequency.exponentialRampToValueAtTime(900,now+.45);o.type='sawtooth';f.type='lowpass';f.frequency.setValueAtTime(200,now);f.frequency.exponentialRampToValueAtTime(3000,now+.45);g.gain.setValueAtTime(.07,now);g.gain.exponentialRampToValueAtTime(.001,now+.5);o.start(now);o.stop(now+.5); }
    else if (t==='ora'){
      /* オラオラ連打 — rapid barrage of punches + heavy finisher */
      for (let i=0;i<5;i++){
        const s=i*.065;
        tone(95+Math.random()*20,s,.07,'sine',.15);                 /* thump body */
        tone(1300+Math.random()*700,s,.028,'square',.03);           /* impact snap */
        tone(340+Math.random()*120,s+.01,.04,'sawtooth',.022);      /* glove swish */
      }
      tone(48,.34,.28,'sine',.2);                                   /* finisher blow */
      tone(90,.34,.12,'square',.05);
      [220,277.18,329.63,392].forEach((f,i)=>tone(f,.38+i*.05,.22,'triangle',.032));
    }
    else if (t==='muda'){
      /* 敵替身反擊 — heavy counter hits */
      tone(180,0,.1,'sawtooth',.11);
      tone(130,.09,.12,'sawtooth',.11);
      tone(65,.2,.32,'sine',.18);
      tone(52,.3,.4,'sine',.14);
      [220,175].forEach((f,i)=>tone(f,i*.1,.16,'square',.028));
    }
    else if (t==='ko'){ tone(45,0,.5,'sine',.16); [262,330,392,523].forEach((f,i)=>tone(f,.12+i*.09,.5,'triangle',.06)); }
    else if (t==='levelup'){ [262,330,392,523,659,784].forEach((f,i)=>tone(f,i*.08,.4,'triangle',.07)); }
    else if (t==='achv'){ [392,523,659].forEach((f,i)=>tone(f,i*.09,.35,'sine',.06)); }
    else if (t==='defeat'){ [220,196,165,131,98].forEach((f,i)=>tone(f,i*.22,.5,'sine',.07)); }
  }catch(e){}
}

/* ============================== AMBIENT FX ============================== */
const canvas = $('#particle-canvas'), pctx = canvas.getContext('2d');
let particles = [];
let particleLoopStarted = false;
function resizeCanvas(){ canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener('resize', resizeCanvas); resizeCanvas();
function ensureParticleLoop(){
  const active = !reducedMotion && !document.hidden && !document.body.classList.contains('race-battle-lock') && currentScreen === 'battle';
  if (!active){
    pctx.clearRect(0,0,canvas.width,canvas.height);
    particleLoopStarted = false;
    return;
  }
  if (!particles.length){
    const PARTICLE_COUNT = isTouchDevice ? 30 : 70;
    for (let i=0;i<PARTICLE_COUNT;i++) particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2+.5,vx:(Math.random()-.5)*.3,vy:-(Math.random()*.4+.1),a:Math.random()*.4+.1});
  }
  if (particleLoopStarted) return;
  particleLoopStarted = true;
  (function draw(){
    if (reducedMotion || document.hidden || document.body.classList.contains('race-battle-lock') || currentScreen !== 'battle'){
      pctx.clearRect(0,0,canvas.width,canvas.height);
      particleLoopStarted = false;
      return;
    }
    pctx.clearRect(0,0,canvas.width,canvas.height);
    for (const p of particles){
      p.x+=p.vx; p.y+=p.vy;
      if (p.y<-10){p.y=canvas.height+10;p.x=Math.random()*canvas.width}
      if (p.x<-10)p.x=canvas.width+10; if(p.x>canvas.width+10)p.x=-10;
      pctx.beginPath(); pctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      pctx.fillStyle = 'rgba(201,168,76,'+p.a+')'; pctx.fill();
    }
    requestAnimationFrame(draw);
  })();
}
ensureParticleLoop();
document.body.classList.remove('quiet-mode');
function spawnMenace(x, y, size){
  if (reducedMotion) return;
  const layer = $('#menace-layer');
  const g = document.createElement('div');
  g.className = 'menace-go';
  g.textContent = 'ゴ';
  g.style.left = (x !== undefined ? x : Math.random()*88+2) + '%';
  g.style.top  = (y !== undefined ? y : Math.random()*80+5) + '%';
  g.style.fontSize = (size || (1.6+Math.random()*2.6)) + 'rem';
  g.style.setProperty('--rot', (Math.random()*36-18)+'deg');
  layer.appendChild(g);
  setTimeout(() => g.remove(), 3300);
}
/* idle menace on title & battle */
let idleMenaceTimer = null;
function startIdleMenace(){ if (idleMenaceTimer) return; idleMenaceTimer = setInterval(() => { if ($('#screen-title').classList.contains('active') && Math.random() < .5) spawnMenace(); }, 2600); }
function stopIdleMenace(){ clearInterval(idleMenaceTimer); idleMenaceTimer = null; }
startIdleMenace();

/* ================= FLOATING PHYSICS EQUATIONS (background) ================= */
const EQ_LIST = T.equations || [];
function spawnFloatingEqs(){
  if (reducedMotion) return;
  const layer = $('#bg-eq-layer');
  const EQ_COUNT = isTouchDevice ? 5 : 10;
  for (let i = 0; i < EQ_COUNT; i++){
    setTimeout(() => {
      const s = document.createElement('span');
      s.className = 'floating-eq' + (Math.random() < .22 ? ' menace-eq' : '');
      s.textContent = EQ_LIST[i % EQ_LIST.length];
      s.style.left = (i * 8 + Math.random() * 6) + '%';
      s.style.top = (Math.random() * 85 + 5) + '%';
      s.style.fontSize = (0.62 + Math.random() * 1.05) + 'rem';
      s.style.animationDuration = (30 + Math.random() * 38) + 's';
      s.style.animationDelay = (Math.random() * 30) + 's';
      layer.appendChild(s);
    }, i * 1500);
  }
}

/* ============================== ROUTER ============================== */
const SCREENS = ['title','home','adv','routes','zone','scientist','battle','race','pbr','pbr-sci','pbr-race','dex','notes','records'];
const SCREEN_TITLES = {
  title: 'Physics Bizarre Adventure',
  home: '七大領域 — Physics Bizarre Adventure',
  adv: '七大領域 — Physics Bizarre Adventure',
  routes: 'Ball Run 自選課題 — Physics Bizarre Adventure',
  zone: '關卡選擇 — Physics Bizarre Adventure',
  scientist: '科學家檔案 — Physics Bizarre Adventure',
  battle: '替身對決 — Physics Bizarre Adventure',
  race: '鋼鐵球競速 — Physics Bizarre Adventure',
  pbr: 'Ball Run 競速大廳 — Physics Bizarre Adventure',
  'pbr-sci': 'Ball Run 聯機課題 — Physics Bizarre Adventure',
  'pbr-race': 'Ball Run 聯機競速 — Physics Bizarre Adventure',
  dex: '替身圖鑑 — Physics Bizarre Adventure',
  notes: '修煉筆記 — Physics Bizarre Adventure',
  records: '戰績殿堂 — Physics Bizarre Adventure'
};
let _hasNavigated = false;
let currentScreen = 'title';
let lbRefreshTimer = null;
function showScreen(name){
  if (name === 'home') name = 'adv';
  var onPbr = (currentScreen === 'pbr' || currentScreen === 'pbr-sci' || currentScreen === 'pbr-race');
  var stayPbr = (name === 'pbr-sci' || name === 'pbr-race');
  var leavingPbr = onPbr && !stayPbr;
  var leavingRace = currentScreen === 'race' && name !== 'race';
  /* Online room guard: Home / tabs / Esc / H must not silently drop the server seat. */
  if (leavingPbr && window.PBROnline && PBROnline.onLeaveScreen && PBROnline.onLeaveScreen(name) === false) return;
  if (name !== 'title' && window.SupabaseAuth && SupabaseAuth.isConfigured && !SupabaseAuth.user){
    requireSchoolLogin({ promptSignIn: false });
    name = 'title';
  }
  if (currentScreen === 'pbr-race' && name !== 'pbr-race') {
    restoreNormalBGM();
    /* Drop the shared 3D loop and park #race-view before the screen hides,
       so the online 2D lanes and the solo track do not flash back. */
    if (window.PBROnline && PBROnline.stopRaceView) PBROnline.stopRaceView();
  }
  const prevScreen = currentScreen;
  currentScreen = name;
  if (leavingRace){
    if (race3dWait){ clearInterval(race3dWait); race3dWait = 0; }
    if (window.PBR3D && PBR3D.sleep) PBR3D.sleep();
  }
  if (prevScreen === 'battle' && name !== 'battle'){
    if (!BT.over){
      if (BT.isCheckMode) saveCheckProgress();
      stopTimer();
      clearTimeout(BT.nextTimer);
      clearInterval(menaceTimer);
      BT.over = true;
    }
    hideOverlay('overlay-victory');
    hideOverlay('overlay-defeat');
    hideOverlay('overlay-zone-clear');
  }
  if (prevScreen === 'race' && name !== 'race'){
    hideOverlay('overlay-run-result');
  }
  $$('.race-menu-pop').forEach(p => { p.hidden = true; });
  $$('.race-menu-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
  SCREENS.forEach(n => $('#screen-'+n).classList.toggle('active', n === name));
  document.title = SCREEN_TITLES[name] || 'Physics Bizarre Adventure';
  $('#home-btn').style.display = (name === 'title' || name === 'adv' || name === 'battle' || name === 'race' || name === 'pbr-race' || name === 'pbr' || name === 'routes' || name === 'pbr-sci' || name === 'dex' || name === 'notes' || name === 'records') ? 'none' : 'inline-flex';
  const topRight = $('.top-right-btns');
  if (topRight) topRight.style.display = (name === 'race' || name === 'pbr-race') ? 'none' : 'flex';
  window.scrollTo({top:0});
  if (lbRefreshTimer) { clearInterval(lbRefreshTimer); lbRefreshTimer = null; }
  /* show bg-eq-layer only on adv/zone/scientist when not in quiet mode; hide during battle for focus */
  $('#bg-eq-layer').style.display = (!reducedMotion && (name === 'adv' || name === 'zone' || name === 'scientist')) ? '' : 'none';
  if (typeof ensureParticleLoop === 'function') ensureParticleLoop();
  if (name !== 'notes'){ notesReturnZone = null; notesHighlightZone = null; }
  document.body.classList.toggle('in-battle', name === 'battle' || name === 'race' || name === 'pbr-race');
  const raceLock = (name === 'race' || name === 'pbr-race');
  document.documentElement.classList.toggle('race-battle-lock', raceLock);
  document.body.classList.toggle('race-battle-lock', raceLock);
  document.body.classList.toggle('is-title', name === 'title');
  const zoneListEl = $('#zone-list');
  const advListEl = $('#adv-list');
  const inZoneMap = name === 'zone' && !!(zoneListEl && zoneListEl.hidden);
  const inAdvMap = name === 'adv' && !!(advListEl && advListEl.hidden);
  document.body.classList.toggle('in-zone-map', inZoneMap);
  document.body.classList.toggle('in-zone-list', name === 'zone' && !inZoneMap);
  document.body.classList.toggle('in-scientist', name === 'scientist');
  const inMapFull = inZoneMap || inAdvMap;
  document.body.classList.toggle('in-map-full', inMapFull);
  document.documentElement.classList.toggle('in-map-full', inMapFull);
  syncBottomTab(name);
  if (name === 'race' || name === 'pbr-race'){
    /* x2: first paint and post-layout (3D canvas / online card can shift). */
    setTimeout(syncRaceControlsHeight, 60);
    setTimeout(syncRaceControlsHeight, 320);
  }
  try {
    if (name === 'home') renderHome();
    if (name === 'adv') renderAdvScreen();
    if (name === 'routes') renderRoutesScreen();
    if (name === 'dex') renderDex();
    if (name === 'notes') renderNotesList();
    if (name === 'records') { renderRecords(); lbRefreshTimer = setInterval(renderLeaderboard, 30000); }
  } catch(e) {
    showError(e.message + ' (' + name + ')');
    if (name === 'home') location.reload();
  }
  if (_hasNavigated && prevScreen !== name && (!window.ModalFocus || !ModalFocus.isOpen())){
    const scr = $('#screen-' + name);
    const focusEl = (scr && scr.querySelector('h1, h2.screen-title')) || $('#main-content');
    if (focusEl && typeof focusEl.focus === 'function'){
      if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
      try { focusEl.focus({ preventScroll: true }); } catch(err){}
    }
  }
  _hasNavigated = true;
}
/* bottom tab sync */
function syncBottomTab(screen){
  const map = { home:'adventure', adv:'adventure', routes:'run', zone:'adventure', battle:'adventure', race:'run', pbr:'run', 'pbr-sci':'run', 'pbr-race':'run', dex:'dex', records:'records', notes:'notes' };
  let tab = map[screen] || '';
  if (screen === 'scientist') tab = (scientistReturnTo === 'dex') ? 'dex' : 'adventure';
  $$('#bottom-tab .tab-btn').forEach(b=>{
    const on = b.dataset.tab === tab;
    b.classList.toggle('active', on);
    if (on) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
}
/* v7.23.2: measure the real skill-stack / joystick height so the question
   card never sits under the controls. CSS keeps 150/170px fallbacks. */
function syncRaceControlsHeight(){
  if (currentScreen !== 'race' && currentScreen !== 'pbr-race') return;
  const row = currentScreen === 'race'
    ? document.getElementById('race-controls')
    : document.querySelector('#screen-pbr-race .race-controls');
  if (!row) return;
  const box = row.getBoundingClientRect();
  if (box.height < 20) return;
  const next = Math.ceil(box.height + 20) + 'px';
  if (document.documentElement.style.getPropertyValue('--race-controls-h') !== next){
    document.documentElement.style.setProperty('--race-controls-h', next);
  }
}
window.syncRaceControlsHeight = syncRaceControlsHeight;
function goHome(target, keepSfx){
  const dest = (!target || target === 'home') ? 'adv' : target;
  if (currentScreen === 'pbr' || currentScreen === 'pbr-sci' || currentScreen === 'pbr-race'){
    if (window.PBROnline && PBROnline.onLeaveScreen && PBROnline.onLeaveScreen(dest) === false) return;
  }
  stopAllSfx(keepSfx);
  if (currentScreen === 'battle'){
    BT.over = true;
    clearInterval(menaceTimer);
    hideOverlay('overlay-victory');
    hideOverlay('overlay-defeat');
    hideOverlay('overlay-zone-clear');
  }
  if (currentScreen === 'race'){
    save.runState = null;
    persist();
    RUN_STATE.over = true;
    clearRaceTick();
    hideOverlay('overlay-run-result');
    restoreNormalBGM();
  }
  if (currentScreen === 'home' || currentScreen === 'adv') { showScreen('adv'); return; }
  showScreen(dest);
}

/* ============================== COMPACT PLAYER BAR & HOME ============================== */
function renderAdvPlayerBar(){
  const bar = $('#adv-player-bar');
  if (!bar) return;
  const m = bannerModel();
  const [tzh, ten] = playerTitle(m.titleSave);
  const lvEl = $('#adv-level');
  if (lvEl) lvEl.textContent = m.level;
  const tEl = $('#adv-player-title');
  if (tEl) tEl.textContent = tzh;
  const sEl = $('#adv-player-sub');
  if (sEl) sEl.textContent = ten + ' · LV.' + m.level;
  const need = xpNeed(m.level), pct = clamp(m.xp / need * 100, 0, 100);
  const fill = $('#adv-xp-fill');
  if (fill) fill.style.width = pct + '%';
  const txt = $('#adv-xp-text');
  if (txt) txt.textContent = m.xp + ' / ' + need + ' EXP';
  const ring = $('#adv-xp-ring');
  if (ring){
    const r = parseFloat(ring.getAttribute('r')) || 23;
    const C = 2 * Math.PI * r;
    ring.style.strokeDasharray = C.toFixed(2);
    ring.style.strokeDashoffset = (C * (1 - pct / 100)).toFixed(2);
  }
  const md = mainDefeatedCount(), mt = mainScientists().length;
  const stats = $('#adv-mini-stats');
  if (stats){
    stats.innerHTML =
      '<div><b>' + md + '/' + mt + '</b>主線擊破</div>' +
      '<div><b>' + m.sRank + '</b>S 評價</div>' +
      '<div><b>' + m.bestCombo + '</b>最高連打</div>';
  }
  const zBar = $('#zone-player-bar');
  if (zBar) zBar.innerHTML = bar.innerHTML.replace(/\bid="adv-[^"]*"/g, '');
}
function renderHome(){
  renderAdvPlayerBar();
  const _homeLvl = $('#home-level');
  if (!_homeLvl) return;
  const m = bannerModel();
  const [tzh, ten] = playerTitle(m.titleSave);
  _homeLvl.textContent = m.level;
  $('#home-player-title').textContent = tzh;
  $('#home-player-sub').textContent = ten + ' · LV.' + m.level;
  const need = xpNeed(m.level), pct = clamp(m.xp / need * 100, 0, 100);
  $('#home-xp-fill').style.width = pct + '%';
  $('#home-xp-text').textContent = m.xp + ' / ' + need + ' EXP';
  const C = 2*Math.PI*34;
  $('#home-xp-ring').style.strokeDashoffset = C * (1 - pct/100);
  $('#home-mini-stats').innerHTML =
    '<div><b>'+m.ko+'</b>擊破 K.O.</div>'+
    '<div><b>'+m.sRank+'</b>S 評價</div>'+
    '<div><b>'+m.bestCombo+'</b>最高連打</div>';
  const _dc = mainDefeatedCount();
  const _dt = mainScientists().length;
  const _isNew = _dc === 0;
  // legacy menu descs (if still present)
  const _ad = $('#menu-adventure-desc');
  if (_ad) _ad.textContent = _isNew ? '選擇物理領域進行替身對決' : _dc + ' / ' + _dt + ' 已擊破';
  const _md = $('#menu-dex-desc');
  if (_md) _md.textContent = _isNew ? '擊破第一位對手，即可解鎖圖鑑' : _dc + ' / ' + _dt + ' COLLECTED';
  const _mn = $('#menu-notes-desc');
  if (_mn) _mn.textContent = '戰前要點整理 · 隨時可讀';
  const achvShown = displayedAchvIds();
  const _mr = $('#menu-records-desc');
  if (_mr) _mr.textContent = achvShown.length + ' / ' + ACHV.length + ' ACHIEVEMENTS';
  const runDesc = $('#menu-run-desc');
  if (runDesc){
    runDesc.textContent = (!m.runRaces) ? '選擇第一組課題 — 尚未完成任何競速' : 'RACES: '+m.runRaces+' · BEST: '+(m.runBestRank ? '#'+m.runBestRank : '—')+' · WINs: '+m.runWins;
    runDesc.style.color = '';
  }
  // dashboard摘要（新）
  const advPct = Math.round(_dc / _dt * 100);
  const advFill = $('#dash-adv-fill');
  if (advFill) advFill.style.width = advPct + '%';
  const advPctEl = $('#dash-adv-pct');
  if (advPctEl) advPctEl.textContent = _dc + ' / ' + _dt + ' 已擊破 · ' + advPct + '%';
  const nxt = nextTarget();
  const advNext = $('#dash-adv-next');
  if (advNext){
    if (_isNew) advNext.textContent = '首個目標：擊破 Anders Celsius（熱和氣體）';
    else if (nxt) advNext.textContent = '下一挑戰：' + nxt.s.englishName + ' ' + nxt.s.chineseName + ' · ' + zoneOf(nxt.zone).zh;
    else advNext.textContent = '全領域征服完成！';
  }
  const advStats = $('#dash-adv-stats');
  if (advStats) advStats.textContent = m.sRank + ' S 評價 · 最高連打 ' + m.bestCombo;
  const runStats = $('#dash-run-stats');
  if (runStats){
    runStats.innerHTML = '<span><b>'+(m.runRaces||0)+'</b> 出賽</span><span><b>'+(m.runBestRank ? '#'+m.runBestRank : '—')+'</b> 最佳</span><span><b>'+(m.runWins||0)+'</b> 奪冠</span>';
  }
  const runNext = $('#dash-run-next');
  if (runNext) runNext.textContent = (!m.runRaces) ? '駕馭黃金迴旋，展開首場 130 KM 競速' : '上次最佳 #' + (m.runBestRank||'—') + ' · 再跑一次挑戰紀錄';
  const dexNum = $('#dash-dex-num');
  if (dexNum) dexNum.textContent = _dc + ' / ' + scientists.length;
  const recNum = $('#dash-records-num');
  if (recNum) recNum.textContent = achvShown.length + ' / ' + ACHV.length;
}

/* ============================== MAP ============================== */
/* 領域選擇列／框線用色；天文學主色較深，略提亮以便深色底辨識 */
function zonePickerAccent(z){
  if (!z) return '#e74c3c';
  if (z.id === 'E1') return '#6a6ab5';
  return z.color;
}
let advSelectedZone = '1';
function zoneProgressOf(zid){
  const list = scientistsInZone(zid);
  const done = list.filter(s => isDefeated(s.id)).length;
  return { list, done, total: list.length, cleared: list.length && done === list.length };
}
function advDomainPipsHTML(list){
  return list.map(s => {
    const won = isDefeated(s.id);
    const label = esc(s.chineseName) + (won ? '：已擊破' : '：未擊破');
    return '<span class="adv-domain-pip'+(won ? ' lit' : '')+'" role="img" title="'+label+'" aria-label="'+label+'"></span>';
  }).join('');
}
function advDomainRowHTML(z, selected){
  const p = zoneProgressOf(z.id);
  const ac = zonePickerAccent(z);
  const progLabel = '已擊破 '+p.done+'／'+p.total+' 位科學家替身';
  return '<button type="button" class="adv-domain-row'+(selected?' selected':'')+'" style="--zc:'+ac+'" data-zone="'+z.id+'" role="option" aria-selected="'+(selected?'true':'false')+'" aria-label="'+esc(z.en)+' '+esc(z.zh)+'，'+progLabel+'">'+
    '<span class="adv-domain-label"><span class="adv-domain-en">'+esc(z.en)+'</span><span class="adv-domain-zh">'+esc(z.zh)+'</span></span>'+
    '<span class="adv-domain-pips" role="group" aria-label="'+progLabel+'">'+advDomainPipsHTML(p.list)+'</span></button>';
}
function paintAdvDomainPreview(zid){
  const z = zoneOf(zid);
  if (!z) return;
  const ac = zonePickerAccent(z);
  const p = zoneProgressOf(zid);
  const cardImg = groupCardFile(z, z.topic);
  const frame = $('#adv-hero-frame');
  if (frame) frame.style.setProperty('--adv-zc', ac);
  const img = $('#adv-hero-img');
  if (img){
    const thumb = thumbOf(cardImg);
    if (img.getAttribute('src') !== thumb){ img.src = thumb; img.dataset.full = cardImg; delete img.dataset.fellBack; }
    img.alt = z.en + ' ' + z.zh;
  }
  const cap = $('#adv-hero-caption');
  if (cap) cap.innerHTML = '<span class="adv-domain-en">'+esc(z.en)+'</span><span class="adv-domain-zh">'+esc(z.zh)+'</span>';
  const stats = $('#adv-hero-stats');
  if (stats) stats.textContent = '已擊破 '+p.done+' / '+p.total+' 位科學家替身' + (p.cleared ? ' — 領域征服！' : '');
  const enter = $('#btn-adv-enter');
  if (enter) enter.setAttribute('aria-label', '進入 '+z.en+' '+z.zh);
}
function selectAdvDomain(zid, opts){
  if (!zoneOf(zid)) return;
  advSelectedZone = zid;
  const silent = opts && opts.silent;
  $$('#screen-adv .adv-domain-row').forEach(row => {
    const on = row.dataset.zone === zid;
    row.classList.toggle('selected', on);
    row.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  paintAdvDomainPreview(zid);
  if (!silent) playSound('click');
}
function zoneNodeHTML(z, idx, eagerN){
  const list = scientistsInZone(z.id);
  const done = list.filter(s => isDefeated(s.id)).length;
  const cleared = done === list.length;
  const pct = Math.round(done/list.length*100);
  /* 領域圖卡改用該領域第一位科學家的卡圖 */
  const firstSci = list[0];
  const cardImg = groupCardFile(z, (firstSci && firstSci.file) ? firstSci.file : z.topic);
  let inner =
    '<div class="zn-img"><img '+cardImgAttrs(cardImg, idx < (eagerN || 0))+' alt="'+esc(z.en)+'"><div class="zn-shade"></div></div>'+
    '<div class="zn-body"><div class="zn-name">'+esc(z.en)+'</div><div class="zn-en">'+esc(z.zh)+'</div>'+
    '<div class="zn-prog"><div class="xp-bar"><div class="xp-fill" style="width:'+pct+'%"></div></div><span class="zn-count">'+done+'/'+list.length+' 已擊破</span></div></div>';
  if (cleared) inner += '<div class="zn-stamp">CLEARED</div>';
  return '<div class="zone-node" style="--zc:'+z.color+'" data-zone="'+z.id+'" role="button" tabindex="0" aria-label="'+esc(z.en)+' '+esc(z.zh)+'">'+inner+'</div>';
}
let advBonusOpen = false;
function syncAdvBonusDrawer(){
  const btn = $('#btn-adv-bonus-toggle');
  const wrap = $('#adv-bonus-wrap');
  const meta = $('#adv-bonus-meta');
  if (meta){
    const bd = bonusDefeatedCount();
    const bt = bonusScientists().length;
    meta.textContent = bd + ' / ' + bt;
  }
  if (btn) btn.setAttribute('aria-expanded', advBonusOpen ? 'true' : 'false');
  if (wrap) wrap.hidden = !advBonusOpen;
}
function renderAdvDomainList(){
  const pick = advSelectedZone && zoneOf(advSelectedZone) ? advSelectedZone : '1';
  advSelectedZone = pick;
  if (isBonusZone(pick)) advBonusOpen = true;
  const basicZ = mainZones();
  const advZ = bonusZones();
  const ab = $('#adv-basic'), aa = $('#adv-adv');
  if (ab) ab.innerHTML = basicZ.map(z => advDomainRowHTML(z, z.id === pick)).join('');
  if (aa) aa.innerHTML = advZ.map(z => advDomainRowHTML(z, z.id === pick)).join('');
  syncAdvBonusDrawer();
  paintAdvDomainPreview(pick);
}
function renderDomainGrid(){
  renderAdvPlayerBar();
  renderAdvDomainList();
  const basic = mainZones().map((z,i) => zoneNodeHTML(z, i, 3)).join('');
  const adv = bonusZones().map((z,i) => zoneNodeHTML(z, i, 0)).join('');
  const mb = $('#domain-basic'), ma = $('#domain-adv');
  if (mb) mb.innerHTML = basic;
  if (ma) ma.innerHTML = adv;
  const bindZones = (sel) => {
    $$(sel).forEach(node => {
      const zid = node.dataset.zone;
      node.addEventListener('mouseenter', () => playSound('hover'));
      node.addEventListener('click', () => { playSound('open'); closeDomainSelect(); openZone(zid); });
      node.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' '){ e.preventDefault(); playSound('open'); closeDomainSelect(); openZone(zid); }});
    });
  };
  bindZones('#modal-domain .zone-node');
}
function renderAdvScreen(){ renderDomainGrid(); setMapViewMode('adv', false); renderWorldMap(); }
function openDomainSelect(){
  renderDomainGrid();
  showScreen('adv');
  playSound('open');
}
function closeDomainSelect(){
  const m = document.getElementById('modal-domain');
  if (m) m.style.display = 'none';
  document.body.classList.remove('modal-open');
  // if on adv screen, go home; if modal was over home, stay on home
  if (currentScreen === 'adv') showScreen('home');
}

/* ============================== JOURNEY MAP ============================== */
const MAP_ZONE_POS={'1':[12,42],'2':[30,58],'4':[44,37],'5':[69,28],'3':[88,43],'E3':[63,60],'E2':[86,61]};
const MAP_PATHS={
'1':[[3,76],[10,74],[16,72],[21,70],[27,69],[32,66],[36,63],[39,57],[42,52],[47,50],[54,47],[58,46],[63,50],[68,56],[73,60],[78,62],[83,60],[87,55],[90,49],[93,43],[96,38]],
'2':[[3,74],[12,68],[21,62],[30,66],[39,73],[48,70],[57,61],[66,54],[75,58],[84,65],[92,55],[96,46]],
'3':[[3,68],[13,76],[24,62],[35,74],[46,58],[57,72],[68,56],[79,68],[89,54],[96,46]],
'4':[[2,60],[7,66],[12,70],[18,73],[26,76],[33,73],[40,69],[45,65],[49,61],[53,60],[57,66],[62,73],[68,79],[74,80],[80,75],[84,68],[87,61],[89,54],[91,48]],
'5':[[3,72],[13,75],[23,70],[33,62],[43,56],[53,60],[63,68],[73,64],[83,55],[92,48],[96,44]],
'E2':[[3,70],[14,62],[25,68],[36,76],[47,68],[58,58],[69,62],[80,70],[90,58],[96,48]],
'E3':[[2,82],[12,80],[22,77],[32,76],[42,79],[52,82],[62,80],[72,76],[82,72],[90,68],[96,64]]};
const MAP_DEFAULT_PATH=[[3,78],[14,72],[25,76],[36,68],[47,72],[58,64],[69,70],[80,62],[90,56],[96,48]];
const MAP_MENACE={'1':'ゴゴゴ','2':'ドドド','3':'ザザザ','4':'バチバチ','5':'ゴゴゴ','E2':'ゴゴゴ','E3':'ドドド'};
const MAP_ICONS={
 concept:'<svg viewBox="0 0 32 32" aria-hidden="true"><polygon class="crest-bg" points="16 2 30 16 16 30 2 16" fill="#13233d" stroke="#d8b65c" stroke-width="2"/><polygon points="16 6.5 25.5 16 16 25.5 6.5 16" fill="none" stroke="rgba(108,180,255,.55)" stroke-width="1"/><ellipse cx="16" cy="16" rx="6.5" ry="2.8" fill="none" stroke="#fff" stroke-width="1.2" transform="rotate(-35 16 16)"/><ellipse cx="16" cy="16" rx="6.5" ry="2.8" fill="none" stroke="#fff" stroke-width="1.2" transform="rotate(35 16 16)"/><circle cx="16" cy="16" r="1.8" fill="#f0d060"/></svg>',
 calc:'<svg viewBox="0 0 32 32" aria-hidden="true"><polygon class="crest-bg" points="16 2 28.5 9 28.5 23 16 30 3.5 23 3.5 9" fill="#2a190a" stroke="#f0a94c" stroke-width="2"/><polygon points="16 5.5 25.2 10.7 25.2 21.3 16 26.5 6.8 21.3 6.8 10.7" fill="none" stroke="rgba(255,176,74,.45)" stroke-width="1"/><text x="16" y="21.5" text-anchor="middle" fill="#fff" font-family="Cinzel,Georgia,serif" font-size="16" font-weight="700">Σ</text></svg>',
 player:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#1a1426" stroke="#f0d060" stroke-width="2.2"/><polygon points="16 5 18.8 11.8 26 12.6 20.5 17.4 22.1 24.5 16 20.8 9.9 24.5 11.5 17.4 6 12.6 13.2 11.8" fill="#f0d060"/></svg>'
};
const MAP_ZONE_ICONS={
 '1':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.7 3.5-2.5 5.4-2.5 8.5 0 1.7 1.2 3 2.7 3s2.8-1.2 2.8-3c0-.9-.3-1.8-.8-2.6 2.3 1.4 3.8 3.9 3.8 6.6a6 6 0 1 1-12 0c0-3.4 2.2-6.1 4-8.4.7-.9 1.5-2.4 2-4.1z" fill="currentColor"/></svg>',
 '2':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 18.5 14.8 9.2 11.4 5.8 19.2 4.8 18.2 12.6 14.8 9.2" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><line x1="5.2" y1="18.8" x2="14.2" y2="9.8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
 '3':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c2-5.5 4.5-5.5 6.5 0s4.5 5.5 6.5 0 4.5-5.5 7 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
 '4':'<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10" fill="currentColor"/></svg>',
 '5':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M12 12 8 5.2a7.8 7.8 0 0 1 8 0Z M12 12h7.8a7.8 7.8 0 0 1-3.9 6.8Z M12 12l-3.9 6.8A7.8 7.8 0 0 1 4.2 12Z" fill="currentColor" opacity=".92"/></svg>',
 'E2':'<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/></g><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>',
 'E3':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2.2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.8"/><line x1="2.2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.8" y2="12"/><line x1="5.1" y1="5.1" x2="7.1" y2="7.1"/><line x1="16.9" y1="16.9" x2="18.9" y2="18.9"/><line x1="18.9" y1="5.1" x2="16.9" y2="7.1"/><line x1="7.1" y1="16.9" x2="5.1" y2="18.9"/></g></svg>'
};
const MAP_CONCEPT_ACCENT={'1':'#ff9b54','2':'#f0d060','3':'#5ee69c','4':'#ffe066','5':'#d8a4ff','E2':'#9fb3ff','E3':'#ffb86b'};
const ZONE_SHORT_EN={'1':'Heat','2':'Force','3':'Wave','4':'E&M','5':'Radioactivity','E2':'Atomic','E3':'Energy'};
const UI_SVG={
 list:'<svg class="ui-inline-svg" viewBox="0 0 24 24" aria-hidden="true"><line x1="4" y1="6.5" x2="20" y2="6.5"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17.5" x2="20" y2="17.5"/></svg>',
 lock:'<svg class="ui-inline-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
 crown:'<svg class="ui-inline-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18l-1.5-9-4.5 4L12 6 9 13 4.5 9 3 18z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
 bolt:'<svg class="ui-inline-svg" viewBox="0 0 24 24" aria-hidden="true"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10" fill="currentColor"/></svg>',
 flame:'<svg class="ui-inline-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.7 3.5-2.5 5.4-2.5 8.5 0 1.7 1.2 3 2.7 3s2.8-1.2 2.8-3c0-.9-.3-1.8-.8-2.6 2.3 1.4 3.8 3.9 3.8 6.6a6 6 0 1 1-12 0c0-3.4 2.2-6.1 4-8.4.7-.9 1.5-2.4 2-4.1z" fill="currentColor"/></svg>',
};
function mapConceptCrest(zid, cls){
 const inner=MAP_ZONE_ICONS[zid];
 if(!inner) return MAP_ICONS.concept;
 const ac=MAP_CONCEPT_ACCENT[zid]||'#ffffff';
 const innerContent=inner.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
 return '<svg '+(cls?'class="'+cls+'" ':'')+'viewBox="0 0 32 32" aria-hidden="true">'+
  '<polygon class="crest-bg" points="16 2 30 16 16 30 2 16" fill="#13233d" stroke="#d8b65c" stroke-width="2.2"/>'+
  '<polygon points="16 6.2 25.8 16 16 25.8 6.2 16" fill="none" stroke="rgba(108,180,255,.45)" stroke-width="1"/>'+
  '<g transform="translate(8 8) scale(0.6667)" style="color:'+ac+'">'+innerContent+'</g></svg>';
}
let mapReturnZone=null,mapCardAction=null,mapCardSid=null;
function mapAlong(pts,t){const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
 const d=Math.max(0,Math.min(1,t))*L[L.length-1];let i=1;while(i<L.length-1&&L[i]<d)i++;
 const f=(d-L[i-1])/((L[i]-L[i-1])||1);return[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f];}
function mapCheckpointCount(zid){return scientistsInZone(zid).reduce((a,s)=>a+checkpointTopicsOf(s).length,0);}
function mapZoneProgress(zid){
 let done=0,total=0,bossDone=0,bossTotal=0;
 scientistsInZone(zid).forEach(s=>{
  const r=topicResultsOf(s.id);
  checkpointTopicsOf(s).forEach(t=>{total++;if(r&&r[t.id])done++;});
  const b=topicsOf(s).find(t=>stageTypeOf(t)==='boss');
  if(b){bossTotal++;if(r&&r[b.id])bossDone++;}
 });
 return{done,total,bossDone,bossTotal,cleared:total>0&&done>=total&&bossDone>=bossTotal};
}
function mapFindNextQuest(){
 for(const zid of MAIN_ZONE_IDS){
  for(const s of scientistsInZone(zid)){
   const r=topicResultsOf(s.id);
   for(const t of checkpointTopicsOf(s)){if(!(r&&r[t.id]))return{zid,s,t};}
   const b=topicsOf(s).find(t=>stageTypeOf(t)==='boss');
   if(b&&!(r&&r[b.id])&&isBossUnlocked(s))return{zid,s,t:b};
  }
 }
 return null;
}
function setMapViewMode(which, showList){
 if(which==='adv'){
  const mw=$('#map-world'),al=$('#adv-list'),sc=$('#screen-adv');
  if(mw)mw.hidden=!!showList;
  if(al)al.hidden=!showList;
  if(sc)sc.classList.toggle('map-full',!showList);
 } else if(which==='zone'){
  const mz=$('#map-zone'),zl=$('#zone-list'),sc=$('#screen-zone');
  if(mz)mz.hidden=!!showList;
  if(zl)zl.hidden=!showList;
  if(sc)sc.classList.toggle('map-full',!showList);
  document.body.classList.toggle('in-zone-map',!showList&&currentScreen==='zone');
  document.body.classList.toggle('in-zone-list',!!showList&&currentScreen==='zone');
  if(showList) renderAdvPlayerBar();
 }
 const advOn=currentScreen==='adv'&&$('#adv-list')&&$('#adv-list').hidden;
 const zoneOn=currentScreen==='zone'&&$('#zone-list')&&$('#zone-list').hidden;
 const lock=!!(advOn||zoneOn);
 document.body.classList.toggle('in-map-full',lock);
 document.documentElement.classList.toggle('in-map-full',lock);
}
let mapImagesPromise={};
function mapBg(key){
 if(window.MAP_IMAGES&&window.MAP_IMAGES[key])return window.MAP_IMAGES[key];
 if(!mapImagesPromise[key]){mapImagesPromise[key]=new Promise(res=>{const sc=document.createElement('script');sc.src='js/maps/'+key+'.js?v=167';sc.onload=res;sc.onerror=res;document.head.appendChild(sc);});
  mapImagesPromise[key].then(()=>{if(window.MAP_IMAGES){renderWorldMap();if(currentZone)renderZoneMap(currentZone);}});}
 return '';
}
function renderWorldMap(){
 const el=$('#map-world');if(!el)return;
 const progAll=MAIN_ZONE_IDS.map(z=>mapZoneProgress(z));
 const total=progAll.reduce((a,p)=>a+p.total,0),doneAll=progAll.reduce((a,p)=>a+p.done,0);
 const bg=mapBg('world');
 el.innerHTML='<div class="map-scroll world-scroll" id="map-world-scroll"><div class="map-canvas world-canvas">'+
  '<div class="map-bg" style="'+(bg?'background-image:url('+bg+');':'')+'filter:brightness(.86)"></div><div class="map-shade"></div>'+
  '<div class="map-menace" style="color:#9b30ff;top:14%;left:4%;font-size:40px;transform:rotate(-8deg)">ゴゴゴ</div>'+
  '<div class="map-menace" style="color:#f0d060;bottom:8%;right:4%;font-size:36px;transform:rotate(6deg)">ドドド</div>'+
  mainZones().map(z=>{const p=MAP_ZONE_POS[z.id]||[50,50],pr=mapZoneProgress(z.id),pct=pr.total?Math.round(pr.done/pr.total*100):0;
   const cls='map-island'+(pr.cleared?' conquered':'');
   return '<button type="button" class="'+cls+'" data-zone="'+z.id+'" style="left:'+p[0]+'%;top:'+p[1]+'%;--c:'+zonePickerAccent(z)+'" aria-label="'+esc(z.en)+' '+esc(z.zh)+' Cleared '+pr.done+'/'+pr.total+'">'+
   '<span class="map-lab"><span class="map-clasp" aria-hidden="true">'+(pr.cleared?UI_SVG.crown:(MAP_ZONE_ICONS[z.id]||'✦'))+'</span>'+esc(z.en)+'<small>'+esc(z.zh)+'</small>'+
   '<span class="map-isl-prog"><i style="width:'+pct+'%"></i></span>'+
   '<span class="map-isl-stat">'+(pr.cleared?('✓ Cleared · '+pr.done+' / '+pr.total):(pr.done+' / '+pr.total+' stages'))+'</span></span></button>';}).join('')+
  '</div></div>'+
  '<div class="map-title">ADVENTURE MODE<small>Select a Domain · 選擇領域 · '+doneAll+' / '+total+' stages</small></div>'+
  '<div class="map-swipe-hint" id="map-world-swipe-hint" aria-hidden="true">← Swipe to explore 7 domains →</div>'+
  '<button type="button" class="map-float-btn map-list-pill" id="btn-map-list" aria-label="List 列表">'+UI_SVG.list+'<span>List 列表</span></button>';
 const sc=$('#map-world-scroll');
 if(sc){
  bindMapDrag(sc);
  requestAnimationFrame(()=>{sc.scrollLeft=0;});
  const sh=$('#map-world-swipe-hint');
  if(sh){ sc.addEventListener('scroll',()=>{ if(sc.scrollLeft>18) sh.classList.add('is-hidden'); },{passive:true}); }
 }
 el.querySelectorAll('.map-island').forEach(b=>b.onclick=()=>{if(sc&&sc.dataset.dragged)return;playSound('open');openZone(b.dataset.zone);});
 const tb=$('#btn-map-list');
 if(tb)tb.onclick=()=>{playSound('click');setMapViewMode('adv',true);};
 const bm=$('#btn-map-back-to-map');
 if(bm)bm.onclick=()=>{playSound('click');setMapViewMode('adv',false);};
}
function mapStageTitle(t){
 if(stageTypeOf(t)==='calc'){const lab=calcStageLabel(t);return lab.title;}
 return t.en||t.zh||t.id;
}
function openMapCard(s,t){
 const z=zoneOf(s.zone),type=stageTypeOf(t),res=topicResultsOf(s.id),r=res&&res[t.id],done=!!r;
 const boss=type==='boss',unlocked=!boss||isBossUnlocked(s);
 const inProg=(!done&&unlocked&&t.mode==='check')?loadCheckProgress(s.id,t.id):null;
 const titleStr=mapStageTitle(t);
 mapCardSid=s.id;
 $('#map-card-img').src=thumbOf(selectCardFile(s));
 const stEl=$('#map-card-stand');
 if(stEl)stEl.innerHTML='『'+esc(s.standNameEn)+'』 '+esc(s.standNameZh);
 const typeLabel=boss?'BOSS BATTLE':(type==='calc'?'FORMULA':'CONCEPT');
 const kickEl=$('#map-card-kicker');
 if(kickEl){kickEl.className='map-card-kicker mc-type-pill '+type;kickEl.textContent=typeLabel;}
 const titleEl=$('#map-card-title');
 if(titleEl){
  titleEl.innerHTML=(type==='calc'&&titleStr.includes('='))?'<span class="katex-formula">'+esc(titleStr)+'</span>':esc(titleStr);
 }
 const topicEl=$('#map-card-topic');
 if(topicEl)topicEl.textContent=s.englishName+' '+s.chineseName+' · '+z.en;
 const metaEl=$('#map-card-meta');
 if(metaEl){
  const badge=done?'<span class="mc-badge done">✓ Cleared · RANK '+esc(r.rank||'S')+'</span>'
   :(!unlocked?'<span class="mc-badge locked">'+UI_SVG.lock+'<span>Locked</span></span>'
   :(inProg&&inProg.masteredQids&&inProg.masteredQids.length?'<span class="mc-badge prog">In Progress '+inProg.masteredQids.length+'/'+(inProg.checkTotal||4)+'</span>'
   :''));
  let fml='';
  if(type==='calc'){
   const fRaw=String(t.formula||'').trim();
   if(fRaw&&fRaw!==titleStr){
    fml=/[=−+\-*/^√]/.test(fRaw)?'<span class="mc-formula katex-formula">'+esc(fRaw)+'</span>':'<span class="mc-formula">'+esc(fRaw)+'</span>';
   }
  }
  metaEl.innerHTML=badge+fml;
 }
 const descEl=$('#map-card-desc');
 if(descEl){
  descEl.textContent=boss?(unlocked?'Mixed concept & calculation · HP & Stand skills':'Complete all stages of this scientist to unlock'):'';
  descEl.hidden=!descEl.textContent;
 }
 const btn=$('#btn-map-start');
 btn.innerHTML=!unlocked?'<span class="mc-btn-lock">'+I.lock+'<span>Locked 未解鎖</span></span>':(done?'Retry 再練一次':'Start Challenge 開始挑戰');btn.disabled=!unlocked;
 mapCardAction=unlocked?()=>{mapReturnZone=s.zone;
  if(boss)maybeTutorial(()=>openSkillSelect(s.id,t.id));
  else if(t.mode==='check')startBattle(s.id,[],t.id);
  else maybeTutorial(()=>openSkillSelect(s.id,t.id));}:null;
 const m=$('#modal-map');m.style.display='flex';
 renderFormulas(m);
 if(window.ModalFocus)ModalFocus.open(m,btn.disabled?$('#btn-map-close'):btn);
 else{document.body.classList.add('modal-open');btn.focus();}
}
function closeMapCard(){const m=$('#modal-map');if(!m)return;m.style.display='none';if(window.ModalFocus)ModalFocus.close(m);else document.body.classList.remove('modal-open');}
function bindMapDrag(sc){
 let down=false,sx=0,sl=0,moved=false;
 sc.onpointerdown=e=>{if(e.pointerType==='touch')return;down=true;moved=false;sx=e.clientX;sl=sc.scrollLeft;sc.classList.add('dragging');};
 sc.onpointermove=e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>6)moved=true;if(moved)sc.scrollLeft=sl-dx;};
 const end=()=>{if(!down)return;down=false;sc.classList.remove('dragging');if(moved){sc.dataset.dragged='1';setTimeout(()=>{sc.dataset.dragged='';},60);}};
 sc.onpointerup=end;sc.onpointerleave=end;sc.onpointercancel=end;
}
function renderZoneMap(zid){
 const el=$('#map-zone');if(!el)return;
 const z=zoneOf(zid),list=scientistsInZone(zid);
 if(!MAP_ZONE_POS[zid]){el.hidden=true;$('#zone-list').hidden=false;return;}
 el.hidden=false;
 const path=MAP_PATHS[zid]||MAP_DEFAULT_PATH,H=500;
 const entries=[];list.forEach(s=>checkpointTopicsOf(s).forEach(t=>entries.push({s,t})));
 const total=entries.length,pr=mapZoneProgress(zid);
 const W=Math.max(1500,total*84+260);
 let nextIdx=entries.findIndex(e=>{const r=topicResultsOf(e.s.id);return !(r&&r[e.t.id]);});
 let nextTarget=nextIdx>=0?entries[nextIdx]:null;
 const allPts=[];let nodes='',idx=0,frontierPtIdx=-1;
 list.forEach((s,si)=>{
  const cps=checkpointTopicsOf(s);
  cps.forEach((t,ci)=>{
   const tt=total>1?0.03+0.90*(idx/(total-1)):0.5,[px,py]=mapAlong(path,tt);
   const xPx=px/100*W;allPts.push([xPx,py/100*H]);
   const type=stageTypeOf(t),col=type==='concept'?'#4a90d9':'#ff9a2a';
   const r=topicResultsOf(s.id),res=r&&r[t.id],done=!!res;
   if(done)frontierPtIdx=idx;
   const stTitle=mapStageTitle(t),isNext=idx===nextIdx;
   if(ci===0){
    if(si>0)nodes+='<div class="map-chapter-div" style="left:'+(xPx-28)+'px" aria-hidden="true"></div>';
    const shortEn=String(s.englishName||'').trim().split(/\s+/).pop()||s.englishName;
    const edgeCls=xPx<110?' edge-left':(xPx>W-110?' edge-right':'');
    const chLeft=xPx<110?Math.max(12,xPx-22):(xPx>W-110?Math.min(W-12,xPx+22):xPx);
    nodes+='<div class="map-chapter'+edgeCls+'" style="left:'+chLeft+'px;top:'+Math.min(py+8,84)+'%"><span>CH.'+String(si+1).padStart(2,'0')+'</span>'+esc(shortEn)+'<small>'+esc(s.chineseName)+'</small></div>';
   }
   nodes+='<button type="button" class="map-node map-node-'+type+(done?' done':'')+(isNext?' next':'')+'" data-sid="'+s.id+'" data-tid="'+esc(t.id)+
    '" style="left:'+xPx+'px;top:'+py+'%;--c:'+col+'" aria-label="'+esc(s.englishName)+' '+esc(stTitle)+(done?' Cleared':'')+'">'+
    '<span class="mn-crest">'+(type==='concept'?mapConceptCrest(zid):(MAP_ICONS[type]||MAP_ICONS.concept))+'</span>'+
    (done&&res.rank?'<span class="mn-rank">'+esc(res.rank)+'</span>':'')+
    '<span class="map-tip">'+esc(s.englishName)+' · '+esc(stTitle)+'</span></button>';
   if(isNext){
    nodes+='<div class="map-avatar" style="left:'+xPx+'px;top:'+py+'%">'+MAP_ICONS.player+'</div>';
   }
   idx++;
  });
  const bossT=topicsOf(s).find(t=>stageTypeOf(t)==='boss');
  if(bossT){
   const tt=total>1?Math.min(0.975,0.03+0.90*((idx-0.35)/(total-1))):0.9,[px,py]=mapAlong(path,tt);
   const xPx=px/100*W,bTop=Math.max(py-16,18);
   const unlocked=isBossUnlocked(s),r=topicResultsOf(s.id),bdone=!!(r&&r[bossT.id]);
   const isBossNext=nextIdx<0&&unlocked&&!bdone;
   const stemH=Math.max(0,py-bTop);
   nodes+='<div class="map-boss-stem" style="left:'+xPx+'px;top:'+bTop+'%;height:'+stemH+'%" aria-hidden="true"></div>'+
    '<button type="button" class="map-boss'+(unlocked?' unlocked':'')+(bdone?' cleared':'')+(isBossNext?' next':'')+'" data-sid="'+s.id+'" data-tid="'+esc(bossT.id)+
    '" style="left:'+xPx+'px;top:'+bTop+'%" aria-label="'+esc(s.englishName)+' BOSS'+(unlocked?'':' Locked')+'">'+
    '<div class="map-boss-icon"><img src="'+esc(thumbOf(s.file))+'" alt=""></div>'+
    '<span class="map-lab">BOSS · '+(bdone?'<span class="map-boss-lock">✓ CLEARED</span>':unlocked?'<span class="map-boss-lock">CHALLENGE</span>':'<span class="map-boss-lock">'+UI_SVG.lock+' LOCKED</span>')+'</span></button>';
   if(isBossNext){
    nodes+='<div class="map-avatar" style="left:'+xPx+'px;top:'+bTop+'%">'+MAP_ICONS.player+'</div>';
    nextIdx=-2;
   }
  }
 });
 const toD=pts=>pts.length<2?'':'M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L');
 const doneEnd=nextIdx>=0?Math.min(allPts.length-1,nextIdx):Math.max(frontierPtIdx,0);
 const svgRoute='<svg class="map-route-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" aria-hidden="true">'+
  '<path class="map-route-base" d="'+toD(allPts)+'"/>'+
  (doneEnd>0?'<path class="map-route-done" d="'+toD(allPts.slice(0,doneEnd+1))+'"/>':'')+'</svg>';
 const bg=mapBg(zid);
 el.innerHTML='<div class="map-scroll" id="map-zone-scroll"><div class="map-canvas" style="width:'+W+'px">'+
  '<div class="map-bg"'+(bg?' style="background-image:url('+bg+')"':'')+'></div><div class="map-shade"></div>'+svgRoute+
  '<div class="map-menace" style="color:'+zonePickerAccent(z)+';top:14%;right:5%;font-size:40px">'+(MAP_MENACE[zid]||'ゴゴゴ')+'</div>'+nodes+'</div></div>'+
  '<button type="button" class="map-nav-arrow left" id="map-nav-left" aria-label="向左捲動地圖">‹</button>'+
  '<button type="button" class="map-nav-arrow right" id="map-nav-right" aria-label="向右捲動地圖">›</button>'+
  '<div class="map-title">'+esc(z.en.toUpperCase())+'<small>'+esc(z.zh)+' · '+pr.done+' / '+total+' stages</small></div>'+
  '<div class="map-legend"><span class="leg-item">'+mapConceptCrest(zid,'leg-svg')+'Concept 概念</span><span class="leg-item"><svg class="leg-svg" viewBox="0 0 32 32" aria-hidden="true"><polygon points="16 2 28.5 9 28.5 23 16 30 3.5 23 3.5 9" fill="#2a190a" stroke="#f0a94c" stroke-width="2.4"/><text x="16" y="21.5" text-anchor="middle" fill="#fff" font-family="Cinzel,Georgia,serif" font-size="16" font-weight="700">Σ</text></svg>Formula 公式</span><span class="leg-item"><svg class="leg-svg" viewBox="0 0 32 32" aria-hidden="true"><polygon points="16 2 30 16 16 30 2 16" fill="#102d1d" stroke="#4ade80" stroke-width="2.4"/><polyline points="10.5 16.5 14.5 20.5 21.5 12" fill="none" stroke="#7dff9a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>Cleared 已過關</span></div>'+
  (nextTarget?'<button type="button" class="map-float-btn map-next-pill" id="btn-zone-next" aria-label="Next Stage">▶ Next: '+esc(mapStageTitle(nextTarget.t))+'</button>':'')+
  '<button type="button" class="map-float-btn map-list-pill" id="btn-zone-list" aria-label="List 列表">'+UI_SVG.list+'<span>List 列表</span></button>';
 const sc=$('#map-zone-scroll');
 if(sc)bindMapDrag(sc);
 const nBtn=$('#btn-zone-next');
 if(nBtn&&nextTarget)nBtn.onclick=()=>{playSound('click');openMapCard(nextTarget.s,nextTarget.t);};
 el.querySelectorAll('.map-node,.map-boss').forEach(b=>b.onclick=()=>{
  if(sc&&sc.dataset.dragged)return;
  const s=scientists.find(x=>x.id===b.dataset.sid),t=s&&topicOf(s,b.dataset.tid);
  if(s&&t){playSound('click');openMapCard(s,t);}});
 const nl=$('#map-nav-left'),nr=$('#map-nav-right');
 if(nl&&sc)nl.onclick=()=>sc.scrollBy({left:-360,behavior:'smooth'});
 if(nr&&sc)nr.onclick=()=>sc.scrollBy({left:360,behavior:'smooth'});
 const tb=$('#btn-zone-list');
 if(tb)tb.onclick=()=>{playSound('click');setMapViewMode('zone',true);};
 const bm=$('#btn-zone-back-to-map');
 if(bm)bm.onclick=()=>{playSound('click');setMapViewMode('zone',false);};
 const av=el.querySelector('.map-avatar');
 if(sc&&av)requestAnimationFrame(()=>{sc.scrollLeft=Math.max(0,av.offsetLeft-el.clientWidth*0.35);});
}

/* ============================== ZONE ============================== */
let currentZone = null;
function openZone(zid){
  currentZone = zid;
  const z = zoneOf(zid), list = scientistsInZone(zid);
  const zoneNotesBtn = $('#btn-zone-notes');
  if (zoneNotesBtn){ zoneNotesBtn.hidden = true; zoneNotesBtn.onclick = null; }
  $('#zone-title').innerHTML = z.en.toUpperCase()+'<span class="screen-title-zh">'+z.zh+'</span>';
  const _zd = list.filter(s=>isDefeated(s.id)).length;
  const _zt = list.length;
  $('#zone-sub').textContent = '已擊破 '+_zd+'／'+_zt+' 位科學家替身' + (_zd===_zt ? ' — 領域征服！' : ' — 完成本領域即可解鎖圖鑑與下一個挑戰。');
  $('#zone-progress-strip').innerHTML = list.map(s=>{
    const won = isDefeated(s.id);
    const label = esc(s.chineseName) + (won ? '：已擊破' : '：未擊破');
    return '<div class="zp-pip'+(won?' won':'')+'" role="img" title="'+label+'" aria-label="'+label+'"></div>';
  }).join('');
  $('#opponent-grid').innerHTML = list.map((s, si) => {
    const d = save.defeated[s.id];
    const topics = topicsOf(s);
    const res = topicResultsOf(s.id);
    const cleared = isDefeated(s.id);
    const doneN = topicDoneCount(s, d);
    const allS = res && topics.length && topics.every(t => res[t.id] && res[t.id].rank === 'S');
    const legacyS = d && !d.topics && d.rank === 'S';
    const singleRank = (res && topics.length === 1 && res[topics[0].id]) ? res[topics[0].id].rank : null;
    const rankBadge = (d && !d.topics && d.rank)
      ? '<div class="oc-rank rank-'+d.rank+'">'+d.rank+'</div>'
      : (singleRank ? '<div class="oc-rank rank-'+singleRank+'">'+singleRank+'</div>' : '');
    const sBadge = (legacyS || allS || singleRank === 'S') ? '<div class="oc-s-badge">★</div>' : '';
    const pips = (d && d.topics && topics.length > 1)
      ? '<div class="oc-topic-pips">'+topics.map(t => '<span class="otp'+(res[t.id]?' done':'')+'" title="'+esc(t.en||t.zh)+'"></span>').join('')+'</div>'
      : '';
    const status = !d ? '可挑戰：擊破'+esc(s.chineseName)+'，解鎖他的替身檔案'
      : cleared ? 'DEFEATED · 已擊破'
      : '課題 '+doneN+'/'+topics.length+' · 待挑戰';
    return '<div class="opp-card'+((cleared)?' defeated':'')+'" data-sid="'+s.id+'" role="button" tabindex="0" aria-label="'+esc(s.englishName)+' '+esc(s.chineseName)+' — '+esc(s.standNameEn)+'">'+
      '<div class="oc-img"><img '+cardImgAttrs(selectCardFile(s), si < 3)+' alt="'+esc(s.englishName)+' '+esc(s.chineseName)+'"><div class="oc-shade"></div>'+
      rankBadge+sBadge+
      '<div class="sci-id"><div class="sci-id-name">'+esc(s.englishName)+' '+esc(s.chineseName)+'</div>'+
      '<div class="sci-id-stand" style="--sc:'+z.color+'">『'+esc(s.standNameEn)+'』'+esc(s.standNameZh)+'</div>'+
      '<div class="sci-id-formula"><span class="katex-formula">'+esc(s.formula)+'</span></div></div></div>'+
      '<div class="oc-body">'+pips+'<div class="oc-status">'+status+'</div></div></div>';
  }).join('');
  renderFormulas($('#opponent-grid'));
  $$('#opponent-grid .opp-card').forEach(card => {
    const sid = card.dataset.sid;
    card.addEventListener('mouseenter', () => playSound('hover'));
    card.addEventListener('click', () => { playSound('click'); openScientistPage(sid, 'zone'); });
    card.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();playSound('click');openScientistPage(sid,'zone');} });
  });
  renderZoneMap(zid);
  setMapViewMode('zone', !MAP_ZONE_POS[zid]);
  showScreen('zone');
}

/* ============================== SCIENTIST PAGE (DEDICATED) ============================== */
let currentScientistId = null;
let scientistReturnTo = 'zone';
function backFromScientist(){
  playSound('click');
  if (scientistReturnTo === 'dex'){ showScreen('dex'); return; }
  const s = scientists.find(x => x.id === currentScientistId);
  if (s && s.zone){ openZone(s.zone); return; }
  openDomainSelect();
}
function buildScientistStagesHTML(s, d){
  const topics = topicsOf(s);
  const res = topicResultsOf(s.id);
  const doneN = topicDoneCount(s, d);
  const legacyCleared = d && !d.topics;
  const bossUnlocked = isBossUnlocked(s, d);
  let ribbon = '';
  if (legacyCleared) ribbon = '<span class="defeated-ribbon">DEFEATED · RANK ' + d.rank + '</span>';
  else if (doneN > 0 && doneN >= topics.length) ribbon = '<span class="defeated-ribbon">DEFEATED · 已完全征服</span>';
  else if (d && d.cleared) ribbon = '<span class="defeated-ribbon">DEFEATED · 關卡 ' + doneN + '/' + topics.length + '</span>';
  else if (doneN > 0) ribbon = '<span class="defeated-ribbon progress">關卡 ' + doneN + '/' + topics.length + ' CLEARED</span>';
  const groups = STAGE_TYPE_ORDER.map(type => {
    const items = topics.filter(t => stageTypeOf(t) === type);
    if (!items.length) return '';
    const meta = STAGE_TYPE_META[type];
    const btns = items.map(t => {
      const r = res && res[t.id];
      const bossLocked = (type === 'boss') && !bossUnlocked;
      const inProg = (!r && !bossLocked && t.mode === 'check') ? loadCheckProgress(s.id, t.id) : null;
      const hasInProg = !!(inProg && ((inProg.masteredQids && inProg.masteredQids.length > 0) || inProg.answeredCount > 0));
      let innerName = '';
      if (type === 'calc' && t.formula){
        const lab = calcStageLabel(t);
        innerName = '<span class="tb-en' + (lab.title.includes('=') ? ' tb-formula-title' : '') + '">' + (lab.title.includes('=') ? '<span class="katex-formula">' + esc(lab.title) + '</span>' : esc(lab.title)) + '</span>' +
          (lab.formula ? '<span class="tb-zh tb-formula-line"><span class="katex-formula">' + esc(lab.formula) + '</span></span>' : '');
      } else if (type === 'boss'){
        innerName = '<span class="tb-en">' + esc(t.en || 'Comprehensive Stand Battle') + '</span>' +
          '<span class="tb-zh">' + esc(t.zh || '綜合替身對決') + ' · 混合概念與計算 · 計血量＋替身技能</span>';
      } else if (type === 'concept' && t.mode === 'check'){
        const title = esc(t.en || t.zh || t.id);
        innerName = '<span class="tb-en">' + title + '</span>';
      } else {
        const title = esc(t.en || t.zh || t.id);
        const subZh = (t.en && t.zh && t.zh !== t.en) ? '<span class="tb-zh">' + esc(t.zh) + '</span>' : '';
        const fmlCls = 'tb-formula katex-formula';
        const fml = t.formula ? '<span class="' + fmlCls + '">' + esc(t.formula) + '</span>' : '';
        innerName = '<span class="tb-en">' + title + '</span>' + subZh + fml;
      }
      let statusHtml = '';
      if (bossLocked){
        statusHtml = '<span class="tb-status tb-locked-status">' + I.lock + '完成全部概念與計算關卡後開啟 BOSS</span>';
      } else if (r){
        statusHtml = '<span class="tb-status rank-' + r.rank + '">✓ CLEARED · RANK ' + r.rank + '</span>';
      } else if (hasInProg){
        statusHtml = '<span class="tb-status in-progress">進行中 ' + inProg.masteredQids.length + '/' + (inProg.checkTotal || t.count || '?') + '</span>';
      } else {
        statusHtml = '<span class="tb-status">待挑戰 CHALLENGE</span>';
      }
      return '<button type="button" class="topic-battle-btn stage-btn stage-type-' + type + (r ? ' cleared' : '') + (bossLocked ? ' locked' : '') + '"' +
        (bossLocked ? ' disabled aria-disabled="true"' : '') +
        ' data-topic="' + esc(t.id) + '" data-stage-type="' + type + '">' +
        '<span class="tb-name"><span class="stage-btn-pill stage-badge-' + type + '">' + meta.badge + '</span>' + innerName + '</span>' +
        statusHtml + '</button>';
    }).join('');
    return '<div class="stage-type-group stage-group-' + type + '">' +
      '<div class="stage-type-header"><span class="stage-badge stage-badge-' + type + '">' + meta.badge + '</span>' +
      '<span class="stage-type-zh">' + meta.zh + '</span>' +
      '<span class="stage-type-count">' + items.filter(t => res && res[t.id]).length + ' / ' + items.length + '</span></div>' +
      '<div class="topic-battle-list">' + btns + '</div></div>';
  }).join('');
  return '<div class="card-section-title">攻克關卡 · STAGE BATTLES ' + ribbon + '</div>' + groups;
}

function openScientistPage(sid, fromScreen){
  const s = scientists.find(x => x.id === sid); if (!s) return;
  const z = zoneOf(s.zone); if (!z) return;
  currentScientistId = sid;
  scientistReturnTo = (fromScreen === 'dex') ? 'dex' : 'zone';
  mapReturnZone = null;
  const d = save.defeated[sid];
  const locked = (scientistReturnTo === 'dex' && !d);
  const backBtn = $('#btn-sci-back');
  if (backBtn){
    backBtn.innerHTML = '<span>' + (scientistReturnTo === 'dex' ? '← Back to DEX' : '← <span class="tab-en-full">' + esc(z.en) + '</span><span class="tab-en-short">' + esc(ZONE_SHORT_EN[z.id] || z.en) + '</span>') + '</span>';
    backBtn.onclick = backFromScientist;
  }
  const notesBtn = $('#btn-sci-notes');
  if (notesBtn){ notesBtn.hidden = true; notesBtn.onclick = null; }
  const body = $('#scientist-page-body');
  if (!body) return;
  let html = '';
  if (locked){
    html = '<div class="sci-locked-card panel">' +
      '<div class="sci-locked-img"><img ' + cardImgAttrs(selectCardFile(s), true) + ' alt=""></div>' +
      '<div class="sci-locked-q">? ? ?</div>' +
      '<p class="sci-locked-msg">未知的替身使者…<br>前往 ' + esc(z.en) + ' ' + esc(z.zh) + ' 將其擊破以解鎖圖鑑。</p>' +
      '<button type="button" class="big-cta" id="btn-sci-go-zone">前往 ' + esc(z.zh) + ' 挑戰</button></div>';
  } else {
    const h = (typeof SCIENTIST_HISTORY !== 'undefined' ? SCIENTIST_HISTORY : {})[sid];
    const histHTML = h ? '<div class="card-section-title">生平及歷史 · BIOGRAPHY</div>' +
      '<div class="history-card"><div class="hc-zh">' + esc(h.zh) + '</div><div class="hc-en">' + esc(h.en) + '</div></div>' : '';
    const lawsHTML = '<div class="card-section-title">物理定律 · 公式 · PHYSICS LAWS &amp; FORMULAS</div>' +
      '<div class="sci-concepts-grid">' + s.concepts.map(c =>
        '<div class="concept-card"><div class="cc-name">' + esc(c.name.zh) + '</div><div class="cc-name-en">' + esc(c.name.en) + '</div>' +
        (c.formula ? '<div class="cc-formula"><span class="katex-formula">' + esc(c.formula) + '</span></div>' : '') +
        '<div class="cc-desc">' + esc(c.desc.en) + '</div><div class="cc-desc zh">' + esc(c.desc.zh) + '</div></div>').join('') + '</div>';
    html = '<div class="sci-hero panel" style="--sc:' + esc(z.color) + '">' +
      '<img class="sci-hero-img" ' + cardImgAttrs(selectCardFile(s), true) + ' alt="' + esc(s.englishName) + '">' +
      '<div class="sci-hero-info">' +
        '<div class="sci-hero-zone">' + esc(z.en) + ' · ' + esc(z.zh) + '</div>' +
        '<div class="sci-hero-head"><h2 class="ct-name-en">' + esc(s.englishName) + '</h2><span class="ct-name-zh">' + esc(s.chineseName) + ' · ' + esc(s.life) + '</span></div>' +
        '<div class="sci-hero-meta">' +
          '<div class="ct-stand" style="--sc:' + esc(z.color) + '"><span class="stand-tag">STAND</span>『' + esc(s.standNameEn) + '』 ' + esc(s.standNameZh) + '</div>' +
          '<div class="ct-formula"><span class="formula-tag">FORMULA</span><span class="katex-formula">' + esc(s.formula) + '</span></div>' +
        '</div>' +
        '<details class="sci-bio-toggle"><summary>About 科學家簡介</summary><div class="intro-block sci-hero-bio"><div class="ct-bio">' + esc(s.bio.en) + '</div><div class="ct-bio zh">' + esc(s.bio.zh) + '</div></div></details>' +
      '</div></div>' +
      '<div class="sci-stages-section">' + buildScientistStagesHTML(s, d) + '</div>' +
      lawsHTML + histHTML;
  }
  body.innerHTML = html;
  if (!locked){ preloadFull(battleArtFile(s)); warmSfx(BATTLE_SFX); preloadSkillSelect(); }
  renderFormulas(body);
  if (typeof renderMathInElement === 'function'){
    renderMathInElement(body, { delimiters:[
      {left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},
      {left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true},
    ], throwOnError:false });
  }
  const goZoneBtn = $('#btn-sci-go-zone');
  if (goZoneBtn) goZoneBtn.onclick = () => { playSound('open'); openZone(s.zone); };
  body.querySelectorAll('.topic-battle-btn').forEach(b => {
    b.onclick = () => {
      const tid = b.dataset.topic;
      const meta = topicOf(s, tid);
      if (meta && stageTypeOf(meta) === 'boss' && !isBossUnlocked(s)) return;
      if (meta && meta.mode === 'check'){ startBattle(sid, [], tid); return; }
      maybeTutorial(() => openSkillSelect(sid, tid));
    };
  });
  showScreen('scientist');
}

/* ============================== CARD MODAL (ALIAS -> SCIENTIST PAGE) ============================== */
let cardModalMode = 'intel', cardModalSid = null;
const _LATEX_SUB_DIGITS = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉' };
const _LATEX_SUP_MAP = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','+':'⁺' };
const _LATEX_SYMS = {
  Delta:'Δ', Phi:'Φ', Omega:'Ω', Gamma:'Γ', Lambda:'Λ', Sigma:'Σ', Theta:'Θ', Pi:'Π',
  alpha:'α', beta:'β', gamma:'γ', delta:'δ', epsilon:'ε', varepsilon:'ε', eta:'η',
  theta:'θ', vartheta:'θ', kappa:'κ', lambda:'λ', mu:'μ', nu:'ν', xi:'ξ', pi:'π',
  rho:'ρ', sigma:'σ', tau:'τ', phi:'φ', varphi:'φ', chi:'χ', psi:'ψ', omega:'ω',
  perp:'⊥', propto:'∝', approx:'≈', rightarrow:'→', to:'→', leftarrow:'←', leftrightarrow:'↔',
  times:'×', cdot:'·', div:'÷', pm:'±', mp:'∓', leq:'≤', le:'≤', geq:'≥', ge:'≥', neq:'≠', ne:'≠',
  infty:'∞', circ:'°', degree:'°',
  sin:'sin', cos:'cos', tan:'tan', log:'log', ln:'ln', max:'max', min:'min', exp:'exp',
};
function _readLatexGroup(s, pos){
  while (pos < s.length && s[pos] === ' ') pos++;
  if (pos >= s.length) return { content: '', end: pos };
  if (s[pos] !== '{') {
    if (s[pos] === '\\') {
      const m = s.slice(pos).match(/^\\[a-zA-Z]+/);
      if (m) return { content: m[0], end: pos + m[0].length };
    }
    return { content: s[pos], end: pos + 1 };
  }
  let depth = 0, i = pos;
  for (; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') {
      depth--;
      if (depth === 0) return { content: s.slice(pos + 1, i), end: i + 1 };
    }
  }
  return { content: s.slice(pos + 1), end: s.length };
}
function _replaceLatexCmd1(s, cmd, fn){
  const token = '\\' + cmd;
  let out = '', i = 0;
  while (i < s.length) {
    const idx = s.indexOf(token, i);
    if (idx < 0) { out += s.slice(i); break; }
    const after = idx + token.length;
    if (after < s.length && /[a-zA-Z]/.test(s[after])) {
      out += s.slice(i, after);
      i = after;
      continue;
    }
    out += s.slice(i, idx);
    const g = _readLatexGroup(s, after);
    out += fn(g.content);
    i = g.end;
  }
  return out;
}
function _replaceLatexFrac(s){
  const token = '\\frac';
  let out = '', i = 0;
  while (i < s.length) {
    const idx = s.indexOf(token, i);
    if (idx < 0) { out += s.slice(i); break; }
    const after = idx + token.length;
    if (after < s.length && /[a-zA-Z]/.test(s[after])) {
      out += s.slice(i, after);
      i = after;
      continue;
    }
    out += s.slice(i, idx);
    const num = _readLatexGroup(s, after);
    const den = _readLatexGroup(s, num.end);
    const a = latexToPlainText(num.content);
    const b = latexToPlainText(den.content);
    const wrapA = /[+\-]/.test(a.slice(1)) ? '(' + a + ')' : a;
    const wrapB = /[+\-\s]/.test(b) ? '(' + b + ')' : b;
    out += wrapA + '/' + wrapB;
    i = den.end;
  }
  return out;
}
function latexToPlainText(tex){
  let s = String(tex == null ? '' : tex);
  if (!s) return '';
  /* Strip \left / \right and \text{...} / \mathrm{...} */
  s = s.replace(/\\(?:left|right)\b/g, '');
  for (let pass = 0; pass < 4; pass++) {
    const next = _replaceLatexCmd1(_replaceLatexCmd1(s, 'text', c => c), 'mathrm', c => c);
    if (next === s) break;
    s = next;
  }
  /* Degree symbol ^\circ / ^{\circ} */
  s = s.replace(/\^\s*\{\s*\\circ\s*\}/g, '°').replace(/\^\s*\\circ\b/g, '°');
  /* Fractions \frac{a}{b} -> a/b */
  for (let pass = 0; pass < 4 && s.indexOf('\\frac') >= 0; pass++) {
    s = _replaceLatexFrac(s);
  }
  /* Square root \sqrt{x} -> √x or √(x) */
  for (let pass = 0; pass < 4 && s.indexOf('\\sqrt') >= 0; pass++) {
    s = _replaceLatexCmd1(s, 'sqrt', c => {
      const inner = latexToPlainText(c);
      return inner.length <= 2 && !/[\s+\-*/]/.test(inner) ? '√' + inner : '√(' + inner + ')';
    });
  }
  /* Greek & math symbols */
  s = s.replace(/\\([a-zA-Z]+)/g, (_, name) => Object.prototype.hasOwnProperty.call(_LATEX_SYMS, name) ? _LATEX_SYMS[name] : name);
  /* Subscripts: _{...} or _x -> plain (digits to Unicode subscripts, letters plain) */
  const fmtSub = raw => {
    const clean = raw.replace(/[{}]/g, '').trim();
    if (/^[0-9]+$/.test(clean)) return clean.split('').map(ch => _LATEX_SUB_DIGITS[ch] || ch).join('');
    return clean;
  };
  s = s.replace(/_\{([^{}]+)\}/g, (_, g) => fmtSub(g));
  s = s.replace(/_([A-Za-z0-9⊥])/g, (_, ch) => fmtSub(ch));
  /* Superscripts: ^{...} or ^x */
  const fmtSup = raw => {
    const clean = raw.replace(/[{}]/g, '').trim();
    if (/^[0-9+\-]+$/.test(clean)) return clean.split('').map(ch => _LATEX_SUP_MAP[ch] || ch).join('');
    return clean.length === 1 ? '^' + clean : '^(' + clean + ')';
  };
  s = s.replace(/\^\{([^{}]+)\}/g, (_, g) => fmtSup(g));
  s = s.replace(/\^([A-Za-z0-9])/g, (_, ch) => fmtSup(ch));
  /* Remove any leftover backslashes & grouping braces */
  s = s.replace(/\\/g, '').replace(/[{}]/g, '');
  s = s.replace(/\s+/g, ' ').replace(/°\s+([CFK])\b/g, '°$1').replace(/Δ\s+([A-Za-zΦλ])/g, 'Δ$1').trim();
  return s;
}
function plainFormulaToLatex(raw){
  let s = String(raw || '').trim();
  if (!s || s.includes('\\')) return s;
  const subs = {'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','₋':'-','½':'1/2'};
  const sups = {'²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁰':'0','⁻¹':'-1','⁻²':'-2'};
  s = s.replace(/([A-Za-zα-ωΑ-Ω])\s*([₀₁₂₃₄₅₆₇₈₉]+|½)/g, (m,v,sub)=> v + '_{' + [...sub].map(c=>subs[c]||c).join('') + '}');
  s = s.replace(/([A-Za-z0-9\)Ωωθλφρσ])\s*(⁻[¹²³⁴⁵⁶⁷⁸⁹⁰]+|[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m,v,sup)=> v + '^{' + [...sup].map(c=>({'⁻':'-','⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'}[c]||c)).join('') + '}');
  s = s.replace(/\(1\/2\)\^\(t\/T_\{1\/2\}\)/g, '(1/2)^{t/T_{1/2}}');
  s = s.replace(/\b([VIN])([ps])\b/g, '$1_{$2}');
  s = s.replace(/([A-Za-z])(\d)(?=[A-Za-z\s=+\/,)]|$)/g, '$1_{$2}').replace(/([A-Za-z])(\d)(?=[A-Za-z\s=+\/,)]|$)/g, '$1_{$2}');
  s = s.replace(/θ([a-z])\b/g, 'θ_{$1}');
  s = s.replace(/_∞/g, '_{\\infty}');
  s = s.replace(/_([A-Za-z0-9]+)/g, '_{$1}');
  s = s.replace(/√\s*\(([^()\/]+)\/([^()]+)\)/g, '\\sqrt{\\frac{$1}{$2}}');
  s = s.replace(/√\s*\(([^()]+)\)/g, '\\sqrt{$1}');
  s = s.replace(/(sin|cos|tan)(?=θ)/g, '\\$1').replace(/\b(sin|cos|tan|log|ln)(?=[\s(0-9]|$)/g, '\\$1');
  s = s.replace(/°\s*C/g,'^\\circ\\mathrm{C}').replace(/°\s*F/g,'^\\circ\\mathrm{F}').replace(/(\d)°/g,'$1^\\circ');
  s = s.replace(/^([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([₀₁₂₃₄₅₆₇₈₉]+)([A-Z][a-z]?)$/, (m,a,z,el)=>{
    const sup={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};
    const sub={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9'};
    return '{}^{' + [...a].map(c=>sup[c]).join('') + '}_{' + [...z].map(c=>sub[c]).join('') + '}\\mathrm{' + el + '}';});
  s = s.replace(/(\d(?:\.\d+)?(?:\^\{-?\d+\})?)((?:\s+(?:rad|km|cm|mm|nm|μm|kg|mg|kJ|MJ|mJ|kW|MW|kV|mV|mA|μC|nC|pF|μF|Hz|kHz|MHz|GHz|Pa|kPa|MPa|atm|mol|eV|keV|MeV|GeV|Ω|W|J|V|A|N|C|F|H|T|K|m|s|g|h|min)(?:\^\{-?\d+\})?)+)(?![A-Za-z])/g,
    (m,num,units)=> num + units.trim().split(/\s+/).map(u=>{const mm=u.match(/^([^\^]+)(\^\{[^}]+\})?$/);const sym=mm[1]==='Ω'?'\\Omega':mm[1]==='μm'?'\\mu\\mathrm{m}':mm[1]==='μC'?'\\mu\\mathrm{C}':mm[1]==='μF'?'\\mu\\mathrm{F}':'\\mathrm{'+mm[1]+'}';return '\\,'+sym+(mm[2]||'');}).join(''));
  s = s.replace(/θ/g,'\\theta ').replace(/Δ/g,'\\Delta ').replace(/Φ/g,'\\Phi ').replace(/φ/g,'\\phi ')
       .replace(/λ/g,'\\lambda ').replace(/μ/g,'\\mu ').replace(/Ω/g,'\\Omega ').replace(/π/g,'\\pi ')
       .replace(/ε/g,'\\varepsilon ').replace(/ω/g,'\\omega ').replace(/ρ/g,'\\rho ').replace(/σ/g,'\\sigma ')
       .replace(/×/g,'\\times ').replace(/−/g,'-').replace(/·/g,'\\cdot ').replace(/…/g,'\\cdots ')
       .replace(/½/g,'\\frac{1}{2}').replace(/⅓/g,'\\frac{1}{3}').replace(/η/g,'\\eta ').replace(/κ/g,'\\kappa ').replace(/∝/g,'\\propto ').replace(/≤/g,'\\le ').replace(/≥/g,'\\ge ').replace(/≈/g,'\\approx ').replace(/≠/g,'\\ne ').replace(/→/g,'\\to ').replace(/∞/g,'\\infty ').replace(/√\s*([A-Za-z0-9]+)/g,'\\sqrt{$1}');
  s = s.replace(/\s\/\s(?=\\theta)/g,' @@SEP@@ ');
  s = s.replace(/(?<![A-Za-z\\])([A-Za-z0-9]+(?:_\{[^}]+\})?(?:[A-Za-z0-9]+(?:_\{[^}]+\})?)*)\s*\/\s*\(([^()]+)\)/g,'\\frac{$1}{$2}');
  s = s.replace(/\(([^()]*)\)\s*\/\s*\(([^()]*)\)/g,'\\frac{$1}{$2}');
  s = s.replace(/(?<![A-Za-z\\])((?:\\[a-zA-Z]+|\d+(?:\.\d+)?|[A-Za-z]))\s*\/\s*\(([^()]+)\)/g,'\\frac{$1}{$2}');
  s = s.replace(/((?:[A-Za-z]+|\\[a-zA-Z]+)\s*\\(?:sin|cos|tan)\s*\\theta)\s*\/\s*\(([^()]+)\)/g,'\\frac{$1}{$2}');
  s = s.replace(/(\\[a-zA-Z]+)\s*(_\{[^}]+\})\s*\/\s*(\\[a-zA-Z]+)\s*(_\{[^}]+\})/g,'\\frac{$1$2}{$3$4}');
  s = s.replace(/\\Delta\s*([A-Za-z]|\\Phi)\s*\/\s*\\Delta\s*([A-Za-z])/g,'\\frac{\\Delta $1}{\\Delta $2}');
  s = s.replace(/(\\sin|\\cos|\\tan)\s*([0-9]*\\theta\s*(?:_\{[^}]+\})?)\s*\/\s*((?:\\sin|\\cos|\\tan)\s*[0-9]*\\theta\s*(?:_\{[^}]+\})?|[A-Za-z0-9]+(?:_\{[^}]+\})?)/g,'\\frac{$1 $2}{$3}');
  s = s.replace(/(?<![A-Za-z\\{])((?:\d+(?:\.\d+)?|\\[a-zA-Z]+|[A-Za-z])(?:_\{[^}]+\})?(?:\^\{[^}]+\})?(?:\s*(?:\\[a-zA-Z]+|[A-Za-z]+)(?:_\{[^}]+\})?(?:\^\{[^}]+\})?)+)\s*\/\s*((?:\\[a-zA-Z]+|[A-Za-z0-9]+)(?:_\{[^}]+\})?(?:\^\{[^}]+\})?)/g,'\\frac{$1}{$2}');
  s = s.replace(/(?<![A-Za-z\\{])((?:\\[a-zA-Z]+(?:\{[^}]+\})?(?:_\{[^}]+\})?|(?:\d+\.\d+|[A-Za-z0-9]+)(?:_\{[^}]+\})?(?:\^\{[^}]+\})?))\s*\/\s*((?:\\[a-zA-Z]+(?:\{[^}]+\})?(?:_\{[^}]+\})?|(?:\d+\.\d+|[A-Za-z0-9]+)(?:_\{[^}]+\})?(?:\^\{[^}]+\})?))/g,'\\frac{$1}{$2}');
  s = s.replace(/@@SEP@@/g,'\\quad\\text{/}\\quad');
  s = s.replace(/\beV\b/g,'\\mathrm{eV}');
  s = s.replace(/\b(moment|cooling capacity|power input|parallel resistance|composite wall|lens formula|electric field strength|point charge field|parallel plates|point source|illuminance|binding energy per nucleon|binding energy|electrical power|transformer current|r\.m\.s\. current|force on a wire|force on a moving charge|Coulomb's law|current)\b/g,'\\text{$1}');
  s = s.replace(/\^\\circ\\mathrm\{([CF])\}/g, '{}^{\\circ}\\mathrm{$1}');
  return s;
}
function fitFormulaLine(el){
  const host = el.closest('.tb-formula-line,.tb-formula,.cc-formula,.ct-formula,.sci-id-formula,.bt-topic') || el.parentElement;
  if (!host) return;
  el.style.fontSize = '';
  const avail = host.clientWidth;
  const need = Math.max(el.scrollWidth, host.scrollWidth);
  if (avail > 0 && need > avail){
    const base = parseFloat(getComputedStyle(el).fontSize) || 14;
    el.style.fontSize = Math.max(8, base * avail / need) + 'px';
  }
}

/* 題幹/選項物理符號 → KaTeX:只包公式片段/符號/數值單位,英文詞不動 */
function richPhysicsHtml(raw){
  const text = String(raw == null ? '' : raw);
  const G = '[αβγδεζηθικλμνξπρστυφχψωΓΔΘΛΞΠΣΦΨΩ]';
  const SUB = '(?:_[A-Za-z0-9]+|[₀-₉₋]+)?';
  const SUP = '(?:[⁰¹²³⁴⁵⁶⁷⁸⁹]+|⁻[¹²³⁴⁵⁶⁷⁸⁹⁰]+)?';
  const VAR = '[A-Za-z]' + SUB + SUP;
  const SYM = '(?:' + G + SUB + SUP + '|' + VAR + ')';
  const NUM = '\\d+(?:\\.\\d+)?';
  const UNIT = '(?:rad|km|cm|mm|nm|μm|kg|mg|kJ|MJ|mJ|kW|MW|kV|mV|mA|μC|nC|pF|μF|Hz|kHz|MHz|Pa|kPa|atm|mol|eV|keV|MeV|GeV|°C|°F|Ω|W|J|V|A|N|C|F|H|T|K|m|s|g|h|min)' + SUP + '(?![A-Za-z])';
  const ATOM = '(?:√\\s*\\([^()]*\\)|√\\s*(?:' + SYM + '|' + NUM + ')|(?:sin|cos|tan|log|ln)\\s*' + SYM + '|½\\s*[A-Za-z]{1,3}' + SUP + '|⅓\\s*[A-Za-z]{1,3}' + SUP + '|[ΔΦ]\\s*[A-Za-z]{1,3}' + SUP + '|[A-Za-z]{2,3}' + SUP + '|' + SYM + '(?:[A-Za-z]' + SUB + SUP + ')?(?:' + G + SUP + ')?(?:\\s+(?:sin|cos|tan)\\s*' + G + ')?|' + NUM + SUP + '(?:\\s*×\\s*10' + SUP + ')?(?:\\s+' + UNIT + '(?:\\s+' + UNIT + ')*)?|\\([^()]*[0-9A-Za-zα-ωΑ-Ω][^()]*\\)' + SUP + ')';
  const FRAC = '(?:' + ATOM + '\\s*/\\s*' + ATOM + ')';
  const EQ = '(?:' + FRAC + '|' + ATOM + ')(?:\\s*(?:=|∝|≤|≥|≈|≠|→)\\s*(?:' + FRAC + '|' + ATOM + ')(?:\\s*[+\\-−×·]\\s*(?:' + FRAC + '|' + ATOM + '))?)+';
  const patterns = [
    '(?<![A-Za-z])' + EQ,
    '(?<![A-Za-z])' + FRAC,
    '(?:[⁰¹²³⁴⁵⁶⁷⁸⁹]+[₀-₉₋]+[A-Z][a-z]?)',
    NUM + '\\s*×\\s*10' + SUP + '(?:\\s+' + UNIT + '(?:\\s+' + UNIT + ')*)?',
    NUM + '√' + NUM + '(?:\\s+' + UNIT + ')?',
    NUM + '\\s*°[CF]?',
    NUM + '\\s+' + UNIT + '(?:\\s+' + UNIT + ')*',
    '√\\s*\\([^()]*\\)',
    '(?:sin|cos|tan)\\s*' + G,
    '½\\s*[A-Za-z]{1,3}' + SUP,
    G + SUB + SUP,
    '[A-Za-z](?:_[A-Za-z0-9]+|[₀-₉₋]+)' + SUP,
    '[A-Za-z](?:[⁰¹²³⁴⁵⁶⁷⁸⁹]+|⁻[¹²³⁴⁵⁶⁷⁸⁹⁰]+)',
    '(?<![A-Za-z\'.\\-])[b-df-hj-zB-HJ-Z](?![A-Za-z\'.\\-])',
  ];
  const re = new RegExp(patterns.map(p => '(?:' + p + ')').join('|'), 'g');
  const mathDelimRe = /(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\$(?!\s)[^$\n]+?(?<!\s)\$)/g;
  const formatPlain = seg => {
    let segOut = '', last = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(seg)) !== null){
      if (!m[0]){ re.lastIndex++; continue; }
      segOut += esc(seg.slice(last, m.index));
      segOut += '<span class="katex-formula q-math">' + esc(m[0].trim()) + '</span>';
      last = m.index + m[0].length;
    }
    segOut += esc(seg.slice(last));
    return segOut;
  };
  let out = '', segLast = 0, dm;
  while ((dm = mathDelimRe.exec(text)) !== null){
    out += formatPlain(text.slice(segLast, dm.index));
    out += esc(dm[0]);
    segLast = dm.index + dm[0].length;
  }
  out += formatPlain(text.slice(segLast));
  return out;
}
function renderRichPhysics(container){
  if (!container) return;
  renderFormulas(container);
}
function renderFormulas(container){
  if (!container) return;
  container.querySelectorAll('.katex-formula').forEach(el => {
    const raw = el.dataset.tex != null ? el.dataset.tex : el.textContent;
    el.dataset.tex = raw;
    if (typeof katex !== 'undefined'){
      try{
        katex.render(plainFormulaToLatex(raw), el, {throwOnError:false, displayMode:false});
        if (!el.classList.contains('q-math')){ requestAnimationFrame(() => requestAnimationFrame(() => fitFormulaLine(el))); setTimeout(() => fitFormulaLine(el), 350); }
        return;
      }catch(e){}
    }
    el.textContent = latexToPlainText(raw);
    requestAnimationFrame(() => requestAnimationFrame(() => fitFormulaLine(el))); setTimeout(() => fitFormulaLine(el), 350);
  });
}
if (typeof window !== 'undefined'){
  window.addEventListener('load', () => {
    if (typeof katex !== 'undefined') renderFormulas(document);
  });
}
function openCardModal(sid, mode){
  cardModalMode = mode; cardModalSid = sid;
  openScientistPage(sid, mode === 'dex' ? 'dex' : 'zone');
}
function closeCardModal(){
  const cardModal = $('#modal-card');
  cardModal.style.display = 'none';
  if (window.ModalFocus) ModalFocus.close(cardModal);
  else {
    document.body.classList.remove('modal-open');
    setScreensInert(false);
  }
}

/* ============================== TUTORIAL ============================== */
function maybeTutorial(next){
  if (save.tutorialSeen){ next(); return; }
  openTutorial(next);
}
function openTutorial(next, force){
  const modal = $('#modal-tutorial');
  if (!modal) return;
  modal.style.display = 'flex';
  const close = (markSeen) => {
    const chk = $('#tut-no-show');
    const shouldRemember = chk ? chk.checked : true;
    if (markSeen && shouldRemember){ save.tutorialSeen = true; persist(); }
    modal.style.display = 'none';
    if (window.ModalFocus) ModalFocus.close(modal);
    else {
      document.body.classList.remove('modal-open');
      setScreensInert(false);
    }
    if (next) next();
  };
  const ok = $('#btn-tutorial-ok'), skip = $('#btn-tutorial-skip');
  if (ok) ok.onclick = () => close(true);
  if (skip) skip.onclick = () => close(false);
  modal.onclick = (e) => { if (e.target === modal) close(false); };
  if (window.ModalFocus) ModalFocus.open(modal, ok || skip);
  else {
    document.body.classList.add('modal-open');
    setScreensInert(true);
  }
}
/* v7.11.1: shown at the real race start / online lobby entry.
   v7.28.1: two-step brief — skills then drive (A/D + stick).
   v7.29.2: once per signed-in user. Lobby paints must not reopen it.
   Not a device-global flag — the next student on a shared iPad still sees it. */
let raceBriefSeen = false;
let raceBriefAuthUid = '';
let raceBriefOfferedUid = '';
let closeRaceBrief = null;
function raceBriefUserId(){
  const u = window.SupabaseAuth && SupabaseAuth.user;
  return (u && u.id) ? String(u.id) : '';
}
function raceBriefStorageKey(uid){
  return uid ? ('pba_race_brief_user_' + uid) : '';
}
function raceBriefStored(uid){
  const key = raceBriefStorageKey(uid || raceBriefUserId());
  if (!key) return false;
  try { return localStorage.getItem(key) === '1'; } catch (e) { return false; }
}
function markRaceBriefStored(uid){
  const id = uid || raceBriefUserId();
  const key = raceBriefStorageKey(id);
  raceBriefSeen = true;
  raceBriefAuthUid = id;
  if (!key) return;
  try { localStorage.setItem(key, '1'); } catch (e) {}
}
function setRaceBriefStep(step){
  const skills = $('#race-brief-step-skills');
  const drive = $('#race-brief-step-drive');
  const label = $('#race-brief-step-label');
  const title = $('#race-brief-title');
  const next = $('#btn-race-brief-next');
  const back = $('#btn-race-brief-back');
  const ok = $('#btn-race-brief-ok');
  const check = $('#race-brief-check-wrap');
  const onDrive = step === 2;
  if (skills) skills.hidden = onDrive;
  if (drive) drive.hidden = !onDrive;
  if (label) label.textContent = onDrive ? '第 2／2 步 · 駕駛' : '第 1／2 步 · 技能';
  if (title) title.innerHTML = onDrive
    ? '開跑前須知：駕駛 <span>DRIVE BRIEFING</span>'
    : '開跑前須知：技能 <span>SKILL BRIEFING</span>';
  if (next) next.hidden = onDrive;
  if (back) back.hidden = !onDrive;
  if (ok) ok.hidden = !onDrive;
  if (check) check.hidden = !onDrive;
  const focusBtn = onDrive ? ok : next;
  if (focusBtn) setTimeout(() => { try { focusBtn.focus(); } catch(e){} }, 30);
}
function openRaceBrief(opts){
  const o = (opts && typeof opts === 'object' && typeof opts.onConfirm !== 'undefined') ? opts : {};
  const modal = $('#modal-race-brief');
  if (!modal) return;
  const onConfirm = typeof o.onConfirm === 'function' ? o.onConfirm : null;
  modal.style.display = 'flex';
  if (window.ModalFocus) ModalFocus.open(modal, $('#btn-race-brief-next'));
  else {
    document.body.classList.add('modal-open');
    setScreensInert(true);
  }
  setRaceBriefStep(1);
  const close = (confirmed) => {
    if (modal.style.display === 'none') return;
    modal.style.display = 'none';
    if (window.ModalFocus) ModalFocus.close(modal);
    else {
      document.body.classList.remove('modal-open');
      setScreensInert(false);
    }
    closeRaceBrief = null;
    /* Lobby / help has no start gate: dismissing it counts as seen for
       this account. A solo start still waits for the OK button. */
    if (confirmed || !onConfirm) markRaceBriefStored(raceBriefUserId());
    if (confirmed && onConfirm) onConfirm();
  };
  closeRaceBrief = (confirmed) => close(!!confirmed);
  const next = $('#btn-race-brief-next');
  const back = $('#btn-race-brief-back');
  const ok = $('#btn-race-brief-ok');
  if (next) next.onclick = () => { playSound('click'); setRaceBriefStep(2); };
  if (back) back.onclick = () => { playSound('click'); setRaceBriefStep(1); };
  if (ok) ok.onclick = () => { close(true); };
  modal.onclick = (e) => { if (e.target === modal) close(false); };
}
/* Only the explicit OK button continues a gated race start; Esc / backdrop cancels. */
function maybeRaceBrief(onConfirm){
  var uid = raceBriefUserId();
  var modal = $('#modal-race-brief');
  if (raceBriefStored(uid) || (uid && raceBriefSeen && raceBriefAuthUid === uid)){
    if (typeof onConfirm === 'function') onConfirm();
    return;
  }
  /* A lobby refresh calls this on every paint. Do not reset an open brief,
     and do not open a second one after this account already dismissed it. */
  if (modal && modal.style.display === 'flex') return;
  if (!onConfirm && raceBriefOfferedUid === (uid || 'session')) return;
  if (!onConfirm) raceBriefOfferedUid = uid || 'session';
  openRaceBrief({ onConfirm: onConfirm });
}
window.PBARunBrief = {
  show: () => openRaceBrief(),
  maybeShow: (onConfirm) => maybeRaceBrief(onConfirm),
  close: () => { if (closeRaceBrief) closeRaceBrief(false); }
};

const _modalStack = [];
function _modalFocusables(root){
  if (!root) return [];
  return Array.prototype.filter.call(
    root.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
    el => !el.hidden && el.offsetParent !== null
  );
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Tab' || !_modalStack.length) return;
  const top = _modalStack[_modalStack.length - 1].el;
  if (!top) return;
  const items = _modalFocusables(top);
  if (!items.length){ e.preventDefault(); return; }
  const first = items[0], last = items[items.length - 1];
  const cur = document.activeElement;
  if (e.shiftKey){
    if (cur === first || !top.contains(cur)){ e.preventDefault(); try { last.focus(); } catch(err){} }
  } else {
    if (cur === last || !top.contains(cur)){ e.preventDefault(); try { first.focus(); } catch(err){} }
  }
});
window.ModalFocus = {
  open: function(el, preferred){
    if (!el) return;
    const returnTo = document.activeElement;
    const idx = _modalStack.findIndex(x => x.el === el);
    if (idx >= 0) _modalStack.splice(idx, 1);
    _modalStack.push({ el, returnTo });
    document.body.classList.add('modal-open');
    setScreensInert(true);
    setTimeout(() => {
      if (!_modalStack.some(x => x.el === el)) return;
      const items = _modalFocusables(el);
      const target = (preferred && !preferred.disabled && !preferred.hidden) ? preferred : items[0];
      if (target && typeof target.focus === 'function'){
        try { target.focus(); } catch(err){}
      }
    }, 30);
  },
  close: function(el){
    if (!el) return;
    let entry = null;
    for (let i = _modalStack.length - 1; i >= 0; i--){
      if (_modalStack[i].el === el){ entry = _modalStack.splice(i, 1)[0]; break; }
    }
    if (!_modalStack.length){
      document.body.classList.remove('modal-open');
      setScreensInert(false);
    }
    const back = entry && entry.returnTo;
    if (back && typeof back.focus === 'function' && document.contains(back)){
      try { back.focus(); } catch(err){}
    }
  },
  isOpen: function(){ return _modalStack.length > 0; }
};

function setScreensInert(on){
  const screens = $$('.screen');
  screens.forEach(s => { if (on) s.setAttribute('inert',''); else s.removeAttribute('inert'); });
}
document.addEventListener('click', (e) => {
  if (e.target.closest('#btn-race-help') || e.target.closest('#pbr-help')){
    e.preventDefault();
    openRaceBrief();
  }
});
document.addEventListener('click', (e) => {
  if (e.target.closest('#btn-battle-help')){
    e.preventDefault();
    openTutorial(null, true);
  }
});
/* v7.16.0: compact race menu (help / retreat) replaces the wide top-bar
   button on phones, so it no longer covers POS and the gap pill. */
document.addEventListener('click', (e) => {
  const opener = e.target.closest('.race-menu-btn');
  const action = e.target.closest('.race-menu-pop button');
  if (!opener && !action){
    $$('.race-menu-pop').forEach(p => { p.hidden = true; });
    $$('.race-menu-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
    return;
  }
  if (opener){
    const pop = document.getElementById(opener.id === 'pbr-menu-btn' ? 'pbr-menu-pop' : 'race-menu-pop');
    if (!pop) return;
    const willOpen = pop.hidden;
    $$('.race-menu-pop').forEach(p => { p.hidden = true; });
    $$('.race-menu-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
    pop.hidden = !willOpen;
    opener.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    return;
  }
  const pop = action.closest('.race-menu-pop');
  if (pop) pop.hidden = true;
  $$('.race-menu-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));
  if (action.getAttribute('data-act') === 'help'){
    const h = document.getElementById(pop && pop.id === 'pbr-menu-pop' ? 'pbr-help' : 'btn-race-help');
    if (h) h.click();
  } else {
    const q = document.getElementById(pop && pop.id === 'pbr-menu-pop' ? 'pbr-dropout' : 'btn-run-retreat');
    if (q) q.click();
  }
});

/* ============================== QUESTION BANK (cloud + local) ============================== */
let QUESTION_BANK = {};
/* 無題號時的後備 key:按題目文字 hash,同一題目穩定對應同一 key */
function _qidFallback(sid, text){
  let h = 5381;
  const s = String(sid || '') + '|' + String(text || '');
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return 'T:' + sid + ':' + (h >>> 0).toString(36);
}
function normalizeCloudBank(bank){
  const out = {};
  if (!bank) return out;
  for (const sid of Object.keys(bank)){
    const arr = bank[sid];
    if (!Array.isArray(arr)) continue;
    const qs = arr.map(x => ({
      q: { en: String(x.q || ''), zh: '' },
      options: (x.opts || []).map(o => ({ en: String(o || ''), zh: '' })),
      answer: Number(x.answer),
      topic: String(x.topic || ''),
      qid: String(x.qid || '').trim() || _qidFallback(sid, x.q),
    })).filter(x => x.q.en && x.options.length === 4 &&
                    x.options.every(o => o.en) && x.answer >= 0 && x.answer < 4);
    if (qs.length) out[sid] = qs;
  }
  return out;
}
function loadQuestionBank(force){
  if (window.GasSync && GasSync.isConfigured && GasSync.fetchBank){
    GasSync.fetchBank(force).then(bank => {
      if (bank){
        QUESTION_BANK = normalizeCloudBank(bank);
      } else if (!force) {
        setTimeout(() => { GasSync.fetchBank(true).then(b => {
          if (b) QUESTION_BANK = normalizeCloudBank(b);
        }); }, 3000);
      }
    });
    if (GasSync.fetchAdventureBanks){
      GasSync.fetchAdventureBanks(force).then(res => {
        const gotConcept = !!(res && res.concept && GasSync.applyConceptBank && GasSync.applyConceptBank(res.concept));
        const gotCalc = !!(res && res.calc && GasSync.applyCalcBank && GasSync.applyCalcBank(res.calc));
        if (!force && (!gotConcept || !gotCalc)){
          setTimeout(() => {
            GasSync.fetchAdventureBanks(true).then(retry => {
              if (!gotConcept && retry && retry.concept && GasSync.applyConceptBank) GasSync.applyConceptBank(retry.concept);
              if (!gotCalc && retry && retry.calc && GasSync.applyCalcBank) GasSync.applyCalcBank(retry.calc);
            });
          }, 3000);
        }
      });
    }
  }
}
/* SSO 登入成功後重取雲端題庫 */
/* 每場戰鬥使用該課題的題池(雲端優先,本地備用),循環出題直至擊倒對手 */
function shuffleArray(arr){
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
  }
  return out;
}
function shuffleQuestionOptions(q){
  if (!q || q.type === 'calc' || !Array.isArray(q.options) || q.options.length < 2) {
    return q ? Object.assign({}, q) : q;
  }
  const idx = shuffleArray(q.options.map((_, i) => i));
  const options = idx.map(i => q.options[i]);
  const answer = idx.indexOf(q.answer);
  return Object.assign({}, q, { options, answer: answer >= 0 ? answer : 0 });
}
function qKey(q){
  return (q && (q.qid || (q.q && (q.q.en || q.q)))) || '';
}
function checkProgressKey(sid, tid){
  const scope = activeSaveUid ? ('u_' + activeSaveUid) : 'guest';
  return 'pba_check_prog_' + scope + '_' + sid + '_' + tid;
}
function loadCheckProgress(sid, tid){
  if (!sid || !tid) return null;
  try {
    const raw = localStorage.getItem(checkProgressKey(sid, tid));
    if (!raw) return null;
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== 'object' || obj.sid !== sid || obj.tid !== tid) return null;
    if (!Array.isArray(obj.queueQids) || !obj.queueQids.length) return null;
    return obj;
  } catch (e) { return null; }
}
function saveCheckProgress(){
  if (!BT.isCheckMode || !BT.s || !BT.topicId || BT.over) return;
  const startIdx = BT.answered ? BT.q + 1 : BT.q;
  const queueQids = BT.questions.slice(startIdx).map(qKey).filter(Boolean);
  if (!queueQids.length) return;
  const attempts = {};
  if (BT.checkAttempts) {
    BT.checkAttempts.forEach((v, k) => { if (k && v > 0) attempts[k] = v; });
  }
  const payload = {
    v: 1,
    sid: BT.s.id,
    tid: BT.topicId,
    checkTotal: BT.checkTotal,
    masteredQids: Array.from(BT.masteredQids || []),
    attempts,
    queueQids,
    wrong: BT.wrong,
    checkFailed: BT.checkFailed,
    answeredCount: BT.answeredCount,
    correctCount: BT.correctCount,
    results: BT.results.slice(),
    updatedAt: Date.now(),
  };
  try { localStorage.setItem(checkProgressKey(BT.s.id, BT.topicId), JSON.stringify(payload)); } catch (e) {}
}
function clearCheckProgress(sid, tid){
  if (!sid || !tid) return;
  try { localStorage.removeItem(checkProgressKey(sid, tid)); } catch (e) {}
}

function stratifiedDraw(pool, n){
  if (!n || pool.length <= n) return shuffleArray(pool);
  const groups = new Map();
  for (const q of shuffleArray(pool)) { const g = q.group || q.qid; if (!groups.has(g)) groups.set(g, []); groups.get(g).push(q); }
  const lists = shuffleArray([...groups.values()]); const out = [];
  while (out.length < n && lists.some(l => l.length)) for (const l of lists) { if (l.length && out.length < n) out.push(l.shift()); }
  return shuffleArray(out);
}
function battleQuestions(s, topicId){
  const tMeta = topicId ? topicOf(s, topicId) : null;
  if (tMeta && stageTypeOf(tMeta) === 'boss'){
    const cpRaw = window.PBAConcept ? PBAConcept.getQuestions(s.id) : [];
    const fallbackRaw = (QUESTION_BANK[s.id] && QUESTION_BANK[s.id].length) ? QUESTION_BANK[s.id] : (s.questions || []);
    const mc = shuffleArray(cpRaw.length ? cpRaw : fallbackRaw).map(shuffleQuestionOptions);
    const calc = window.PBACalc ? shuffleArray(PBACalc.getQuestions(s.id)).map(q => Object.assign({}, q)) : [];
    const mixed = [];
    const maxLen = Math.max(mc.length, calc.length);
    for (let i = 0; i < maxLen; i++){
      if (i < mc.length) mixed.push(mc[i]);
      if (i < calc.length) mixed.push(calc[i]);
    }
    return mixed;
  }
  if (tMeta && stageTypeOf(tMeta) === 'calc' && window.PBACalc){
    const calcPool = PBACalc.getQuestions(s.id, topicId);
    return stratifiedDraw(calcPool, tMeta.draw || 4).map(q => Object.assign({}, q));
  }
  if (tMeta && stageTypeOf(tMeta) === 'concept' && tMeta.mode === 'check' && window.PBAConcept){
    const cpPool = PBAConcept.getQuestions(s.id, topicId);
    if (cpPool.length) return stratifiedDraw(cpPool, tMeta.draw || 4).map(shuffleQuestionOptions);
  }
  const cloud = QUESTION_BANK[s.id];
  const raw = (cloud && cloud.length) ? cloud : (s.questions || []);
  /* 雲端題若帶 topic 標記則按課題過濾;全無標記時視為通用池(過渡期) */
  const tagged = raw.filter(q => q.topic);
  let pool = raw;
  if (tagged.length && topicId){
    pool = raw.filter(q => q.topic === topicId);
    if (!pool.length) pool = raw; /* 該課題暫時無題:回退全池,避免卡死 */
  }
  const arr = shuffleArray(pool).map(shuffleQuestionOptions);
  /* 內建題無 qid:補後備 key,教師後台仍可聚合 */
  for (const q of arr){
    if (q && !q.qid) q.qid = _qidFallback(s.id, q.q && (q.q.en || q.q));
  }
  return arr;
}
/* 牌庫耗盡時重洗,實現無限出題 */
function ensureQuestion(){
  if (BT.q >= BT.questions.length){
    BT.questions = shuffleArray(BT.questions).map(q => (q && q.type === 'calc') ? Object.assign({}, q) : shuffleQuestionOptions(q));
    BT.q = 0;
  }
}

/* ============================== BATTLE ============================== */
const BT = {
  s:null, questions:[], skills:[], skillUsed:{}, twActive:false, snapshot:null, nextTimer:null,
  kcActive:false, mihActive:false, timeScale:1,
  enemyHP:0, enemyMax:0, playerHP:0, playerMax:0,
  q:0, combo:0, maxCombo:0, wrong:0, answered:false, results:[], over:false,
  qStart:0, twPauseUntil:0, twPauseDur:0, twCompensated:true, timerInterval:null, answeredCount:0, correctCount:0,
  topicId:null, topicType:'concept', isCheckMode:false, mastered:0, checkTotal:0,
  masteredQids:null, checkAttempts:null, checkFailed:0,
};
const isCalcBattle = () => BT.topicType === 'calc' || !!(BT.questions && BT.questions[BT.q] && BT.questions[BT.q].type === 'calc');
const questionTimeLimit = () => isCalcBattle() ? 60 : QUESTION_TIME;
const speedBonusLimit = () => isCalcBattle() ? 25 : SPEED_BONUS_TIME;
function calcAttackDamage(isSpeedBonus){
  const base = BT.topicType === 'boss' ? 20 : 10;
  let dmg = isSpeedBonus ? Math.round(base * 1.5) : base;
  if (BT.combo >= 3) dmg = Math.round(dmg * 1.6);
  else if (BT.combo >= 2) dmg = Math.round(dmg * 1.2);
  if (BT.kcActive) dmg = Math.round(dmg * 1.5);
  if (BT.mihActive) dmg = Math.round(dmg * 1.5);
  return dmg;
}
function recordCheckWrong(q){
  if (!BT.checkAttempts) BT.checkAttempts = new Map();
  const key = qKey(q);
  const tries = (BT.checkAttempts.get(key) || 0) + 1;
  BT.checkAttempts.set(key, tries);
  if (tries < 2){
    BT.questions.push(q.type === 'calc' ? Object.assign({}, q) : shuffleQuestionOptions(q));
    return true;
  }
  BT.checkFailed++;
  return false;
}
function advanceBattleQuestion(){
  clearTimeout(BT.nextTimer);
  if (BT.over) return;
  if (BT.isCheckMode){
    if (BT.mastered >= BT.checkTotal) return endBattle(true);
    if (BT.q + 1 >= BT.questions.length) return endBattle(false, 'check');
    BT.snapshot = null; BT.q++; renderQuestion(); return;
  }
  if (BT.enemyHP <= 0) return endBattle(true);
  if (BT.playerHP <= 0) return endBattle(false, 'hp');
  BT.snapshot = null; /* 進入下一題後 Bite the Dust 不可跨題回滾 */
  BT.q++;
  renderQuestion();
}
function zoneIdx(zid){ return PATH.indexOf(zid); }

function startBattle(sid, skills, topicId){
  const s = scientists.find(x => x.id === sid); if (!s) return;
  const tid = topicId || topicsOf(s)[0].id;
  const _btMeta = topicOf(s, tid);
  if (_btMeta && stageTypeOf(_btMeta) === 'boss' && !isBossUnlocked(s)) return;
  const qs = battleQuestions(s, tid); if (!qs.length) return;
  clearGifFX();
  BT.s = s; BT.questions = qs; BT.q = 0; BT.combo = 0; BT.maxCombo = 0; BT.wrong = 0;
  BT.results = []; BT.answered = false; BT.over = false;
  BT.answeredCount = 0; BT.correctCount = 0;
  BT.topicId = tid;
  BT.topicType = _btMeta ? stageTypeOf(_btMeta) : 'concept';
  BT.isCheckMode = !!(_btMeta && _btMeta.mode === 'check');
  BT.mastered = 0;
  BT.masteredQids = new Set();
  BT.checkTotal = qs.length;
  BT.checkAttempts = new Map();
  BT.checkFailed = 0;
  if (BT.isCheckMode){
    const saved = loadCheckProgress(s.id, tid);
    if (saved) {
      const byQid = new Map();
      for (const q of qs) byQid.set(qKey(q), q);
      const restoredQueue = [];
      let valid = true;
      for (const qid of saved.queueQids) {
        const base = byQid.get(qid);
        if (!base) { valid = false; break; }
        restoredQueue.push(base.type === 'calc' ? Object.assign({}, base) : shuffleQuestionOptions(base));
      }
      const restoredMastered = new Set((saved.masteredQids || []).filter(qid => byQid.has(qid)));
      if (valid && restoredQueue.length > 0 && restoredMastered.size < qs.length) {
        BT.questions = restoredQueue;
        BT.masteredQids = restoredMastered;
        BT.mastered = restoredMastered.size;
        BT.checkAttempts = new Map();
        const attObj = saved.attempts || {};
        for (const k of Object.keys(attObj)) {
          if (byQid.has(k) && Number(attObj[k]) > 0) BT.checkAttempts.set(k, Number(attObj[k]));
        }
        BT.checkFailed = Math.max(0, Number(saved.checkFailed) || 0);
        BT.wrong = Math.max(0, Number(saved.wrong) || 0);
        BT.answeredCount = Math.max(0, Number(saved.answeredCount) || 0);
        BT.correctCount = Math.max(0, Number(saved.correctCount) || 0);
        BT.results = Array.isArray(saved.results) ? saved.results.slice() : [];
      } else {
        clearCheckProgress(s.id, tid);
      }
    }
  }
  /* BOSS 固定 100 血；一般冒險敵方血量依課題數縮放:1 課題 120 / 2 課題 100 / 3 課題 80 */
  BT.enemyMax = BT.topicType === 'boss'
    ? 100
    : (({1:120, 2:100, 3:80})[Math.min(3, topicsOf(s).length)] || 120);
  BT.enemyHP = BT.enemyMax;
  BT.playerMax = playerMaxHP();
  BT.playerHP = BT.playerMax;
  BT.skills = BT.isCheckMode ? [] : (skills || []);
  /* 選擇畫面改用縮圖後,全螢幕技能特效用的原圖在開戰時靜默預載(v6.11) */
  BT.skills.forEach(id => { const sk = skillById(id); if (sk) preloadFull(sk.img); });
  BT.skillUsed = {};
  BT.twActive = false;
  BT.twPauseUntil = 0; BT.twPauseDur = 0; BT.twCompensated = true;
  BT.kcActive = false;
  BT.mihActive = false;
  BT.timeScale = 1;
  BT.snapshot = null;
  BT.nextTimer = null;
  clearSkillBadge();
  $('#bt-question').classList.remove('tw-protected','kc-active','mih-active');
  save.battles++; persist();

  const z = zoneOf(s.zone);
  const arena = $('#battle-arena');
  arena.style.setProperty('--bc', z.color + '55');
  arena.classList.toggle('check-mode', !!BT.isCheckMode);
  const retreatBtn = $('#btn-retreat');
  if (retreatBtn) retreatBtn.textContent = BT.isCheckMode ? '暫離 LEAVE' : '撤退 RETREAT';
  $('#bt-enemy-name').textContent = s.englishName + ' ' + s.chineseName;
  $('#bt-enemy-stand').textContent = '『'+s.standNameEn+'』 ' + s.standNameZh;
  $('#bt-enemy-stand').style.setProperty('--sc', z.color);
  const bTopic = topicOf(s, tid);
  if (bTopic){
    const btEl = $('#bt-topic');
    if (stageTypeOf(bTopic) === 'calc' && bTopic.formula){
      const lab = calcStageLabel(bTopic);
      btEl.innerHTML = 'TOPIC — ' + (lab.title.includes('=') ? '<span class="katex-formula">' + esc(lab.title) + '</span>' : esc(lab.title)) + (lab.formula ? ' · <span class="katex-formula">' + esc(lab.formula) + '</span>' : '');
    } else {
      btEl.innerHTML = 'TOPIC — ' + esc(bTopic.en || bTopic.zh);
    }
    renderFormulas(btEl);
  }
  $('#bt-enemy-img').src = battleArtFile(s); /* 戰鬥面板保留原圖(全高顯示) */
  /* 無字卡身份覆層:中文金名 + 領域色替身 + 公式 */
  $('#bt-id-zh').textContent = s.englishName + ' ' + s.chineseName;
  $('#bt-id-stand').textContent = '『'+s.standNameEn+'』 '+s.standNameZh;
  $('#bt-id-stand').style.setProperty('--sc', z.color);
  const bf = $('#bt-id-formula');
  if (bf){ delete bf.dataset.tex; bf.textContent = s.formula; }
  renderFormulas($('#bt-enemy-id'));
  hideOverlay('overlay-victory');
  hideOverlay('overlay-defeat');
  updateHPBars();
  showScreen('battle');
  playSound('open');
  renderSkillBar();
  renderQuestion();
  battleMenaceLoop();
}

let menaceTimer = null;
function battleMenaceLoop(){
  clearInterval(menaceTimer);
  if (reducedMotion) return;
  menaceTimer = setInterval(() => {
    if (currentScreen === 'battle' && !BT.over && Math.random() < .20) spawnMenace();
  }, 3500);
}

function updateHPBars(){
  const cm = $('#combo-meter');
  if (cm){
    if (BT.isCheckMode){
      cm.style.opacity = 0;
    } else {
      cm.style.opacity = BT.combo >= 2 ? 1 : 0;
      cm.classList.toggle('hot', BT.combo >= 3);
      $('#combo-num').textContent = BT.combo;
    }
  }
  if (BT.isCheckMode){
    const pct = BT.checkTotal ? clamp(BT.mastered / BT.checkTotal * 100, 0, 100) : 0;
    $('#bt-enemy-hp').style.width = pct + '%';
    $('#bt-enemy-hp-text').textContent = '已掌握 ' + BT.mastered + '/' + BT.checkTotal;
    $('#battle-arena').classList.remove('low-hp');
    return;
  }
  const ePct = clamp(BT.enemyHP/BT.enemyMax*100, 0, 100);
  const pPct = clamp(BT.playerHP/BT.playerMax*100, 0, 100);
  $('#bt-enemy-hp').style.width = ePct + '%';
  $('#bt-enemy-hp-text').textContent = Math.max(0,BT.enemyHP) + ' / ' + BT.enemyMax;
  const pf = $('#bt-player-hp');
  pf.style.width = pPct + '%';
  pf.className = 'hp-fill player' + (pPct <= 25 ? ' low' : pPct <= 55 ? ' mid' : '');
  $('#bt-player-hp-text').textContent = Math.max(0,BT.playerHP) + ' / ' + BT.playerMax;
  $('#bt-player-name').textContent = 'YOU · LV.' + save.level;
  /* 低血量警告 */
  $('#battle-arena').classList.toggle('low-hp', BT.playerHP > 0 && pPct <= 30);
}

/* ================= TIMER ================= */
const QUESTION_TIME = 30; /* 秒 */
const SPEED_BONUS_TIME = 10; /* 快答界線 */
let _clockTicksBuilt = false;
function buildClockTicks(){
  if (_clockTicksBuilt) return;
  const g = document.getElementById('clock-ticks');
  if (!g) return;
  let html = '';
  for (let i = 0; i < 12; i++){
    const major = i % 3 === 0;
    const a = i * 30 * Math.PI / 180;
    const r1 = major ? 40 : 42.2, r2 = 45;
    const x1 = 50 + r1 * Math.sin(a), y1 = 50 - r1 * Math.cos(a);
    const x2 = 50 + r2 * Math.sin(a), y2 = 50 - r2 * Math.cos(a);
    html += '<line x1="'+x1.toFixed(2)+'" y1="'+y1.toFixed(2)+'" x2="'+x2.toFixed(2)+'" y2="'+y2.toFixed(2)+
      '" stroke="'+(major ? 'rgba(201,168,76,.85)' : 'rgba(255,255,255,.28)')+
      '" stroke-width="'+(major ? 1.8 : 1)+'" stroke-linecap="round"/>';
  }
  g.innerHTML = html;
  _clockTicksBuilt = true;
}

function startTimer(){
  stopTimer();
  buildClockTicks();
  BT.qStart = Date.now();
  const arc = $('#timer-arc'), text = $('#timer-text'), hand = $('#clock-hand');
  if (!arc || !text) return;
  const CIRC = 2 * Math.PI * 38; /* r=38 → 238.76 */
  arc.setAttribute('class', 'timer-arc');
  arc.style.strokeDashoffset = 0;
  text.className = 'clock-num timer-num';
  const twPaused = () => BT.twPauseUntil > Date.now();
  const frame = () => {
    if (twPaused()){
      text.classList.add('tw-paused');
      const sec = Math.max(1, Math.ceil((BT.twPauseUntil - Date.now())/1000));
      text.textContent = sec + ' ⏸';
      BT.timerInterval = requestAnimationFrame(frame);
      return;
    }
    /* 暫停剛結束:把暫停时长補回 qStart,暫停不計入 elapsed */
    if (BT.twActive && !BT.twCompensated && BT.twPauseDur > 0){
      BT.qStart += BT.twPauseDur;
      BT.twCompensated = true;
    }
    text.classList.remove('tw-paused');
    const elapsed = (Date.now() - BT.qStart) / 1000 * BT.timeScale;
    const qLimit = questionTimeLimit();
    const remaining = Math.max(0, qLimit - elapsed);
    const frac = remaining / qLimit;
    arc.style.strokeDashoffset = CIRC * (1 - frac);
    /* reduced-motion:掃針改為每秒跳格,不做連續旋轉 */
    if (hand){
      const deg = reducedMotion
        ? Math.floor(elapsed) * (360 / qLimit)
        : (elapsed / qLimit) * 360;
      hand.setAttribute('transform', 'rotate(' + deg + ' 50 50)');
    }
    text.textContent = Math.ceil(remaining);
    if (remaining <= 10){ arc.setAttribute('class', 'timer-arc danger'); text.classList.add('danger'); text.classList.remove('warn'); }
    else if (remaining <= 15){ arc.setAttribute('class', 'timer-arc warn'); text.classList.add('warn'); text.classList.remove('danger'); }
    else { arc.setAttribute('class', 'timer-arc'); text.classList.remove('warn'); text.classList.remove('danger'); }
    if (remaining <= 0){ stopTimer(); onTimeout(); return; }
    BT.timerInterval = requestAnimationFrame(frame);
  };
  BT.timerInterval = requestAnimationFrame(frame);
}
function stopTimer(){
  if (BT.timerInterval) { cancelAnimationFrame(BT.timerInterval); BT.timerInterval = null; }
}
function elapsedTime(){
  /* 暫停期間作答:只計暫停前已流逝,不含暫停已過部分 */
  if (BT.twActive && BT.twPauseDur > 0 && BT.twPauseUntil > Date.now() && !BT.twCompensated){
    return Math.max(0, (BT.twPauseUntil - BT.twPauseDur - BT.qStart) / 1000 * BT.timeScale);
  }
  return (Date.now() - BT.qStart) / 1000 * BT.timeScale;
}

function onTimeout(){
  if (BT.answered || BT.over) return;
  BT.answered = true;
  const s = BT.s, q = BT.questions[BT.q];
  const opts = $$('#bt-options .quiz-option');
  opts.forEach(b => b.disabled = true);
  if (!BT.isCheckMode && q.type !== 'concept' && opts[q.answer]) opts[q.answer].classList.add('reveal-correct');
  BT.combo = 0;
  BT.results[BT.answeredCount] = false;
  BT.answeredCount++;
  const _attNum = BT.isCheckMode ? (((BT.checkAttempts && BT.checkAttempts.get(qKey(q))) || 0) + 1) : 1;
  const _mode = BT.isCheckMode ? 'check' : (BT.topicType === 'boss' ? 'boss' : 'adv');
  if (window.SupabaseAPI && SupabaseAPI.recordAttempt){
    try { SupabaseAPI.recordAttempt(s.id, q.qid || '', false, questionTimeLimit(), { mode: _mode, attempt: _attNum }); } catch (e) {}
  }
  if (BT.isCheckMode){
    BT.wrong++;
    save.totalWrong++;
    recordCheckWrong(q);
    saveCheckProgress();
    $('#bt-verdict').textContent = 'TIME UP';
    hurtFX(0, { label: null });
    const failKey = BT.wrong >= 2 ? 'fail2' : 'fail1';
    playSfx(failKey, .4);
  } else {
    BT.playerHP = Math.max(0, BT.playerHP - 15);
    $('#bt-verdict').textContent = 'TIME UP — 時間到! 扣 15 HP';
    playSfx('single_ora', .4);
    flashScreen('#e74c3c');
  }
  $('#bt-verdict').classList.add('bad');
  updateHPBars();
  BT.kcActive = false;
  BT.twPauseUntil = 0; BT.twPauseDur = 0; BT.twCompensated = true;
  $('#bt-question').classList.remove('tw-protected','kc-active');
  if (!BT.mihActive) clearSkillBadge();
  persist();
  clearTimeout(BT.nextTimer);
  if (q.type === 'calc' && window.PBACalc){
    PBACalc.showFeedback({ ok: false, timeout: true }, q);
  }
  BT.nextTimer = setTimeout(advanceBattleQuestion, 2000);
}

function renderQuestion(){
  ensureQuestion();
  /* 清除上一題按鈕的殘留 focus/hover,避免觸控裝置誤以為仍在該位置 */
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  const s = BT.s, q = BT.questions[BT.q];
  /* 動態進度:顯示已作答結果(綠=對,紅=錯)+ 當前題 */
  const prog = BT.isCheckMode
    ? Array.from({ length: BT.checkTotal }, (_, idx) => {
        const cls = idx < BT.mastered ? 'done'
          : idx < BT.mastered + BT.checkFailed ? 'wrong'
          : idx === BT.mastered + BT.checkFailed ? 'current' : '';
        const lbl = idx < BT.mastered ? '已掌握'
          : idx < BT.mastered + BT.checkFailed ? '待重做'
          : idx === BT.mastered + BT.checkFailed ? '作答中' : '未作答';
        return '<div class="dot ' + cls + '" role="img" aria-label="第 ' + (idx + 1) + ' 題：' + lbl + '"></div>';
      }).join('')
    : (BT.results.map((r, idx) => '<div class="dot '+(r ? 'done' : 'wrong')+'" role="img" aria-label="第 '+(idx+1)+' 題：'+(r ? '答對' : '答錯')+'"></div>').join('') +
      '<div class="dot current" role="img" aria-label="第 '+(BT.results.length+1)+' 題：作答中"></div>');
  $('#bt-progress').innerHTML = prog;
  const roundEl = $('#bt-round');
  if (roundEl){
    if (BT.isCheckMode){
      roundEl.textContent = '';
      roundEl.style.display = 'none';
    } else {
      roundEl.style.display = '';
      roundEl.textContent = 'QUESTION ' + (BT.answeredCount + 1);
    }
  }
  const varPill = (BT.isCheckMode && q.vLabel) ? '<div class="calc-var-pill">' + esc(q.vLabel) + '</div>' : '';
  $('#bt-question').innerHTML = varPill + (q.title ? '<div class="q-topic">'+esc(q.title)+'</div>' : '') + richPhysicsHtml(q.q.en);
  if (q.type === 'calc' && window.PBACalc){
    $('#bt-verdict').textContent = '';
    $('#bt-verdict').className = 'quiz-verdict';
    renderRichPhysics($('#bt-question'));
    if (typeof renderMathInElement === 'function'){
      renderMathInElement($('#bt-question'), { delimiters:[
        {left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},
        {left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true},
      ], throwOnError:false });
    }
    BT.answered = false;
    if (BT.isCheckMode) saveCheckProgress();
    PBACalc.mount($('#bt-options'), q, { onSubmit: res => submitCalcAnswer(res) });
    startTimer();
    return;
  }
  $('#bt-options').innerHTML = q.options.map((o,i) =>
    '<button class="quiz-option" data-i="'+i+'"><span class="opt-key">'+(i+1)+'</span>'+
    richPhysicsHtml(o.en)+'</button>').join('');
  $('#bt-verdict').textContent = '';
  $('#bt-verdict').className = 'quiz-verdict';
  renderRichPhysics($('#bt-question')); renderRichPhysics($('#bt-options'));
  if (typeof renderMathInElement === 'function'){
    const rOpts = { delimiters:[
      {left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},
      {left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true},
    ], throwOnError:false };
    renderMathInElement($('#bt-question'), rOpts);
    renderMathInElement($('#bt-options'), rOpts);
  }
  BT.answered = false;
  if (BT.isCheckMode) saveCheckProgress();
  startTimer();
  $$('#bt-options .quiz-option').forEach(btn => {
    btn.onclick = () => answer(+btn.dataset.i);
    btn.onmouseenter = () => playSound('hover');
  });
}

function submitCalcAnswer(res){
  if (BT.answered || BT.over) return;
  if (res && res.invalid){
    const prev = $('#calc-preview');
    if (prev){
      prev.textContent = res.error || 'Check your value and unit';
      prev.classList.add('err');
    } else {
      const v = $('#bt-verdict');
      if (v){ v.textContent = res.error || 'Check your value and unit'; v.className = 'quiz-verdict bad'; }
    }
    return;
  }
  BT.answered = true;
  stopTimer();
  BT.snapshot = { q: BT.q, playerHP: BT.playerHP, enemyHP: BT.enemyHP,
                  combo: BT.combo, maxCombo: BT.maxCombo, wrong: BT.wrong,
                  results: BT.results.slice(),
                  totalCorrect: save.totalCorrect, totalWrong: save.totalWrong,
                  answeredCount: BT.answeredCount, correctCount: BT.correctCount };
  const s = BT.s, q = BT.questions[BT.q];
  const correct = !!(res && res.ok);
  const elapsed = elapsedTime();
  const _attNum = BT.isCheckMode ? (((BT.checkAttempts && BT.checkAttempts.get(qKey(q))) || 0) + 1) : 1;
  const _mode = BT.isCheckMode ? 'check' : (BT.topicType === 'boss' ? 'boss' : 'adv');
  if (window.SupabaseAPI && SupabaseAPI.recordAttempt){
    try { SupabaseAPI.recordAttempt(s.id, q.qid || '', correct, elapsed, { mode: _mode, attempt: _attNum }); } catch (e) {}
  }
  BT.twActive = false; BT.twPauseUntil = 0; BT.twPauseDur = 0; BT.twCompensated = true;
  BT.results[BT.answeredCount] = correct;
  BT.answeredCount++;
  let lastSfxKey = 'hit1';
  if (correct){
    BT.correctCount++; BT.combo++; BT.maxCombo = Math.max(BT.maxCombo, BT.combo);
    save.totalCorrect++;
    const isSpeedBonus = !BT.isCheckMode && (elapsed < speedBonusLimit());
    const dmg = calcAttackDamage(isSpeedBonus);
    if (BT.isCheckMode){
      if (!BT.masteredQids) BT.masteredQids = new Set();
      BT.masteredQids.add(qKey(q));
      BT.mastered = BT.masteredQids.size;
      saveCheckProgress();
      $('#bt-verdict').textContent = '';
    } else {
      BT.enemyHP = Math.max(0, BT.enemyHP - dmg);
      $('#bt-verdict').textContent = isSpeedBonus ? 'SPEED BONUS! オラオラオラ!' : 'CALCULATION HIT! オラオラ!';
    }
    $('#bt-verdict').classList.add('good');
    attackFX(dmg, { speedBonus: isSpeedBonus }); flashScreen(isSpeedBonus ? '#ffd700' : '#2ecc40');
    const hitIdx = ((BT.combo - 1) % 3) + 1;
    lastSfxKey = 'hit' + hitIdx; playSfx(lastSfxKey, .38 + hitIdx * .05);
  } else {
    BT.combo = 0; BT.wrong++; save.totalWrong++;
    if (BT.isCheckMode){
      recordCheckWrong(q);
      saveCheckProgress();
      $('#bt-verdict').textContent = '';
      hurtFX(0, { label: null });
    } else {
      let dmg = BT.wrong >= 2 ? Math.round(20 * 1.2) : 20;
      if (BT.mihActive) dmg = Math.round(dmg * 1.5);
      BT.playerHP = Math.max(0, BT.playerHP - dmg);
      $('#bt-verdict').textContent = 'CALCULATION MISS — 無駄無駄!' +
        (BT.skills.includes('btd') && !BT.skillUsed.btd ? ' ✋ 敗者食塵可倒流時間!' : '');
      hurtFX(dmg);
    }
    $('#bt-verdict').classList.add('bad');
    lastSfxKey = BT.wrong >= 2 ? 'fail2' : 'fail1'; playSfx(lastSfxKey, .4);
  }
  persist(); updateHPBars();
  BT.kcActive = false; $('#bt-question').classList.remove('tw-protected','kc-active');
  if (!BT.mihActive) clearSkillBadge();
  if (window.PBACalc) PBACalc.showFeedback(res || { ok: correct }, q);
  clearTimeout(BT.nextTimer);
  let nextDelay = correct ? 1500 : 1650;
  if (!correct && !BT.isCheckMode && BT.skills.includes('btd') && !BT.skillUsed.btd) nextDelay = Math.max(nextDelay, 3500);
  nextDelay = Math.max(nextDelay, Math.min(sfxMs(lastSfxKey), 2000));
  BT.nextTimer = setTimeout(advanceBattleQuestion, nextDelay);
}

function answer(i){
  if (BT.answered || BT.over) return;
  BT.answered = true;
  stopTimer();
  /* 快照 — Bite the Dust 時間倒流用 */
  BT.snapshot = { q: BT.q, playerHP: BT.playerHP, enemyHP: BT.enemyHP,
                  combo: BT.combo, maxCombo: BT.maxCombo, wrong: BT.wrong,
                  results: BT.results.slice(),
                  totalCorrect: save.totalCorrect, totalWrong: save.totalWrong,
                  answeredCount: BT.answeredCount, correctCount: BT.correctCount };
  const s = BT.s, q = BT.questions[BT.q];
  let correct = i === q.answer;
  const elapsed = elapsedTime();
  const _attNum = BT.isCheckMode ? (((BT.checkAttempts && BT.checkAttempts.get(qKey(q))) || 0) + 1) : 1;
  const _mode = BT.isCheckMode ? 'check' : (BT.topicType === 'boss' ? 'boss' : 'adv');
  /* 教師後台逐題記錄(fire-and-forget,失敗不擋遊戲) */
  if (window.SupabaseAPI && SupabaseAPI.recordAttempt){
    try { SupabaseAPI.recordAttempt(s.id, q.qid || '', correct, elapsed, { mode: _mode, attempt: _attNum }); } catch (e) {}
  }
  /* The World — 解除計時停止,下一題計時不受影響 */
  BT.twActive = false;
  BT.twPauseUntil = 0; BT.twPauseDur = 0; BT.twCompensated = true;
  BT.results[BT.answeredCount] = correct;
  BT.answeredCount++;
  if (correct) BT.correctCount++;
  const opts = $$('#bt-options .quiz-option');
  opts.forEach(b => b.disabled = true);
  let lastSfxKey = 'hit1';

  if (correct){
    opts[i].classList.add('correct');
    BT.combo++; BT.maxCombo = Math.max(BT.maxCombo, BT.combo);
    save.totalCorrect++;
    /* 傷害公式: 冒險基攻 10 (BOSS 基攻 20), 快答 ×1.5, 連擊 ×1.2, 三連擊 ×1.6 */
    const isSpeedBonus = !BT.isCheckMode && (elapsed < SPEED_BONUS_TIME);
    const dmg = calcAttackDamage(isSpeedBonus);
    if (BT.isCheckMode){
      if (!BT.masteredQids) BT.masteredQids = new Set();
      BT.masteredQids.add(qKey(q));
      BT.mastered = BT.masteredQids.size;
      saveCheckProgress();
      $('#bt-verdict').textContent = '';
    } else {
      BT.enemyHP = Math.max(0, BT.enemyHP - dmg);
      $('#bt-verdict').textContent =
        BT.kcActive ? 'KING CRIMSON — 時間刪除,重擊命中! オラオラオラ!' :
        BT.mihActive ? 'MADE IN HEAVEN — 時間加速! 攻擊加強!!' :
        isSpeedBonus ? 'SPEED BONUS! オラオラオラ!' : 'STAND STRIKE HITS! オラオラ!';
    }
    $('#bt-verdict').classList.add('good');
    attackFX(dmg, { speedBonus: isSpeedBonus });
    flashScreen(isSpeedBonus ? '#ffd700' : '#2ecc40');  /* 快答金光, 正常綠光 */
    /* 連擊音效循環: hit1 → hit2 → hit3 → hit1 … */
    const hitIdx = ((BT.combo - 1) % 3) + 1;
    lastSfxKey = 'hit' + hitIdx;
    playSfx(lastSfxKey, .38 + hitIdx * .05);
  } else {
    opts[i].classList.add('wrong');
    if (!BT.isCheckMode && q.type !== 'concept' && opts[q.answer]) opts[q.answer].classList.add('reveal-correct');
    BT.combo = 0; BT.wrong++;
    save.totalWrong++;
    if (BT.isCheckMode){
      recordCheckWrong(q);
      saveCheckProgress();
      $('#bt-verdict').textContent = '';
      hurtFX(0, { label: null });
    } else {
      /* 答錯扣 20, 連錯 ×1.2, Made in Heaven 強力反擊 */
      let dmg = 20;
      if (BT.wrong >= 2) dmg = Math.round(20 * 1.2);
      if (BT.mihActive) dmg = Math.round(dmg * 1.5);
      BT.playerHP = Math.max(0, BT.playerHP - dmg);
      $('#bt-verdict').textContent = BT.mihActive
        ? 'MADE IN HEAVEN — 時間加速,敵方強力反擊!!'
        : 'ATTACK DEFLECTED — 無駄無駄!' +
          (BT.skills.includes('btd') && !BT.skillUsed.btd ? ' ✋ 敗者食塵可倒流時間!' : '');
      hurtFX(dmg);
    }
    $('#bt-verdict').classList.add('bad');
    lastSfxKey = BT.wrong >= 2 ? 'fail2' : 'fail1';
    playSfx(lastSfxKey, .4);
  }
  persist();
  updateHPBars();
  /* 重置本題技能狀態,供下一題乾淨開始(Made in Heaven 持續至關卡結束) */
  BT.kcActive = false;
  $('#bt-question').classList.remove('tw-protected','kc-active');
  if (!BT.mihActive) clearSkillBadge();

  clearTimeout(BT.nextTimer);
  let nextDelay = correct ? 1250 : 1650;
  if (!correct && !BT.isCheckMode && BT.skills.includes('btd') && !BT.skillUsed.btd) nextDelay = Math.max(nextDelay, 3500);
  nextDelay = Math.max(nextDelay, Math.min(sfxMs(lastSfxKey), 2000));
  BT.nextTimer = setTimeout(advanceBattleQuestion, nextDelay);
}

function fxAnchorRect(preferredEl){
  const candidates = [preferredEl, $('#bt-question'), $('#battle-console'), $('#battle-arena')];
  for (const el of candidates){
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 10 && r.height > 10) return r;
  }
  const w = window.innerWidth || 390, h = window.innerHeight || 700;
  return { left: w * 0.25, top: h * 0.45, width: w * 0.5, height: 80, right: w * 0.75, bottom: h * 0.45 + 80 };
}

function attackFX(dmg, opts){
  opts = opts || {};
  const img = $('#bt-enemy-img');
  img.classList.remove('hit','shiver'); void img.offsetWidth;
  img.classList.add('hit','shiver');
  flashScreen(zoneOf(BT.s.zone).color);
  const rect = fxAnchorRect(img);
  /* 攻擊 GIF 按音效對應:hit2 → yes yes,hit3+ → ora ora(單發 ora 無 GIF) */
  const hitGif = BT.combo >= 3 ? SFX_GIF.hit3 : (BT.combo === 2 ? SFX_GIF.hit2 : null);
  if (hitGif) gifFX(hitGif, window.innerWidth > 860 ? 'right' : (Math.random() < 0.5 ? 'left' : 'right'));
  if (!reducedMotion){
    const words = ['オラ!','オラオラ!','オラッ!']; 
    for (let k=0;k<3;k++){
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'ora-burst';
        el.textContent = words[k % words.length];
        el.style.left = (rect.left + rect.width*(0.1+Math.random()*0.8)) + 'px';
        el.style.top  = (rect.top + rect.height*(0.1+Math.random()*0.7)) + 'px';
        el.style.fontSize = (1.8+Math.random()*1.6)+'rem';
        el.style.setProperty('--rot', (Math.random()*30-15)+'deg');
        $('#fx-layer').appendChild(el);
        setTimeout(() => el.remove(), 2000);
      }, k*90);
    }
    if (opts.speedBonus){
      for (let k = 0; k < 6; k++)
        setTimeout(() => spawnMenace(Math.random()*60+20, Math.random()*40+20, 2.2), k*80);
    }
  }
  const bar = fxAnchorRect($('.enemy-hp-bar'));
  const hitKey = BT.combo >= 3 ? 'hit3' : (BT.combo === 2 ? 'hit2' : 'hit1');
  const label = 'label' in opts ? opts.label : (BT.isCheckMode ? '' : ('-' + dmg));
  if (label){
    const x = BT.isCheckMode
      ? Math.min(bar.left + bar.width * 0.5, Math.max(16, (window.innerWidth || 390) - 150))
      : Math.min(bar.right + 12, Math.max(16, (window.innerWidth || 390) - 90));
    dmgNumber(x, bar.top + bar.height/2 - 10, label, false, sfxMs(hitKey));
  }
}
function hurtFX(dmg, opts){
  opts = opts || {};
  if (!reducedMotion){
    document.body.classList.remove('shake'); void document.body.offsetWidth;
    document.body.classList.add('shake');
  }
  flashScreen('#e74c3c');
  /* 答錯 GIF 按音效對應:fail1 → muda muda,fail2+ → no no */
  gifFX(BT.wrong >= 2 ? SFX_GIF.fail2 : SFX_GIF.fail1, window.innerWidth > 860 ? 'right' : (Math.random() < 0.5 ? 'left' : 'right'));
  const anchor = fxAnchorRect(BT.isCheckMode ? $('#bt-question') : $('.player-hud'));
  const burstTop = BT.isCheckMode ? Math.max(56, anchor.top + anchor.height * 0.25) : (anchor.top - 60);
  if (!reducedMotion){
    const el = document.createElement('div');
    el.className = 'ora-burst muda';
    el.textContent = '無駄ッ!';
    el.style.left = (anchor.left + anchor.width*(0.3+Math.random()*0.4)) + 'px';
    el.style.top = burstTop + 'px';
    el.style.fontSize = (1.8+Math.random()*1.2)+'rem';
    el.style.setProperty('--rot', (Math.random()*24-12)+'deg');
    $('#fx-layer').appendChild(el);
    setTimeout(() => el.remove(), 2000);
  }
  const failKey = BT.wrong >= 2 ? 'fail2' : 'fail1';
  const label = 'label' in opts ? opts.label : ('-' + dmg);
  const numLeft = Math.min(anchor.left + anchor.width / 2, Math.max(16, (window.innerWidth || 390) - 180));
  const numTop = BT.isCheckMode ? Math.max(48, anchor.top + anchor.height * 0.15) : (anchor.top - 10);
  if (label) dmgNumber(numLeft, numTop, label, true, sfxMs(failKey));
}
function dmgNumber(x, y, text, player, dur){
  const el = document.createElement('div');
  el.className = 'dmg-num' + (player ? ' player-dmg' : '');
  el.textContent = text;
  el.style.left = x+'px'; el.style.top = y+'px';
  el.style.fontSize = (1.6+Math.random()*.6)+'rem';
  $('#fx-layer').appendChild(el);
  setTimeout(() => el.remove(), Math.max(2500, dur || 0));
}
function raceFxRect(){
  /* v7.22.1: VFX fire after the card closes, so prefer the 3D stage. While the
     console is still briefly open (option blink), hang bursts on the card. */
  const shell = $('#race-console');
  if (shell && shell.classList.contains('open')) {
    const card = shell.querySelector('.race-qwrap');
    if (card) {
      const box = card.getBoundingClientRect();
      if (box.width > 40 && box.height > 40) return box;
    }
    const shellBox = shell.getBoundingClientRect();
    if (shellBox.width > 40 && shellBox.height > 40) return shellBox;
  }
  const el = $('#race-stage3d');
  if (el) {
    const stageBox = el.getBoundingClientRect();
    if (stageBox.width > 40 && stageBox.height > 40) return stageBox;
  }
  return { left: 0, top: 72, width: window.innerWidth, height: Math.max(220, window.innerHeight - 120), right: window.innerWidth, bottom: Math.max(292, window.innerHeight - 48) };
}
function runAttackFX(km){
  /* 答對 GIF 按音效對應(與冒險模式相同):連打 2 → yes yes,連打 3+ → ora ora */
  const hitGif = RUN_STATE.combo >= 3 ? SFX_GIF.hit3 : (RUN_STATE.combo === 2 ? SFX_GIF.hit2 : null);
  /* 特效掛在打開的題目框上 */
  const track = raceFxRect();
  if (hitGif) gifFX(hitGif, window.innerWidth > 860 ? 'right' : (Math.random() < 0.5 ? 'left' : 'right'), track);
  if (!reducedMotion){
    const rect = track;
    const words = km >= 18 ? ['オラ!','オラオラ!','オラッ!'] : ['オラ!','オラ!'];
    for (let k=0;k<3;k++){
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'ora-burst';
        el.textContent = words[k % words.length];
        el.style.left = (rect.left + rect.width*(0.2+Math.random()*0.5)) + 'px';
        el.style.top  = (rect.top + rect.height*(0.1+Math.random()*0.5)) + 'px';
        el.style.fontSize = (1.6+Math.random()*1.4)+'rem';
        el.style.setProperty('--rot', (Math.random()*28-14)+'deg');
        $('#fx-layer').appendChild(el);
        setTimeout(() => el.remove(), 2000);
      }, k*90);
    }
  }
  const hitKey = RUN_STATE.combo >= 3 ? 'hit3' : (RUN_STATE.combo === 2 ? 'hit2' : 'hit1');
  dmgNumber(track.left + track.width/2, track.bottom - 34, '+' + km + ' KM', false, sfxMs(hitKey));
}
function runHurtFX(prevCombo){
  document.body.classList.remove('shake'); void document.body.offsetWidth;
  document.body.classList.add('shake');
  /* 答錯 GIF 按音效對應(與冒險模式相同):連錯 2+ → no no,否則 muda muda */
  const track = raceFxRect();
  gifFX(RUN_STATE.wrong >= 2 ? SFX_GIF.fail2 : SFX_GIF.fail1, window.innerWidth > 860 ? 'right' : (Math.random() < 0.5 ? 'left' : 'right'), track);
  const rect = track;
  if (!reducedMotion){
    const el = document.createElement('div');
    el.className = 'ora-burst muda';
    el.textContent = prevCombo >= 4 ? '無駄無駄!' : '無駄ッ!';
    el.style.left = (rect.left + rect.width*(0.3+Math.random()*0.4)) + 'px';
    el.style.top  = (rect.top + rect.height*(0.15+Math.random()*0.35)) + 'px';
    el.style.fontSize = (1.8+Math.random()*1.2)+'rem';
    el.style.setProperty('--rot', (Math.random()*20-10)+'deg');
    $('#fx-layer').appendChild(el);
    setTimeout(() => el.remove(), 2000);
  }
  const failKey = prevCombo >= 4 ? 'fail3' : 'fail1';
}
function flashScreen(color, weak){
  const f = document.createElement('div');
  f.className = 'screen-flash';
  f.style.background = 'radial-gradient(circle at 50% 45%, '+color+(weak ? '22' : '55')+' 0%, '+color+'00 70%)';
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1400);
}

/* v7.0.6: tiny synthesized "thud" for obstacle/rider contact (no mp3 asset). */
let thudCtx = null;
let thudAt = 0;
function playThud(volume){
  try{
    const stamp = performance.now();
    if (stamp - thudAt < 140) return;
    thudAt = stamp;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!thudCtx) thudCtx = new AC();
    if (thudCtx.state === 'suspended') thudCtx.resume();
    const t = thudCtx.currentTime;
    const osc = thudCtx.createOscillator();
    const gain = thudCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, t);
    osc.frequency.exponentialRampToValueAtTime(62, t + 0.09);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume || 0.12, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    osc.connect(gain).connect(thudCtx.destination);
    osc.start(t);
    osc.stop(t + 0.16);
  }catch(e){ /* audio is optional */ }
}

/* ----- battle end ----- */
function endBattle(win, reason){
  BT.over = true;
  stopTimer();
  clearInterval(menaceTimer);
  const s = BT.s;
  if (BT.isCheckMode) clearCheckProgress(s.id, BT.topicId);
  if (win) bumpStudyStreak();
  if (!BT.isCheckMode) save.bestCombo = Math.max(save.bestCombo, BT.maxCombo);
  persist({ immediate: true });

  if (!win){
    playSfx('lose', .4);
    const defeatOv = $('#overlay-defeat');
    const dp = $('#overlay-defeat .defeat-panel');
    if (BT.isCheckMode || reason === 'check'){
      if (defeatOv) defeatOv.classList.add('check-result');
      const oldGif = dp && dp.querySelector('.defeat-gif');
      if (oldGif) oldGif.style.display = 'none';
      $('#defeat-title').innerHTML = 'NOT YET MASTERED<span>未完成此關，再試一次</span>';
      $('#defeat-hint').textContent = '尚有 ' + (BT.checkTotal - BT.mastered) + ' 題未掌握（已掌握 ' + BT.mastered + '/' + BT.checkTotal + '）';
      $('#btn-retry').textContent = '再試一次 RETRY';
      $('#btn-defeat-back').textContent = mapReturnZone ? '返回地圖' : '返回選擇';
    } else {
      if (defeatOv) defeatOv.classList.remove('check-result');
      const oldGif = dp && dp.querySelector('.defeat-gif');
      if (oldGif) oldGif.style.display = '';
      else if (dp && !reducedMotion){
        const dg = document.createElement('img');
        dg.className = 'defeat-gif';
        dg.src = 'img/gif/jojo-oh-no.gif';
        dg.alt = '';
        dg.onerror = () => dg.remove();
        dp.insertBefore(dg, dp.firstChild);
      }
      $('#defeat-title').innerHTML = 'YOU DIED<span>戰敗…</span>';
      $('#defeat-hint').textContent = '你的 HP 已歸零… 提升等級或研讀筆記後再捲土重來！';
      $('#btn-retry').textContent = '再次挑戰 RETRY';
      $('#btn-defeat-back').textContent = '返回領域 ZONE';
    }
    openOverlay('overlay-defeat', '#btn-retry');
    return;
  }

  /* victory */
  save.wins++;
  /* 檢核模式純按首次答對掌握度評級,不計速度;BOSS／冒險維持原評級 */
  const rank = BT.wrong === 0 ? 'S' : BT.wrong === 1 ? 'A' : BT.wrong === 2 ? 'B' : 'C';
  const topics = topicsOf(s);
  const tid = BT.topicId || topics[0].id;
  const wasCleared = isDefeated(s.id);
  const wasZoneCleared = zoneCleared(s.zone);
  const prevMainDone = mainDefeatedCount();
  const prev = save.defeated[s.id];
  const bossWasUnlocked = isBossUnlocked(s, prev);
  /* 課題分拆存檔:每課題獨立結果,保留既有 cleared 標記不倒退 */
  const legacyPrev = !!(prev && !prev.topics); /* 舊存檔格式 */
  const entry = (prev && prev.topics)
    ? { topics: Object.assign({}, prev.topics), cleared: !!prev.cleared }
    : { topics: {}, cleared: legacyPrev };
  if (legacyPrev){
    const bossT0 = topics.find(t => stageTypeOf(t) === 'boss');
    if (bossT0) entry.topics[bossT0.id] = {
      rank: prev.rank, wrong: prev.wrong, maxCombo: prev.maxCombo,
      score: prev.score, total: prev.total,
    };
  }
  const prevTopic = entry.topics[tid];
  const keepPrevRank = prevTopic && (RANK_ORDER[prevTopic.rank] || 0) > (RANK_ORDER[rank] || 0);
  entry.topics[tid] = {
    rank: prevTopic ? betterRank(prevTopic.rank, rank) : rank,
    wrong: keepPrevRank ? prevTopic.wrong : BT.wrong,
    maxCombo: keepPrevRank ? prevTopic.maxCombo : (BT.isCheckMode ? 0 : BT.maxCombo),
    score: keepPrevRank ? prevTopic.score : BT.correctCount,
    total: keepPrevRank ? prevTopic.total : BT.answeredCount,
  };
  entry.cleared = !!entry.cleared || (topics.length > 0 && topics.every(t => !!entry.topics[t.id]));
  save.defeated[s.id] = entry;
  const firstClear = entry.cleared && !wasCleared;
  const doneN = topics.filter(t => entry.topics[t.id]).length;
  const bossTopic = topics.find(t => stageTypeOf(t) === 'boss');
  const bossNowUnlocked = bossTopic ? isBossUnlocked(s, entry) : false;
  const justUnlockedBoss = !!(bossTopic && !bossWasUnlocked && bossNowUnlocked);
  if (rank === 'S') unlockAchv('first_s');
  /* XP:檢核模式不計連擊與速度加成;BOSS／冒險保留連擊加成 */
  const nTopics = Math.max(1, topics.length);
  const xpFull = BT.isCheckMode
    ? (40 + ({S:40,A:25,B:15,C:5}[rank]) + (firstClear ? 30 : 0))
    : (40 + BT.maxCombo*10 + ({S:40,A:25,B:15,C:5}[rank]) + (firstClear ? 30 : 0));
  const xpGain = Math.ceil(xpFull / nTopics);
  const ups = gainXP(xpGain);
  if (ups.length) playSound('levelup');
  checkMilestones();
  persist({ immediate: true });

  /* supabase record */
  try{
    if (window.SupabaseAPI && SupabaseAPI.isConfigured && window.SupabaseAuth && SupabaseAuth.user){
      SupabaseAPI.recordQuizResult(s.id, s.zone, BT.correctCount, BT.answeredCount,
        rank, BT.isCheckMode ? 0 : BT.maxCombo, save.level);
    }
  }catch(e){}

  playSfx('win', .48);
  flashScreen('#ffd700');
  const victoryOv = $('#overlay-victory');
  if (victoryOv) victoryOv.classList.toggle('check-result', !!BT.isCheckMode);
  $('#ko-text').textContent = BT.isCheckMode ? 'COMPLETE' : 'K.O.';
  $('#victory-rank').textContent = rank;
  $('#victory-rank').className = 'rank-stamp rank-'+rank;
  $('#victory-dots').innerHTML = BT.results.map((r, idx) => '<div class="dot '+(r?'done':'wrong')+'" role="img" aria-label="第 '+(idx+1)+' 題：'+(r?'答對':'答錯')+'"></div>').join('');
  const need = xpNeed(save.level);
  $('#victory-xp-num').textContent = '+'+xpGain+' EXP';
  $('#victory-xp-fill').style.width = '0%';
  const notices = [];
  const tName = (function(){ const t = topicOf(s, tid); if (!t) return '';
    const nm = (stageTypeOf(t) === 'calc' && t.formula) ? calcStageLabel(t).title : (t.en || t.zh || '');
    return nm.includes('=') ? '<span class="katex-formula">' + esc(nm) + '</span>' : esc(nm); })();
  if (BT.isCheckMode){
    notices.push('<div class="notice">完成此關 — ' + tName + '（' + doneN + '/' + topics.length + '）</div>');
    if (justUnlockedBoss){
      notices.push('<div class="notice lv">BOSS 已開啟 — 可挑戰 ' + esc(s.englishName) + ' ' + esc(s.chineseName) + ' 綜合替身對決！</div>');
    }
    $('#victory-title').innerHTML = 'CHECKPOINT COMPLETE<span>完成此關 — ' + tName + '（' + doneN + '/' + topics.length + '）</span>';
  } else {
    if (firstClear) notices.push('<div class="notice">新圖鑑解鎖 NEW DEX ENTRY — '+esc(s.englishName)+' · 全部課題征服！</div>');
    else notices.push('<div class="notice">課題擊破 TOPIC CLEARED — '+tName+'（'+doneN+'/'+topics.length+'）</div>');
    $('#victory-title').innerHTML = firstClear
      ? 'STAND USER DEFEATED<span>替身使者 · 擊破</span>'
      : 'TOPIC CLEARED<span>課題擊破 — '+tName+'（'+doneN+'/'+topics.length+'）</span>';
  }
  ups.forEach(lv => notices.push('<div class="notice lv">LEVEL UP! → LV.'+lv+(BT.isCheckMode ? '' : (' · 最大 HP 提升至 '+playerMaxHP()))+'</div>'));
  const justClearedZone = !wasZoneCleared && zoneCleared(s.zone);
  const nzi = PATH.indexOf(s.zone);
  if (justClearedZone && nzi+1 < PATH.length) notices.push('<div class="notice">新領域解鎖 DOMAIN UNLOCKED — '+esc(zoneOf(PATH[nzi+1]).en)+' '+zoneOf(PATH[nzi+1]).zh+'</div>');
  if (prevMainDone < mainScientists().length && mainDefeatedCount() === mainScientists().length) notices.push('<div class="notice lv">你已征服七大核心領域 — 物理帝王誕生！</div>');
  if (window.SupabaseAuth && SupabaseAuth.isConfigured){
    if (SupabaseAuth.user){
      const isOffline = (typeof navigator !== 'undefined' && navigator.onLine === false);
      notices.push(isOffline
        ? '<div class="notice">離線中 — 成績已暫存本機，連網後自動同步</div>'
        : '<div class="notice">成績已準備上傳 · 雲端同步中</div>');
    } else notices.push('<div class="notice">未登入 — 登入以保存戰績並參與排行榜</div>');
  }
  $('#victory-notices').innerHTML = notices.join('');
  renderFormulas($('#overlay-victory'));

  /* rematch button */
  const rematchBtn = $('#btn-victory-rematch');
  rematchBtn.textContent = BT.isCheckMode ? '再練一次' : '再戰 REMATCH';
  rematchBtn.onclick = () => { hideOverlay('overlay-victory'); startBattle(s.id, BT.isCheckMode ? [] : BT.skills, tid); };

  /* zone clear celebration (first time only) */
  if (justClearedZone) setTimeout(() => showZoneClear(s.zone), 1500);

  /* next button */
  const backBtn = $('#btn-victory-back');
  const nb = $('#btn-victory-next');
  let focusSel = '#btn-victory-back';
  if (BT.isCheckMode){
    const nextCp = checkpointTopicsOf(s).find(t => !entry.topics[t.id]);
    const canGoBoss = !!(bossTopic && bossNowUnlocked && (!entry.topics[bossTopic.id] || justUnlockedBoss));
    backBtn.textContent = mapReturnZone ? '返回地圖' : '返回選擇';
    if (nextCp){
      nb.style.display = '';
      nb.className = 'big-cta small';
      backBtn.className = 'big-cta small alt';
      nb.textContent = '繼續下一關';
      nb.onclick = () => { hideOverlay('overlay-victory'); startBattle(s.id, [], nextCp.id); };
      focusSel = '#btn-victory-next';
    } else if (canGoBoss){
      nb.style.display = '';
      nb.className = 'big-cta small';
      backBtn.className = 'big-cta small alt';
      nb.textContent = justUnlockedBoss ? 'BOSS 已開啟 · 前往挑戰' : '繼續下一關 · 挑戰 BOSS';
      nb.onclick = () => { hideOverlay('overlay-victory'); maybeTutorial(() => openSkillSelect(s.id, bossTopic.id)); };
      focusSel = '#btn-victory-next';
    } else {
      nb.style.display = 'none';
      nb.className = 'big-cta small alt';
      backBtn.className = 'big-cta small';
      focusSel = '#btn-victory-back';
    }
  } else {
    backBtn.textContent = '返回領域 ZONE';
    backBtn.className = 'big-cta small';
    nb.className = 'big-cta small alt';
    nb.textContent = '下一位對手 NEXT';
    const list = scientistsInZone(s.zone);
    const next = list.find(x => !isDefeated(x.id) && x.id !== s.id);
    if (next){
      nb.style.display = '';
      nb.onclick = () => {
        hideOverlay('overlay-victory');
        const nextTid = pendingTopicId(next);
        const nextMeta = topicOf(next, nextTid);
        startBattle(next.id, (nextMeta && nextMeta.mode === 'check') ? [] : BT.skills, nextTid);
      };
      focusSel = '#btn-victory-next';
    } else {
      nb.style.display = 'none';
    }
  }

  openOverlay('overlay-victory', focusSel);
  requestAnimationFrame(() => {
    setTimeout(() => { $('#victory-xp-fill').style.width = clamp(save.xp/need*100,0,100)+'%'; }, 350);
  });
  for (let k=0;k<6;k++) setTimeout(() => spawnMenace(Math.random()*80+10, Math.random()*50+10, 2.4), k*140);
}

/* ================= CONFIRM MODAL (styled, replaces native confirm/alert) ================= */
let _confirmResolve = null;
let _confirmReturnFocus = null;
function showConfirm(o){
  const m = $('#modal-confirm');
  if (!m) return Promise.resolve(true);
  const title = $('#confirm-title'), msg = $('#confirm-msg');
  const ok = $('#btn-confirm-ok'), cancel = $('#btn-confirm-cancel');
  title.textContent = (o && o.title) || '確認 CONFIRM';
  msg.textContent = (o && o.msg) || '';
  ok.textContent = (o && o.okText) || '確定 OK';
  ok.classList.toggle('danger', !!(o && o.danger));
  const showCancel = !o || o.showCancel !== false;
  cancel.textContent = (o && o.cancelText) || '取消 CANCEL';
  cancel.style.display = showCancel ? '' : 'none';
  _confirmReturnFocus = document.activeElement;
  m.style.display = 'flex';
  if (window.ModalFocus) ModalFocus.open(m, showCancel ? cancel : ok);
  else {
    document.body.classList.add('modal-open');
    setScreensInert(true);
    if (showCancel) setTimeout(() => { try { cancel.focus(); } catch(e){} }, 50);
    else setTimeout(() => { try { ok.focus(); } catch(e){} }, 50);
  }
  return new Promise(res => { _confirmResolve = res; });
}
function hideConfirm(v){
  const m = $('#modal-confirm');
  if (m) m.style.display = 'none';
  if (window.ModalFocus) ModalFocus.close(m);
  else {
    document.body.classList.remove('modal-open');
    setScreensInert(false);
  }
  const back = _confirmReturnFocus;
  _confirmReturnFocus = null;
  if (back && typeof back.focus === 'function'){
    try { back.focus(); } catch(e){}
  }
  const r = _confirmResolve; _confirmResolve = null;
  if (r) r(!!v);
}
function bindConfirmModal(){
  const m = $('#modal-confirm');
  if (!m || m.dataset.bound) return;
  m.dataset.bound = '1';
  $('#btn-confirm-ok').onclick = () => { playSound('click'); hideConfirm(true); };
  $('#btn-confirm-cancel').onclick = () => { playSound('click'); hideConfirm(false); };
  m.addEventListener('click', e => { if (e.target.id === 'modal-confirm') hideConfirm(false); });
}

/* retreat / retry wiring */
function bindBattleButtons(){
  $('#btn-retreat').onclick = async () => {
    const ok = BT.isCheckMode
      ? await showConfirm({ title: '暫離關卡 LEAVE', msg: '確定要暫時離開嗎？目前進度會自動保存，下次進入可繼續。\nLeave for now? Your progress will be saved.', okText: '暫離 LEAVE', danger: false })
      : await showConfirm({ title: '撤退 RETREAT', msg: '確定要撤退嗎？本次戰鬥進度將不會保存。\nRetreat from this battle? Progress will not be saved.', okText: '撤退 RETREAT', danger: true });
    if (!ok) return;
    if (BT.isCheckMode) saveCheckProgress();
    stopTimer();
    playSfx('retreat', .5); retreatFX(); BT.over = true; clearInterval(menaceTimer);
    setTimeout(() => { if (mapReturnZone) { const z = mapReturnZone; mapReturnZone = null; openZone(z); } else openScientistPage(BT.s.id, scientistReturnTo); }, 600);
  };
  /* 圖卡放大畫廊 */
  $('#img-expand-btn').onclick = () => {
    const gal = $('#img-gallery');
    $('#gallery-img').src = $('#bt-enemy-img').src;
    gal.style.display = 'flex';
    if (window.ModalFocus) ModalFocus.open(gal, $('#gallery-close'));
    else document.body.classList.add('modal-open');
    playSound('open');
  };
  const closeGallery = () => {
    const gal = $('#img-gallery');
    if (gal) gal.style.display = 'none';
    if (window.ModalFocus) ModalFocus.close(gal);
    else document.body.classList.remove('modal-open');
  };
  window.closeImgGallery = closeGallery;
  $('#gallery-close').onclick = closeGallery;
  $('#img-gallery').addEventListener('click', e => { if (e.target.id === 'img-gallery' || e.target.id === 'gallery-img') closeGallery(); });
  $('#btn-retry').onclick = () => { playSound('open'); hideOverlay('overlay-defeat'); startBattle(BT.s.id, BT.skills, BT.topicId); };
  $('#btn-defeat-back').onclick = () => { playSound('click'); hideOverlay('overlay-defeat'); if(mapReturnZone){const z=mapReturnZone;mapReturnZone=null;openZone(z);}else openScientistPage(BT.s.id, scientistReturnTo); };
  $('#btn-victory-back').onclick = () => { playSound('click'); hideOverlay('overlay-victory'); if(mapReturnZone){const z=mapReturnZone;mapReturnZone=null;openZone(z);}else openScientistPage(BT.s.id, scientistReturnTo); };
  const _mc=$('#btn-map-close'); if(_mc)_mc.onclick=()=>{playSound('click');closeMapCard();};
  const _mm=$('#modal-map'); if(_mm)_mm.addEventListener('click',e=>{if(e.target===_mm)closeMapCard();});
  const _ms=$('#btn-map-start'); if(_ms)_ms.onclick=()=>{if(mapCardAction){const f=mapCardAction;closeMapCard();playSound('open');f();}};
  $('#btn-skill-start').onclick = () => { playSound('open'); closeSkillSelect(); startBattle(skillSelectSid, selectedSkills, skillSelectTopicId); };
  $('#btn-skill-skip').onclick = () => { playSound('click'); closeSkillSelect(); startBattle(skillSelectSid, [], skillSelectTopicId); };
  $('#btn-skill-close').onclick = () => { playSound('click'); closeSkillSelect(); };
  $('#btn-zc-close').onclick = () => { playSound('click'); hideOverlay('overlay-zone-clear'); hideOverlay('overlay-victory'); openZone(BT.s.zone); };
}

/* ============================== STEEL BALL RUN (RACE MODE) ============================== */
/* ============================== STEEL BALL RUN (v2) ============================== */
/* 九條路線 = 5 基本領域 + 4 進階領域(E1–E4),每條統一 130 KM 決勝(v7.1.0 實時競速)。
   答對黃金迴旋獲短暫速度爆發,答錯連打歸零 + 踉蹌,不直接加距離。 */
const RUN_DIST_GOAL = 130;           /* 終點 KM(v7.1.0：3 分鐘賽事) */
const RUN_DIST_GOAL_BY_ROUTE = [130, 130, 130, 130, 130, 130, 130, 130, 130]; /* 9 條路線統一 130 KM(v7.1.0) */
const RUN_RACE_TIME = 180;           /* 賽事 3 分鐘上限(秒)，v7.1.0 */
/* v7.0 Hybrid:自動基礎速度只夠 42 KM,其餘靠答題同黃金迴旋。 */
const RUN_PLAYER_BASE_SPEED = 0.56;  /* km/s → 180 秒 100.8 KM，其餘靠答題(v7.5.0) */
const RUN_DIST_CORRECT = 1;          /* 每題答對即時 KM */
const RUN_COMBO_KM = 0.3;            /* 每級連打額外 KM */
const RUN_COMBO_KM_CAP = 1.5;        /* 連打加成上限 KM */
const RUN_BURST_MULT = 2.2;          /* 普通答對爆發倍率 */
const RUN_BURST_DURATION = 2.2;        /* 普通答對爆發秒數 */
const RUN_GOLDEN_BURST_MULT = 3.0;   /* 黃金迴旋爆發倍率 */
const RUN_GOLDEN_BURST_DURATION = 3.6; /* 黃金迴旋爆發秒數 */
const RUN_GOLDEN_COOLDOWN = 3;       /* 答對後由答題嗰刻計 3 秒可再用 */
const RUN_GOLDEN_WRONG_COOLDOWN = 5; /* 答錯後 5 秒(v7.1.2) */
const RUN_GOLDEN_RETRY_MS = 500;     /* 答錯後短暫防連按(ms) */
const RUN_STAND_COOLDOWN_MS = 6000;  /* 答對後 6 秒可再用 */
const RUN_STAND_WRONG_COOLDOWN_MS = 6000; /* 答錯後 6 秒(v7.12.0) */
const RUN_STAND_SLOW_MS = 2500;
const RUN_STAND_SLOW_MULT = 0.55;
const RUN_STAND_RANGE = 25;          /* 25 KM 內最近對手，前方或後方都可 */
const RUN_STUMBLE_MS = 900;          /* 答錯原地停(ms) */
const RUN_STUMBLE_MULT = 0;          /* 答錯原地停,速度 0 */
const RUN_WOBBLE_AMP = 0.06;         /* 自動奔跑的輕微擺動 */
const RUN_TICK_MS = 250;             /* 賽事 tick 間隔 */
const RUN_AI_SPEED_SPREAD = 0.08;    /* AI 速度圍繞 base 的浮動 ±8% */
const RUN_AI_ANSWER_MIN = 6000;      /* AI 答題間隔下限 ms(v7.1.0) */
const RUN_AI_ANSWER_MAX = 9000;      /* AI 答題間隔上限 ms(v7.1.0) */
const RUN_AI_KM = 1.5;               /* AI 答對推進 KM（備用） */
const RUN_AI_SKIP = 0.12;            /* AI 唔答題機率 */
const RUN_AI_BOOST_MULT = 2.8;       /* AI 答對後加速倍率(v7.1.0) */
const RUN_AI_BOOST_MS = 2000;        /* AI 加速時間(v7.1.0) */
const RUN_AI_SPRINT = 1.1;           /* 最後 25% 全體加速 */
const RUN_AI_CRUISE = 1.14;          /* AI 巡航 = 玩家基礎 × 1.14（v7.5.0 提速） */
const RUN_AI_CRUISE_STEP = 0.008;    /* 每名 AI 再加 0.8% */
/* v7.0.1:題目只由玩家按技能觸發,冇自動題目閘。v7.12.0:技能冇次數,只靠 CD。 */
const RUN_COUNTDOWN_MS = 3200;       /* 3・2・1・GO */

/* 路線 = ZONES 全部 9 個領域(1–5 + E1–E4),對手 = 該領域科學家(scientists.zone) */
const RUN_ROUTES = ZONES.filter(z => ['1','2','3','4','5','E1','E2','E3','E4'].indexOf(z.id) >= 0).map(z => {
  const list = scientistsInZone(z.id);
  const lastS = list[list.length - 1];
  return {
    zone: z.id,
    en: z.en || '',
    zh: z.zh || '',
    descZh: z.descZh || '',
    color: z.color || '#888',
    topic: z.topic || '',
    sids: list.map(s => s.id),
    bg: lastS ? lastS.file : '',
  };
});

function buildRoutePool(route){
  let pool = [];
  const seen = {};
  const sids = route.sids || [];
  const topics = (route.topics && route.topics.length) ? route.topics.map(String) : [];
  const topicSet = topics.length
    ? topics.reduce((m, t) => { m[t] = true; return m; }, {})
    : null;
  const cpTopics = topics.filter(t => /-cp-/.test(t));
  for (const sid of sids){
    const s = scientists.find(x => x.id === sid);
    const cloud = QUESTION_BANK[sid] || [];
    let src = cloud.length ? cloud : (s ? (s.questions || []) : []);
    if (cpTopics.length && window.PBAConcept && typeof PBAConcept.getQuestions === 'function'){
      const cpHits = [];
      for (const tid of cpTopics){
        const list = PBAConcept.getQuestions(sid, tid) || [];
        for (const q of list) cpHits.push(q);
      }
      const cloudCp = src.filter(x => x && topicSet[String(x.topic)]);
      src = cpHits.length ? cpHits : cloudCp;
    } else if (topicSet){
      const tagged = src.filter(x => x && x.topic);
      if (tagged.length){
        const filtered = src.filter(x => x && topicSet[String(x.topic)]);
        if (filtered.length || cpTopics.length) src = filtered;
      } else if (cpTopics.length){
        src = [];
      }
    }
    for (const x of src){
      const qs = (typeof x.q === 'string') ? x.q : ((x.q && (x.q.en || x.q)) || '');
      const opts = Array.isArray(x.options)
        ? x.options.map(o => (typeof o === 'string' ? o : (o && o.en) || ''))
        : [];
      if (!qs || opts.length !== 4) continue;
      const qid = String(x.qid || ((typeof x.q === 'string') ? x.q : (x.q && (x.q.en || x.q))) || qs);
      if (seen[qid]) continue;
      seen[qid] = true;
      pool.push({ qid, q: qs, options: opts, answer: Number(x.answer) || 0 });
    }
  }
  for (let i = pool.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
  }
  return pool;
}

function questionKey(q){ return String((q && q.qid) || (q && q.q) || ''); }

const RUN_STATE = {
  over:false, route:null, routeIdx:-1, goal:RUN_DIST_GOAL, questions:[], qIdx:0, answered:false, busy:false,
  questionOpen:false, burstUntil:0, burstMult:RUN_BURST_MULT, goldenReadyAt:0, standReadyAt:0, retryUntil:0, goldenUses:0,
  pendingSkill:null,
  served:{}, lastQKey:'',
  combo:0, maxCombo:0, correct:0, wrong:0, results:[], answeredCount:0,
  dist:0, rank:1, racers:[], goldenActive:false,
  startTime:0, goAt:0, countedDown:false, timeLeft:RUN_RACE_TIME, tickTimer:null, qStart:0, stumbleUntil:0, prevRank:1,
  rankFxAt:0, windAngle:0, windUntil:0, windFactor:1, propStumbleUntil:0,
  retryQueue:[], sinceRetry:0, pickupUntil:0,
  overtakes:0, calloutAt:0, pbGhost:null, ghostSamples:[], ghostNextSec:0, ghostDist:null,
};
const RUN_GHOST_KEY = 'pba_run_ghost_v1';
function runGhostKey(route){
  if (!route) return 'z:default';
  if (route.topics && route.topics.length) return 't:' + route.topics.slice().sort().join(',');
  if (route.sids && route.sids.length) return 's:' + route.sids.slice().sort().join(',');
  return 'z:' + (route.zone || 'default');
}
function readRunGhosts(){
  try {
    const raw = localStorage.getItem(RUN_GHOST_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return (obj && typeof obj === 'object') ? obj : {};
  } catch (e) { return {}; }
}
function loadRunGhost(route){
  const map = readRunGhosts();
  const entry = map[runGhostKey(route)];
  if (!entry || !Array.isArray(entry.samples) || entry.samples.length < 2) return null;
  return entry;
}
function saveRunGhost(route, elapsedSec, samples){
  if (!route || !Number.isFinite(elapsedSec) || elapsedSec <= 0) return false;
  if (!Array.isArray(samples) || samples.length < 2) return false;
  const key = runGhostKey(route);
  const map = readRunGhosts();
  const prev = map[key];
  if (prev && Number.isFinite(prev.time) && elapsedSec >= prev.time) return false;
  map[key] = {
    time: Math.round(elapsedSec * 10) / 10,
    step: 3,
    samples: samples.slice(0, 80),
    updatedAt: Date.now(),
  };
  const keys = Object.keys(map);
  if (keys.length > 20){
    keys.sort((a, b) => ((map[a] && map[a].updatedAt) || 0) - ((map[b] && map[b].updatedAt) || 0));
    for (let i = 0; i < keys.length - 20; i++) delete map[keys[i]];
  }
  try { localStorage.setItem(RUN_GHOST_KEY, JSON.stringify(map)); } catch (e) {}
  return true;
}
function sampleGhostDist(ghost, elapsedSec){
  if (!ghost || !Array.isArray(ghost.samples) || !ghost.samples.length) return 0;
  const step = ghost.step || 3;
  const idx = Math.max(0, elapsedSec / step);
  const lo = Math.floor(idx);
  const hi = Math.min(ghost.samples.length - 1, lo + 1);
  const frac = Math.max(0, Math.min(1, idx - lo));
  const a = Number(ghost.samples[Math.min(lo, ghost.samples.length - 1)]) || 0;
  const b = Number(ghost.samples[hi]) || a;
  const goal = (RUN_STATE && RUN_STATE.goal) || RUN_DIST_GOAL;
  return Math.max(0, Math.min(goal, a + (b - a) * frac));
}
let race3dWait = 0;
/* v7.22.1: pending close after answer — cancel on new arm / new answer so a
   stale timeout cannot shut a freshly opened card and ghost-lock skills. */
let raceAnswerCloseTimer = 0;
function clearRaceAnswerCloseTimer(){
  if (raceAnswerCloseTimer){ clearTimeout(raceAnswerCloseTimer); raceAnswerCloseTimer = 0; }
}

/* 3 秒冷卻在爆發結束後才起算,爆發期間回報 0(爆發中由 goldenBursting 表示)。 */
function goldenCdSeconds(now){
  if (now < RUN_STATE.burstUntil) return 0;
  return Math.max(0, (RUN_STATE.goldenReadyAt - now) / 1000);
}

function nearestRace3DOpponents(now){
  const myDist = RUN_STATE.dist;
  return RUN_STATE.racers
    .map(r => ({ r, dist: r.dist, boost: now < r.boostUntil, d: Math.abs(r.dist - myDist) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 6);
}
function raceSnapshot(){
  const now = Date.now();
  const bursting = now < RUN_STATE.burstUntil;
  /* v7.17.0: field can be 19; 3D still draws only the nearest 6 opponents. */
  const near = nearestRace3DOpponents(now).map(r => ({ dist: r.dist, boost: r.boost }));
  return {
    goal: RUN_STATE.goal,
    dist: RUN_STATE.dist,
    combo: RUN_STATE.combo,
    over: !!RUN_STATE.over,
    goldenActive: !!RUN_STATE.goldenActive,
    goldenBursting: bursting,
    goldenBoost: bursting && (RUN_STATE.burstMult || 0) >= RUN_GOLDEN_BURST_MULT,
    pickup: now < RUN_STATE.pickupUntil,
    goldenReady: !RUN_STATE.over && !RUN_STATE.questionOpen && !RUN_STATE.busy &&
      !bursting && now >= RUN_STATE.goldenReadyAt && now >= RUN_STATE.retryUntil,
    goldenCdLeft: goldenCdSeconds(now),
    stumble: now < RUN_STATE.stumbleUntil,
    racers: near,
    windAngle: RUN_STATE.windAngle,
    ghostDist: RUN_STATE.ghostDist,
  };
}
function pushRace3D(){
  if (currentScreen !== 'race' || !window.PBR3D || !PBR3D.sync) return;
  try { PBR3D.sync(raceSnapshot()); } catch (e) { /* 3D must not blank/lock the race */ }
}
function stopRace3dWait(){
  if (race3dWait){ clearInterval(race3dWait); race3dWait = 0; }
}
function kickRace3D(){
  stopRace3dWait();
  const go = () => {
    if (currentScreen !== 'race'){ stopRace3dWait(); return true; }
    if (window.PBR3D && PBR3D.start){
      const ok = PBR3D.start(raceSnapshot());
      stopRace3dWait();
      if (ok === false){
        const failNode = $('#race-webgl-fail');
        if (failNode) failNode.hidden = false;
        showError('3D 賽道未能啟動，請重新整理或檢查瀏覽器 WebGL 設定。');
      }
      return true;
    }
    return false;
  };
  if (go()) return;
  let n = 0;
  race3dWait = setInterval(() => {
    n++;
    if (go()) return;
    if (n >= 50){
      stopRace3dWait();
      const failNode = $('#race-webgl-fail');
      if (failNode) failNode.hidden = false;
      showError('3D 賽道載入失敗，請重新整理或檢查瀏覽器 WebGL 設定。');
    }
  }, 100);
}

function initRace(routeIdx, customRoute){
  const route = customRoute || RUN_ROUTES[routeIdx];
  if (!route) return;
  const custom = !!customRoute;
  /* 3D-only race mode (legacy 2D track removed). */
  setRace3dMode(true);
  RUN_STATE.over = false; RUN_STATE.route = route;
  RUN_STATE.routeIdx = custom ? Math.max(0, RUN_ROUTES.findIndex(r => r.zone === route.zone)) : routeIdx;
  RUN_STATE.qIdx = 0; RUN_STATE.answered = false; RUN_STATE.busy = false;
  RUN_STATE.goal = custom ? RUN_DIST_GOAL : (RUN_DIST_GOAL_BY_ROUTE[routeIdx] || RUN_DIST_GOAL);
  RUN_STATE.combo = 0; RUN_STATE.maxCombo = 0; RUN_STATE.correct = 0; RUN_STATE.wrong = 0;
  RUN_STATE.results = []; RUN_STATE.mistakes = []; RUN_STATE.answeredCount = 0; RUN_STATE.dist = 0; RUN_STATE.rank = 1;
  RUN_STATE.prevRank = 1; RUN_STATE.stumbleUntil = 0; RUN_STATE.qStart = 0;
  RUN_STATE.goldenActive = false; RUN_STATE.goldenUses = 0;
  RUN_STATE.pendingSkill = null;
  RUN_STATE.served = {}; RUN_STATE.lastQKey = '';
  clearRaceAnswerCloseTimer();
  RUN_STATE.questionOpen = false; RUN_STATE.burstUntil = 0; RUN_STATE.burstMult = RUN_BURST_MULT;
  RUN_STATE.goldenReadyAt = 0; RUN_STATE.retryUntil = 0;
  RUN_STATE.rankFxAt = 0;
  RUN_STATE.propStumbleUntil = 0;
  RUN_STATE.retryQueue = []; RUN_STATE.sinceRetry = 0; RUN_STATE.pickupUntil = 0;
  RUN_STATE.standReadyAt = 0;
  RUN_STATE.windAngle = Math.random() * Math.PI * 2;
  RUN_STATE.windUntil = Date.now() + 18000;
  RUN_STATE.windFactor = 1;
  RUN_STATE.overtakes = 0; RUN_STATE.calloutAt = 0;
  RUN_STATE.ghostSamples = [0]; RUN_STATE.ghostNextSec = 3;
  RUN_STATE.pbGhost = loadRunGhost(route);
  RUN_STATE.ghostDist = RUN_STATE.pbGhost ? 0 : null;
  const pbChip = $('#race-pb-chip');
  if (pbChip){
    pbChip.hidden = !RUN_STATE.pbGhost;
    pbChip.className = 'race-pb-chip';
    if (RUN_STATE.pbGhost) pbChip.textContent = 'PB 0.0 KM';
  }
  RUN_STATE.questions = buildRoutePool(route);
  /* v7.9.0: custom bank puts selected scientists at the front of the grid. */
  let zoneRivals;
  if (route.sids && route.sids.length){
    zoneRivals = route.sids.map(id => scientists.find(x => x.id === id)).filter(Boolean);
    const ids = zoneRivals.map(x => x.id);
    zoneRivals = zoneRivals.concat(scientists.filter(x => ids.indexOf(x.id) < 0));
  } else {
    zoneRivals = scientistsInZone(route.zone);
  }
  /* v7.17.0: you + 18 computers (19 on the track). */
  const rivals = zoneRivals.slice(0, 18);
  RUN_STATE.racers = rivals.map((s, i) => {
    const spread = (Math.random() - 0.5) * 2 * RUN_AI_SPEED_SPREAD; /* ±8% 浮動 */
    return {
      id: s.id, name: s.englishName || s.id, zh: s.chineseName || '',
      img: s.file || '', hue: (i * 73) % 360, dist: 0, combo: 0,
      acc: Math.max(.6, .90 - i * .03),
      skip: RUN_AI_SKIP,
      sprint: RUN_AI_KM,
      boostUntil: 0,
      slowUntil: 0,
      speed: RUN_PLAYER_BASE_SPEED * (RUN_AI_CRUISE + i * RUN_AI_CRUISE_STEP) * (1 + spread),
      wobblePeriod: 35 + Math.random() * 20,
      wobblePhase: Math.random() * Math.PI * 2,
      nextAnswerAt: Date.now() + RUN_AI_ANSWER_MIN + Math.random() * (RUN_AI_ANSWER_MAX - RUN_AI_ANSWER_MIN),
    };
  });
  if (!RUN_STATE.questions.length){
    showError('BALL RUN 題庫載入失敗 — 請確認雲端題庫已同步。');
    return;
  }
  RUN_STATE.startTime = Date.now() + RUN_COUNTDOWN_MS;
  RUN_STATE.goAt = RUN_STATE.startTime;
  RUN_STATE.countedDown = false;
  RUN_STATE.timeLeft = RUN_RACE_TIME;
  hideOverlay('overlay-run-result');
  const failNode = $('#race-webgl-fail');
  if (failNode) failNode.hidden = true;
  const consoleEl = $('#race-console');
  if (consoleEl) consoleEl.classList.remove('open', 'stumbling');
  const countEl = $('#race-count3d');
  if (countEl){
    countEl.hidden = false;
    countEl.classList.remove('go');
    const num = $('#race-count3d-num');
    if (num) num.textContent = '3';
  }
  save.runState = null;
  persist();
  renderRace();
  showScreen('race');
  if (race3dMode) kickRace3D();
  playBallRunBGM();
  startRaceTick();
}

function renderRace(){
  const z = RUN_STATE.route || { en: 'ROUTE', zh: '' };
  const stageEl = $('#race-stage');
  if (stageEl){
    if (z.custom && z.topics && z.topics.length){
      const map = runTopicMap();
      const names = z.topics.map(tid => {
        const item = map[tid];
        return item ? (item.topic.en || item.topic.zh || tid) : tid;
      });
      const shown = names.slice(0, 3).join(' · ') + (names.length > 3 ? ' + ' + (names.length - 3) : '');
      stageEl.innerHTML = 'MIXED · ' + z.topics.length + ' 個課題 · ' + RUN_STATE.goal + ' KM' +
        '<span class="stage-zh">' + esc(shown) + ' · 遠路才是最近的秘徑</span>';
    } else if (z.custom && z.sids && z.sids.length){
      const names = z.sids.map(id => {
        const sc = scientists.find(x => x.id === id);
        return sc ? (sc.chineseName || sc.englishName || id) : id;
      });
      stageEl.innerHTML = 'MIXED · ' + z.sids.length + ' 位科學家 · ' + RUN_STATE.goal + ' KM' +
        '<span class="stage-zh">' + esc(names.join('、')) + ' · 遠路才是最近的秘徑</span>';
    } else {
      stageEl.innerHTML = 'ROUTE ' + (z.en || '').toUpperCase() + ' · ' + RUN_STATE.goal + ' KM' +
        '<span class="stage-zh">' + esc(z.zh || '') + ' · 遠路才是最近的秘徑</span>';
    }
  }
  updateRaceCorner();
  updateRaceDist();
  renderRunCombo();
  renderGoldenBtn();
  renderRaceTrack();
}

function runFaceHTML(l){
  if (l.you){
    return '<div class="run-face run-face-you"><span class="you-star">' + I.star + '</span></div>';
  }
  return '<div class="run-face run-face-ai"><img src="' + esc(thumbOf(l.img)) + '" data-full="' + esc(l.img || '') + '" decoding="async" alt=""></div>';
}

function renderRaceTrack(){
  const badge = $('#race-rank-badge');
  if (badge) badge.classList.toggle('r1', RUN_STATE.rank === 1);
  const rankEl = $('#race-rank');
  if (rankEl) rankEl.textContent = RUN_STATE.rank;
  paintRankRail('race', RUN_STATE.rank || 1, (RUN_STATE.racers.length || 0) + 1, soloRaceLeaders());
  if (race3dMode) pushRace3D();
}

function renderRunCombo(){
  const chip = $('#race-combo-chip');
  if (chip){
    chip.hidden = RUN_STATE.combo < 2;
    const b = chip.querySelector('b');
    if (b) b.textContent = String(RUN_STATE.combo);
  }
  const c = $('#run-combo');
  if (c) c.classList.toggle('on', RUN_STATE.combo >= 2);
  const golden = RUN_STATE.combo >= 7 || RUN_STATE.goldenActive;
  if (c) c.classList.toggle('golden', golden);
  $('#race-arena').classList.toggle('golden', golden);
  const num = $('#run-combo-num');
  if (num) num.textContent = RUN_STATE.combo;
}

let windHudAt = 0;
/* v7.25.0: draft / slipstream removed — keep helper so HUD stays hidden. */
function updateDraftHud(){
  const el = $('#race-draft');
  if (el) el.classList.remove('on');
}

/* v7.0.5:講清楚順風/逆風。arrow 以「自己前進方向」為 0 度：
   向上 = 順風(推住你走)，向下 = 逆風(頂住你)，左右 = 側風。 */
function updateWindHud(info){
  const el = $('#race-wind');
  if (!el) return;
  const factor = info && info.factor ? info.factor : 1;
  const bearing = info && typeof info.bearing === 'number' ? info.bearing : 0;
  const pct = Math.round((factor - 1) * 100);
  const arrow = $('#race-wind-arrow');
  if (arrow) arrow.style.transform = 'rotate(' + (bearing - 90).toFixed(0) + 'deg)';
  const txt = $('#race-wind-text');
  if (txt){
    const label = pct > 0 ? '順風 +' + pct + '%' : pct < 0 ? '逆風 ' + pct + '%' : '側風';
    if (txt.textContent !== label) txt.textContent = label;
  }
  el.classList.toggle('tail', pct > 0);
  el.classList.toggle('head', pct < 0);
  el.classList.toggle('side', pct === 0);
  if (RUN_STATE.windAngle !== windHudAt){
    windHudAt = RUN_STATE.windAngle;
    el.classList.remove('changed');
    void el.offsetWidth;
    el.classList.add('changed');
    setTimeout(() => el.classList.remove('changed'), 700);
  }
}

function renderGoldenBtn(){
  const burst = $('#race-btn-burst');
  const b = $('#btn-golden-spin');
  const now = Date.now();
  const ready = now >= RUN_STATE.goAt;
  const bursting = now < RUN_STATE.burstUntil;
  const cdLeft = goldenCdSeconds(now);
  const usable = ready && !RUN_STATE.over && !RUN_STATE.questionOpen && !RUN_STATE.busy &&
    !bursting && now >= RUN_STATE.goldenReadyAt && now >= RUN_STATE.retryUntil;
  const label = RUN_STATE.pendingSkill === 'golden' ? '答題中…'
    : bursting ? '發動中'
    : (cdLeft > 0 ? '冷卻 ' + Math.ceil(cdLeft) + ' 秒' : '黃金迴旋');
  if (burst){
    if (cdLeft <= 0) RUN_STATE._goldenCdMax = 0;
    else RUN_STATE._goldenCdMax = Math.max(RUN_STATE._goldenCdMax || RUN_GOLDEN_COOLDOWN, cdLeft);
    const cdPct = RUN_STATE._goldenCdMax > 0 ? Math.min(100, Math.max(0, (cdLeft / RUN_STATE._goldenCdMax) * 100)) : 0;
    burst.disabled = !usable;
    burst.classList.toggle('active', bursting);
    burst.classList.toggle('is-ready', usable);
    burst.classList.toggle('is-cooling', cdLeft > 0);
    const needsHint = usable && RUN_STATE.answeredCount === 0 && RUN_STATE.goAt > 0 && (now - RUN_STATE.goAt) >= 6000;
    burst.classList.toggle('needs-hint', needsHint);
    burst.style.setProperty('--cd-pct', cdPct.toFixed(1) + '%');
    const burstLabel = burst.querySelector('.race-burst-label');
    if (burstLabel){ if (burstLabel.textContent !== label) burstLabel.textContent = label; }
    else if (burst.textContent !== label) burst.textContent = label;
  }
  if (b){
    b.disabled = !usable;
    b.classList.toggle('active', bursting);
    if (b.title !== label) b.title = label;
  }
  if (race3dMode) pushRace3D();
}
/* v7.12.0: no image popup. Pressing the skill opens the question immediately;
   the 3D burst only fires after a correct answer. */
function useGoldenSpin(){
  const now = Date.now();
  if (!RUN_STATE.route) return; /* v7.21.1: skill pressed outside a race has no route to pool from. */
  if (now < RUN_STATE.goAt || RUN_STATE.over || RUN_STATE.questionOpen || RUN_STATE.busy ||
      now < RUN_STATE.burstUntil || now < RUN_STATE.goldenReadyAt || now < RUN_STATE.retryUntil) return;
  clearRaceAnswerCloseTimer();
  RUN_STATE.pendingSkill = 'golden';
  RUN_STATE.questionOpen = true;
  RUN_STATE.qStart = now;
  const v = $('#run-verdict');
  if (v){ v.textContent = '黃金迴旋 — 答對即加速'; v.className = 'quiz-verdict good'; }
  renderGoldenBtn(); renderStandBtn(); renderRunCombo(); renderRunQuestion();
}

function updateRaceCorner(){
  const timeEl = $('#race-timer');
  if (timeEl){
    timeEl.textContent = fmtRaceClock(RUN_STATE.timeLeft);
    timeEl.classList.toggle('danger', RUN_STATE.timeLeft <= 30);
  }
  const kmEl = $('#run-qnum');
  if (kmEl) kmEl.textContent = Math.round(RUN_STATE.dist) + ' / ' + RUN_STATE.goal + ' KM';
}

function renderRunQuestion(){
  RUN_STATE.answered = false;
  RUN_STATE.qStart = Date.now();
  const q = RUN_STATE.questions[RUN_STATE.qIdx];
  if (q){
    const key = questionKey(q);
    RUN_STATE.served[key] = true;
    RUN_STATE.lastQKey = key;
  }
  if (!q){
    RUN_STATE.questions = buildRoutePool(RUN_STATE.route);
    RUN_STATE.qIdx = 0;
    if (!RUN_STATE.questions.length){
      showError('BALL RUN 題庫載入失敗 — 請確認雲端題庫已同步。');
      RUN_STATE.over = true;
      save.runState = null;
      persist();
      goHome('home');
      return;
    }
    renderRunQuestion();
    return;
  }
  $('#run-question').innerHTML = richPhysicsHtml(q.q);
  $('#run-options').innerHTML = q.options.map((o, i) =>
    '<button class="quiz-option" data-i="' + i + '"><span class="opt-key">' + (i + 1) + '</span>' + esc(o) + '</button>').join('');
  $('#run-verdict').textContent = '';
  $('#run-verdict').className = 'quiz-verdict';
  renderRichPhysics($('#run-question')); renderRichPhysics($('#run-options'));
  if (typeof renderMathInElement === 'function'){
    const rOpts = { delimiters:[
      {left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},
      {left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true},
    ], throwOnError:false };
    renderMathInElement($('#run-question'), rOpts);
    renderMathInElement($('#run-options'), rOpts);
  }
  const consoleEl = $('#race-console');
  if (consoleEl) {
    consoleEl.classList.add('open');
    consoleEl.setAttribute('data-skill', RUN_STATE.pendingSkill || 'golden');
  }
  try { if (window.PBR3D && PBR3D.setQuizShield) PBR3D.setQuizShield(true); } catch (e) {}
  const wrap = document.querySelector('#race-console .race-qwrap');
  if (wrap && race3dMode){
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-label', '物理題目');
  }
  const firstOpt = $('#run-options .quiz-option');
  if (firstOpt && race3dMode) firstOpt.focus({ preventScroll: true });
  $$('#run-options .quiz-option').forEach(btn => {
    btn.onclick = () => runAnswer(+btn.dataset.i);
    btn.onmouseenter = () => playSound('hover');
  });
}

function runAnswer(i){
  if (!RUN_STATE.questionOpen || RUN_STATE.answered || RUN_STATE.over || RUN_STATE.busy) return;
  clearRaceAnswerCloseTimer();
  RUN_STATE.answered = true;
  const q = RUN_STATE.questions[RUN_STATE.qIdx];
  const correct = i === q.answer;
  const pending = RUN_STATE.pendingSkill;
  const wasGolden = pending === 'golden';
  const wasStand = pending === 'stand';
  RUN_STATE.goldenActive = false;
  RUN_STATE.pendingSkill = null;
  RUN_STATE.questionOpen = false;
  const opts = $$('#run-options .quiz-option');
  opts.forEach(b => b.disabled = true);
  const v = $('#run-verdict');
  let prevCombo = RUN_STATE.combo;
  let gainShown = 0;
  let standFx = null;
  let verdictText = '';
  let verdictGood = false;
  if (correct){
    opts[i].classList.add('correct');
    RUN_STATE.combo++; RUN_STATE.maxCombo = Math.max(RUN_STATE.maxCombo, RUN_STATE.combo);
    RUN_STATE.correct++;
    RUN_STATE.results.push(true);
    /* v7.0 Hybrid:即時 KM + 連打加成 + 短暫爆發;黃金迴旋再 +4 KM。 */
    const comboKm = Math.min(RUN_COMBO_KM_CAP, Math.max(0, RUN_STATE.combo - 1) * RUN_COMBO_KM);
    /* v7.2.0: quick-answer bonus mirrors the online mode (<=4 s). */
    const quick = RUN_STATE.qStart > 0 && (Date.now() - RUN_STATE.qStart) <= 4000;
    /* Stand is utility (slow rival) — no self burst / no self KM surge. */
    const gain = wasStand ? 0
      : (RUN_DIST_CORRECT + comboKm + (wasGolden ? 4 : 0) + (quick ? 0.5 : 0));
    gainShown = Math.round(gain * 10) / 10;
    RUN_STATE.dist = Math.min(RUN_STATE.goal, RUN_STATE.dist + gain);
    if (wasStand) {
      /* Keep cruise only — do not open a self accel window. */
    } else {
      RUN_STATE.burstMult = wasGolden ? RUN_GOLDEN_BURST_MULT : RUN_BURST_MULT;
      RUN_STATE.burstUntil = Date.now() + (wasGolden ? RUN_GOLDEN_BURST_DURATION : RUN_BURST_DURATION) * 1000;
    }
    /* v7.12.0: skills have no charge counter — only a cooldown after the answer. */
    if (wasGolden){
      RUN_STATE.goldenReadyAt = Date.now() + RUN_GOLDEN_COOLDOWN * 1000;
      RUN_STATE.goldenUses++;
      if (RUN_STATE.goldenUses === 1) unlockAchv('run_spin');
      playSfx('golden_spin', .45);
      verdictText = '黃金迴旋 — 加速！' + (quick ? ' ' + UI_SVG.bolt + '快答' : '');
    } else if (wasStand) {
      RUN_STATE.standReadyAt = Date.now() + RUN_STAND_COOLDOWN_MS;
      standFx = executeStandAttack(Date.now(), { deferFx: true });
      verdictText = standFx ? '替身攻擊 — 對手減速！' : '替身攻擊 — 附近沒有對手';
    } else {
      verdictText = (RUN_STATE.combo > 1 ? '連打加速 ×' + RUN_STATE.combo : '加速！') + (quick ? ' ' + UI_SVG.bolt + '快答' : '');
      playSfx('hit' + ((RUN_STATE.combo - 1) % 3 + 1), .4, 1 + (Math.random() - 0.5) * 0.12);
    }
    verdictGood = true;
    if (v){ v.innerHTML = verdictText; v.className = 'quiz-verdict good'; }
    if (!wasGolden && !race3dMode) flashScreen('#FFD700');
    if (RUN_STATE.combo >= 7 && prevCombo < 7){
      for (let k = 0; k < 6; k++) setTimeout(() => spawnMenace(Math.random()*70+15, Math.random()*50+15, 2.4), k*90);
      playSound('ora');
    }
  } else {
    opts[i].classList.add('wrong');
    opts[q.answer].classList.add('reveal-correct');
    RUN_STATE.results.push(false);
    if (!RUN_STATE.mistakes) RUN_STATE.mistakes = [];
    RUN_STATE.mistakes.push({ q: q.q, picked: q.options[i] || '', answer: q.options[q.answer] || '' });
    RUN_STATE.wrong++;
    RUN_STATE.combo = 0;
    RUN_STATE.stumbleUntil = Date.now() + RUN_STUMBLE_MS;
    RUN_STATE.retryUntil = Date.now() + RUN_GOLDEN_RETRY_MS; /* 只防連按 */
    if (wasGolden){
      RUN_STATE.goldenReadyAt = Date.now() + RUN_GOLDEN_WRONG_COOLDOWN * 1000;
    } else if (wasStand) {
      RUN_STATE.standReadyAt = Date.now() + RUN_STAND_WRONG_COOLDOWN_MS;
    }
    verdictText = wasGolden ? '減速 — 黃金迴旋冷卻'
      : wasStand ? '減速 — 替身冷卻' : '受擊減速！';
    if (v){ v.textContent = verdictText; v.className = 'quiz-verdict bad'; }
    flashScreen('#e74c3c');
    playSfx(prevCombo >= 4 ? 'fail3' : 'fail1', .4);
  }
  RUN_STATE.answeredCount++;
  renderRunCombo();
  renderGoldenBtn();
  renderStandBtn();
  updateRaceCorner();
  recomputeRank();
  renderRaceGap();
  /* v7.22.1: brief option flash, then close the card and play stage VFX/toast.
     Do not keep #race-console.open for 1.1–2.0s — that caused stale-timer ghost locks. */
  raceAnswerCloseTimer = setTimeout(() => {
    raceAnswerCloseTimer = 0;
    const shell = $('#race-console');
    if (shell) shell.classList.remove('open');
    try { if (window.PBR3D && PBR3D.setQuizShield) PBR3D.setQuizShield(false); } catch (e) {}
    try {
      showRaceVerdictToast(verdictText, verdictGood, 'race-arena');
      if (correct){
        if (standFx && race3dMode && window.PBR3D && PBR3D.standBurst){
          PBR3D.standBurst(0, standFx.horseIdx);
          playStandHit();
        }
        runAttackFX(gainShown);
      } else {
        runHurtFX(prevCombo);
      }
    } finally {
      raceAdvance();
    }
  }, 180);
}

function renderStandBtn(){
  const btn = $('#race-btn-stand');
  if (!btn) return;
  const now = Date.now();
  const cd = Math.max(0, RUN_STATE.standReadyAt - now);
  const label = $('#race-stand-left');
  if (label) label.textContent = RUN_STATE.pendingSkill === 'stand' ? '答題中…'
    : (cd > 0 ? '冷卻 ' + Math.ceil(cd / 1000) + ' 秒' : '替身攻擊');
  const standUsable = !(RUN_STATE.over || now < RUN_STATE.goAt || cd > 0 ||
    RUN_STATE.questionOpen || RUN_STATE.busy || now < RUN_STATE.burstUntil ||
    !nearestStandTarget());
  if (cd <= 0) RUN_STATE._standCdMax = 0;
  else RUN_STATE._standCdMax = Math.max(RUN_STATE._standCdMax || RUN_STAND_COOLDOWN_MS, cd);
  const cdPct = RUN_STATE._standCdMax > 0 ? Math.min(100, Math.max(0, (cd / RUN_STATE._standCdMax) * 100)) : 0;
  btn.disabled = !standUsable;
  btn.classList.toggle('is-ready', standUsable);
  btn.classList.toggle('is-cooling', cd > 0);
  btn.style.setProperty('--cd-pct', cdPct.toFixed(1) + '%');
}

/* v7.9.0: pressing either skill now arms it; a correct answer executes it. */
function nearestStandTarget(){
  /* Prefer nearest rival ahead within 25 KM; fall back to nearest behind within 25 KM. */
  const origin = RUN_STATE.dist;
  let bestAhead = null, bestAheadGap = Infinity;
  let bestBehind = null, bestBehindGap = Infinity;
  for (let i = 0; i < RUN_STATE.racers.length; i++){
    const r = RUN_STATE.racers[i];
    if (r.dist > origin){
      const gap = r.dist - origin;
      if (gap <= RUN_STAND_RANGE && gap < bestAheadGap){ bestAhead = r; bestAheadGap = gap; }
    } else {
      const gap = origin - r.dist;
      if (gap <= RUN_STAND_RANGE && gap < bestBehindGap){ bestBehind = r; bestBehindGap = gap; }
    }
  }
  return bestAhead || bestBehind;
}
function executeStandAttack(now, opts){
  const target = nearestStandTarget();
  if (!target) return false;
  target.slowUntil = now + RUN_STAND_SLOW_MS;
  const near = nearestRace3DOpponents(now);
  const nearIdx = near.findIndex(x => x.r === target);
  const horseIdx = nearIdx >= 0 ? nearIdx + 1 : 1;
  /* v7.22.1: gameplay slow applies immediately; standBurst VFX can wait until
     the question card is closed so raceFxRect() lands on the 3D stage. */
  if (!(opts && opts.deferFx)){
    if (race3dMode && window.PBR3D && PBR3D.standBurst) PBR3D.standBurst(0, horseIdx);
    playStandHit();
  }
  pushRace3D();
  return { horseIdx: horseIdx };
}
function useStandAttack(){
  const now = Date.now();
  if (!RUN_STATE.route) return; /* v7.21.1: same guard as Golden Spin. */
  if (now < RUN_STATE.goAt || RUN_STATE.over || RUN_STATE.questionOpen || RUN_STATE.busy ||
      now < RUN_STATE.burstUntil || now < RUN_STATE.standReadyAt) return;
  if (!nearestStandTarget()) return;
  clearRaceAnswerCloseTimer();
  RUN_STATE.pendingSkill = 'stand';
  RUN_STATE.questionOpen = true;
  RUN_STATE.qStart = now;
  const v = $('#run-verdict');
  if (v){ v.textContent = '替身攻擊 — 答對即刻發動'; v.className = 'quiz-verdict good'; }
  renderStandBtn(); renderGoldenBtn(); renderRunCombo(); renderRunQuestion();
}

function recomputeRank(){
  const rows = [{ id:'you', dist:RUN_STATE.dist, combo:RUN_STATE.combo }]
    .concat(RUN_STATE.racers.map(r => ({ id:r.id, dist:r.dist, combo:r.combo })));
  rows.sort((a, b) => (b.dist - a.dist) || (b.combo - a.combo));
  RUN_STATE.rank = rows.findIndex(r => r.id === 'you') + 1;
  return RUN_STATE.rank;
}

/* v7.17.0: shared right-edge live rank rail (solo + online).
   prefix 'race' → #race-rank-rail*; 'pbr' → #pbr-rank-rail*.
   Rank 1 sits at the top; the 「你」 marker glides with CSS transition.
   leaders: optional [{name}, {name}] for #1 / #2 name chips. */
function paintRankRail(prefix, rank, field, leaders){
  const rail = document.getElementById(prefix + '-rank-rail');
  const scale = document.getElementById(prefix + '-rank-rail-scale');
  const you = document.getElementById(prefix + '-rank-rail-you');
  const pos = document.getElementById(prefix + '-rank-rail-pos');
  if (!rail || !scale || !you) return;
  const n = Math.max(1, field | 0);
  const place = Math.max(1, Math.min(n, rank | 0));
  if (scale.childElementCount !== n){
    let html = '';
    for (let i = 0; i < n; i++) html += '<i class="rank-rail-dot" aria-hidden="true"></i>';
    scale.innerHTML = html;
  }
  const dots = scale.children;
  for (let i = 0; i < dots.length; i++){
    dots[i].classList.toggle('lead1', i === 0);
    dots[i].classList.toggle('lead2', i === 1);
  }
  const pct = n <= 1 ? 0 : ((place - 1) / (n - 1)) * 100;
  you.style.top = pct.toFixed(2) + '%';
  if (pos) pos.textContent = String(place);
  you.classList.toggle('r1', place === 1);
  const lead1 = document.getElementById(prefix + '-lead1-name');
  const lead2 = document.getElementById(prefix + '-lead2-name');
  const L = Array.isArray(leaders) ? leaders : [];
  if (lead1){
    const n1 = (L[0] && L[0].name) ? String(L[0].name) : '–';
    lead1.textContent = n1;
    lead1.title = n1 === '–' ? '' : n1;
  }
  if (lead2){
    const n2 = (L[1] && L[1].name) ? String(L[1].name) : '–';
    lead2.textContent = n2;
    lead2.title = n2 === '–' ? '' : n2;
  }
  /* v7.20.0: legacy POS badge used to be updated only at race init, so it
     froze at rank 1 while the rail showed the live place. Keep both in sync. */
  const legacyNum = document.getElementById(prefix + '-rank');
  if (legacyNum && legacyNum.textContent !== String(place)) legacyNum.textContent = String(place);
  const legacyBadge = document.getElementById(prefix + '-rank-badge');
  if (legacyBadge) legacyBadge.classList.toggle('r1', place === 1);
  /* v7.28.1: announce place changes for solo + online via shared live region. */
  const liveId = prefix === 'pbr' ? 'pbr-status' : 'race-status';
  const live = document.getElementById(liveId);
  const prevPlace = rail.getAttribute('data-place');
  if (live && String(place) !== prevPlace){
    live.textContent = '名次 ' + place + ' / ' + n;
  }
  rail.hidden = false;
  rail.setAttribute('data-field', String(n));
  rail.setAttribute('data-place', String(place));
}

function soloRaceLeaders(){
  const rows = [{ id: 'you', name: '你', dist: RUN_STATE.dist, combo: RUN_STATE.combo }]
    .concat((RUN_STATE.racers || []).map(function (r) {
      return { id: r.id, name: r.zh || r.name || '對手', dist: r.dist, combo: r.combo || 0 };
    }));
  rows.sort(function (a, b) { return (b.dist - a.dist) || (b.combo - a.combo); });
  return rows.slice(0, 2).map(function (r) { return { name: r.name }; });
}

/* ============================== 實時競速引擎 ============================== */
function fmtRaceClock(sec){
  const s = Math.max(0, Math.ceil(sec));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
function startRaceTick(){
  preloadFull('img/skills/skill_golden spin.webp'); /* GOLDEN SPIN 全屏特效原圖(按鈕 .gs-thumb 已改縮圖,v6.11) */
  clearRaceTick();
  RUN_STATE.tickTimer = setInterval(raceTick, RUN_TICK_MS);
}
function clearRaceTick(){
  if (RUN_STATE.tickTimer){ clearInterval(RUN_STATE.tickTimer); RUN_STATE.tickTimer = null; }
}
function raceTick(){
  if (RUN_STATE.over){ clearRaceTick(); return; }
  const now = Date.now();
  /* v7.0.1:3・2・1・GO 倒數,期間唔推進。 */
  if (now < RUN_STATE.goAt){
    const countEl = $('#race-count3d');
    if (countEl) countEl.hidden = false;
    const num = $('#race-count3d-num');
    const left = RUN_STATE.goAt - now;
    const label = left > 2200 ? '3' : left > 1400 ? '2' : left > 600 ? '1' : 'GO';
    if (num && num.textContent !== label) num.textContent = label;
    const timerEl = $('#race-timer');
    if (timerEl) timerEl.textContent = fmtRaceClock(RUN_RACE_TIME);
    renderGoldenBtn();
    return;
  }
  if (!RUN_STATE.countedDown){
    RUN_STATE.countedDown = true;
    const countEl = $('#race-count3d');
    if (countEl) countEl.hidden = true;
    playSfx('ball_run_start', .42);
  }
  const t = (now - RUN_STATE.startTime) / 1000;
  const dt = RUN_TICK_MS / 1000;
  /* v7.0 Hybrid:基礎自動奔跑 + 答題爆發 + 踉蹌減速 */
  const bursting = now < RUN_STATE.burstUntil;
  const stumbling = now < RUN_STATE.stumbleUntil;
  /* v7.1.0: brake -> brief stop -> accelerate across the 0.9 s window,
     instead of an instantaneous full stop that looked like a glitch. */
  let stumbleMult = 1;
  if (stumbling){
    const k = Math.max(0, Math.min(1, 1 - (RUN_STATE.stumbleUntil - now) / RUN_STUMBLE_MS));
    stumbleMult = Math.max(0.06, Math.abs(Math.cos(Math.PI * k)));
  }
  /* 風向:每 18 秒轉一次;順風加速、逆風減速。 */
  if (now >= RUN_STATE.windUntil){
    RUN_STATE.windAngle = Math.random() * Math.PI * 2;
    RUN_STATE.windUntil = now + 18000;
  }
  const windInfo = (race3dMode && window.PBR3D && PBR3D.windInfo)
    ? PBR3D.windInfo(RUN_STATE.windAngle) : { factor: 1, bearing: 0 };
  const wind = windInfo.factor;
  RUN_STATE.windFactor = wind;
  updateWindHud(windInfo);
  /* v7.0.2:靠邊軟沙會減速,令搖桿有用。 */
  const surface = (race3dMode && window.PBR3D && PBR3D.surfaceFactor ? PBR3D.surfaceFactor() : 1);
  updateDraftHud();
  /* v7.5.0: gold horseshoe pickups grant a short speed boost. */
  if (race3dMode && window.PBR3D && PBR3D.consumeBoost){
    const boost = PBR3D.consumeBoost();
    if (boost){
      RUN_STATE.pickupUntil = now + 3000;
      playChime();
      /* v7.22.0: clearing a whole 3-pad arc gives +1 KM. */
      if (boost.arc){
        RUN_STATE.dist = Math.min(RUN_STATE.goal, RUN_STATE.dist + 1);
        runFloat3D('ARC +1 KM', true);
      }
    }
  }
  /* v7.0.6: obstacles and rider contact are soft penalties, never a full stop.
     v7.25.0: real hits slow harder/longer; near-miss no longer grants +KM
     (graze used to feel like "hitting accelerates"). */
  let contactMult = 1;
  if (race3dMode && window.PBR3D){
    if (PBR3D.consumePropHit && PBR3D.consumePropHit()){
      RUN_STATE.propStumbleUntil = now + 800;
      runFloat3D('撞到 — 減速', false);
    }
    /* Drain near-miss flags so they do not pile up; no distance reward. */
    if (PBR3D.consumeNearMiss) PBR3D.consumeNearMiss();
    if (PBR3D.consumeBumpHit) PBR3D.consumeBumpHit();
    if (PBR3D.bumpActive && PBR3D.bumpActive()) contactMult *= 0.9;
  }
  if (now < RUN_STATE.propStumbleUntil) contactMult *= 0.55;
  const playerSpeed = RUN_PLAYER_BASE_SPEED
    * (bursting ? (RUN_STATE.burstMult || RUN_BURST_MULT) : 1)
    * stumbleMult
    * surface
    * wind
    * (now < RUN_STATE.pickupUntil ? 1.6 : 1)
    * contactMult;
  RUN_STATE.dist += playerSpeed * (1 + RUN_WOBBLE_AMP * Math.sin(t * (Math.PI * 2 / 47))) * dt;
  /* AI:自動奔跑 + 各自答題衝刺(沿用 2D 節奏) */
  const sprintPhase = RUN_STATE.dist >= RUN_STATE.goal * 0.75
    || RUN_STATE.racers.some(r => r.dist >= RUN_STATE.goal * 0.75);
  for (const r of RUN_STATE.racers){
    if (r.dist >= RUN_STATE.goal) continue;
    const boosting = now < r.boostUntil;
    /* 風向同樣影響 AI，維持公平；全體在同一路段，方向差異可忽略。 */
    const spd = r.speed * (boosting ? RUN_AI_BOOST_MULT : 1) * (sprintPhase ? RUN_AI_SPRINT : 1)
      * (now < r.slowUntil ? RUN_STAND_SLOW_MULT : 1) * wind;
    r.dist += spd * (1 + RUN_WOBBLE_AMP * Math.sin(t * (Math.PI * 2 / r.wobblePeriod) + r.wobblePhase)) * dt;
    if (now >= r.nextAnswerAt){
      r.nextAnswerAt = now + RUN_AI_ANSWER_MIN + Math.random() * (RUN_AI_ANSWER_MAX - RUN_AI_ANSWER_MIN);
      if (Math.random() >= r.skip){
        const acc = Math.min(.98, sprintPhase ? r.acc + .05 : r.acc);
        const ok = Math.random() < acc;
        r.combo = ok ? r.combo + 1 : 0;
        /* v7.0.2:唔再瞬間加 1.5 KM,改成短暫加速,避免「閃到前面」。 */
        if (ok){ r.boostUntil = now + RUN_AI_BOOST_MS; }
      }
    }
  }
  renderStandBtn();
  /* 倒數計時 */
  RUN_STATE.timeLeft = Math.max(0, RUN_RACE_TIME - t);
  while (t >= RUN_STATE.ghostNextSec){
    RUN_STATE.ghostSamples.push(Math.round(RUN_STATE.dist * 10) / 10);
    RUN_STATE.ghostNextSec += 3;
  }
  RUN_STATE.ghostDist = RUN_STATE.pbGhost ? sampleGhostDist(RUN_STATE.pbGhost, t) : null;
  const pbChip = $('#race-pb-chip');
  if (pbChip){
    if (RUN_STATE.pbGhost && RUN_STATE.ghostDist != null){
      const diff = RUN_STATE.dist - RUN_STATE.ghostDist;
      pbChip.hidden = false;
      pbChip.className = 'race-pb-chip ' + (diff >= 0 ? 'ahead' : 'behind');
      pbChip.textContent = 'PB ' + (diff >= 0 ? '+' : '') + diff.toFixed(1) + ' KM';
    } else {
      pbChip.hidden = true;
    }
  }
  /* 畫面更新 */
  updateRacePositions();
  renderGoldenBtn(); /* 爆發中 / CD 倒數 / 就緒 每 tick 更新 */
  recomputeRank();
  paintRankRail('race', RUN_STATE.rank, RUN_STATE.racers.length + 1, soloRaceLeaders());
  renderRaceGap();
  updateRaceCorner();
  updateRaceDist();
  /* Solo reusable hit-shake: vibrate the player horse while stumbling (wrong answer).
     Stand-hit on AI targets is handled inside PBR3D.standBurst → hitShake. */
  if (race3dMode && window.PBR3D && PBR3D.hitShake && stumbling){
    const rem = RUN_STATE.stumbleUntil - now;
    if (rem > 40) PBR3D.hitShake(0, rem);
  }
  const statusEl = $('#race-status');
  if (statusEl && RUN_STATE.rank !== RUN_STATE.prevRank){
    statusEl.textContent = '名次 ' + RUN_STATE.rank + ' / ' + (RUN_STATE.racers.length + 1);
  }
  if ((now - RUN_STATE.goAt) > 3000){
    if (RUN_STATE.rank < RUN_STATE.prevRank){
      RUN_STATE.overtakes += (RUN_STATE.prevRank - RUN_STATE.rank);
    }
    if (RUN_STATE.rank !== RUN_STATE.prevRank && (now - RUN_STATE.calloutAt) > 2500){
      if (showRaceRankCallout('race-arena', RUN_STATE.rank, RUN_STATE.prevRank)){
        RUN_STATE.calloutAt = now;
      }
    }
  }
  /* v7.0.1:名次變動只保留低頻視覺提示,唔再播放答對/答錯音效。 */
  /* v7.0.6: with 10 rivals the rank changes constantly; only a lead change
     gets a (weak) flash, and at most once every five seconds. */
  if ((now - RUN_STATE.goAt) > 1500 && RUN_STATE.rank !== RUN_STATE.prevRank
      && (RUN_STATE.rank === 1 || RUN_STATE.prevRank === 1)
      && (now - RUN_STATE.rankFxAt) > 5000){
    flashScreen(RUN_STATE.rank > RUN_STATE.prevRank ? '#e74c3c' : '#FFD700', true);
    RUN_STATE.rankFxAt = now;
  }
  RUN_STATE.prevRank = RUN_STATE.rank;
  /* 結束判定:達標立即結束 / 時間到按距離排名 */
  if (RUN_STATE.dist >= RUN_STATE.goal || RUN_STATE.racers.some(r => r.dist >= RUN_STATE.goal)){
    return finishRun();
  }
  if (RUN_STATE.timeLeft <= 0) return finishRun(true);
}
function updateRacePositions(){
  if (race3dMode) pushRace3D();
}

/* v6.16:顯示與最接近對手嘅差距,加強被追趕感 */
function renderRaceGap(){
  const el = $('#race-gap');
  if (!el) return;
  const ahead = RUN_STATE.racers.filter(r => r.dist > RUN_STATE.dist).sort((a, b) => a.dist - b.dist)[0];
  const behind = RUN_STATE.racers.filter(r => r.dist <= RUN_STATE.dist).sort((a, b) => b.dist - a.dist)[0];
  const nm = r => (r.name || '').split(' ')[0];
  if (ahead){
    el.textContent = '▲ ' + nm(ahead) + ' +' + (ahead.dist - RUN_STATE.dist).toFixed(1) + ' KM';
    el.className = 'race-gap behind';
  } else if (behind){
    el.textContent = '▼ 領先 ' + nm(behind) + ' +' + (RUN_STATE.dist - behind.dist).toFixed(1) + ' KM';
    el.className = 'race-gap ahead';
  } else {
    el.textContent = '';
    el.className = 'race-gap';
  }
}

/* v7.0.7: right-side distance-to-finish readout (remaining km + progress). */
function updateRaceDist(){
  const txt = $('#race-dist-text');
  if (!txt) return;
  const goal = RUN_STATE.goal || RUN_DIST_GOAL;
  const label = '已跑 ' + Math.round(RUN_STATE.dist) + ' / ' + Math.round(goal) + ' KM';
  if (txt.textContent !== label) txt.textContent = label;
  const fillEl = $('#race-dist-fill');
  if (fillEl) fillEl.style.width = Math.max(0, Math.min(100, RUN_STATE.dist / goal * 100)).toFixed(1) + '%';
}

/* v7.2.0: DOM float anchored above the player's horse in 3D. */
function runFloat3D(text, gold){
  const arena = $('#race-arena');
  if (!arena) return;
  const pos = (window.PBR3D && PBR3D.horseScreenPos) ? PBR3D.horseScreenPos() : { x: 0.5, y: 0.5 };
  const el = document.createElement('div');
  el.className = 'run-float3d' + (gold ? ' gold' : '');
  el.textContent = text;
  el.style.left = Math.max(6, Math.min(94, pos.x * 100)).toFixed(1) + '%';
  el.style.top = Math.max(8, Math.min(80, pos.y * 100)).toFixed(1) + '%';
  arena.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}

/* v7.22.1: classroom-readable verdict chip on the race arena after the card closes. */
function showRaceVerdictToast(text, good, hostId){
  if (!text) return;
  const arena = document.getElementById(hostId || 'race-arena') || $('#race-arena') || $('#pbr-arena');
  if (!arena) return;
  const prev = arena.querySelector('.race-verdict-toast');
  if (prev) prev.remove();
  const el = document.createElement('div');
  el.className = 'race-verdict-toast' + (good ? '' : ' bad');
  el.textContent = text;
  arena.appendChild(el);
  setTimeout(() => { if (el.parentNode) el.remove(); }, 1000);
}
window.showRaceVerdictToast = showRaceVerdictToast;

function showRaceRankCallout(hostId, nextRank, prevRank){
  if (!nextRank || !prevRank || nextRank === prevRank) return false;
  let text = '', cls = '';
  if (nextRank < prevRank && nextRank === 1){
    text = '★ 領先全場 #1';
    cls = 'lead';
    playOvertakeTone(true);
  } else if (nextRank < prevRank){
    text = '▲ 超車！第 ' + nextRank + ' 名';
    cls = 'up';
    playOvertakeTone(false);
  } else if (prevRank <= 3 && nextRank > 3){
    text = '▼ 跌至第 ' + nextRank + ' 名';
    cls = 'down';
  } else {
    return false;
  }
  const arena = document.getElementById(hostId || 'race-arena') || $('#race-arena') || $('#pbr-arena');
  if (!arena) return false;
  const prev = arena.querySelector('.race-rank-callout');
  if (prev) prev.remove();
  const el = document.createElement('div');
  el.className = 'race-rank-callout ' + cls;
  el.setAttribute('aria-hidden', 'true');
  el.textContent = text;
  arena.appendChild(el);
  setTimeout(() => { if (el.parentNode) el.remove(); }, 1550);
  return true;
}
window.showRaceRankCallout = showRaceRankCallout;

function raceAdvance(){
  if (RUN_STATE.over) return;
  /* v7.22.1: always clear the question lock so a cancelled/stale close cannot
     leave skills disabled with no card on screen. */
  RUN_STATE.questionOpen = false;
  if (RUN_STATE.dist >= RUN_STATE.goal || RUN_STATE.racers.some(r => r.dist >= RUN_STATE.goal)){
    return finishRun();
  }
  /* v7.9.0: never re-ask inside one race. Pick the next unserved question;
     only reshuffle after the whole pool is exhausted. */
  const n = RUN_STATE.questions.length;
  let next = -1;
  for (let k = 1; k <= n; k++){
    const idx = (RUN_STATE.qIdx + k) % n;
    if (!RUN_STATE.served[questionKey(RUN_STATE.questions[idx])]){ next = idx; break; }
  }
  if (next < 0){
    RUN_STATE.served = {};
    RUN_STATE.questions = buildRoutePool(RUN_STATE.route);
    if (!RUN_STATE.questions.length){ finishRun(); return; }
    next = RUN_STATE.questions.length > 1 && questionKey(RUN_STATE.questions[0]) === RUN_STATE.lastQKey ? 1 : 0;
  }
  RUN_STATE.qIdx = next;
  /* v7.0.1:冇自動題目閘;答完之後重設狀態。 */
  RUN_STATE.busy = false;
  RUN_STATE.answered = false;
  pushRace3D();
}

function finishRun(byTime){
  if (RUN_STATE.over) return;
  RUN_STATE.over = true;
  RUN_STATE.busy = false;
  RUN_STATE.questionOpen = false;
  clearRaceAnswerCloseTimer();
  clearRaceTick();
  const consoleEl = $('#race-console');
  if (consoleEl) consoleEl.classList.remove('open');
  try { if (window.PBR3D && PBR3D.setQuizShield) PBR3D.setQuizShield(false); } catch (e) {}
  pushRace3D();
  const rank = recomputeRank();
  const reached = RUN_STATE.dist >= RUN_STATE.goal;
  /* v7.7.0: never award PERFECT for a run with no answered questions. */
  const perfect = RUN_STATE.wrong === 0 && RUN_STATE.answeredCount > 0;
  save.runRaces++;
  if (rank === 1) save.runWins++;
  if (save.runBestRank === null || rank < save.runBestRank) save.runBestRank = rank;
  save.runBestCombo = Math.max(save.runBestCombo, RUN_STATE.maxCombo);
  save.runTotalCorrect += RUN_STATE.correct;
  save.runTotalQuestions += RUN_STATE.answeredCount;
  if (!save.routeRanks) save.routeRanks = {};
  save.routeRanks[RUN_STATE.routeIdx] = rank;
  save.runState = null;
  /* v7.17.0: solo has 18 rivals (19 on the track); keep a defined XP for every place. */
  const XP_BY_RANK = [
    120, 90, 70, 55, 45, 38, 32, 27, 22, 17,
    14, 12, 11, 10, 9, 8, 7, 6, 5
  ];
  const xpGain = (XP_BY_RANK[Math.max(1, Math.min(XP_BY_RANK.length, rank)) - 1] || 5)
    + RUN_STATE.maxCombo * 5 + Math.round(RUN_STATE.dist);
  const ups = gainXP(xpGain);
  if (ups.length) playSound('levelup');
  const elapsedSec = RUN_STATE.goAt ? Math.max(0, (Date.now() - RUN_STATE.goAt) / 1000) : RUN_RACE_TIME;
  const newPB = reached ? saveRunGhost(RUN_STATE.route, elapsedSec, RUN_STATE.ghostSamples.concat([RUN_STATE.goal])) : false;
  checkRunMilestones(rank, reached, perfect, RUN_STATE.maxCombo, {
    overtakes: RUN_STATE.overtakes,
    wrong: RUN_STATE.wrong,
    answered: RUN_STATE.answeredCount,
    elapsedSec,
  });
  persist({ immediate: true });

  try{
    if (window.SupabaseAPI && SupabaseAPI.isConfigured && window.SupabaseAuth && SupabaseAuth.user){
      SupabaseAPI.recordRunResult(rank, Math.round(RUN_STATE.dist), RUN_STATE.answeredCount, RUN_STATE.maxCombo, save.level);
    }
  }catch(e){}

  playSfx('win', .48);
  flashScreen('#FFD700');
  $('#rr-stamp').textContent = rank;
  $('#rr-stamp').className = 'rr-stamp r' + rank;
  $('#rr-dots').innerHTML = RUN_STATE.results.map((r, idx) => '<div class="dot ' + (r ? 'done' : 'wrong') + '" role="img" aria-label="第 ' + (idx + 1) + ' 題：' + (r ? '答對' : '答錯') + '"></div>').join('');
  $('#rr-stats').innerHTML = [
    [RUN_STATE.answeredCount ? (RUN_STATE.correct + ' / ' + RUN_STATE.answeredCount) : '未作答', '答對 ACCURACY'],
    [RUN_STATE.maxCombo, '最佳連打 MAX COMBO'],
    [Math.round(RUN_STATE.dist) + ' / ' + RUN_STATE.goal + ' KM', '最終距離 DISTANCE'],
    [RUN_STATE.goldenUses, '黃金迴旋 GOLDEN'],
  ].map(x => '<div class="rs-item"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>').join('');
  const notices = [];
  notices.push('<div class="notice">+' + xpGain + ' EXP 獲得</div>');
  if (byTime && !reached) notices.push('<div class="notice">時間到 TIME UP — 以最終距離排名</div>');
  if (reached) notices.push('<div class="notice lv">衝線 ' + RUN_STATE.goal + ' KM — 黃金迴旋的勝利!</div>');
  if (newPB) notices.push('<div class="notice lv">★ 刷新個人最佳紀錄 PB（' + elapsedSec.toFixed(1) + ' 秒）</div>');
  if (rank === 1) notices.push('<div class="notice lv">第一名完賽</div>');
  if (perfect) notices.push('<div class="notice lv">★ 零失誤 PERFECT ★</div>');
  if (ups.length) notices.push('<div class="notice lv">LEVEL UP! → LV.' + ups.join(', ') + '</div>');
  try{
    if (window.SupabaseAuth && SupabaseAuth.isConfigured){
      notices.push(SupabaseAuth.user
        ? '<div class="notice">成績已上傳 SCORE UPLOADED ✓</div>'
        : '<div class="notice">未登入 — 登入以保存戰績並參與排行榜</div>');
    }
  }catch(e){}
  $('#rr-notices').innerHTML = notices.join('');
  const mBox = $('#rr-mistakes');
  const mList = $('#rr-mistakes-list');
  const mSum = $('#rr-mistakes-summary');
  const mistakes = Array.isArray(RUN_STATE.mistakes) ? RUN_STATE.mistakes : [];
  if (mBox && mList) {
    if (mistakes.length) {
      mBox.hidden = false;
      mBox.open = false;
      if (mSum) mSum.textContent = '本場錯題重溫（' + mistakes.length + ' 題）';
      mList.innerHTML = mistakes.map((m, idx) =>
        '<div class="rr-mistake-item"><div class="rr-mistake-q">' + (idx + 1) + '. ' + esc(m.q) + '</div>' +
        '<div><span class="rr-mistake-you">你答：' + esc(m.picked) + '</span>' +
        '<span class="rr-mistake-ans">正解：' + esc(m.answer) + '</span></div></div>'
      ).join('');
      if (typeof renderMathInElement === 'function') {
        renderMathInElement(mList, { delimiters:[
          {left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},
          {left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true},
        ], throwOnError:false });
      }
    } else {
      mBox.hidden = true;
      mList.innerHTML = '';
    }
  }
  openOverlay('overlay-run-result', '#btn-run-again');
  for (let k = 0; k < 8; k++) setTimeout(() => spawnMenace(Math.random()*80+10, Math.random()*50+10, 2.4), k*140);
}

function checkRunMilestones(rank, reached, perfect, maxCombo, extra){
  var combo = maxCombo != null ? maxCombo : (RUN_STATE && RUN_STATE.maxCombo);
  var ex = extra || {};
  unlockAchv('run_first');
  if (rank === 1) unlockAchv('run_win');
  if (rank <= 3) unlockAchv('run_podium');
  if ((combo || 0) >= 10) unlockAchv('run_combo10');
  if (reached) unlockAchv('run_clear');
  if (reached && perfect) unlockAchv('run_perfect');
  if ((ex.overtakes || 0) >= 5) unlockAchv('run_overtake5');
  if ((ex.wrong || 0) === 0 && (ex.answered || 0) >= 3) unlockAchv('run_nowrong');
  if (reached && ex.elapsedSec > 0 && ex.elapsedSec <= 90) unlockAchv('run_sub90');
}

/* v7.27.0: online finish — local counters + achv toast. Server writes public.results.
   Does not unlock courses, does not grant XP, does not insert a second RUN row. */
function applyOnlineRunFinish(stats){
  var rank, reached, answered, perfect, combo, uses;
  if (!stats) return;
  rank = Math.max(1, Number(stats.rank) || 99);
  reached = (Number(stats.dist) || 0) >= RUN_DIST_GOAL;
  answered = Number(stats.answered) || 0;
  perfect = (Number(stats.wrong) || 0) === 0 && answered > 0;
  combo = Number(stats.maxCombo) || 0;
  uses = Number(stats.goldenUses) || 0;
  save.runRaces++;
  if (rank === 1) save.runWins++;
  if (save.runBestRank === null || rank < save.runBestRank) save.runBestRank = rank;
  save.runBestCombo = Math.max(save.runBestCombo || 0, combo);
  save.runTotalCorrect += Number(stats.correct) || 0;
  save.runTotalQuestions += answered;
  if (uses >= 1) unlockAchv('run_spin');
  checkRunMilestones(rank, reached, perfect, combo, {
    overtakes: Number(stats.overtakes) || 0,
    wrong: Number(stats.wrong) || 0,
    answered: answered,
    elapsedSec: Number(stats.elapsedSec) || 0,
  });
  persist({ immediate: true });
}
window.applyOnlineRunFinish = applyOnlineRunFinish;

let topicPickerMode = 'run';
function openBallRun(){
  topicPickerMode = 'run';
  if (save.runState && !save.runState.done){
    save.runState = null;
    persist();
  }
  openRouteSelect('run');
}

function openRouteSelect(){
  topicPickerMode = 'run';
  showScreen('routes');
  playSound('open');
  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(() => { try { if (window.PBR3D && PBR3D.prewarm) PBR3D.prewarm(); } catch (e) {} }, { timeout: 1200 });
  } else {
    setTimeout(() => { try { if (window.PBR3D && PBR3D.prewarm) PBR3D.prewarm(); } catch (e) {} }, 250);
  }
}
function renderRoutesScreen(){
  const titleEl = $('#screen-routes .screen-title');
  const subEl = $('#screen-routes .screen-sub');
  const backEl = $('#btn-routes-back');
  const startEl = $('#btn-run-topics-start');
  if (titleEl) titleEl.innerHTML = 'BALL RUN<span class="screen-title-zh">自選課題</span>';
  if (subEl) subEl.textContent = '按領域分組選擇科學家課題，最少 2 個、最多 10 個。混合選擇時，賽道主題跟隨第一個課題所屬領域。';
  if (backEl) backEl.textContent = '返回 BALL RUN';
  if (startEl) startEl.textContent = '全速起跑 START';
  renderRunTopicPick();
}

/* v7.11.0: solo topic picker — one card per scientist topic, grouped by domain. */
let pickedRunTopics = [];
let RUN_TOPIC_MAP = null;
let LAST_RUN_CUSTOM = null; /* v7.22.0: one-click retry with the same topic bank. */
const LAST_TOPICS_KEY = 'pba_last_topics_v1';
function readLastTopics(){
  try {
    const raw = localStorage.getItem(LAST_TOPICS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) return [];
    const map = runTopicMap();
    const out = [];
    arr.forEach(id => {
      const tid = String(id || '');
      if (tid && map[tid] && out.indexOf(tid) < 0 && out.length < 10) out.push(tid);
    });
    return out;
  } catch (e) { return []; }
}
function saveLastTopics(ids){
  if (!Array.isArray(ids) || !ids.length) return;
  try { localStorage.setItem(LAST_TOPICS_KEY, JSON.stringify(ids.slice(0, 10))); } catch (e) {}
}

function runTopicGroups(){
  const groups = [];
  ZONES.forEach(z => {
    const items = [];
    scientistsInZone(z.id).forEach(sc => {
      topicsOf(sc).filter(t => stageTypeOf(t) === 'concept').forEach(t => {
        items.push({ tid: t.id, topic: t, sc, zone: z });
      });
    });
    if (items.length) groups.push({ zone: z, items: items });
  });
  return groups;
}
function runTopicItems(){
  const out = [];
  runTopicGroups().forEach(g => { g.items.forEach(x => out.push(x)); });
  return out;
}
function runTopicMap(){
  if (RUN_TOPIC_MAP) return RUN_TOPIC_MAP;
  RUN_TOPIC_MAP = {};
  runTopicItems().forEach(x => { RUN_TOPIC_MAP[x.tid] = x; });
  return RUN_TOPIC_MAP;
}
function runTopicCardHTML(item, picked){
  const sc = item.sc, t = item.topic;
  const en = t.en || t.zh || item.tid;
  const sciEn = sc.englishName || sc.id;
  const sciZh = sc.chineseName || '';
  const bg = sc.file ? thumbOf(selectCardFile(sc)) : '';
  return '<div class="sci-card topic-card' + (picked ? ' picked' : '') + '" role="button" tabindex="0" data-topic="' + esc(item.tid) + '" data-sid="' + esc(sc.id) + '" aria-pressed="' + (picked ? 'true' : 'false') + '" aria-label="' + esc(en + ' — ' + sciEn + ' — ' + item.tid) + '">' +
    (bg ? '<img class="topic-bg" src="' + esc(bg) + '" alt="" width="960" height="540" loading="lazy" decoding="async" aria-hidden="true">' : '') +
    '<div class="topic-shade" aria-hidden="true"></div>' +
    '<div class="topic-body">' +
      '<span class="topic-code">' + esc(item.tid) + '</span>' +
      '<div class="topic-name-en">' + esc(en) + '</div>' +
      '<div class="topic-sci"><span class="topic-sci-label">SCIENTIST</span> <span class="topic-sci-en">' + esc(sciEn) + '</span>' +
      (sciZh ? '<span class="topic-sci-zh"> / ' + esc(sciZh) + '</span>' : '') +
      '</div>' +
    '</div></div>';
}
let activeRunZoneId = MAIN_ZONE_IDS[0];
function renderRunTopicTabs(mainGroups){
  const tabsEl = $('#run-topic-tabs');
  if (!tabsEl) return;
  if (!mainGroups.some(g => g.zone.id === activeRunZoneId) && mainGroups[0]) {
    activeRunZoneId = mainGroups[0].zone.id;
  }
  tabsEl.innerHTML = mainGroups.map(g => {
    const cnt = g.items.filter(it => pickedRunTopics.indexOf(it.tid) >= 0).length;
    const active = g.zone.id === activeRunZoneId;
    return '<button type="button" class="topic-tab' + (active ? ' active' : '') + '" role="tab" aria-selected="' + active + '" data-zone-tab="' + esc(g.zone.id) + '" style="--zc:' + esc(g.zone.color || '#c9a84c') + '">' +
      '<span class="topic-tab-dot" aria-hidden="true"></span>' +
      '<span class="tab-en-full">' + esc(g.zone.en || g.zone.zh || g.zone.id) + '</span>' +
      '<span class="tab-en-short">' + esc(ZONE_SHORT_EN[g.zone.id] || g.zone.en || g.zone.id) + '</span>' +
      '<span class="topic-tab-badge">' + (cnt ? cnt : '') + '</span></button>';
  }).join('');
}
function renderRunTopicTray(){
  const tray = $('#run-topic-tray');
  if (!tray) return;
  if (!pickedRunTopics.length){ tray.hidden = true; tray.innerHTML = ''; return; }
  const map = runTopicMap();
  tray.hidden = false;
  tray.innerHTML = '<span class="topic-tray-label">已選課題（點選移除）：</span>' +
    pickedRunTopics.map((tid, idx) => {
      const it = map[tid];
      const lbl = it ? (it.topic.en || it.topic.zh || tid) : tid;
      return '<button type="button" class="topic-chip" data-remove-topic="' + esc(tid) + '"><b>' + (idx === 0 ? '★' : '#' + (idx + 1)) + '</b><span>' + esc(lbl) + '</span><i aria-hidden="true">×</i></button>';
    }).join('');
}
function renderRunTopicPick(){
  const grid = $('#run-topic-grid');
  if (!grid) return;
  const map = runTopicMap();
  pickedRunTopics = pickedRunTopics.filter(tid => map[tid]);
  const allGroups = runTopicGroups();
  const mainGroups = MAIN_ZONE_IDS.map(id => allGroups.find(g => g.zone.id === id)).filter(Boolean);
  renderRunTopicTabs(mainGroups);
  const cur = mainGroups.find(g => g.zone.id === activeRunZoneId) || mainGroups[0];
  if (cur) {
    const cards = cur.items.map(item => runTopicCardHTML(item, pickedRunTopics.indexOf(item.tid) >= 0)).join('');
    const allPicked = cur.items.length > 0 && cur.items.every(item => pickedRunTopics.indexOf(item.tid) >= 0);
    grid.innerHTML = '<div class="sci-group run-topic-group" style="--zc:' + esc(cur.zone.color || '#999') + '">' +
      '<h3><span class="sg-en">' + esc(cur.zone.en || '') + '</span><span class="sg-zh">' + esc(cur.zone.zh || '') + '</span>' +
      '<button type="button" class="sg-zone-toggle" data-zone-toggle="' + esc(cur.zone.id) + '">' + (allPicked ? '取消本領域' : '全選本領域') + '</button></h3>' +
      '<div class="sci-grid">' + cards + '</div></div>';
  } else {
    grid.innerHTML = '';
  }
  updateRunTopicNote();
}
function toggleRunZone(zid){
  const grp = runTopicGroups().find(g => g.zone.id === zid);
  if (!grp) return;
  const allPicked = grp.items.every(item => pickedRunTopics.indexOf(item.tid) >= 0);
  let limitHit = false;
  if (allPicked){
    const drop = new Set(grp.items.map(item => item.tid));
    pickedRunTopics = pickedRunTopics.filter(tid => !drop.has(tid));
  } else {
    for (let i = 0; i < grp.items.length; i++){
      const tid = grp.items[i].tid;
      if (pickedRunTopics.indexOf(tid) >= 0) continue;
      if (pickedRunTopics.length >= 10){ limitHit = true; break; }
      pickedRunTopics.push(tid);
    }
  }
  renderRunTopicPick();
  if (limitHit) updateRunTopicNote(true);
}
function updateRunTopicNote(limitHit){
  const note = $('#run-topic-note');
  const n = pickedRunTopics.length;
  if (note){
    note.textContent = limitHit
      ? ('已選 ' + n + ' / 10 · 最多 10 個')
      : ('已選 ' + n + ' / 10 · 最少 2 個課題');
  }
  const btn = $('#btn-run-topics-start');
  if (btn){
    btn.disabled = n < 2;
    btn.title = n < 2 ? '至少選 2 個課題' : '';
  }
  const clearBtn = $('#btn-run-topics-clear');
  if (clearBtn) clearBtn.disabled = n === 0;
  const lastBtn = $('#btn-run-topics-last');
  if (lastBtn) lastBtn.disabled = !readLastTopics().length;
  const cards = document.querySelectorAll('#run-topic-grid .sci-card[data-topic]');
  cards.forEach(c => {
    const idx = pickedRunTopics.indexOf(c.getAttribute('data-topic'));
    if (idx === 0) c.setAttribute('data-pick-order', '★ 主賽道');
    else if (idx > 0) c.setAttribute('data-pick-order', '#' + (idx + 1));
    else c.removeAttribute('data-pick-order');
  });
  const allGroups = runTopicGroups();
  const mainGroups = MAIN_ZONE_IDS.map(id => allGroups.find(g => g.zone.id === id)).filter(Boolean);
  renderRunTopicTabs(mainGroups);
  renderRunTopicTray();
}
function toggleRunTopic(tid, card){
  const i = pickedRunTopics.indexOf(tid);
  if (i >= 0) pickedRunTopics.splice(i, 1);
  else if (pickedRunTopics.length >= 10){ updateRunTopicNote(true); return; }
  else pickedRunTopics.push(tid);
  if (card){
    const on = pickedRunTopics.indexOf(tid) >= 0;
    card.classList.toggle('picked', on);
    card.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  updateRunTopicNote();
}
function startRunTopics(){
  if (pickedRunTopics.length < 2) return;
  const map = runTopicMap();
  const picked = pickedRunTopics.map(tid => map[tid]).filter(Boolean);
  if (picked.length < 2) return;
  const first = picked[0];
  const z = first.zone;
  const sids = [];
  picked.forEach(x => { if (sids.indexOf(x.sc.id) < 0) sids.push(x.sc.id); });
  const custom = {
    zone: z.id, en: 'MIXED', zh: picked.length + ' 個課題', custom: true,
    descZh: '', color: z.color || '#c9a84c', topic: z.topic || '',
    sids, topics: picked.map(x => x.tid), bg: first.sc.file || '',
  };
  LAST_RUN_CUSTOM = custom;
  saveLastTopics(custom.topics);
  const begin = () => initRace(-1, custom);
  if (window.PBARunBrief && PBARunBrief.maybeShow) PBARunBrief.maybeShow(begin);
  else begin();
}

function bindRaceButtons(){
  const routesBack = $('#btn-routes-back');
  if (routesBack) routesBack.onclick = () => {
    playSound('click');
    if (window.PBROnline && PBROnline.openMode) PBROnline.openMode(); else showScreen('home');
  };
  const routesHome = $('#btn-routes-home');
  if (routesHome) routesHome.onclick = () => {
    playSound('click');
    showScreen('home');
  };
  const topicStart = $('#btn-run-topics-start');
  if (topicStart) topicStart.onclick = startRunTopics;
  const topicLast = $('#btn-run-topics-last');
  if (topicLast) topicLast.onclick = () => {
    const prev = readLastTopics();
    if (!prev.length) return;
    playSound('click');
    pickedRunTopics = prev;
    renderRunTopicPick();
  };
  const topicRandom = $('#btn-run-topics-random');
  if (topicRandom) topicRandom.onclick = () => {
    const pool = runTopicGroups()
      .filter(g => MAIN_ZONE_IDS.indexOf(g.zone.id) >= 0)
      .flatMap(g => g.items.map(it => it.tid));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    pickedRunTopics = pool.slice(0, 6);
    playSound('click');
    renderRunTopicPick();
  };
  const topicClear = $('#btn-run-topics-clear');
  if (topicClear) topicClear.onclick = () => {
    if (!pickedRunTopics.length) return;
    playSound('click');
    pickedRunTopics = [];
    renderRunTopicPick();
  };
  const topicTabs = $('#run-topic-tabs');
  if (topicTabs) {
    topicTabs.addEventListener('click', e => {
      const b = e.target.closest('.topic-tab[data-zone-tab]');
      if (!b) return;
      activeRunZoneId = b.getAttribute('data-zone-tab');
      playSound('click');
      renderRunTopicPick();
    });
  }
  const topicTray = $('#run-topic-tray');
  if (topicTray) {
    topicTray.addEventListener('click', e => {
      const b = e.target.closest('.topic-chip[data-remove-topic]');
      if (!b) return;
      const tid = b.getAttribute('data-remove-topic');
      const idx = pickedRunTopics.indexOf(tid);
      if (idx >= 0) {
        pickedRunTopics.splice(idx, 1);
        playSound('click');
        renderRunTopicPick();
      }
    });
  }
  const topicGrid = $('#run-topic-grid');
  if (topicGrid){
    topicGrid.addEventListener('click', e => {
      const node = e.target;
      const zBtn = node && node.closest ? node.closest('.sg-zone-toggle[data-zone-toggle]') : null;
      if (zBtn && topicGrid.contains(zBtn)){
        playSound('click');
        toggleRunZone(zBtn.getAttribute('data-zone-toggle'));
        return;
      }
      const card = node && node.closest ? node.closest('.sci-card[data-topic]') : null;
      if (card && topicGrid.contains(card)) toggleRunTopic(card.getAttribute('data-topic'), card);
    });
    topicGrid.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const node = e.target;
      const card = node && node.closest ? node.closest('.sci-card[data-topic]') : null;
      if (!card || !topicGrid.contains(card)) return;
      e.preventDefault();
      card.click();
    });
  }
  const b = $('#btn-golden-spin');
  if (b) b.onclick = () => { playSound('click'); useGoldenSpin(); };
  const burst = $('#race-btn-burst');
  if (burst) burst.onclick = () => { playSound('click'); useGoldenSpin(); };
  const stand = $('#race-btn-stand');
  if (stand) stand.onclick = () => { playSound('click'); useStandAttack(); };
  $('#btn-run-retreat').onclick = async () => {
    const ok = await showConfirm({ title: '撤退 RETREAT', msg: '確定要撤退嗎？本場進度將不會保存。\nRetreat from this race? Your progress will not be saved.', okText: '撤退 RETREAT', danger: true });
    if (!ok) return;
    playSfx('retreat', .5); retreatFX();
    setTimeout(() => goHome('home', 'retreat'), 600);
  };
  $('#btn-run-again').onclick = () => {
    playSound('open');
    hideOverlay('overlay-run-result');
    /* v7.22.0: retry reuses the last topic bank instead of the picker. */
    if (LAST_RUN_CUSTOM) initRace(-1, LAST_RUN_CUSTOM);
    else openBallRun();
  };
  const runChange = $('#btn-run-change');
  if (runChange) runChange.onclick = () => {
    playSound('click');
    hideOverlay('overlay-run-result');
    openBallRun();
  };
  $('#btn-run-home').onclick = () => {
    playSound('click');
    hideOverlay('overlay-run-result');
    goHome('home');
  };
}

/* ============================== DEX ============================== */
let dexFilter = 'ALL';
let dexStatus = 'ALL';
function isDexAllS(s){
  const d = save.defeated[s.id];
  if (!d) return false;
  const topics = topicsOf(s);
  const res = d.topics;
  if (res) return !!(topics.length && topics.every(t => res[t.id] && res[t.id].rank === 'S'));
  return d.rank === 'S';
}
function renderDex(){
  const _dexPool = mainScientists();
  const _dc2 = mainDefeatedCount();
  const _dt2 = _dexPool.length;
  const filterEl = $('#dex-filter');
  const zoneCounts = {};
  mainZones().forEach(z => {
    const zList = scientistsInZone(z.id);
    zoneCounts[z.id] = { total: zList.length, done: zList.filter(s => !!save.defeated[s.id]).length };
  });
  const unlockedN = _dexPool.filter(s => !!save.defeated[s.id]).length;
  const lockedN = _dexPool.length - unlockedN;
  const needSN = _dexPool.filter(s => !isDexAllS(s)).length;

  if (filterEl){
    filterEl.style.display = '';
    const orderedZones = mainZones();
    const zoneBtns = '<button type="button" class="'+(dexFilter==='ALL'?'on':'')+'" data-dex-zone="ALL" aria-pressed="'+(dexFilter==='ALL')+'">All <span class="df-count">'+_dc2+'/'+_dt2+'</span></button>' +
      orderedZones.map(z => {
        const c = zoneCounts[z.id] || { done: 0, total: 0 };
        const on = dexFilter === z.id;
        return '<button type="button" class="'+(on?'on':'')+'" data-dex-zone="'+esc(z.id)+'" aria-pressed="'+on+'">'+
          '<span class="df-dot" style="background:'+esc(z.color)+'" aria-hidden="true"></span>'+
          '<span class="tab-en-full">'+esc(z.en)+'</span><span class="tab-en-short">'+esc(ZONE_SHORT_EN[z.id]||z.en)+'</span>'+
          ' <span class="df-count">'+c.done+'/'+c.total+'</span></button>';
      }).join('');
    const statusItems = [
      { id: 'ALL', label: 'All Status', count: _dexPool.length },
      { id: 'UNLOCKED', label: 'Unlocked', count: unlockedN },
      { id: 'LOCKED', label: 'Locked', count: lockedN },
      { id: 'NEED_S', label: 'Not S', count: needSN },
    ];
    const statusBtns = statusItems.map(st => {
      const on = dexStatus === st.id;
      return '<button type="button" class="'+(on?'on':'')+'" data-dex-status="'+st.id+'" aria-pressed="'+on+'">'+
        esc(st.label)+' <span class="df-count">'+st.count+'</span></button>';
    }).join('');
    filterEl.innerHTML =
      '<div class="dex-filter-row dex-filter-zones" role="group" aria-label="按領域篩選">'+zoneBtns+'</div>'+
      '<div class="dex-filter-row dex-filter-status" role="group" aria-label="按狀態篩選">'+statusBtns+'</div>';
    filterEl.querySelectorAll('[data-dex-zone]').forEach(btn => {
      btn.addEventListener('click', () => { playSound('click'); dexFilter = btn.dataset.dexZone || 'ALL'; renderDex(); });
    });
    filterEl.querySelectorAll('[data-dex-status]').forEach(btn => {
      btn.addEventListener('click', () => { playSound('click'); dexStatus = btn.dataset.dexStatus || 'ALL'; renderDex(); });
    });
  }

  const list = _dexPool.filter(s => {
    if (dexFilter !== 'ALL' && s.zone !== dexFilter) return false;
    if (dexStatus === 'UNLOCKED') return !!save.defeated[s.id];
    if (dexStatus === 'LOCKED') return !save.defeated[s.id];
    if (dexStatus === 'NEED_S') return !isDexAllS(s);
    return true;
  });
  const baseSub = _dc2===0
    ? '已收錄 0／'+_dt2+' 位科學家替身。擊破第一位對手，揭露你的首張檔案。'
    : '已收錄 '+_dc2+'／'+_dt2+' 位科學家替身 — COLLECTED —';
  $('#dex-sub').textContent = (dexFilter !== 'ALL' || dexStatus !== 'ALL') ? (baseSub + ' · 篩選結果：' + list.length + ' 位') : baseSub;

  if (!list.length){
    $('#dex-grid').innerHTML = '<div class="dex-empty"><p>目前篩選條件下沒有符合的科學家替身。</p><button type="button" class="back-btn" id="btn-dex-reset">重設篩選 RESET</button></div>';
    const resetBtn = $('#btn-dex-reset');
    if (resetBtn) resetBtn.addEventListener('click', () => { playSound('click'); dexFilter = 'ALL'; dexStatus = 'ALL'; renderDex(); });
    return;
  }

  $('#dex-grid').innerHTML = list.map((s, si) => {
    const d = save.defeated[s.id];
    if (d){
      const topics = topicsOf(s);
      const res = d.topics;
      const doneN = res ? topics.filter(t => !!res[t.id]).length : topics.length;
      const allS = res && topics.length && topics.every(t => res[t.id] && res[t.id].rank === 'S');
      const legacyS = !res && d.rank === 'S';
      const allCleared = res ? (doneN >= topics.length && topics.length > 0) : true;
      const singleRank = (res && topics.length === 1 && res[topics[0].id]) ? res[topics[0].id].rank : (!res ? d.rank : '');
      const cornerBadge = (legacyS || allS || singleRank === 'S')
        ? '<span class="dc-corner-badge rankS">★ S</span>'
        : (singleRank ? '<span class="dc-corner-badge rank-'+singleRank+'">'+singleRank+'</span>'
        : (allCleared ? '<span class="dc-corner-badge done">✓</span>'
        : '<span class="dc-corner-badge prog">'+doneN+'/'+topics.length+'</span>'));
      const pips = topics.length > 1
        ? '<div class="dc-pips-row"><div class="dc-pips">'+topics.map(t => {
            const r = res && res[t.id];
            return '<i class="'+(r ? (r.rank === 'S' ? 'is-s' : 'done') : '')+'" title="'+esc(t.en||t.zh||t.id)+'"></i>';
          }).join('')+'</div><span class="dc-pips-stat">'+doneN+' / '+topics.length+'</span></div>'
        : '';
      return '<div class="dex-card collected'+((legacyS||allS)?' rankS':'')+'" data-sid="'+s.id+'" role="button" tabindex="0" aria-label="'+esc(s.englishName)+' '+esc(s.chineseName)+'">'+
        '<div class="dc-img"><img '+cardImgAttrs(s.file, si < 3)+' alt="'+esc(s.englishName)+' '+esc(s.chineseName)+'">'+
        '<div class="dc-shine"></div>'+cornerBadge+'</div>'+
        '<div class="dc-footer">'+
        '<div class="dc-name">'+esc(s.englishName)+' <span class="dc-name-zh">'+esc(s.chineseName)+'</span></div>'+
        '<div class="dc-stand">『'+esc(s.standNameEn)+'』'+esc(s.standNameZh)+'</div>'+
        pips+'</div></div>';
    }
    const _zoneName = (zoneOf(s.zone) || {}).en || '';
    return '<div class="dex-card unknown" data-sid="'+s.id+'" role="button" tabindex="0" aria-label="Locked — '+esc(s.englishName)+'">'+
      '<div class="dc-img"><img '+cardImgAttrs(s.file, si < 3)+' alt="" aria-hidden="true">'+
      '<div class="dc-lock">'+I.lock+'</div></div>'+
      '<div class="dc-footer"><div class="dc-name">Locked <span class="dc-name-zh">尚未解鎖</span></div>'+
      '<div class="dc-stand">'+(_zoneName ? esc(_zoneName) : 'Defeat to unlock')+'</div></div></div>';
  }).join('');
  renderFormulas($('#dex-grid'));
  $$('#dex-grid .dex-card').forEach(c => {
    c.addEventListener('click', () => { playSound('click'); openScientistPage(c.dataset.sid, 'dex'); });
    c.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();playSound('click');openScientistPage(c.dataset.sid,'dex');} });
  });
}

/* ============================== NOTES ============================== */
let notesReturnZone = null;
let notesHighlightZone = null;
function openNotesForZone(zid){
  notesReturnZone = zid;
  notesHighlightZone = zid;
  showScreen('notes');
  const grp = document.querySelector('#notes-grid .notes-zone-group[data-zone="' + zid + '"]');
  if (grp){
    setTimeout(() => {
      try { grp.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' }); } catch (e) { grp.scrollIntoView(); }
    }, 60);
  }
}
function renderNotesList(){
  $('#notes-list-view').style.display = '';
  $('#notes-read-view').style.display = 'none';
  const retBtn = $('#btn-notes-return-zone');
  const retZone = notesReturnZone ? zoneOf(notesReturnZone) : null;
  if (retBtn){
    retBtn.hidden = !retZone;
    if (retZone){
      const lbl = $('#btn-notes-return-zone-label');
      if (lbl) lbl.textContent = '返回「' + retZone.zh + '」';
      const targetZid = notesReturnZone;
      retBtn.onclick = () => {
        playSound('click');
        notesReturnZone = null;
        notesHighlightZone = null;
        openZone(targetZid);
      };
    } else {
      retBtn.onclick = null;
    }
  }
  const zoneIds = ['1','2','3','4','5'];
  let html = '';
  for (const z of zoneIds){
    const chs = notesChapters.filter(ch => ch.zone === z && notesData[ch.id]);
    if (!chs.length) continue;
    const zobj = zoneOf(z);
    html += '<div class="notes-zone-group'+(notesHighlightZone===z?' notes-zone-focus':'')+'" data-zone="'+esc(z)+'">';
    html += '<div class="notes-zone-header">'+esc(zobj.en)+' <span>'+esc(zobj.zh)+'</span></div><div class="notes-zone-row">';
    for (const ch of chs){
      html += '<div class="notes-chapter-card notes-chapter-zone-'+ch.zone+'" data-ch="'+ch.id+'" role="button" tabindex="0">'+
        '<div class="notes-chapter-title">'+esc(ch.title.en)+'</div><div class="notes-chapter-sub">'+esc(ch.title.zh)+'</div></div>';
    }
    html += '</div></div>';
  }
  $('#notes-grid').innerHTML = html;
  $$('#notes-grid .notes-chapter-card').forEach(card => {
    const open = () => { playSound('click'); openNote(card.dataset.ch); };
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();open();} });
  });
}
function openNote(id){
  $('#notes-list-view').style.display = 'none';
  $('#notes-read-view').style.display = '';
  const body = $('#notes-body');
  const html = notesData[id];
  if (!html){ body.innerHTML = '<p style="text-align:center;color:var(--red)">章節載入失敗 Failed to load.</p>'; return; }
  body.innerHTML = html;
  // 文末 CTA：已讀完→前往對應領域挑戰
  try{
    const _ch = (typeof notesChapters !== 'undefined' ? notesChapters.find(c=>c.id===id) : null);
    const _z = _ch ? zoneOf(_ch.zone) : null;
    const _cta = document.createElement('div');
    _cta.className = 'notes-cta';
    _cta.style.cssText = 'text-align:center;margin:1.6rem 0 .4rem';
    const _label = _z ? '已讀完？前往挑戰「'+esc(_z.zh)+'」' : '已讀完？前往主線對決';
    _cta.innerHTML = '<button class="big-cta small" id="notes-cta-btn">'+_label+'</button>';
    body.appendChild(_cta);
    const _btn = document.getElementById('notes-cta-btn');
    if (_btn) _btn.onclick = () => { playSound('open'); $('#notes-read-view').style.display='none'; $('#notes-list-view').style.display=''; if(_z) openZone(_z.id); else openDomainSelect(); };
  }catch(e){}
  body.querySelectorAll('h1').forEach(h => { h.textContent = h.textContent.replace(/^\d+\.\s*/,''); });
  if (typeof renderMathInElement === 'function'){
    renderMathInElement(body, { delimiters:[
      {left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},
      {left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true},
    ], throwOnError:false });
  }
  window.scrollTo({top:0});
}

/* ============================== AUTH (Supabase only) ============================== */
function initAuth(){
  const authBtn = $('#auth-btn');
  if (window.SupabaseAuth && SupabaseAuth.isConfigured){
    authBtn.style.display = 'inline-flex';
    window.__authVisible = true;
    initSupabaseAuth();
    return;
  }
  /* Supabase 未設定 — 顯示明確錯誤而非 fallback GAS */
  authBtn.style.display = 'inline-flex';
  authBtn.innerHTML = I.user;
  authBtn.title = '登入功能未啟用';
  authBtn.onclick = () => { showSsoNotice('<b>登入功能未啟用</b><br>Supabase 未設定，請聯絡管理員。'+ '<button class="sso-close" id="sso-close">知道了 GOT IT</button>', true); const cl = $('#sso-close'); if (cl) cl.onclick = hideSsoNotice; };
}

/* ============================== LEADERBOARD ============================== */
function _lbMask(email){
  const at = email.indexOf('@');
  return at <= 0 ? '***' : email.charAt(0) + '***' + email.slice(at);
}
async function renderLeaderboard(){
  const sec = $('#lb-section');
  sec.style.display = '';
  const status = $('#lb-status'), tbody = $('#lb-tbody'), mine = $('#lb-mine'), nick = $('#nick-editor');
  mine.innerHTML = ''; tbody.innerHTML = ''; nick.style.display = 'none';

  /* 狀態一:後端未設定 */
  if (!(window.SupabaseAuth && SupabaseAuth.isConfigured)){
    status.innerHTML = '雲端排名尚未啟用<br><span style="font-size:.78rem;color:var(--text-dim)">'+
      'Supabase 未設定，排行榜功能暫不可用。</span>';
    return;
  }

  /* 狀態二/三:已設定(未登入 / 已登入) */
  const su = (window.SupabaseAuth && SupabaseAuth.isConfigured && SupabaseAuth.user);
  const u = su ? su.email : null;
  var sbNick = '';
  if (u && su){ var _md = su.user_metadata || {}; sbNick = String(_md.full_name || _md.name || '').trim().slice(0, 48) || u.split('@')[0]; }
  if (su && window.SupabaseAPI) {
    try { sbNick = await SupabaseAPI.getNickname(); } catch (e) {}
  }
  mine.innerHTML = u
    ? '<div class="lb-me">以 <b>'+esc(sbNick)+'</b> 登入中</div>'
    : '<div class="lb-me off">未登入 — <button class="lb-login" id="btn-lb-login">登入以保存戰績並參與排行榜</button></div>';
  const lb = $('#btn-lb-login');
  if (lb) lb.onclick = () => {
    if (window.SupabaseAuth && SupabaseAuth.isConfigured) SupabaseAuth.signInWithGoogle();
  };

  nick.style.display = u ? '' : 'none';
  if (u){
    $('#nick-input').value = sbNick;
    $('#nick-saved').textContent = '';
  }

  status.textContent = '載入中 LOADING…';
  try{
    const d = su
      ? await SupabaseAPI.leaderboard(20)
      : { ok: true, board: [], me: null };
    if (!d || !d.ok) throw new Error((d && d.reason) || 'failed');
    status.textContent = d.board.length ? '' : '暫無記錄 — 成為第一位上榜的替身使者!';
    const myNick = sbNick;
    tbody.innerHTML = d.board.map(r => {
      const isMe = r.me;
      const name = isMe && myNick ? myNick : r.name;
      return '<tr class="'+(isMe ? 'me' : '')+'">'+
        '<td class="lb-rank">'+r.rank+'</td><td>'+esc(name)+'</td>'+
        '<td class="lb-score">'+r.score+'</td><td>'+r.battles+'</td><td>'+r.s+'</td></tr>';
    }).join('');
    if (u){
      const myRow = d.me;
      mine.innerHTML += myRow
        ? '<div class="lb-me rank">你的排名 YOUR RANK:<b>#'+myRow.rank+'</b> · 總分 '+myRow.score+' · 出戰 '+myRow.battles+' · S 評價 '+myRow.s+'</div>'
        : '<div class="lb-me">你還未上榜 — 擊破替身使者即可上榜!</div>';
    }
  }catch(e){
    status.textContent = '排行榜暫時無法載入,稍後再試 Unable to load leaderboard.';
  }
}
function bindLeaderboard(){
  $('#btn-lb-refresh').onclick = () => { playSound('click'); renderLeaderboard(); };
  const adm = $('#btn-admin-refresh');
  if (adm) adm.onclick = () => { playSound('click'); renderAdmin(); };
  const admRange = $('#admin-range');
  if (admRange) admRange.onchange = () => { playSound('click'); if (renderAdmin.cache) paintAdmin(); };
  const admCsv = $('#btn-admin-csv');
  if (admCsv) admCsv.onclick = () => {
    playSound('click');
    const exp = renderAdmin.lastExport;
    if (!exp || !exp.plist || !exp.plist.length) return;
    const rows = [['學生','電郵','最近活躍','近7日場次','總場次','出戰','S評價','科學家覆蓋','核心總數']];
    exp.plist.forEach(e => rows.push([e.name || '', e.email, _adminDay(e.last), e.w7, e.total, e.battles, e.s, Object.keys(e.sids).length, exp.totalMain]));
    const tag = exp.rangeDays > 0 ? exp.rangeDays + 'd' : 'all';
    _downloadCsv('pba_progress_' + tag + '_' + _hkDayKey() + '.csv', rows);
  };
  const lbRun = $('#btn-lb-run-refresh');
  if (lbRun) lbRun.onclick = () => { playSound('click'); renderLeaderboardRun(); };
  $('#btn-nick-save').onclick = () => {
    const rawName = $('#nick-input').value;
    var v = '';
    if (window.SupabaseAuth && SupabaseAuth.isConfigured && SupabaseAuth.user && window.SupabaseAPI){
      var sbName = String(rawName || '').trim().slice(0, 48);
      if (sbName){ SupabaseAPI.saveNickname(sbName); v = sbName; }
    }
    if (v){ $('#nick-saved').textContent = '已儲存 ✓ 之後上傳的成績將使用「'+esc(v)+'」'; playSound('click'); }
  };
}

async function renderLeaderboardRun(){
  const sec = $('#lb-run-section');
  if (!sec) return;
  sec.style.display = '';
  const status = $('#lb-run-status'), tbody = $('#lb-run-tbody'), mine = $('#lb-run-mine');
  mine.innerHTML = ''; tbody.innerHTML = '';
  if (!(window.SupabaseAPI && SupabaseAPI.isConfigured)){
    status.innerHTML = '鋼鐵球排行榜僅支援 Supabase 雲端紀錄。<br><span style="font-size:.78rem;color:var(--text-dim)">完成一場 BALL RUN 後,此處將顯示全班競速排名。</span>';
    return;
  }
  if (!(window.SupabaseAuth && SupabaseAuth.user)){
    status.innerHTML = '未登入 — <button class="lb-login" id="btn-lb-run-login">登入以保存戰績並參與排行榜</button>';
    const lb = $('#btn-lb-run-login');
    if (lb) lb.onclick = () => { SupabaseAuth.signInWithGoogle(); };
    return;
  }
  status.textContent = '載入中 LOADING…';
  try{
    const d = await SupabaseAPI.leaderboardRun(20);
    if (!d || !d.ok) throw new Error('failed');
    status.textContent = d.board.length ? '' : '暫無競速記錄 — 成為第一位鋼鐵球賽手!';
    tbody.innerHTML = d.board.map(r => {
      const isMe = r.me;
      return '<tr class="' + (isMe ? 'me' : '') + '">' +
        '<td class="lb-rank">' + r.rank + '</td><td>' + esc(r.name) + '</td>' +
        '<td class="lb-score">' + r.score + '</td><td>' + r.battles + '</td>' +
        '<td>' + r.wins + '</td><td>#' + (r.best || '-') + '</td></tr>';
    }).join('');
    if (d.me){
      mine.innerHTML = '<div class="lb-me rank">你的排名 YOUR RANK: <b>#' + d.me.rank + '</b> · 總分 ' + d.me.score + ' · 出賽 ' + d.me.battles + ' · 奪冠 ' + d.me.wins + '</div>';
    }
  }catch(e){
    status.textContent = '排行榜暫時無法載入,稍後再試 Unable to load leaderboard.';
  }
}

/* ============================== TEACHER ADMIN ============================== */
function _adminSciName(sid){
  const s = scientists.find(x => x.id === sid);
  return s ? (s.englishName + ' ' + s.chineseName) : sid;
}
function _parseAdminQid(rawQid){
  const s = String(rawQid || '?');
  const m = /^(.*)#([a-z0-9_-]+)(?::(\d+))?$/i.exec(s);
  if (!m) return { qid: s, mode: null, attempt: null };
  return { qid: m[1] || s, mode: m[2] || null, attempt: m[3] ? Number(m[3]) : null };
}
function _adminQText(sid, qid){
  const baseQid = _parseAdminQid(qid).qid;
  const pools = [];
  if (window.PBAConcept && PBAConcept.getQuestions) pools.push(PBAConcept.getQuestions(sid));
  if (window.PBACalc && PBACalc.getQuestions) pools.push(PBACalc.getQuestions(sid));
  if (QUESTION_BANK[sid]) pools.push(QUESTION_BANK[sid]);
  const sci = scientists.find(x => x.id === sid);
  if (sci && Array.isArray(sci.questions)) pools.push(sci.questions);
  for (const pool of pools){
    for (const q of pool){
      if (q && (q.qid === baseQid || q.qid === qid)){
        const t = (q.q && (q.q.en || q.q)) || '';
        return t.length > 60 ? t.slice(0, 60) + '…' : t;
      }
    }
  }
  return '';
}
function _adminDay(ts){
  const d = new Date(ts);
  if (isNaN(d)) return '—';
  return (d.getMonth() + 1) + '/' + d.getDate();
}
function _adminDateTime(ts){
  const d = new Date(ts);
  if (isNaN(d)) return '—';
  const pad = n => (n < 10 ? '0' : '') + n;
  return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}
function _adminPbrOutcome(o){
  if (o === 'finished') return '完賽';
  if (o === 'time') return '時間到';
  if (o === 'dnf') return '斷線放棄';
  if (o === 'quit') return '主動退出';
  return o || '—';
}
function _adminPbrTopics(row){
  const topics = Array.isArray(row.topics) ? row.topics : [];
  const map = runTopicMap();
  if (topics.length){
    const names = topics.map(tid => {
      const item = map[tid];
      const topic = item && item.topic;
      return topic ? (topic.en || topic.zh || tid) : tid;
    });
    if (names.length <= 3) return names.join(' · ');
    return names.slice(0, 3).join(' · ') + ' + ' + (names.length - 3);
  }
  const rid = row.route_id || '';
  const route = RUN_ROUTES.find(r => r.zone === rid || r.id === rid);
  if (route) return (route.en || route.zh || rid);
  return rid || '—';
}
function _adminPbrCode(code){
  const c = String(code == null ? '' : code).replace(/\D/g, '').slice(-4);
  return (c.length < 4 ? ('0000' + c).slice(-4) : c);
}
async function _adminPbrShowRoster(archiveId, metaHtml){
  const panel = $('#admin-pbr-roster');
  const meta = $('#admin-pbr-roster-meta');
  const tbody = $('#admin-pbr-roster-tbody');
  if (!panel || !tbody) return;
  panel.hidden = false;
  if (meta) meta.innerHTML = metaHtml || '';
  tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-dim)">載入中…</td></tr>';
  try {
    const res = await SupabaseAPI.adminPbrRaceRoster(archiveId);
    if (!res.ok) throw new Error('roster');
    tbody.innerHTML = res.rows.length ? res.rows.map(r => {
      const place = r.place == null ? '—' : String(r.place);
      const km = (Number(r.distance_km) || 0).toFixed(1);
      return '<tr><td class="lb-rank">' + esc(place) + '</td><td>' + esc(r.nickname || '未命名') + '</td>' +
        '<td>' + esc(km) + ' KM</td><td>' + esc(_adminPbrOutcome(r.outcome)) + '</td>' +
        '<td>' + (r.correct_n | 0) + '</td><td>' + (r.max_combo | 0) + '</td></tr>';
    }).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--text-dim)">此場無真人名單</td></tr>';
  } catch (e) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--text-dim)">名單暫時無法載入</td></tr>';
  }
}
function _adminBindPbrRaces(rows){
  const tbody = $('#admin-pbr-races-tbody');
  const panel = $('#admin-pbr-roster');
  const closeBtn = $('#btn-admin-pbr-roster-close');
  if (!tbody) return;
  if (closeBtn && !closeBtn._pbrBound){
    closeBtn._pbrBound = true;
    closeBtn.onclick = () => {
      playSound('click');
      if (panel) panel.hidden = true;
    };
  }
  if (!rows.length){
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--text-dim)">暫無聯機場次。</td></tr>';
    if (panel) panel.hidden = true;
    return;
  }
  tbody.innerHTML = rows.map(row => {
    const id = String(row.archive_id || '');
    const code = _adminPbrCode(row.room_code);
    const topics = _adminPbrTopics(row);
    return '<tr class="admin-pbr-race-row" role="button" tabindex="0" data-archive-id="' + esc(id) + '">' +
      '<td><span class="pbr-code-digits">' + esc(code) + '</span></td>' +
      '<td>' + esc(_adminDateTime(row.finished_at)) + '</td>' +
      '<td title="' + esc(topics) + '">' + esc(topics) + '</td>' +
      '<td>' + (row.human_count | 0) + '</td></tr>';
  }).join('');
  tbody.onclick = (e) => {
    const tr = e.target.closest('tr.admin-pbr-race-row');
    if (!tr) return;
    const id = tr.getAttribute('data-archive-id');
    if (!id) return;
    playSound('click');
    const code = tr.querySelector('.pbr-code-digits');
    const meta = '房號 <span class="pbr-code-digits">' + esc(code ? code.textContent : '----') + '</span> · ' +
      esc(tr.children[1] ? tr.children[1].textContent : '') + ' · ' +
      esc(tr.children[2] ? tr.children[2].textContent : '');
    _adminPbrShowRoster(id, meta);
  };
  tbody.onkeydown = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const tr = e.target.closest('tr.admin-pbr-race-row');
    if (!tr) return;
    e.preventDefault();
    tr.click();
  };
}
async function renderAdmin(){
  const sec = $('#admin-section');
  if (!sec) return;
  const teacher = window.SupabaseAuth && SupabaseAuth.isConfigured && SupabaseAuth.user && SupabaseAuth.isTeacher();
  sec.style.display = teacher ? '' : 'none';
  if (!teacher) return;
  const status = $('#admin-status');
  status.textContent = '載入中 LOADING…';
  try {
    const [a, r, pbr] = await Promise.all([
      SupabaseAPI.adminAttempts(),
      SupabaseAPI.adminResults(),
      SupabaseAPI.adminPbrRaces ? SupabaseAPI.adminPbrRaces() : Promise.resolve({ ok: true, rows: [] }),
    ]);
    if (!a.ok || !r.ok) throw new Error('failed');
    renderAdmin.cache = [a, r, pbr];
    paintAdmin();
    status.textContent = '';
  } catch (e) {
    status.textContent = '後台數據暫時無法載入,稍後再試。';
  }
}
function paintAdmin(){
  const cached = renderAdmin.cache;
  if (!cached) return;
  const [aRaw, rRaw, pbr] = cached;
  const rangeEl = $('#admin-range');
  const rangeDays = rangeEl ? Number(rangeEl.value || 0) : 0;
  const cutoff = rangeDays > 0 ? (Date.now() - rangeDays * 86400000) : 0;
  const filt = res => (!cutoff || !res || !res.rows) ? res : { ok: res.ok, rows: res.rows.filter(row => (new Date(row.created_at).getTime() || 0) >= cutoff) };
  const a = filt(aRaw), r = filt(rRaw);
    /* --- 錯題榜:按 question_id 聚合,區分首答錯率與終未掌握率,設最少作答次數門檻 --- */
    const ADMIN_MIN_ATTEMPTS = 3;
    const qagg = {};
    for (const row of a.rows){
      const parsed = _parseAdminQid(row.question_id || '?');
      const sid = row.scientist_id || '?';
      const key = sid + '|' + parsed.qid;
      const e = qagg[key] || (qagg[key] = { sid, qid: parsed.qid, n: 0, w: 0, a1n: 0, a1w: 0, checkA1n: 0, checkA2n: 0, checkFail: 0 });
      e.n++;
      if (!row.correct) e.w++;
      if (parsed.attempt === 1){
        e.a1n++;
        if (!row.correct) e.a1w++;
        if (parsed.mode === 'check') e.checkA1n++;
      } else if (parsed.mode === 'check' && parsed.attempt >= 2){
        e.checkA2n++;
        if (!row.correct) e.checkFail++;
      }
    }
    const firstWrongOf = e => (e.a1n > 0 ? (e.a1w / e.a1n) : (e.w / Math.max(1, e.n)));
    const finalFailOf = e => {
      const denom = Math.max(e.checkA1n, e.checkA2n);
      return denom > 0 ? Math.min(1, e.checkFail / denom) : -1;
    };
    const allQ = Object.keys(qagg).map(k => qagg[k]);
    const qlist = allQ
      .filter(e => e.n >= ADMIN_MIN_ATTEMPTS)
      .sort((x, y) => (firstWrongOf(y) - firstWrongOf(x)) || (finalFailOf(y) - finalFailOf(x)) || (y.n - x.n))
      .slice(0, 30);
    $('#admin-wrong-tbody').innerHTML = qlist.length ? qlist.map(e => {
      const firstRate = Math.round(firstWrongOf(e) * 100);
      const ff = finalFailOf(e);
      const finalCell = ff >= 0 ? (Math.round(ff * 100) + '%') : '—';
      const txt = _adminQText(e.sid, e.qid);
      const countTitle = e.a1n > 0 ? ('首答 ' + e.a1n + ' 次 / 總作答 ' + e.n + ' 次') : ('總作答 ' + e.n + ' 次');
      return '<tr><td title="' + esc(txt) + '"><div>' + esc(e.qid) + '</div>' +
        (txt ? '<div class="admin-q-sub">' + esc(txt) + '</div>' : '') + '</td>' +
        '<td>' + esc(_adminSciName(e.sid)) + '</td>' +
        '<td title="' + esc(countTitle) + '">' + e.n + '</td>' +
        '<td class="lb-score">' + firstRate + '%</td>' +
        '<td>' + finalCell + '</td></tr>';
    }).join('') : ('<tr><td colspan="5" style="text-align:center;color:var(--text-dim)">' +
      (allQ.length ? ('目前尚無作答滿 ' + ADMIN_MIN_ATTEMPTS + ' 次的題目（累積達標後自動上榜）') : '暫無逐題數據 — 更新上線後的新對戰才會記錄') +
      '</td></tr>');
    /* --- 活躍 + 進度:按 email 聚合 results --- */
    const now = Date.now(), week = 7 * 86400000;
    const pagg = {};
    for (const row of r.rows){
      const email = String(row.email || '').toLowerCase();
      if (!email) continue;
      const e = pagg[email] || (pagg[email] = { name: row.nickname || '', last: 0, total: 0, w7: 0, battles: 0, s: 0, sids: {} });
      if (row.nickname) e.name = row.nickname;
      const t = new Date(row.created_at).getTime() || 0;
      if (t > e.last) e.last = t;
      e.total++;
      if (now - t < week) e.w7++;
      if (row.scientist_id !== 'RUN'){
        e.battles++;
        if (String(row.rank) === 'S') e.s++;
        if (row.scientist_id) e.sids[row.scientist_id] = 1;
      }
    }
    const plist = Object.keys(pagg).map(k => Object.assign({ email: k }, pagg[k]));
    const byActive = plist.slice().sort((x, y) => y.last - x.last);
    $('#admin-active-tbody').innerHTML = byActive.length ? byActive.slice(0, 60).map(e =>
      '<tr><td>' + esc(e.name || _lbMask(e.email)) + '</td><td>' + _adminDay(e.last) + '</td><td>' + e.w7 + '</td><td>' + e.total + '</td></tr>'
    ).join('') : '<tr><td colspan="4" style="text-align:center;color:var(--text-dim)">暫無數據</td></tr>';
    const byProg = plist.slice().sort((x, y) => (y.battles - x.battles) || (y.s - x.s));
    $('#admin-prog-tbody').innerHTML = byProg.length ? byProg.slice(0, 60).map(e =>
      '<tr><td>' + esc(e.name || _lbMask(e.email)) + '</td><td>' + e.battles + '</td><td>' + e.s + '</td><td>' + Object.keys(e.sids).length + ' / ' + mainScientists().length + '</td></tr>'
    ).join('') : '<tr><td colspan="4" style="text-align:center;color:var(--text-dim)">暫無數據</td></tr>';
    /* --- v7.18.0: 鋼鐵球競速 · 場次（暱稱／archive id only） --- */
    _adminBindPbrRaces((pbr && pbr.ok && pbr.rows) ? pbr.rows : []);
    renderAdmin.lastExport = { plist, totalMain: mainScientists().length, rangeDays };
}

/* ============================== RECORDS ============================== */
let recordsLbTab = 'adv', recordsAchvExpanded = false;
function syncRecordsLbTab(){
  const teacher = !!(window.SupabaseAuth && SupabaseAuth.isConfigured && SupabaseAuth.user && SupabaseAuth.isTeacher());
  const admTab = $('#rec-tab-admin');
  if (admTab) admTab.hidden = !teacher;
  if (!teacher && recordsLbTab === 'admin') recordsLbTab = 'adv';
  $$('.rec-lb-tab').forEach(b => {
    const on = b.dataset.lbTab === recordsLbTab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  const map = { adv: '#lb-section', run: '#lb-run-section', admin: '#admin-section' };
  Object.keys(map).forEach(k => {
    const el = $(map[k]);
    if (!el) return;
    el.hidden = k !== recordsLbTab;
    if (k === recordsLbTab) el.style.display = '';
  });
}
function renderRecords(){
  const m = bannerModel();
  const [tzh, ten] = playerTitle(m.titleSave);
  const need = xpNeed(m.level), xpPct = clamp(m.xp / need * 100, 0, 100);
  const totalAns = m.totalCorrect + m.totalWrong;
  const acc = totalAns ? Math.round(m.totalCorrect/totalAns*100) : 0;
  const progAll = MAIN_ZONE_IDS.map(zid => mapZoneProgress(zid));
  const stagesDone = progAll.reduce((a, p) => a + p.done, 0);
  const stagesTotal = progAll.reduce((a, p) => a + p.total, 0);
  const dexDone = mainDefeatedCount(), dexTotal = mainScientists().length;
  const C = 2 * Math.PI * 26, off = (C * (1 - xpPct / 100)).toFixed(2);
  $('#records-stats').innerHTML =
    '<div class="rec-hero-bg" aria-hidden="true"></div><div class="rec-hero-shade" aria-hidden="true"></div>'+
    '<div class="rec-hero-profile">'+
      '<div class="rec-lvl-ring"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="4"/><circle cx="30" cy="30" r="26" fill="none" stroke="#f0d060" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+C.toFixed(2)+'" stroke-dashoffset="'+off+'" transform="rotate(-90 30 30)"/></svg><span>'+m.level+'</span></div>'+
      '<div class="rec-id"><div class="rec-title-zh">'+esc(tzh)+'</div><div class="rec-title-en">'+esc(ten)+' · LV.'+m.level+'</div>'+
      '<div class="rec-xp"><i style="width:'+xpPct+'%"></i><span>'+m.xp+' / '+need+' EXP</span></div></div>'+
    '</div>'+
    '<div class="rec-hero-stats">'+
      [['STAGES',stagesDone+'/'+stagesTotal],['STAND DEX',dexDone+'/'+dexTotal],['ACCURACY',acc+'%'],['S RANKS',m.sRank]]
      .concat(currentStudyStreak() > 0 ? [['STREAK',UI_SVG.flame+' '+currentStudyStreak()]] : [])
      .map(x => '<div class="rec-stat"><b>'+x[1]+'</b><span>'+x[0]+'</span></div>').join('')+
    '</div>';
  const domEl = $('#rec-domains'), domMeta = $('#rec-domains-meta');
  const clearedZones = progAll.filter(p => p.cleared).length;
  if (domMeta) domMeta.textContent = clearedZones + ' / ' + MAIN_ZONE_IDS.length + ' Cleared';
  if (domEl){
    domEl.innerHTML = mainZones().map(z => {
      const pr = mapZoneProgress(z.id), pct = pr.total ? Math.round(pr.done/pr.total*100) : 0;
      const img = thumbOf(GROUP_CARD_BY_ZONE[z.id] || '');
      return '<button type="button" class="rec-dom-card'+(pr.cleared?' cleared':'')+'" data-zone="'+esc(z.id)+'" style="--c:'+zonePickerAccent(z)+'">'+
        (img?'<img src="'+esc(img)+'" alt="" loading="lazy" decoding="async">':'')+
        '<div class="rec-dom-shade" aria-hidden="true"></div>'+
        (pr.cleared?'<span class="rec-dom-crown" aria-hidden="true">'+UI_SVG.crown+'</span>':'')+
        '<div class="rec-dom-info"><div class="rec-dom-name">'+esc(z.en)+'</div>'+
        '<div class="rec-dom-meta"><span>'+esc(z.zh)+'</span><b>'+pr.done+'/'+pr.total+'</b></div>'+
        '<div class="rec-dom-bar"><i style="width:'+pct+'%"></i></div></div></button>';
    }).join('');
    domEl.querySelectorAll('.rec-dom-card').forEach(b => b.onclick = () => { playSound('open'); openZone(b.dataset.zone); });
  }
  $$('.rec-lb-tab').forEach(b => { b.onclick = () => { playSound('click'); recordsLbTab = b.dataset.lbTab; syncRecordsLbTab(); }; });
  const achvShown = displayedAchvIds();
  const achvMeta = $('#rec-achv-meta'), achvFill = $('#rec-achv-fill'), achvToggle = $('#btn-achv-toggle');
  if (achvMeta) achvMeta.textContent = achvShown.length + ' / ' + ACHV.length;
  if (achvFill) achvFill.style.width = (ACHV.length ? Math.round(achvShown.length/ACHV.length*100) : 0) + '%';
  const sortedAchv = ACHV.slice().sort((a,b) => (achvShown.indexOf(b.id)>=0?1:0) - (achvShown.indexOf(a.id)>=0?1:0));
  const limit = Math.max(6, achvShown.length + 4);
  const shownList = recordsAchvExpanded ? sortedAchv : sortedAchv.slice(0, limit);
  $('#achv-grid').innerHTML = (lastPersistFailed ? '<div class="lb-me off" style="margin-bottom:1rem">⚠ 本機儲存異常 — 切換頁面後戰績可能遺失。請確認瀏覽器未使用私密模式。</div>' : '') + shownList.map(a => {
    const un = achvShown.indexOf(a.id) >= 0;
    return '<div class="achv-card '+(un?'unlocked':'locked')+'"><div class="achv-icon">'+I[a.icon]+'</div>'+
      '<div><div class="achv-name">'+a.name+' ‧ '+a.zh+'</div><div class="achv-desc">'+a.desc+'</div></div></div>';
  }).join('');
  if (achvToggle){
    achvToggle.hidden = sortedAchv.length <= limit && !recordsAchvExpanded;
    achvToggle.textContent = recordsAchvExpanded ? 'Show Less 收合' : ('Show All 展開全部 (' + ACHV.length + ')');
    achvToggle.onclick = () => { playSound('click'); recordsAchvExpanded = !recordsAchvExpanded; renderRecords(); };
  }
  renderLeaderboard();
  renderLeaderboardRun();
  renderAdmin();
  syncRecordsLbTab();
}

/* ============================== SUPABASE AUTH (kept) ============================== */
const ENTER_HOME_KEY = 'pba_enter_home_after_login';
let ssoNoticeTimer = null;
/** School-login gate. Returns true if allowed to leave title / use app. */
function requireSchoolLogin(opts){
  opts = opts || {};
  if (!(window.SupabaseAuth && SupabaseAuth.isConfigured)) return true;
  if (SupabaseAuth.user) return true;
  if (opts.enterHomeAfter){
    try { sessionStorage.setItem(ENTER_HOME_KEY, '1'); } catch (e) {}
  }
  if (opts.promptSignIn !== false){
    SupabaseAuth.signInWithGoogle();
  }
  return false;
}
function showSsoNotice(html, sticky){
  const el = $('#sso-notice');
  el.innerHTML = html;
  el.style.display = 'block';
  clearTimeout(ssoNoticeTimer);
  if (!sticky) ssoNoticeTimer = setTimeout(() => { el.style.display = 'none'; }, 8000);
}
function hideSsoNotice(){ $('#sso-notice').style.display = 'none'; clearTimeout(ssoNoticeTimer); }
function initSupabaseAuth(){
  const authBtn = $('#auth-btn');
  if (!window.SupabaseAuth || !SupabaseAuth.isConfigured) return;
  authBtn.style.display = 'inline-flex';
  window.__authVisible = true;
  authBtn.innerHTML = I.user;
  authBtn.title = '登入 ('+SupabaseAuth.allowedDomain+')';

  /* surface sign-in errors instead of failing silently */
  window.addEventListener('supabase:auth-error', e => {
    if (e.detail === 'SSO_REDIRECT_FILE'){
      showSsoNotice(
        '<b>SSO 登入需要透過網頁伺服器開啟</b><br>'+
        '目前頁面以 <code>file://</code> 開啟,Google 登入無法回跳至此頁。<br>'+
        '請在此資料夾執行以下其中一個指令,再以 <code>http://localhost</code> 開啟:'+
        '<div class="sso-cmd-row"><code id="sso-cmd">python3 -m http.server 8000</code><button id="sso-copy">複製 COPY</button></div>'+
        '<div class="sso-cmd-row"><code>npx serve .</code></div>'+
        '<button class="sso-close" id="sso-close">知道了 GOT IT</button>', true);
      const cp = $('#sso-copy');
      if (cp) cp.onclick = () => {
        const t = $('#sso-cmd').textContent;
        if (navigator.clipboard) navigator.clipboard.writeText(t).catch(() => {});
        cp.textContent = '已複製 COPIED';
        setTimeout(() => { cp.textContent = '複製 COPY'; }, 2000);
      };
      const cl = $('#sso-close');
      if (cl) cl.onclick = hideSsoNotice;
    } else {
      showSsoNotice('<b>登入失敗 Sign-in failed</b><br>'+esc(e.detail || '未知錯誤')+
        '<br><span style="color:var(--text-dim);font-size:.78rem">若持續失敗,請確認 Supabase 專案的 Redirect URLs 已加入本站網址。</span>'+
        '<button class="sso-close" id="sso-close">知道了 GOT IT</button>', true);
      const cl = $('#sso-close');
      if (cl) cl.onclick = hideSsoNotice;
    }
  });

  authBtn.onclick = async () => {
    if (SupabaseAuth.user){
      const em = SupabaseAuth.user.email || '';
      const ok = await showConfirm({ title: '登出 LOGOUT', msg: '確定要登出嗎?\nSigned in as ' + em, okText: '登出 LOGOUT' });
      if (ok) SupabaseAuth.signOut();
      return;
    }
    const r = await SupabaseAuth.signInWithGoogle();
    if (r && r.error && r.error !== 'SSO_REDIRECT_FILE' && r.error !== 'Not configured'){
      showSsoNotice('<b>登入失敗 Sign-in failed</b><br>'+esc(String(r.error))+
        '<button class="sso-close" id="sso-close">知道了 GOT IT</button>', true);
      const cl = $('#sso-close'); if (cl) cl.onclick = hideSsoNotice;
    }
  };

  SupabaseAuth.onAuthChange(user => {
    const authUid = user ? (user.id || '') : '';
    if (authUid !== raceBriefAuthUid) {
      raceBriefAuthUid = authUid;
      raceBriefSeen = raceBriefStored(authUid);
      raceBriefOfferedUid = '';
      try { sessionStorage.removeItem('pba_race_brief_seen'); } catch(e) {}
    }
    if (SupabaseAuth.isBlocked){
      authBtn.classList.remove('logged-in');
      authBtn.classList.add('domain-denied');
      authBtn.innerHTML = '<span class="icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg></span>';
      authBtn.title = '只允許 '+SupabaseAuth.allowedDomain+' 帳號登入';
      showSsoNotice('<b>此帳號非本校域名。請使用學校帳號（@lstyoungkhl.edu.hk）重新登入。</b><br>Access denied');
      setTimeout(() => SupabaseAuth.clearBlocked(), 5000);
      cloudLoadGen++;
      paintProgressSurfaces();
      return;
    }
    authBtn.classList.remove('domain-denied');
    if (user){
      hideSsoNotice();
      authBtn.classList.add('logged-in');
      var _amd = user.user_metadata || {};
      var _anm = String(_amd.full_name || _amd.name || '').trim().slice(0, 48) || user.email.split('@')[0];
      authBtn.innerHTML = I.user + '<span style="font-size:.72rem">'+esc(_anm)+'</span>';
      authBtn.title = '登出 '+user.email;
      if (window.SupabaseAPI) {
        SupabaseAPI.getNickname().then(function(nick) {
          if (nick && authBtn.classList.contains('logged-in'))
            authBtn.innerHTML = I.user + '<span style="font-size:.72rem">'+esc(nick)+'</span>';
        }).catch(function(){});
      }
      syncAccountSave(user.id);
      var _enterHome = false;
      try { _enterHome = sessionStorage.getItem(ENTER_HOME_KEY) === '1'; if (_enterHome) sessionStorage.removeItem(ENTER_HOME_KEY); } catch (e) {}
      if (_enterHome && currentScreen === 'title'){
        startBGMDeferred();
        showScreen('home');
      }
      if (window.PBROnline && PBROnline.resume) PBROnline.resume();
      if (window.PBROnline && PBROnline.consumePendingRoom) PBROnline.consumePendingRoom();
    } else {
      clearTimeout(cloudSaveTimer);
      cloudSaveTimer = null;
      cloudSaveDirty = false;
      lastCloudSyncAt = 0;
      cloudLoadGen++;
      activeSaveUid = '';
      save = loadSave('');
      authBtn.classList.remove('logged-in');
      authBtn.innerHTML = I.user;
      authBtn.title = '登入 ('+SupabaseAuth.allowedDomain+')';
      try { sessionStorage.removeItem(ENTER_HOME_KEY); localStorage.removeItem('pba_cloud_banner_v1'); } catch (e) {}
      paintProgressSurfaces();
      /* Only bounce + notice on real mid-session logout (not INITIAL_SESSION null on title) */
      if (currentScreen !== 'title'){
        showScreen('title');
        showSsoNotice('<b>已登出。請使用學校帳號（@lstyoungkhl.edu.hk）重新登入。</b><br>Signed out');
      }
    }
  });
}

/* ============================== GLOBAL EVENTS ============================== */
function bindGlobal(){
  bindConfirmModal();
  $('#btn-start').onclick = () => {
    startBGMDeferred();
    playSfx('start_run', .42);
    if (!requireSchoolLogin({ enterHomeAfter: true })) return;
    showScreen('home');
  };
  $('#home-btn').onclick = () => {
    const btn = $('#home-btn');
    btn.classList.add('home-btn-flash');
    setTimeout(() => btn.classList.remove('home-btn-flash'), 250);
    playSound('click');
    /* From home → title is allowed (logged-in users); other targets need school login */
    if (currentScreen !== 'home' && !requireSchoolLogin()) return;
    try { goHome('home'); } catch(e) { showError('HOME:'+e.message); try { showScreen('home'); } catch(e2){} }
  };
  /* Allow pinch-to-zoom on iPad/mobile (WCAG 1.4.4 & #img-gallery). */
  $('#music-mute').onclick = toggleMute;
  $('#music-next').onclick = nextTrack;
  const _ma = $('#menu-adventure'); if(_ma) _ma.onclick = () => { if (!requireSchoolLogin()) return; playSfx('adventure', .42); openDomainSelect(); };
  const _mr = $('#menu-run'); if(_mr) _mr.onclick = () => { if (!requireSchoolLogin()) return; openBallRun(); };
  const _md = $('#menu-dex'); if(_md) _md.onclick = () => { if (!requireSchoolLogin()) return; playSound('open'); showScreen('dex'); };
  const _mn = $('#menu-notes'); if(_mn) _mn.onclick = () => { if (!requireSchoolLogin()) return; playSound('open'); notesReturnZone = null; notesHighlightZone = null; showScreen('notes'); };
  const _mrec = $('#menu-records'); if(_mrec) _mrec.onclick = () => { if (!requireSchoolLogin()) return; playSound('open'); showScreen('records'); };
  ['menu-adventure','menu-run','menu-dex','menu-notes','menu-records'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('mouseenter', () => playSound('hover'));
    el.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();} });
  });
  // dashboard摘要卡（新）
  const _da = $('#dash-adv'); if(_da){
    _da.addEventListener('click', ()=>{ if (!requireSchoolLogin()) return; playSfx('adventure', .42); openDomainSelect(); });
    _da.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); _da.click(); }});
    _da.addEventListener('mouseenter', ()=>playSound('hover'));
  }
  const _dr = $('#dash-run'); if(_dr){
    _dr.addEventListener('click', ()=>{ if (!requireSchoolLogin()) return; openBallRun(); });
    _dr.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); _dr.click(); }});
    _dr.addEventListener('mouseenter', ()=>playSound('hover'));
  }
  [['dash-mini-dex','dex'],['dash-mini-notes','notes'],['dash-mini-records','records']].forEach(([id, scr])=>{
    const el = document.getElementById(id);
    if(!el) return;
    el.addEventListener('click', ()=>{ if (!requireSchoolLogin()) return; playSound('open'); if (scr === 'notes'){ notesReturnZone = null; notesHighlightZone = null; } showScreen(scr); });
    el.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); el.click(); }});
    el.addEventListener('mouseenter', ()=>playSound('hover'));
  });
  /* bottom tab — universal (mobile, tablet, desktop) */
  $$('#bottom-tab .tab-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const tab = btn.dataset.tab;
      if (currentScreen==='battle' || currentScreen==='race' || currentScreen==='pbr-race') return;
      if (!requireSchoolLogin()) return;
      playSound('click');
      if(navigator.vibrate) try{navigator.vibrate(8)}catch(e){}
      if(tab==='adventure') openDomainSelect();
      else if(tab==='run'){
        if (window.PBROnline && PBROnline.inRoom && PBROnline.inRoom()) PBROnline.resume();
        else openBallRun();
      }
      else if(tab==='dex'){ showScreen('dex'); }
      else if(tab==='notes'){ showScreen('notes'); }
      else if(tab==='records'){ showScreen('records'); }
    });
    btn.addEventListener('mouseenter',()=>playSound('hover'));
  });
  const advBonusToggle = $('#btn-adv-bonus-toggle');
  if (advBonusToggle) advBonusToggle.onclick = () => {
    advBonusOpen = !advBonusOpen;
    syncAdvBonusDrawer();
    playSound('click');
  };
  $('#btn-notes-back').onclick = () => { playSound('click'); renderNotesList(); };
  $('#btn-zone-back').onclick = () => { playSound('click'); openDomainSelect(); };
  const advPicker = $('#adv-picker');
  if (advPicker){
    advPicker.addEventListener('click', e => {
      const row = e.target.closest('.adv-domain-row');
      if (!row || !row.dataset.zone) return;
      selectAdvDomain(row.dataset.zone);
    });
    advPicker.addEventListener('keydown', e => {
      const row = e.target.closest('.adv-domain-row');
      if (!row || !row.dataset.zone) return;
      if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); selectAdvDomain(row.dataset.zone); }
    });
    advPicker.addEventListener('mouseover', e => {
      const row = e.target.closest('.adv-domain-row');
      if (!row || row.contains(e.relatedTarget)) return;
      playSound('hover');
    });
  }
  const advEnter = $('#btn-adv-enter');
  if (advEnter) advEnter.onclick = () => {
    if (!advSelectedZone || !zoneOf(advSelectedZone)) return;
    playSound('open');
    openZone(advSelectedZone);
  };
  $('#btn-domain-close').onclick = () => { playSound('click'); closeDomainSelect(); };
  $('#modal-domain').addEventListener('click', e => { if (e.target.id === 'modal-domain') closeDomainSelect(); });
  $('#btn-card-close').onclick = closeCardModal;
  $('#modal-card').addEventListener('click', e => { if (e.target.id === 'modal-card') closeCardModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape'){
      if ($('#modal-map') && $('#modal-map').style.display !== 'none'){ closeMapCard(); return; }
      if ($('#img-gallery') && $('#img-gallery').style.display !== 'none'){
        if (window.closeImgGallery) window.closeImgGallery();
        return;
      }
      if ($('#modal-pbr-qr') && $('#modal-pbr-qr').style.display !== 'none'){
        if (window.PBROnline && PBROnline.closeQr) PBROnline.closeQr();
        return;
      }
      if ($('#modal-confirm').style.display !== 'none'){ hideConfirm(false); return; }
      if ($('#modal-skill').style.display !== 'none'){ closeSkillSelect(); return; }
      if ($('#modal-card').style.display !== 'none'){ closeCardModal(); return; }
      if ($('#modal-race-brief') && $('#modal-race-brief').style.display !== 'none'){
        if (window.PBARunBrief && PBARunBrief.close) PBARunBrief.close();
        return;
      }
      if ($('#modal-tutorial').style.display !== 'none'){
        const m = $('#modal-tutorial');
        m.style.display = 'none';
        if (window.ModalFocus) ModalFocus.close(m);
        else { document.body.classList.remove('modal-open'); setScreensInert(false); }
        return;
      }
      if ($('#modal-domain').style.display !== 'none'){ closeDomainSelect(); return; }
      if ($('#overlay-zone-clear') && $('#overlay-zone-clear').style.display !== 'none'){ $('#btn-zc-close').click(); return; }
      if ($('#overlay-victory') && $('#overlay-victory').style.display !== 'none'){ $('#btn-victory-back').click(); return; }
      if ($('#overlay-defeat') && $('#overlay-defeat').style.display !== 'none'){ $('#btn-defeat-back').click(); return; }
      if ($('#overlay-run-result') && $('#overlay-run-result').style.display !== 'none'){ $('#btn-run-home').click(); return; }
      const openRacePop = Array.prototype.find.call($$('.race-menu-pop'), p => !p.hidden);
      if (openRacePop){
        openRacePop.hidden = true;
        const trigger = document.getElementById(openRacePop.id === 'pbr-menu-pop' ? 'pbr-menu-btn' : 'race-menu-btn');
        if (trigger){
          trigger.setAttribute('aria-expanded', 'false');
          try { trigger.focus(); } catch(err){}
        }
        return;
      }
      if (currentScreen === 'battle'){ openTutorial(null,true); return; }
      if (currentScreen === 'scientist'){ backFromScientist(); return; }
      if (currentScreen === 'zone'){ openDomainSelect(); return; }
      if (currentScreen === 'race' || currentScreen === 'pbr-race' || currentScreen === 'adv') return;
      if (currentScreen !== 'title') goHome();
      return;
    }
    const modalActive = (window.ModalFocus && ModalFocus.isOpen && ModalFocus.isOpen())
      || ($('#modal-confirm') && $('#modal-confirm').style.display !== 'none');
    if (modalActive) return;
    /* H = 回到首頁(輸入文字時不觸發) */
    if ((e.key === 'h' || e.key === 'H') && currentScreen !== 'battle' && currentScreen !== 'race' && currentScreen !== 'pbr-race' && currentScreen !== 'title'){
      const ae = document.activeElement;
      if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA')) return;
      goHome();
      return;
    }
    if (currentScreen === 'title' && e.key === 'Enter'){ $('#btn-start').click(); return; }
    /* 1-5 quick tab switch (outside battle/race) */
    if (currentScreen !== 'battle' && currentScreen !== 'race' && currentScreen !== 'pbr-race' && currentScreen !== 'title'){
      const ae2 = document.activeElement;
      if (!(ae2 && (ae2.tagName==='INPUT'||ae2.tagName==='TEXTAREA'))){
        const tabKeys = { '1':'adventure','2':'run','3':'dex','4':'notes','5':'records' };
        if (tabKeys[e.key]){
          if (!requireSchoolLogin()) return;
          const t = tabKeys[e.key];
          if(t==='adventure') openDomainSelect();
          else if(t==='run'){
            if (window.PBROnline && PBROnline.inRoom && PBROnline.inRoom()) PBROnline.resume();
            else openBallRun();
          }
          else if(t==='dex') showScreen('dex');
          else if(t==='notes') showScreen('notes');
          else if(t==='records') showScreen('records');
          return;
        }
      }
    }
    if (currentScreen === 'battle' && !BT.answered && !BT.over && !isCalcBattle() && !e.ctrlKey && !e.metaKey && !e.altKey){
      const abcd = { a: 0, b: 1, c: 2, d: 3 };
      const k = String(e.key || '').toLowerCase();
      const idx = (k >= '1' && k <= '4') ? (parseInt(k, 10) - 1) : (abcd[k] !== undefined ? abcd[k] : -1);
      if (idx >= 0){
        const btn = $$('#bt-options .quiz-option')[idx];
        if (btn) btn.click();
      }
    }
    if (currentScreen === 'pbr-race'){
      const aeP = document.activeElement;
      const typingP = aeP && (aeP.tagName === 'INPUT' || aeP.tagName === 'TEXTAREA' || aeP.tagName === 'SELECT' || aeP.tagName === 'BUTTON' || aeP.isContentEditable);
      if (window.PBROnline && PBROnline.onDigit){
        const pn = parseInt(e.key, 10);
        if (pn >= 1 && pn <= 4) PBROnline.onDigit(pn);
      }
      if (!typingP && window.PBROnline && PBROnline.onSkillKey){
        if (e.code === 'Space' || (e.code === 'KeyQ' && !e.ctrlKey && !e.metaKey && !e.altKey)){ e.preventDefault(); PBROnline.onSkillKey('golden'); }
        else if ((e.key === 'e' || e.key === 'E') && !e.ctrlKey && !e.metaKey && !e.altKey){
          e.preventDefault();
          PBROnline.onSkillKey('stand');
        }
      }
    }
    if (currentScreen === 'race' && !RUN_STATE.over){
      const ae = document.activeElement;
      const typing = ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT' || ae.tagName === 'BUTTON' || ae.isContentEditable);
      if (!typing && (e.code === 'Space' || (e.code === 'KeyQ' && !e.ctrlKey && !e.metaKey && !e.altKey))){
        e.preventDefault();
        useGoldenSpin();
      } else if (!typing && (e.key === 'e' || e.key === 'E') && !e.ctrlKey && !e.metaKey && !e.altKey){
        e.preventDefault();
        useStandAttack();
      }
    }
    if (currentScreen === 'race' && RUN_STATE.questionOpen && !RUN_STATE.answered && !RUN_STATE.over && !RUN_STATE.busy){
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 4){
        const btn = $$('#run-options .quiz-option')[n-1];
        if (btn) btn.click();
      }
    }
  });
  window.addEventListener('resize', function(){
    if (currentScreen === 'race' || currentScreen === 'pbr-race') syncRaceControlsHeight();
  });
  window.addEventListener('orientationchange', function(){
    setTimeout(syncRaceControlsHeight, 250);
  });
  /* BGM unlock on first interaction — skip if clicking music toggle to avoid race */
  document.addEventListener('click', function f(e){ if (e.target.closest('#music-mute') || e.target.closest('#music-next')) return; startBGM(); document.removeEventListener('click', f); }, {once:true});
  document.addEventListener('keydown', function f(){ startBGM(); document.removeEventListener('keydown', f); }, {once:true});
  /* 鍵盤答題快捷鍵：桌面／iPad 外接鍵盤 1-4 / A-D 選答 MC 題 */
  document.addEventListener('keydown', function(e){
    if (currentScreen !== 'battle' || !BT || BT.over || BT.locked || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const k = (e.key || '').toLowerCase();
    const map = { '1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3 };
    if (!(k in map)) return;
    const opts = $$('#bt-options .opt-btn:not(:disabled)');
    if (opts && opts[map[k]]){ e.preventDefault(); opts[map[k]].click(); }
  });
  /* 離線偵測與恢復連線自動補傳 */
  window.addEventListener('offline', function(){
    if (activeSaveUid) setSyncStatus('offline', '離線中：進度已暫存本機，連網後自動同步');
  });
  window.addEventListener('online', function(){
    if (activeSaveUid && cloudSaveDirty){
      setSyncStatus('ok', '已恢復連線，正在同步進度…');
      flushCloudSave(false);
    } else if (activeSaveUid && window.SupabaseAuth && SupabaseAuth.user){
      setSyncStatus('ok', '已恢復連線 ✓');
      syncAccountSave(activeSaveUid, { silent: true });
    } else {
      setSyncStatus(null, '');
    }
  });
}

/* ============================== INIT ============================== */
bindGlobal();
bindBattleButtons();
bindRaceButtons();
bindLeaderboard();
initAuth();
updateMusicBtn();
spawnFloatingEqs();
loadQuestionBank();
showScreen('title');

/* ============================== POWER SAVE ============================== */
/* Pause BGM, idle menace, battle menace, skill BG rotation when tab hidden; resume + cross-device sync on visible */
window.addEventListener('pagehide', function(){
  if (currentScreen === 'battle' && BT.isCheckMode && !BT.over) saveCheckProgress();
  flushCloudSave(true);
});
document.addEventListener('visibilitychange', function(){
  if (document.hidden){
    if (currentScreen === 'battle' && BT.isCheckMode && !BT.over) saveCheckProgress();
    flushCloudSave(true);
    const bgm = $('#bgm');
    if (bgm && !bgm.paused) bgm.pause();
    stopIdleMenace();
    if (menaceTimer){ clearInterval(menaceTimer); menaceTimer = null; }
    stopSkillBgRotation();
  } else {
    if (bgmPlaying){ const bgm = $('#bgm'); bgm.volume = BGM_VOL; bgm.play().catch(()=>{}); }
    startIdleMenace();
    if (typeof ensureParticleLoop === 'function') ensureParticleLoop();
    if (currentScreen === 'battle' && !BT.over) battleMenaceLoop();
    if (window.PBROnline && PBROnline.onVisible) PBROnline.onVisible();
    if (activeSaveUid && window.SupabaseAuth && SupabaseAuth.user && (Date.now() - lastCloudSyncAt) >= 30000){
      const midMatch = currentScreen === 'battle' || currentScreen === 'race' || currentScreen === 'pbr-race';
      if (!midMatch) syncAccountSave(activeSaveUid, { silent: true });
    }
  }
});
window.PBARunBridge = {
  getRoutes: function () { return RUN_ROUTES; },
  getBank: function () { return QUESTION_BANK; },
  getConceptBank: function () { return window.PBAConcept || null; },
  getScientists: function () { return scientists; },
  getMainZoneIds: function () { return MAIN_ZONE_IDS.slice(); },
  getTopicGroups: function () { return runTopicGroups(); },
  getTopicMap: function () { return runTopicMap(); },
  getLastTopics: function () { return readLastTopics(); },
  saveLastTopics: function (ids) { return saveLastTopics(ids); },
  topicCardHTML: function (item, picked) { return runTopicCardHTML(item, picked); }
};

/* v7.16.0 + Round 2: all 11 rider look presets with dual-color swatches matching horse.js PALETTES. */
const RIDER_LOOKS = [
  { i: 0, name: '星塵牛仔', c1: '#5ab8ff', c2: '#c27038' },
  { i: 1, name: '紫影浪人', c1: '#443266', c2: '#5c3e2e' },
  { i: 2, name: '青嵐騎手', c1: '#249688', c2: '#8a653a' },
  { i: 3, name: '黑金騎士', c1: '#d49632', c2: '#2c2426' },
  { i: 4, name: '白鬃旅人', c1: '#2e7a6c', c2: '#d8b272' },
  { i: 5, name: '赤焰斗篷', c1: '#9c3238', c2: '#a45434' },
  { i: 6, name: '銀霜行者', c1: '#5b4694', c2: '#e2dcd0' },
  { i: 7, name: '緋紅槍騎', c1: '#c4566c', c2: '#6e4430' },
  { i: 8, name: '翠谷獵人', c1: '#367d62', c2: '#8e6244' },
  { i: 9, name: '琥珀荒客', c1: '#a83838', c2: '#c48c50' },
  { i: 10, name: '曜石劍士', c1: '#466698', c2: '#3c302c' },
];
function riderSwatchHTML(l){
  return '<span class="pbr-look-swatch" aria-hidden="true"><i style="background:' + l.c1 + '"></i><i style="background:' + l.c2 + '"></i></span>';
}
function riderLookIndex(){
  let n = 0;
  try { n = parseInt(localStorage.getItem('pba_race_look') || '0', 10); } catch (e) { n = 0; }
  return (Number.isFinite(n) && n >= 0 && n < RIDER_LOOKS.length) ? n : 0;
}
function renderRiderLook(){
  const list = $('#pbr-look-list');
  if (!list) return;
  const cur = riderLookIndex();
  list.innerHTML = RIDER_LOOKS.map((l, k) =>
    '<button type="button" class="pbr-look-btn' + (k === cur ? ' on' : '') + '" data-look="' + l.i + '" aria-pressed="' + (k === cur) + '">' + riderSwatchHTML(l) + '<span>' + esc(l.name) + '</span></button>').join('');
  const name = $('#pbr-look-name');
  if (name) name.textContent = RIDER_LOOKS[cur].name;
  const sw = $('#pbr-look-swatch');
  if (sw) sw.innerHTML = '<i style="background:' + RIDER_LOOKS[cur].c1 + '"></i><i style="background:' + RIDER_LOOKS[cur].c2 + '"></i>';
  list.onclick = (e) => {
    const b = e.target.closest('.pbr-look-btn');
    if (!b) return;
    const i = Number(b.getAttribute('data-look'));
    try { localStorage.setItem('pba_race_look', String(i)); } catch (err) {}
    save.raceLook = i;
    persist();
    renderRiderLook();
    if (window.PBR3D && PBR3D.setRiderLook) PBR3D.setRiderLook(i);
    if (typeof playSound === 'function') playSound('click');
  };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { renderRiderLook(); });
else { renderRiderLook(); }
