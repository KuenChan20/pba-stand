'use strict';
/* Ball Run online client. Inactive unless theme.supabase.ballRunOnline === true.
   Solo vs AI stays on the existing openBallRun path. */
(function () {
  var cfg = (window.PBA_THEME && PBA_THEME.supabase) || {};
  var enabled = cfg.ballRunOnline === true;
  var L = window.PBRLogic;
  var api = {
    enabled: enabled,
    onLeaveScreen: function () {},
    onDigit: function () {},
    onVisible: function () {}
  };
  window.PBROnline = api;
  if (!enabled || !L) return;

  var soloOpen = window.openBallRun;
  var view = 'mode';
  var state = null;
  var offset = 0;
  var pollTimer = null;
  var animTimer = null;
  /* Coalesce state / Realtime refresh so classroom bursts do not trip rate limits. */
  var refreshInFlight = null;
  var refreshQueued = false;
  var refreshQueuedUrgent = false;
  var refreshRetryTimer = null;
  var lastRefreshAt = 0;
  var REFRESH_MIN_GAP_MS = 1600;
  var REFRESH_RATE_RETRY_MS = 2500;
  var DRIVE_SYNC_IDLE_MS = 2100;
  var startKickKey = '';
  var startKickTimer = null;
  var channel = null;
  var realtimeRetryTimer = null;
  var lastSelfStandFxAt = 0;
  var seenSeq = 0;
  var idem = {};
  var leavePromise = null;
  var busy = false;
  var uploadedLobby = '';
  var holdQuestion = false;
  var holdTimer = null;
  var raceAudioKey = '';
  var wrongCount = 0;
  var paintedOrd = null;
  var confirmingLeave = false;
  var restoreToken = 0;
  var leaveGen = 0;
  var onlineGoldenUses = 0;
  var achvRaceId = '';
  var prevOnlineRank = null;
  var onlineCalloutAt = 0;
  var onlineOvertakes = 0;
  /* True while the server may still hold our seat (incl. optimistic local clear). */
  var needsServerLeave = false;
  var cachedAccessToken = '';
  var unloadLeaveSent = false;
  var WORKER_ROOM_KEY = 'pba_pbr_worker_room_v1';
  var workerUrl = (/[?&]pbr_backend=supabase\b/.test(location.search)) ? '' : String(cfg.pbrWorkerUrl || '').replace(/\/+$/, '');
  var workerRoomId = '';
  try { workerRoomId = sessionStorage.getItem(WORKER_ROOM_KEY) || ''; } catch (e) {}
  var workerWs = null;
  var workerPingTimer = null;
  var workerReconnTimer = null;
  var workerReconnAttempts = 0;
  var wsReqSeq = 0;
  var wsPending = {};
  var wsStatus = 'idle';
  function setWsStatus(next) {
    wsStatus = next;
    var el = $('pbr-ws-status');
    if (!el) return;
    el.setAttribute('data-state', next);
    if (next === 'open') el.textContent = '已連線';
    else if (next === 'reconnecting') el.textContent = '重連中…';
    else el.textContent = '';
    el.hidden = (next === 'idle');
  }
  function rejectAllWsPending(reason) {
    var ids = Object.keys(wsPending);
    for (var i = 0; i < ids.length; i++) {
      var p = wsPending[ids[i]];
      delete wsPending[ids[i]];
      if (p && p.timer) clearTimeout(p.timer);
      if (p && p.reject) p.reject(new Error(reason || 'pbr:ws_closed'));
    }
  }
  function wsRpc(action, body, timeoutMs) {
    if (!workerWs || workerWs.readyState !== 1) return Promise.reject(new Error('pbr:ws_offline'));
    var reqId = 'r' + (++wsReqSeq);
    var ms = timeoutMs || 4500;
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () {
        if (!wsPending[reqId]) return;
        delete wsPending[reqId];
        reject(new Error('pbr:ws_timeout'));
      }, ms);
      wsPending[reqId] = { resolve: resolve, reject: reject, timer: timer };
      try {
        workerWs.send(JSON.stringify({ type: action, reqId: reqId, body: body || {} }));
      } catch (e) {
        clearTimeout(timer);
        delete wsPending[reqId];
        reject(e);
      }
    });
  }
  function setWorkerRoom(id) {
    workerRoomId = id ? String(id) : '';
    try {
      if (workerRoomId) sessionStorage.setItem(WORKER_ROOM_KEY, workerRoomId);
      else sessionStorage.removeItem(WORKER_ROOM_KEY);
    } catch (e) {}
  }
  var PLAY_ANSWER_FAIL = '今次未能作答，請再選一次';
  var PLAY_ACTION_FAIL = '今次未能完成，請再試一次。';
  var PLAY_SLOWED = '減速中，稍後再答';
  var PLAY_FINISHED = '比賽已經完結';

  function $(id) { return document.getElementById(id); }
  function on(id, type, fn) {
    var el = $(id);
    if (el) el.addEventListener(type, fn);
  }
  function skillArmed(you) {
    you = you || (state && state.race && state.race.you) || {};
    return !!(you.golden_armed || you.stand_pending);
  }
  function setQuizOpen(on) {
    var el = $('pbr-console');
    if (el) {
      el.classList.toggle('open', !!on);
      if (on) {
        var you = (state && state.race && state.race.you) || {};
        el.setAttribute('data-skill', you.stand_pending ? 'stand' : 'golden');
      }
    }
    try {
      if (window.PBR3D && PBR3D.setQuizShield) PBR3D.setQuizShield(!!on);
    } catch (e) {}
  }
  /* v7.26.0: 3D drive is rule-aligned with solo. Distance / 180s / 130 KM stay
     server-authoritative; wind / soft-sand / obstacle+bump contact feed
     pba_pbr_drive_sync so official cruise matches solo multipliers. */
  var pbr3dStarted = false;
  var boostUntil = {};
  var lastScored = {};
  var goldenBoostUntil = 0;
  var pickedTopics = [];
  var standSlowUntil = 0;
  var standPending = false;
  var goldenPending = false;
  var standReadyAt = 0;
  var goldenReadyAt = 0;
  var standCdMax = 0;
  var goldenCdMax = 0;
  var plates = [];
  var plateKeys = '';
  var joinedAsGuestRoomId = '';
  var hostAutoReadyKey = '';
  var ONLINE_HOST = {
    screenId: 'screen-pbr-race',
    canvasId: 'race-view',
    stageId: 'pbr-stage3d',
    failId: 'pbr-webgl-fail',
    stickId: 'pbr-race-stick',
    knobId: 'pbr-race-stick-knob',
    burstRowId: 'race-burst-pips',
    speedId: 'pbr-speed-num',
    sandWarnId: 'pbr-sand-warn',
    maxOpponents: 6,
    onFrame: function (info) { updatePlates(info); },
  };
  function pbr3dWanted() {
    if (!window.PBR3D) return false;
    if (/[?&]race3d=0/.test(location.search)) return false;
    try { if (localStorage.getItem('pba_race3d') === '0') return false; } catch (e) {}
    if (window.PBA_THEME && window.PBA_THEME.race3d === false) return false;
    return true;
  }
  function stop3D() {
    var i, screen, home, canvas;
    for (i = 0; i < plates.length; i++) { if (plates[i].parentNode) plates[i].parentNode.removeChild(plates[i]); }
    plates = [];
    plateKeys = '';
    screen = $('screen-pbr-race');
    if (screen) screen.classList.remove('pbr-use-2d');
    try { if (window.PBR3D && PBR3D.sleep) PBR3D.sleep(); } catch (e) {}
    /* Keep race3d-on while #screen-pbr-race is still visible (e.g. during the
       600ms retreat FX) so leaving never flashes an unstyled/2D frame. */
    if (!screen || !screen.classList.contains('active')) {
      document.body.classList.remove('race3d-on');
    }
    pbr3dStarted = false;
    home = document.getElementById('race-stage3d');
    canvas = document.getElementById('race-view');
    if (home && canvas && canvas.parentElement !== home) home.appendChild(canvas);
  }
  function use2DFallback() {
    var failEl = $('pbr-webgl-fail');
    pbr3dStarted = false;
    document.body.classList.add('race3d-on');
    if (failEl) failEl.hidden = false;
  }
  function runnerKey(r) {
    return String((r && (r.id || r.seat_no || r.user_id)) || 'me');
  }
  function detectBoosts() {
    var rows = (state && state.race && state.race.runners) || [];
    var me = youRunner();
    var you = (state && state.race && state.race.you) || me || {};
    var now = serverNow();
    var i, r, key, scored, prev, burstUntil, burstMult, pickupUntil;
    for (i = 0; i < rows.length; i++) {
      r = rows[i];
      key = runnerKey(r);
      scored = Number(r.scored_km) || 0;
      prev = lastScored[key];
      /* Normal answer burst VFX for others (heuristic); self uses official windows. */
      if (prev != null && scored > prev + 0.4 && r !== me) boostUntil[key] = now + 2200;
      lastScored[key] = scored;
    }
    /* Official burst windows drive VFX (not scored-jump heuristic). */
    burstUntil = L.parseIsoMs(you.burst_until);
    burstMult = Number(you.burst_mult) || 1;
    if (burstUntil != null && now < burstUntil && burstMult >= 3) {
      goldenBoostUntil = burstUntil;
    } else if (!(burstUntil != null && now < burstUntil && burstMult >= 3)) {
      goldenBoostUntil = 0;
    }
    if (me && burstUntil != null && now < burstUntil && burstMult > 1 && burstMult < 3) {
      boostUntil[runnerKey(me)] = Math.max(boostUntil[runnerKey(me)] || 0, burstUntil);
    }
    pickupUntil = L.parseIsoMs(you.pickup_until);
    if (pickupUntil != null && now < pickupUntil && me) {
      boostUntil[runnerKey(me)] = Math.max(boostUntil[runnerKey(me)] || 0, pickupUntil);
    }
  }
  function rows3D() {
    var rows = (state && state.race && state.race.runners) || [];
    var me = youRunner();
    var others = [];
    var i, r, myKm;
    for (i = 0; i < rows.length; i++) {
      r = rows[i];
      if (me && (r === me || r.user_id === (me.user_id || me.self))) continue;
      others.push(r);
    }
    /* v7.17.0: field can be 20; still draw only the nearest 6 opponents. */
    myKm = me ? runnerKm(me) : 0;
    others.sort(function (a, b) {
      return Math.abs(runnerKm(a) - myKm) - Math.abs(runnerKm(b) - myKm);
    });
    return { me: me, others: others.slice(0, ONLINE_HOST.maxOpponents) };
  }

  function onlineStandTarget() {
    var rows = (state && state.race && state.race.runners) || [];
    var me = uid();
    var meRow = youRunner();
    var myKm = meRow ? runnerKm(meRow) : 0;
    var bestAhead = null, bestAheadGap = Infinity;
    var bestBehind = null, bestBehindGap = Infinity;
    var i, r, km, gap;
    for (i = 0; i < rows.length; i++) {
      r = rows[i];
      if (!r || r === meRow || (me && r.user_id === me) || r.self) continue;
      if (r.status && r.status !== 'racing') continue;
      km = runnerKm(r);
      if (km > myKm) {
        gap = km - myKm;
        if (gap <= 25 && gap < bestAheadGap) { bestAheadGap = gap; bestAhead = r; }
      } else {
        gap = myKm - km;
        if (gap <= 25 && gap < bestBehindGap) { bestBehindGap = gap; bestBehind = r; }
      }
    }
    return bestAhead || bestBehind;
  }

  function ensurePlates() {
    var data = rows3D();
    var keys = (data.me ? 'me' : '') + '|' + data.others.map(function (r) {
      return String(r.id || r.seat_no || r.user_id || '');
    }).join(',');
    if (keys === plateKeys) return;
    plateKeys = keys;
    for (var i = 0; i < plates.length; i++) {
      if (plates[i].parentNode) plates[i].parentNode.removeChild(plates[i]);
    }
    plates = [];
    var arena = $('pbr-arena');
    if (!arena) return;
    var all = [];
    if (data.me) all.push({ row: data.me, isMe: true });
    for (var j = 0; j < data.others.length; j++) all.push({ row: data.others[j], isMe: false });
    all.forEach(function (entry) {
      var plate = document.createElement('div');
      plate.className = 'pbr-nameplate' + (entry.isMe ? ' you' : '');
      var name = runnerName(entry.row);
      var avatar = entry.row.bot ? null : entry.row.avatar_url;
      var sciId = entry.row.bot ? entry.row.scientist_id : '';
      plate.innerHTML = faceHTML(name, avatar, sciId) +
        '<span class="pbr-np-name">' + esc(name) + (entry.isMe ? ' · 你' : '') + '</span>';
      arena.appendChild(plate);
      bindAvatars(plate);
      plates.push(plate);
    });
  }

  var plateArenaW = 0;
  var plateArenaH = 0;
  function updatePlates(info) {
    if (!plates.length || !info) return;
    if (!plateArenaW || !plateArenaH) {
      var arena = $('pbr-arena');
      plateArenaW = (arena && arena.clientWidth) || window.innerWidth || 1;
      plateArenaH = (arena && arena.clientHeight) || window.innerHeight || 1;
    }
    var meIndex = plates.length && plates[0].classList.contains('you') ? 0 : -1;
    for (var i = 0; i < plates.length; i++) {
      var src = (i === meIndex) ? info.player : info.riders[i - (meIndex === 0 ? 1 : 0)];
      var el = plates[i];
      if (!src) { el.style.display = 'none'; continue; }
      el.style.display = src.visible ? '' : 'none';
      if (!src.visible) continue;
      var px = (src.x * plateArenaW).toFixed(1);
      var py = (src.y * plateArenaH).toFixed(1);
      el.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0) translate(-50%,-100%)';
      el.style.opacity = src.dist > 180 ? '0' : '1';
    }
  }

  function snapshot3D() {
    var race = (state && state.race) || {};
    var me = youRunner();
    var now = serverNow();
    var you = race.you || {};
    var others = rows3D().others.map(function (r) {
      return { dist: runnerKm(r), boost: now < (boostUntil[String(r.id || r.seat_no || r.user_id)] || 0) };
    });
    return {
      goal: L.GOAL || 130,
      dist: me ? runnerKm(me) : 0,
      over: !!(state && state.room && state.room.status !== 'racing' && state.room.status !== 'countdown'),
      racers: others,
      goldenActive: !!you.golden_armed,
      goldenBursting: now < goldenBoostUntil,
      goldenBoost: now < goldenBoostUntil,
      pickup: now < (boostUntil[runnerKey(me)] || 0),
      /* Wall-clock end of local stand-hit shake; keeps 3D jitter across sync ticks. */
      hitUntil: standSlowUntil,
      /* v7.26.0: server-owned wind (same cadence/feel as solo). */
      windAngle: Number(race.wind_angle) || 0,
      stumble: !!(you.contact_until && L.parseIsoMs(you.contact_until) > now),
    };
  }

  function paintOnlineWind() {
    var el = $('pbr-wind');
    var race = state && state.race;
    var info;
    var pct;
    var label;
    var arrow;
    if (!el || !race) return;
    if (window.PBR3D && PBR3D.windInfo) info = PBR3D.windInfo(Number(race.wind_angle) || 0);
    else {
      info = {
        factor: typeof L.raceWindMult === 'function' ? L.raceWindMult(race.wind_angle) : 1,
        bearing: 0
      };
    }
    pct = Math.round(((info.factor || 1) - 1) * 100);
    label = pct > 0 ? '順風 +' + pct + '%' : pct < 0 ? '逆風 ' + pct + '%' : '側風';
    if ($('pbr-wind-text') && $('pbr-wind-text').textContent !== label) {
      $('pbr-wind-text').textContent = label;
    }
    arrow = $('pbr-wind-arrow');
    if (arrow) arrow.style.transform = 'rotate(' + (info.bearing || 0) + 'deg)';
    el.classList.toggle('tail', pct > 0);
    el.classList.toggle('head', pct < 0);
    el.classList.toggle('side', pct === 0);
  }

  function flushDriveSync() {
    var lat;
    var hit = null;
    var now;
    if (!state || !state.room || state.room.status !== 'racing') return;
    if (!window.PBR3D || driveSyncing) return;
    now = Date.now();
    if (now - driveSyncAt < 280) return;
    if (window.PBR3D.consumePropHit && PBR3D.consumePropHit()) hit = 'prop';
    else if (window.PBR3D.consumeBumpHit && PBR3D.consumeBumpHit()) hit = 'bump';
    else if (window.PBR3D.consumeNearMiss) PBR3D.consumeNearMiss();
    /* Idle sync ~2.1s so a class of iPads stays under drive 30/min. */
    if (!hit && now - driveSyncAt < DRIVE_SYNC_IDLE_MS) return;
    lat = window.PBR3D.playerLat ? PBR3D.playerLat() : 0;
    driveSyncAt = now;
    driveSyncing = true;
    if (hit === 'prop') {
      if (typeof runFloat3D === 'function') runFloat3D('撞到 — 減速', false);
      else note('pbr-stand-note', '撞到 — 減速');
    }
    rpc('pba_pbr_drive_sync', { p_lat: lat, p_hit: hit }).then(function (next) {
      driveSyncing = false;
      if (!next || next.presence_only) return;
      remember(next);
      paintOnlineWind();
    }).catch(function (err) {
      driveSyncing = false;
      /* Quiet backoff — do not stack more drive_sync after rate_limited. */
      if (errCode(err) === 'rate_limited') driveSyncAt = Date.now();
    });
  }
  function clearJoinError() {
    var fn = $('pbr-flag-note');
    var inp = $('pbr-code');
    if (fn && fn.classList) fn.classList.remove('is-error');
    if (inp) {
      if (inp.removeAttribute) inp.removeAttribute('aria-invalid');
      if (inp.setAttribute) inp.setAttribute('aria-describedby', 'pbr-code-hint');
    }
  }
  function setJoinError(msg) {
    var fn = $('pbr-flag-note');
    var inp = $('pbr-code');
    note('pbr-flag-note', msg);
    if (fn && fn.classList) fn.classList.toggle('is-error', !!msg);
    if (inp) {
      if (msg) {
        if (inp.setAttribute) {
          inp.setAttribute('aria-invalid', 'true');
          inp.setAttribute('aria-describedby', 'pbr-code-hint pbr-flag-note');
        }
      } else {
        clearJoinError();
      }
    }
  }
  function note(id, text) {
    var el = $(id);
    if (el) el.textContent = text || '';
    if (id === 'pbr-flag-note' && !text) clearJoinError();
  }
  function serverNow() { return Date.now() + offset; }
  function parseTime(v) { var t = Date.parse(v || ''); return isNaN(t) ? 0 : t; }
  function errCode(err) {
    /* v7.22.1: scan message, details, and hint for the pbr: prefix. */
    var candidates = [err && err.message, err && err.details, err && err.hint, err];
    var c, msg, i, all;
    for (c = 0; c < candidates.length; c++) {
      msg = String(candidates[c] == null ? '' : candidates[c]);
      i = msg.indexOf('pbr:');
      if (i >= 0) return msg.slice(i + 4).split(/[^a-z0-9_]/i)[0] || 'unknown';
    }
    all = candidates.map(function (p) { return String(p == null ? '' : p); }).join(' ');
    if (err && (err.code === '42725' || err.code === 'PGRST203')) return 'ambiguous';
    if (/42725|PGRST203|is not unique|could not choose a best candidate/i.test(all)) return 'ambiguous';
    if (/PGRST202|function .* does not exist|404/.test(all)) return 'backend';
    if (/JWT|not logged|session/i.test(all)) return 'unauthenticated';
    return 'unknown';
  }
  var ERR = {
    room_full: '房間已滿 ROOM FULL',
    need_two: '至少兩人就緒，才可開賽。',
    bank_mismatch: '題目未能對應。請重新整理後再試。',
    bank_missing: '題庫尚未齊全。請稍候再開賽。',
    race_locked: '賽事已開始，不能再加入。',
    unauthenticated: '請先以學校帳號登入。',
    forbidden: '只限學校帳號。',
    rate_limited: '請稍候再試。',
    not_host: '只有房主可以操作。',
    stumble: '請稍候再答。',
    bad_ord: '題目已更新，請再答一次。',
    bad_idem: '重複提交，請再試一次。',
    bad_choice: '選項無效，請再選一次。',
    no_golden: '黃金迴旋已經用完。',
    golden_cooldown: '黃金迴旋冷卻中。',
    already_in_room: '你仍在另一個房間。請先離開。',
    bad_code: '請輸入四位房號。',
    code_exhausted: '暫無空房號。請稍後再試。',
    not_found: '找不到此房間。',
    not_in_room: '你已離開房間。',
    not_racing: '現在未能作答。',
    backend: '聯機尚未就緒，可改用單人模式。',
    bad_sids: '請選擇 2–10 位科學家，不可重複。',
    bad_topics: '請選擇 2–10 個課題，不可重複。',
    stand_empty: '替身攻擊次數用完。',
    stand_cooldown: '替身攻擊冷卻中。',
    stand_slowed: '你被替身攻擊減速，暫時不能作答。',
    no_target: '沒有可攻擊的對手。',
    pickup_active: '加速效果仍在進行中。',
    pickup_claimed: '這個馬蹄鐵你已經撿過了。',
    pickup_far: '離馬蹄鐵太遠。',
    bad_pickup: '無法撿起馬蹄鐵。',
    /* Keep errCode() → ambiguous for logs; never show RPC/Postgres wording. */
    ambiguous: '今次未能完成，請再試一次。',
    unknown: '今次未能完成，請再試一次。'
  };
  function isTechnicalFail(code) {
    return code === 'ambiguous' || code === 'unknown' || code === 'backend';
  }
  /* Answering / skill / pickup UI: game feedback only. Lobby notes may use ERR. */
  function playFailMsg(err, answering) {
    var code = errCode(err);
    /* Mid-race / play actions: never toast 「請稍候再試。」. */
    if (code === 'rate_limited') {
      return answering ? PLAY_ANSWER_FAIL : PLAY_ACTION_FAIL;
    }
    if (answering || isTechnicalFail(code)) {
      return answering ? PLAY_ANSWER_FAIL : PLAY_ACTION_FAIL;
    }
    return ERR[code] || PLAY_ACTION_FAIL;
  }
  function clearHoldTimer() {
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
  }
  var pickupClaiming = false;
  var driveSyncing = false;
  var driveSyncAt = 0;

  function sb() {
    return window.SupabaseAuth && SupabaseAuth.client;
  }
  function uid() {
    var u = window.SupabaseAuth && SupabaseAuth.user;
    return u && u.id;
  }
  function show(name) {
    var target = name.indexOf('pbr-') === 0 ? name : ('pbr-' + name);
    ['pbr-mode', 'pbr-lobby', 'pbr-results'].forEach(function (id) {
      var el = $(id);
      if (el) el.hidden = id !== target;
    });
    view = target;
    if (target === 'pbr-mode') paintLeftover();
  }
  function go(screen) {
    var el = document.getElementById('screen-' + screen);
    if (!el || !el.classList.contains('active')) {
      if (typeof showScreen === 'function') showScreen(screen);
    }
    if (screen !== 'pbr-race') document.body.classList.remove('race3d-on');
  }

  function getFreshToken() {
    var client = sb();
    if (client && client.auth && client.auth.getSession) {
      return client.auth.getSession().then(function (res) {
        var tok = res && res.data && res.data.session && res.data.session.access_token;
        if (tok) { cachedAccessToken = tok; return tok; }
        return readStoredAccessToken();
      }).catch(function () { return readStoredAccessToken(); });
    }
    return Promise.resolve(readStoredAccessToken());
  }

  function workerPost(path, body) {
    return getFreshToken().then(function (tok) {
      if (!tok) throw new Error('pbr:unauthorized');
      var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, 6000) : null;
      return fetch(workerUrl + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify(body || {}),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (res) {
        if (timer) clearTimeout(timer);
        return res;
      }, function (err) {
        if (timer) clearTimeout(timer);
        throw err;
      });
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) {
          var code = (data && data.code) || String((data && data.message) || '').replace(/^pbr:/, '') || 'unknown';
          if (code === 'not_in_room' || code === 'not_found' || res.status === 404) setWorkerRoom('');
          throw new Error((data && data.message) || ('pbr:' + code));
        }
        if (data && data.room && data.room.id) setWorkerRoom(data.room.id);
        return data;
      });
    });
  }

  function rpc(name, args) {
    var a = args || {};
    if (workerUrl) {
      if (name === 'pba_pbr_create_topic_room') {
        var bank = (window.PBARunBridge && L.collectRouteBank)
          ? L.collectRouteBank({ sids: a.p_sids || [], topics: a.p_topics || [] }, PBARunBridge.getScientists(), PBARunBridge.getBank(), PBARunBridge.getConceptBank ? PBARunBridge.getConceptBank() : null)
          : [];
        return workerPost('/pbr/create', { route_id: a.p_route, sids: a.p_sids, topics: a.p_topics, bank: bank });
      }
      if (name === 'pba_pbr_join') return workerPost('/pbr/join', { p_code: a.p_code });
      if (name === 'pba_pbr_upload_bank') {
        if (state && state.room && !state.room.you_host) return Promise.resolve(state);
        if (!workerRoomId) return Promise.reject(new Error('pbr:not_in_room'));
        return workerPost('/pbr/room/' + workerRoomId + '/upload_bank', a);
      }
      var act = String(name || '').replace(/^pba_pbr_/, '');
      if (!workerRoomId) {
        if (act === 'leave' || act === 'dismiss') return Promise.resolve({ ok: true, left: true });
        return Promise.reject(new Error('pbr:not_in_room'));
      }
      var runHttp = function () {
        return workerPost('/pbr/room/' + workerRoomId + '/' + act, a).then(function (data) {
          if (act === 'leave' || act === 'dismiss') setWorkerRoom('');
          return data;
        });
      };
      if (workerWs && workerWs.readyState === 1 && act !== 'leave' && act !== 'dismiss') {
        return wsRpc(act, a, 4500).then(function (data) {
          if (data && data.room && data.room.id) setWorkerRoom(data.room.id);
          return data;
        }).catch(function (err) {
          var code = errCode(err);
          if (code === 'ws_offline' || code === 'ws_timeout' || code === 'ws_closed') return runHttp();
          throw err;
        });
      }
      return runHttp();
    }
    var client = sb();
    if (!client) return Promise.reject(new Error('pbr:backend'));
    return client.rpc(name, a).then(function (res) {
      if (res.error) throw res.error;
      return res.data;
    });
  }

  function applyClock(next) {
    if (next && next.server_now) offset = parseTime(next.server_now) - Date.now();
  }

  function inRoom() {
    return !!(state && state.room);
  }
  function humanSeats() {
    return (state && state.seats) || [];
  }
  function humanCount() {
    if (state && state.room && state.room.human_count != null) return Number(state.room.human_count) || 0;
    return humanSeats().length;
  }
  function readyHumanCount() {
    var n = 0;
    humanSeats().forEach(function (s) {
      if (s && s.ready && !s.bot) n++;
    });
    return n;
  }

  function remember(next) {
    if (!next || next.left || next.closed) {
      state = null;
      seenSeq = 0;
      idem = {};
      needsServerLeave = false;
      joinedAsGuestRoomId = '';
      hostAutoReadyKey = '';
      setWorkerRoom('');
      return;
    }
    /* Soft presence ack from rate-limited read_state — keep current snapshot. */
    if (next.presence_only) return;
    applyClock(next);
    if (next.room && next.room.id && (!state || !state.room || state.room.id !== next.room.id)) {
      if (state && state.room && state.room.id !== next.room.id) {
        seenSeq = 0;
        idem = {};
      }
      joinedAsGuestRoomId = next.room.you_host ? '' : next.room.id;
    }
    /* After a local clear, accept the server snapshot even if its seq is
       older than a broadcast we already saw. Ignoring it left the topic
       screen believing the seat was gone while create still saw it. */
    if (!state || !state.room || (next.seq || 0) >= seenSeq) {
      if ((next.seq || 0) > seenSeq) seenSeq = next.seq || 0;
      if (next.race && (!next.race.questions || !next.race.questions.length) && state && state.race && state.race.id === next.race.id && state.race.questions && state.race.questions.length) {
        next.race.questions = state.race.questions;
      }
      state = next;
    }
    if (state && state.room) needsServerLeave = true;
  }

  function routeOf(id) {
    var routes = window.PBARunBridge ? PBARunBridge.getRoutes() : [];
    var i;
    for (i = 0; i < routes.length; i++) if (routes[i].zone === id) return routes[i];
    return null;
  }
  function localBank() {
    if (!state || !state.room) return [];
    if (!window.PBARunBridge) return [];
    var sids = state.room.sids || [];
    var topics = state.room.topics || [];
    var route;
    if (topics.length) route = { sids: sids, topics: topics };
    else route = sids.length >= 2 ? { sids: sids } : routeOf(state.room.route_id);
    if (!route) return [];
    return L.collectRouteBank(route, PBARunBridge.getScientists(), PBARunBridge.getBank(), PBARunBridge.getConceptBank ? PBARunBridge.getConceptBank() : null);
  }

  function stopLoops() {
    stop3D();
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    if (animTimer) { clearInterval(animTimer); animTimer = null; }
    if (startKickTimer) { clearTimeout(startKickTimer); startKickTimer = null; }
    if (refreshRetryTimer) { clearTimeout(refreshRetryTimer); refreshRetryTimer = null; }
    if (realtimeRetryTimer) { clearTimeout(realtimeRetryTimer); realtimeRetryTimer = null; }
    if (workerPingTimer) { clearInterval(workerPingTimer); workerPingTimer = null; }
    if (workerReconnTimer) { clearTimeout(workerReconnTimer); workerReconnTimer = null; }
    if (workerWs) {
      try { workerWs._manualClose = true; workerWs.close(); } catch (e) {}
      workerWs = null;
    }
    workerReconnAttempts = 0;
    rejectAllWsPending('pbr:ws_closed');
    setWsStatus('idle');
    refreshInFlight = null;
    refreshQueued = false;
    refreshQueuedUrgent = false;
    startKickKey = '';
    if (channel && sb()) {
      sb().removeChannel(channel);
      channel = null;
    }
  }

  function ensureLoops() {
    if (!pollTimer) {
      var pollMs = workerUrl ? 15000 : 3000;
      pollTimer = setInterval(function () {
        if (workerUrl && workerWs && workerWs.readyState === 1) return;
        refresh().catch(function () {});
      }, pollMs);
    }
    if (!animTimer) animTimer = setInterval(paintMotion, 250);
  }

  function refreshRealtimeAuth() {
    var client = sb();
    if (!client || !client.auth || !client.realtime || !client.realtime.setAuth) return Promise.resolve();
    return client.auth.getSession().then(function (res) {
      var token = res && res.data && res.data.session && res.data.session.access_token;
      if (token) {
        cachedAccessToken = token;
        return client.realtime.setAuth(token);
      }
    }).catch(function () {});
  }

  function readStoredAccessToken() {
    var keys, i, raw, parsed, tok;
    if (cachedAccessToken) return cachedAccessToken;
    keys = [
      'sb-rfmzuojgofcmjbestzfn-auth-token',
      'supabase.auth.token'
    ];
    try {
      for (i = 0; i < keys.length; i++) {
        raw = localStorage.getItem(keys[i]);
        if (!raw) continue;
        parsed = JSON.parse(raw);
        tok = parsed && (parsed.access_token
          || (parsed.currentSession && parsed.currentSession.access_token)
          || (parsed.session && parsed.session.access_token));
        if (tok) {
          cachedAccessToken = tok;
          return tok;
        }
      }
    } catch (e) {}
    return cachedAccessToken || '';
  }

  /* Tab close / kill: same leave RPC as 撤退, via keepalive so it can finish
     while the page dies. Not used on brief visibilitychange (classroom iPads). */
  function leaveViaBeacon() {
    var theme, url, anon, token, endpoint;
    if (unloadLeaveSent) return;
    if (!(needsServerLeave || leavePromise || inRoom())) return;
    theme = (window.PBA_THEME && PBA_THEME.supabase) || {};
    url = String(theme.url || '').replace(/\/$/, '');
    anon = theme.anonKey || '';
    token = readStoredAccessToken();
    if (!token) return;
    if (workerUrl && workerRoomId) {
      unloadLeaveSent = true;
      try {
        fetch(workerUrl + '/pbr/room/' + workerRoomId + '/leave', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: '{}', keepalive: true, credentials: 'omit'
        }).catch(function () {});
      } catch (e) {}
      return;
    }
    if (!url || !anon) return;
    unloadLeaveSent = true;
    endpoint = url + '/rest/v1/rpc/pba_pbr_leave';
    try {
      fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': anon,
          'Authorization': 'Bearer ' + token,
          'Prefer': 'return=minimal'
        },
        body: '{}',
        keepalive: true,
        credentials: 'omit'
      }).catch(function () {});
    } catch (e) {}
  }

  function handleStandPayload(payload) {
    payload = payload || {};
    var iAmTarget = String(payload.target || '') === String(uid());
    var isSelfAttacker = String(payload.attacker || '') === String(uid());
    var skipSelfFx = isSelfAttacker && (Date.now() - lastSelfStandFxAt) < 1200;
    if (!skipSelfFx && window.PBR3D && PBR3D.standBurst) {
      var data = rows3D();
      function horseIndexOf(userId) {
        if (!userId) return -1;
        if (String(userId) === String(uid())) return 0;
        for (var k = 0; k < data.others.length; k++) {
          var r = data.others[k];
          if (String(r.user_id || r.id || r.seat_no) === String(userId)) return k + 1;
        }
        return -1;
      }
      function horseIndexOfBot(botNo, botId) {
        for (var k = 0; k < data.others.length; k++) {
          var r = data.others[k];
          if (!r || !r.bot) continue;
          if (botNo != null && Number(r.bot_no) === Number(botNo)) return k + 1;
          if (botId && String(r.bot_id) === String(botId)) return k + 1;
          if (botNo != null && Number(r.seat_no) === 6 + Number(botNo)) return k + 1;
        }
        return -1;
      }
      var fromIdx = horseIndexOf(payload.attacker);
      var toIdx = payload.target_kind === 'bot'
        ? horseIndexOfBot(payload.target_bot_no, payload.target_bot_id)
        : horseIndexOf(payload.target);
      if (toIdx >= 0 && fromIdx >= 0 && fromIdx !== toIdx) {
        if (isSelfAttacker) lastSelfStandFxAt = Date.now();
        PBR3D.standBurst(fromIdx, toIdx);
      }
      if (toIdx > 0 && window.PBR3D && PBR3D.hitShake) PBR3D.hitShake(toIdx, 2500);
    }
    if (!skipSelfFx && typeof playSfx === 'function') playSfx('stand_attack', 0.55);
    if (iAmTarget) {
      standSlowUntil = Date.now() + 2500;
      if (window.PBR3D && PBR3D.hitShake) PBR3D.hitShake(0, 2500);
      note('pbr-stand-note', '受替身攻擊 — 減速中！');
      if (typeof showRaceVerdictToast === 'function') {
        showRaceVerdictToast('受替身攻擊 — 減速！', false, 'pbr-arena');
      }
      setTimeout(function () { note('pbr-stand-note', ''); }, 2500);
    } else {
      note('pbr-stand-note', '場上有人發動替身攻擊');
      setTimeout(function () { note('pbr-stand-note', ''); }, 1800);
    }
  }

  function subscribeWorker(roomId) {
    if (!roomId) return;
    if (workerWs && workerWs._roomId === roomId && workerWs.readyState <= 1) return;
    if (workerWs) {
      try { workerWs._manualClose = true; workerWs.close(); } catch (e) {}
      workerWs = null;
    }
    rejectAllWsPending('pbr:ws_closed');
    getFreshToken().then(function (tok) {
      if (!tok || !state || !state.room || state.room.id !== roomId) return;
      var wsUrl = workerUrl.replace(/^http/, 'ws') + '/pbr/room/' + roomId + '/ws?token=' + encodeURIComponent(tok);
      var ws = new WebSocket(wsUrl);
      ws._roomId = roomId;
      workerWs = ws;
      ws.onopen = function () {
        workerReconnAttempts = 0;
        setWsStatus('open');
        if (workerPingTimer) clearInterval(workerPingTimer);
        workerPingTimer = setInterval(function () {
          if (ws.readyState === 1) ws.send('{"type":"ping"}');
        }, 25000);
      };
      ws.onmessage = function (ev) {
        var msg;
        try { msg = JSON.parse(ev.data); } catch (e) { return; }
        if (!msg) return;
        if (msg.type === 'ack' && msg.reqId) {
          var pend = wsPending[msg.reqId];
          if (pend) {
            delete wsPending[msg.reqId];
            if (pend.timer) clearTimeout(pend.timer);
            if (msg.ok) pend.resolve(msg.data);
            else pend.reject(new Error(msg.message || ('pbr:' + (msg.code || 'unknown'))));
          }
          return;
        }
        if ((msg.type === 'state_full' || msg.type === 'state_tick' || msg.type === 'state') && msg.data) {
          remember(msg.data);
          if (view !== 'pbr-mode') render();
        } else if (msg.type === 'stand') {
          handleStandPayload(msg.payload);
        }
      };
      ws.onclose = function () {
        if (workerPingTimer) { clearInterval(workerPingTimer); workerPingTimer = null; }
        if (workerWs === ws) {
          workerWs = null;
          rejectAllWsPending('pbr:ws_closed');
        }
        if (!ws._manualClose && state && state.room && state.room.id === roomId && !workerReconnTimer) {
          setWsStatus('reconnecting');
          var base = Math.min(8000, 1000 * Math.pow(2, workerReconnAttempts));
          var delay = base + Math.floor(Math.random() * 450);
          workerReconnAttempts = Math.min(4, workerReconnAttempts + 1);
          workerReconnTimer = setTimeout(function () {
            workerReconnTimer = null;
            if (state && state.room && state.room.id === roomId) subscribeWorker(roomId);
          }, delay);
        }
      };
    });
  }

  function subscribe(roomId) {
    if (workerUrl) { subscribeWorker(roomId); return; }
    var client = sb();
    if (!client || !roomId || (channel && channel.topic === 'realtime:pbr:' + roomId)) return;
    if (channel) client.removeChannel(channel);
    channel = client.channel('pbr:' + roomId, { config: { private: true, presence: { key: uid() || roomId } } });
    channel.on('broadcast', { event: 'stand' }, function (msg) {
      handleStandPayload((msg && msg.payload) || {});
    });
    channel.on('broadcast', { event: 'state' }, function (msg) {
      var payload = msg && (msg.payload || msg);
      var hint = L.broadcastHint(payload || {});
      if (hint.applyState) return;
      if (!hint.refresh || (payload && (payload.seq || 0) < seenSeq)) return;
      refresh().catch(function () {});
    });
    channel.on('presence', { event: 'sync' }, function () { refresh().catch(function () {}); });
    refreshRealtimeAuth().then(function () {
      if (!channel) return;
      channel.subscribe(function (status) {
        if (status === 'SUBSCRIBED' && channel) {
          channel.track({ online: true }).catch(function () {});
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
          if (channel && state && state.room && state.room.id === roomId && !realtimeRetryTimer) {
            realtimeRetryTimer = setTimeout(function () {
              realtimeRetryTimer = null;
              if (!state || !state.room || state.room.id !== roomId) return;
              if (channel && sb()) {
                try { sb().removeChannel(channel); } catch (e) {}
                channel = null;
              }
              subscribe(roomId);
            }, 2000);
          }
        }
      });
    });
  }

  function scheduleRefreshRetry(delayMs) {
    if (refreshRetryTimer) return;
    refreshRetryTimer = setTimeout(function () {
      var urg;
      refreshRetryTimer = null;
      urg = refreshQueuedUrgent;
      refreshQueued = false;
      refreshQueuedUrgent = false;
      refresh(urg ? { urgent: true } : null).catch(function () {});
    }, Math.max(0, delayMs || REFRESH_RATE_RETRY_MS));
  }

  function refresh(opts) {
    var urgent = !!(opts && opts.urgent);
    var lg = leaveGen;
    var now = Date.now();
    var racing;
    if (refreshInFlight) {
      refreshQueued = true;
      if (urgent) refreshQueuedUrgent = true;
      return refreshInFlight;
    }
    if (!urgent && lastRefreshAt && (now - lastRefreshAt) < REFRESH_MIN_GAP_MS) {
      refreshQueued = true;
      scheduleRefreshRetry(REFRESH_MIN_GAP_MS - (now - lastRefreshAt));
      return Promise.resolve(state);
    }
    lastRefreshAt = now;
    refreshInFlight = rpc('pba_pbr_state').then(function (next) {
      if (lg !== leaveGen) return null;
      remember(next);
      if (next && next.presence_only) return state;
      /* The entry hub keeps the leftover banner until the student chooses. */
      if (view === 'pbr-mode') {
        paintLeftover();
        return state;
      }
      if (state && state.room) subscribe(state.room.id);
      render();
      return state;
    }).catch(function (err) {
      var code;
      if (lg !== leaveGen) return null;
      code = errCode(err);
      if (code === 'not_in_room' || code === 'forbidden') {
        stopLoops(); setWorkerRoom(''); state = null; show('mode'); go('pbr'); return;
      }
      racing = !!(state && state.room
        && (state.room.status === 'racing' || state.room.status === 'countdown'));
      if (code === 'unauthorized' && state && state.room) {
        cachedAccessToken = '';
        setWsStatus('reconnecting');
        refreshQueued = true;
        scheduleRefreshRetry(REFRESH_RATE_RETRY_MS);
        return null;
      }
      /* Background sync / heartbeat: quiet retry — never toast 請稍候再試。 */
      if (code === 'rate_limited' || code === 'ws_offline' || code === 'ws_timeout' || (racing && !urgent)) {
        refreshQueued = true;
        scheduleRefreshRetry(REFRESH_RATE_RETRY_MS);
        return null;
      }
      note('pbr-lobby-note', ERR[code] || ERR.unknown);
      note('pbr-flag-note', ERR[code] || ERR.unknown);
    }).then(function (result) {
      var urg;
      refreshInFlight = null;
      if (!(refreshQueued || refreshQueuedUrgent)) return result;
      urg = refreshQueuedUrgent;
      refreshQueued = false;
      refreshQueuedUrgent = false;
      return refresh(urg ? { urgent: true } : null);
    });
    return refreshInFlight;
  }

  /* Ask the server where this player is, without changing the current view when
     there is no room. Used when entering online mode and after already_in_room. */
  function probe(token) {
    return rpc('pba_pbr_state').then(function (next) {
      if (token != null && token !== restoreToken) return null;
      remember(next);
      if (state && state.room) {
        subscribe(state.room.id);
        render();
        return state;
      }
      return null;
    }).catch(function (err) {
      if (token != null && token !== restoreToken) return null;
      if (errCode(err) === 'not_in_room') { state = null; return null; }
      throw err;
    });
  }

  function restoreRoom(message, token) {
    if (message) note('pbr-flag-note', message);
    return probe(token).then(function (room) {
      if (token != null && token !== restoreToken) return null;
      if (room) return room;
      note('pbr-flag-note', '');
      return null;
    });
  }

  function maybeUpload() {
    if (!state || !state.room || state.room.status !== 'lobby') {
      uploadedLobby = '';
      return;
    }
    var key = state.room.id;
    if (uploadedLobby === key) return;
    uploadedLobby = key;
    uploadBank().catch(function () { uploadedLobby = ''; });
  }

  function uploadBank() {
    var bank = localBank();
    if (!bank.length) return Promise.reject(new Error('pbr:bank_missing'));
    return rpc('pba_pbr_upload_bank', { p_payload: { questions: bank } });
  }

  function runnerKm(r) {
    if (!state || !state.race || !r) return 0;
    /* v7.19.0: piecewise official KM (burst/pickup/slow).
       Never freeze to scored_km — Freezing to scored_km caused a backward jump (v7.17.0). */
    if (r.status && r.status !== 'racing') return Number(r.distance_km) || 0;
    if (r.bot) {
      /* While stand-slowed (or after a motion anchor), trust server distance_km. */
      if (r.slow_until || r.motion_at) return Number(r.distance_km) || 0;
      var elapsed = (serverNow() - parseTime(state.race.starts_at)) / 1000;
      return L.botKm(r.pace, r.phase, elapsed);
    }
    if (typeof L.officialKmFromRow === 'function') {
      return L.officialKmFromRow(
        r,
        parseTime(state.race.starts_at),
        serverNow(),
        parseTime(state.race.ends_at),
        state.race
      );
    }
    return L.displayKm(Number(r.scored_km) || 0, parseTime(state.race.starts_at), serverNow(), parseTime(state.race.ends_at), null);
  }

  function maybeApplyOnlineFinish() {
    var race = state && state.race;
    var room = state && state.room;
    var phase = room && room.status;
    var you, me, rank, dist, answered, raceId;
    if (!race || !room) return;
    if (phase !== 'results' && phase !== 'closed' && phase !== 'racing' && phase !== 'countdown') return;
    raceId = String(race.id || '');
    if (!raceId || achvRaceId === raceId) return;
    you = race.you || {};
    me = youRunner() || {};
    rank = Number(me.place || you.place || liveRank()) || 99;
    dist = Number(me.distance_km != null ? me.distance_km : you.distance_km) || 0;
    answered = (Number(you.correct_n) || 0) + (Number(you.wrong_n) || 0);
    if (typeof window.applyOnlineRunFinish === 'function') {
      var elapsedSec = Math.max(0, (serverNow() - parseTime(race.starts_at)) / 1000);
      window.applyOnlineRunFinish({
        rank: rank,
        dist: dist,
        answered: answered,
        correct: Number(you.correct_n) || 0,
        maxCombo: Number(me.max_combo || you.max_combo) || 0,
        goldenUses: onlineGoldenUses,
        wrong: Number(you.wrong_n) || 0,
        overtakes: onlineOvertakes,
        elapsedSec: elapsedSec
      });
    }
    achvRaceId = raceId;
  }

  function youRunner() {
    var rows = (state && state.race && state.race.runners) || [];
    var me = uid();
    var i;
    for (i = 0; i < rows.length; i++) if (rows[i].user_id === me || rows[i].self) return rows[i];
    return null;
  }

  function liveRank() {
    var rows = (state && state.race && state.race.runners) || [];
    var me = youRunner();
    var mine, ahead, i;
    if (!me) return null;
    if (me.place) return me.place;
    mine = runnerKm(me);
    ahead = 0;
    for (i = 0; i < rows.length; i++) if (runnerKm(rows[i]) > mine + 0.0001) ahead++;
    return ahead + 1;
  }

  function onlineRaceLeaders(rows) {
    var list = (rows || []).slice().sort(function (a, b) {
      if (a.place && b.place) return (a.place || 99) - (b.place || 99);
      return runnerKm(b) - runnerKm(a);
    });
    return list.slice(0, 2).map(function (r) {
      var mine = r.user_id === uid() || r.self;
      var name = mine ? '你' : (typeof runnerName === 'function' ? runnerName(r) : (r.display_name || '賽手'));
      return { name: name };
    });
  }

  function paintMotion() {
    if (!state || !state.race || state.room.status !== 'racing' && state.room.status !== 'countdown') {
      stop3D();
      return;
    }
    /* v7.3.0: drive the shared 3D view from the live server snapshot. */
    if (!pbr3dWanted()) {
      use2DFallback();
    } else {
      try {
        detectBoosts();
        var snap3d = snapshot3D();
        ensurePlates();
        document.body.classList.add('race3d-on');
        if (!pbr3dStarted) {
          pbr3dStarted = !!(window.PBR3D && PBR3D.start && PBR3D.start(snap3d, ONLINE_HOST));
          if (pbr3dStarted) {
            if ($('screen-pbr-race')) $('screen-pbr-race').classList.remove('pbr-use-2d');
          } else use2DFallback();
        } else if (window.PBR3D && PBR3D.sync) window.PBR3D.sync(snap3d);
      } catch (e) {
        use2DFallback();
      }
      /* v7.19.0: horseshoe pickup is server-authoritative online. */
      if (window.PBR3D && PBR3D.consumeBoost && !pickupClaiming && state.room.status === 'racing') {
        var hit = PBR3D.consumeBoost();
        if (hit && hit.index != null && hit.index >= 0) {
          var scoredBefore = Number(((state.race && state.race.you) || {}).scored_km) || 0;
          pickupClaiming = true;
          rpc('pba_pbr_claim_pickup', {
            p_boost_index: hit.index,
            p_track_s: null
          }).then(function (next) {
            pickupClaiming = false;
            if (!next) return;
            remember(next);
            detectBoosts();
            var you = (state && state.race && state.race.you) || {};
            var until = L.parseIsoMs(you.pickup_until);
            var scoredAfter = Number(you.scored_km) || 0;
            if (until && until > serverNow()) {
              var meRow = youRunner();
              if (meRow) boostUntil[runnerKey(meRow)] = until;
              if (typeof playChime === 'function') playChime();
              else if (typeof playSfx === 'function') playSfx('hit1', 0.35);
            }
            /* Solo-aligned arc clear: server adds +1 scored_km when both pads claimed. */
            if (hit.arc || scoredAfter >= scoredBefore + 1.5) {
              if (typeof runFloat3D === 'function') runFloat3D('ARC +1 KM', true);
            }
            render();
          }).catch(function (err) {
            pickupClaiming = false;
            var code = errCode(err);
            var msg;
            if (window.PBR3D && PBR3D.unhitBoost) PBR3D.unhitBoost(hit.index);
            /* Rate-limit on pickup: quiet — do not toast 請稍候再試。 mid-race. */
            if (code === 'rate_limited') return;
            /* Game-flavor pickup codes stay; technical/RPC wording never surfaces. */
            msg = isTechnicalFail(code) ? PLAY_ACTION_FAIL : (ERR[code] || '');
            if (msg) {
              note('pbr-stand-note', msg);
              if (typeof showRaceVerdictToast === 'function') showRaceVerdictToast(msg, false, 'pbr-arena');
              setTimeout(function () { note('pbr-stand-note', ''); }, 1800);
            }
          });
        }
      }
      flushDriveSync();
      paintOnlineWind();
    }
    var rows = state.race.runners || [];
    var goal = L.GOAL;
    /* v7.16.0: persistent 130 KM progress (the 2D lane readout is hidden in 3D). */
    var me = youRunner();
    var myKm = me ? runnerKm(me) : 0;
    var dtxt = $('pbr-dist-text');
    if (dtxt) dtxt.textContent = '已跑 ' + Math.round(myKm) + ' / ' + Math.round(goal) + ' KM';
    var dfill = $('pbr-dist-fill');
    if (dfill) dfill.style.width = Math.max(0, Math.min(100, myKm / goal * 100)).toFixed(1) + '%';
    var left = Math.max(0, (parseTime(state.race.ends_at) - serverNow()) / 1000);
    var timer = $('pbr-timer');
    if (timer && state.room.status === 'racing') {
      var s = Math.ceil(left);
      timer.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
      timer.classList.toggle('danger', left <= 30);
    }
    var rank = liveRank();
    if ($('pbr-rank') && rank) $('pbr-rank').textContent = String(rank);
    var badge = $('pbr-rank-badge');
    if (badge) badge.classList.toggle('r1', rank === 1);
    if (state.room.status === 'racing' && rank) {
      var raceElapsed = (serverNow() - parseTime(state.race.starts_at)) / 1000;
      if (prevOnlineRank != null && raceElapsed > 3) {
        if (rank < prevOnlineRank) onlineOvertakes += (prevOnlineRank - rank);
        if (rank !== prevOnlineRank && (Date.now() - onlineCalloutAt) > 2500) {
          if (typeof window.showRaceRankCallout === 'function' && window.showRaceRankCallout('pbr-arena', rank, prevOnlineRank)) {
            onlineCalloutAt = Date.now();
          }
        }
      }
      prevOnlineRank = rank;
    }
    /* v7.17.0: right-edge live rank rail (full field, including bots). */
    if (typeof paintRankRail === 'function') {
      paintRankRail('pbr', rank || 1, rows.length || 1, onlineRaceLeaders(rows));
    }
    paintGap();
    updateStandUI();
    updateGoldenUI();
    var count = $('pbr-countdown');
    if (count && state.room.status === 'countdown') {
      var remain = parseTime(state.race.starts_at) - serverNow();
      var n = Math.max(1, Math.ceil(remain / 1000));
      $('pbr-count-num').textContent = String(n);
      count.hidden = false;
      if (remain <= 0) armStartTick();
    } else if (count) count.hidden = true;
  }

  function armStartTick() {
    if (!state || !state.room || state.room.status !== 'countdown' || !state.race) return;
    var key = String(state.room.id) + '|' + String(state.race.starts_at);
    if (startKickKey === key) return;
    startKickKey = key;
    if (startKickTimer) clearTimeout(startKickTimer);
    var wait = L.startRefreshDelay(parseTime(state.race.starts_at), serverNow());
    startKickTimer = setTimeout(function () {
      startKickTimer = null;
      if (!state || !state.room || state.room.status !== 'countdown' || !state.race) return;
      if (String(state.room.id) + '|' + String(state.race.starts_at) !== key) return;
      refresh({ urgent: true }).catch(function () {});
    }, wait + 40);
  }

  function botLabel(row) {
    var scientists = window.PBARunBridge && PBARunBridge.getScientists ? PBARunBridge.getScientists() : [];
    var id = row && row.scientist_id;
    var i, s, name;
    for (i = 0; i < scientists.length; i++) {
      s = scientists[i];
      if (!s || s.id !== id) continue;
      name = ((s.englishName || '') + ' ' + (s.chineseName || '')).replace(/\s+/g, ' ').trim();
      if (name) return name;
    }
    name = String((row && row.display_name) || '').replace(/\s*·\s*電腦\s*$/, '').trim();
    return name || '賽手';
  }

  function runnerName(row) {
    if (row && row.bot) return botLabel(row);
    return (row && row.display_name) || '賽手';
  }

  function faceHTML(name, url, scientistId) {
    var initials = L.initials(name);
    var scientists = window.PBARunBridge && PBARunBridge.getScientists ? PBARunBridge.getScientists() : [];
    var file = L.portraitFile(scientists, scientistId);
    if (file && typeof thumbOf === 'function') {
      return '<img class="pbr-avatar" alt="" src="' + esc(thumbOf(file)) + '" data-full="' + esc(file) + '" data-fallback="' + esc(initials) + '" decoding="async">';
    }
    var src = L.safeAvatar(url);
    if (!src) return '<span class="pbr-initials">' + esc(initials) + '</span>';
    return '<img class="pbr-avatar" alt="" src="' + esc(src) + '" data-fallback="' + esc(initials) + '">';
  }
  function bindAvatars(root) {
    var imgs = (root || document).querySelectorAll('img.pbr-avatar');
    Array.prototype.forEach.call(imgs, function (img) {
      img.addEventListener('error', function () {
        var span = document.createElement('span');
        span.className = 'pbr-initials';
        span.textContent = img.getAttribute('data-fallback') || '賽';
        img.replaceWith(span);
      });
    });
  }

  function renderSeats() {
    var seats = (state && state.seats) || [];
    var computers = (state && state.room && state.room.computers) || [];
    var html = seats.map(function (s) {
      var you = s.user_id === uid() || s.self;
      var offline = s.online === false;
      var statusCls = offline ? ' is-offline' : (s.ready ? ' is-ready' : '');
      var statusTxt = offline ? ' · 已離線' : (s.ready ? ' · ✓ 就緒' : ' · 準備中');
      return '<div class="pbr-seat' + (you ? ' you' : '') + statusCls + '">' +
        '<div class="pbr-face">' + faceHTML(s.display_name, s.avatar_url) + '</div>' +
        '<div><b>' + esc(s.display_name || '賽手') + (you ? ' · 你' : '') + '</b>' +
        '<span>座位 ' + s.seat_no + (s.host ? ' · 房主' : '') + statusTxt + '</span></div></div>';
    }).join('');
    var box = $('pbr-seats');
    if (box) { box.innerHTML = html; bindAvatars(box); }
    var bots = computers.map(function (c) {
      return '<div class="pbr-seat bot">' +
        '<div class="pbr-face">' + faceHTML(botLabel(c), null, c.scientist_id) + '</div>' +
        '<div><b>' + esc(botLabel(c)) + '</b></div></div>';
    }).join('');
    var botBox = $('pbr-computers');
    if (botBox) { botBox.innerHTML = bots; bindAvatars(botBox); }
    var count = $('pbr-seat-count');
    var readyN = readyHumanCount();
    var humanN = humanCount();
    if (count && state && state.room) {
      count.textContent = '已就緒 ' + readyN + ' / 真人 ' + humanN;
    }
    var rFill = $('pbr-ready-fill');
    if (rFill) {
      var pct = humanN > 0 ? Math.min(100, Math.round((readyN / humanN) * 100)) : 0;
      rFill.style.width = pct + '%';
    }
    var fill = $('pbr-bot-fill');
    var fillLabel = $('pbr-fill-label');
    var host = state && state.room && state.room.you_host && state.room.status === 'lobby';
    if (fillLabel) fillLabel.hidden = !host;
    if (fill && host) fill.checked = state.room.bot_fill !== false;
  }

  function paintCombo(you) {
    var combo = (you && you.combo) || 0;
    var golden = combo >= 7 || !!(you && you.golden_armed);
    var chip = $('pbr-combo-chip');
    if (chip) {
      chip.hidden = combo < 2;
      var cb = chip.querySelector('b');
      if (cb) cb.textContent = String(combo);
    }
    var box = $('pbr-combo');
    if (box) {
      box.classList.toggle('on', combo >= 2);
      box.classList.toggle('golden', golden);
    }
    var arena = $('pbr-arena');
    if (arena) arena.classList.toggle('golden', golden);
  }

  function paintGap() {
    var el = $('pbr-gap');
    var me = youRunner();
    var rows, mine, ahead, behind, i, km, other;
    if (!el) return;
    if (!me || !state || !state.race) {
      el.textContent = '';
      el.className = 'race-gap';
      return;
    }
    rows = state.race.runners || [];
    mine = runnerKm(me);
    ahead = null;
    behind = null;
    for (i = 0; i < rows.length; i++) {
      other = rows[i];
      if (other === me || other.user_id === uid() || other.self) continue;
      km = runnerKm(other);
      if (km > mine + 0.0001) {
        if (!ahead || km < runnerKm(ahead)) ahead = other;
      } else if (!behind || km > runnerKm(behind)) {
        behind = other;
      }
    }
    if (ahead) {
      el.textContent = '▲ ' + runnerName(ahead) + ' +' + (runnerKm(ahead) - mine).toFixed(1) + ' KM';
      el.className = 'race-gap behind';
    } else if (behind) {
      el.textContent = '▼ 領先 ' + runnerName(behind) + ' +' + (mine - runnerKm(behind)).toFixed(1) + ' KM';
      el.className = 'race-gap ahead';
    } else {
      el.textContent = '';
      el.className = 'race-gap';
    }
  }

  function localQuestion(remoteQ) {
    var bank = localBank();
    var i;
    if (!remoteQ) return null;
    for (i = 0; i < bank.length; i++) if (bank[i].qid === remoteQ.qid) return bank[i];
    return null;
  }

  function fxSide() {
    return window.innerWidth > 860 ? 'right' : (Math.random() < 0.5 ? 'left' : 'right');
  }

  /* v7.22.1: VFX fire after the card closes. Prefer open console, then #pbr-stage3d. */
  function questionBox() {
    var shell = $('pbr-console');
    var stage, rect;
    if (shell && shell.classList.contains('open')) {
      rect = shell.getBoundingClientRect();
      if (rect.width > 40 && rect.height > 40) return rect;
    }
    stage = $('pbr-stage3d');
    if (stage) {
      rect = stage.getBoundingClientRect();
      if (rect.width > 40 && rect.height > 40) return rect;
    }
    return {
      left: 0,
      top: 72,
      width: window.innerWidth,
      height: Math.max(220, window.innerHeight - 120),
      right: window.innerWidth,
      bottom: Math.max(292, window.innerHeight - 48)
    };
  }

  function burst(words, cls) {
    var rect, k;
    if (typeof reducedMotion !== 'undefined' && reducedMotion) return;
    rect = questionBox();
    if (!rect || !document.getElementById('fx-layer')) return;
    for (k = 0; k < words.length; k++) {
      (function (word, delay) {
        setTimeout(function () {
          var el = document.createElement('div');
          el.className = cls;
          el.textContent = word;
          el.style.left = (rect.left + rect.width * (0.2 + Math.random() * 0.5)) + 'px';
          el.style.top = (rect.top + rect.height * (0.1 + Math.random() * 0.5)) + 'px';
          el.style.fontSize = (1.6 + Math.random() * 1.4) + 'rem';
          el.style.setProperty('--rot', (Math.random() * 28 - 14) + 'deg');
          document.getElementById('fx-layer').appendChild(el);
          setTimeout(function () { el.remove(); }, 2000);
        }, delay);
      })(words[k], k * 90);
    }
  }

  function playHitFx(combo, km) {
    var hitGif = typeof SFX_GIF === 'undefined' ? null : (combo >= 3 ? SFX_GIF.hit3 : (combo === 2 ? SFX_GIF.hit2 : null));
    var box = questionBox();
    var hitKey = combo >= 3 ? 'hit3' : (combo === 2 ? 'hit2' : 'hit1');
    if (hitGif && typeof gifFX === 'function') gifFX(hitGif, fxSide(), box);
    burst(km >= 18 ? ['オラ!', 'オラオラ!', 'オラッ!'] : ['オラ!', 'オラ!'], 'ora-burst');
    if (typeof dmgNumber === 'function' && box) dmgNumber(box.left + box.width / 2, box.bottom - 34, '+' + km + ' KM', false, typeof sfxMs === 'function' ? sfxMs(hitKey) : 1400);
    if (typeof playSfx === 'function') playSfx(hitKey, 0.38 + ((combo - 1) % 3 + 1) * 0.05);
  }

  function playHurtFx(prevCombo) {
    var box = questionBox();
    var failKey = prevCombo >= 4 ? 'fail3' : 'fail1';
    var gif = typeof SFX_GIF === 'undefined' ? null : (wrongCount >= 2 ? SFX_GIF.fail2 : SFX_GIF.fail1);
    if (typeof flashScreen === 'function') flashScreen('#e74c3c');
    document.body.classList.remove('shake');
    void document.body.offsetWidth;
    document.body.classList.add('shake');
    if (typeof gifFX === 'function') gifFX(gif, fxSide(), box);
    burst([prevCombo >= 4 ? '無駄無駄!' : '無駄ッ!'], 'ora-burst muda');
    if (typeof dmgNumber === 'function' && box) dmgNumber(box.left + box.width / 2, box.bottom - 34, 'COMBO 0', true, typeof sfxMs === 'function' ? sfxMs(failKey) : 1400);
    if (typeof playSfx === 'function') playSfx(failKey, 0.4);
    var consoleEl = $('pbr-console');
    if (consoleEl) consoleEl.classList.add('stumbling');
  }

  function applyFeedback(correct, choice, prev, you) {
    var opts = document.querySelectorAll('#pbr-options .quiz-option');
    var v = $('pbr-verdict');
    var gained, fast, plain, kmShown, reveal, toastText;
    Array.prototype.forEach.call(opts, function (b) { b.disabled = true; });
    /* Card already closed at feedback start — VFX use questionBox() → stage. */
    if (correct) {
      if (opts[choice]) opts[choice].classList.add('correct');
      gained = Math.round(((Number(you.scored_km) || 0) - (Number(prev.scored_km) || 0)) * 1000) / 1000;
      plain = L.scoreCorrect(you.combo || 1, 99, !!prev.golden);
      fast = gained + 0.001 >= plain + L.QUICK_KM;
      kmShown = Math.max(0, Math.round(gained * 10) / 10);
      if (prev.golden && typeof playSfx === 'function') playSfx('golden_spin', 0.45);
      if (prev.stand) toastText = '替身攻擊 — 對手減速！';
      else if (prev.golden) toastText = '黃金迴旋 — 加速！' + (fast ? ' 快答' : '');
      else toastText = (fast ? '快答 — ' : '') + ((you.combo || 0) > 1 ? '連打加速 ×' + (you.combo || 0) : '加速！');
      if (v) {
        v.textContent = toastText;
        v.className = 'quiz-verdict good';
      }
      if (typeof showRaceVerdictToast === 'function') showRaceVerdictToast(toastText, true, 'pbr-arena');
      if (typeof flashScreen === 'function') flashScreen(prev.golden || kmShown >= 15 ? '#FFD700' : '#2ECC66');
      playHitFx(you.combo || 1, kmShown);
      if ((you.combo || 0) >= 7 && (prev.combo || 0) < 7 && typeof playSound === 'function') playSound('ora');
    } else {
      wrongCount++;
      if (opts[choice]) opts[choice].classList.add('wrong');
      reveal = -1;
      if (L.questionsAgree(localBank(), (state.race && state.race.questions) || []).ok) {
        reveal = L.revealedIndex(localQuestion(prev.q), prev.q && prev.q.options);
      }
      if (reveal >= 0 && opts[reveal]) opts[reveal].classList.add('reveal-correct');
      toastText = prev.golden ? '減速 — 黃金迴旋冷卻'
        : prev.stand ? '減速 — 替身冷卻' : '受擊減速！';
      if (v) {
        v.textContent = toastText;
        v.className = 'quiz-verdict bad';
      }
      if (typeof showRaceVerdictToast === 'function') showRaceVerdictToast(toastText, false, 'pbr-arena');
      playHurtFx(prev.combo || 0);
    }
  }

  function beginHold(ms) {
    /* Soft lock only — does not keep #pbr-console.open (verdict is a stage toast). */
    holdQuestion = true;
    clearHoldTimer();
    holdTimer = setTimeout(function () {
      holdTimer = null;
      holdQuestion = false;
      try { render(); } catch (e) {}
    }, ms);
  }

  function maybeRaceAudio() {
    var key;
    if (!state || !state.room || !state.race) return;
    if (state.room.status !== 'countdown' && state.room.status !== 'racing') return;
    key = String(state.room.id) + '|' + String(state.race.starts_at || '');
    if (raceAudioKey === key) return;
    raceAudioKey = key;
    wrongCount = 0;
    onlineGoldenUses = 0;
    achvRaceId = '';
    prevOnlineRank = null;
    onlineCalloutAt = 0;
    onlineOvertakes = 0;
    standReadyAt = 0; goldenReadyAt = 0; standSlowUntil = 0; standPending = false; goldenPending = false;
    paintedOrd = null;
    setQuizOpen(false);
    if (typeof playSfx === 'function') playSfx('ball_run_start', 0.42);
    if (typeof playBallRunBGM === 'function') playBallRunBGM();
  }

  function renderRace() {
    var race = state.race;
    var route = routeOf(state.room.route_id) || { en: state.room.route_id, zh: '' };
    var you = state.race.you || {};
    var rows = race.runners || [];
    var agree = L.questionsAgree(localBank(), race.questions || []);
    var sids = state.room.sids || [];
    var topics = state.room.topics || [];
    var topicMap = window.PBARunBridge && PBARunBridge.getTopicMap ? PBARunBridge.getTopicMap() : {};
    var topicNames = topics.map(function (tid) {
      var item = topicMap[tid];
      return item ? (item.topic.en || item.topic.zh || tid) : tid;
    });
    var sci = sids && sids.length ? (window.PBARunBridge && PBARunBridge.getScientists ? PBARunBridge.getScientists() : []) : [];
    var names = sids && sids.length ? sids.map(function (id) {
      var found = null;
      for (var k = 0; k < sci.length; k++) if (sci[k].id === id) { found = sci[k]; break; }
      return found ? (found.chineseName || found.englishName || id) : id;
    }) : [];
    var head, sub;
    if (topics.length) {
      head = 'MIXED · ' + topics.length + ' 個課題 · ' + L.GOAL + ' KM';
      sub = topicNames.slice(0, 3).join(' · ') + (topicNames.length > 3 ? ' + ' + (topicNames.length - 3) : '');
    } else if (sids.length) {
      head = 'MIXED · ' + sids.length + ' 位科學家 · ' + L.GOAL + ' KM';
      sub = names.join('、');
    } else {
      head = 'ROUTE ' + esc((route.en || route.zone || '').toUpperCase()) + ' · ' + L.GOAL + ' KM';
      sub = route.zh || '';
    }
    $('pbr-stage').innerHTML = head + '<span class="stage-zh">' + esc(sub) + ' · 遠路才是最近的秘徑</span>';
    paintCombo(you);
    paintGap();
    var q = (race.questions || [])[you.next_ord % Math.max(1, (race.questions || []).length)] || null;
    var locked = you.status && you.status !== 'racing';
    var stumble = parseTime(you.lock_until) > serverNow();
    /* Keep local slow window aligned with server slow_until (stand hit). */
    if (parseTime(you.slow_until) > standSlowUntil) standSlowUntil = parseTime(you.slow_until);
    $('pbr-qnum').textContent = Math.round(runnerKm(youRunner() || { scored_km: you.scored_km, status: you.status, distance_km: you.distance_km })) + ' / ' + L.GOAL + ' KM';
    $('pbr-combo-num').textContent = String(you.combo || 0);
    updateGoldenUI();
    updateStandUI();
    /* Match solo: the question frame stays closed until Golden Spin or
       Stand Attack is kicked. After an answer the card closes immediately;
       holdQuestion is only a soft lock (stage toast shows the verdict). */
    if (holdQuestion) {
      setQuizOpen(false);
    } else if (!skillArmed(you) || locked || state.room.status !== 'racing') {
      setQuizOpen(false);
    } else {
      setQuizOpen(true);
      var ord = you.next_ord || 0;
      var fresh = paintedOrd !== ord || !$('pbr-options').children.length;
      if (fresh) {
        paintedOrd = ord;
        if (!q) {
          $('pbr-question').textContent = '未有題目。';
          $('pbr-options').innerHTML = '';
        } else {
          if (typeof richPhysicsHtml === 'function') {
            $('pbr-question').innerHTML = richPhysicsHtml(q.prompt || '');
          } else {
            $('pbr-question').textContent = q.prompt || '';
          }
          $('pbr-options').innerHTML = (q.options || []).map(function (o, i) {
            return '<button class="quiz-option" type="button" data-i="' + i + '"><span class="opt-key">' + (i + 1) + '</span>' + esc(o) + '</button>';
          }).join('');
          if (typeof renderRichPhysics === 'function') {
            renderRichPhysics($('pbr-question'));
            renderRichPhysics($('pbr-options'));
          }
          Array.prototype.forEach.call($('pbr-options').querySelectorAll('button'), function (btn) {
            btn.addEventListener('click', function () { answer(Number(btn.getAttribute('data-i'))); });
            btn.addEventListener('mouseenter', function () { if (typeof playSound === 'function') playSound('hover'); });
          });
          if (typeof renderMathInElement === 'function') {
            var mathOpts = { delimiters: [
              { left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false },
              { left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true }
            ], throwOnError: false };
            renderMathInElement($('pbr-question'), mathOpts);
            renderMathInElement($('pbr-options'), mathOpts);
          }
        }
        /* v7.16.0: match the solo question dialog for keyboard / screen readers. */
        var wrap = document.querySelector('#pbr-console .race-qwrap');
        if (wrap && document.body.classList.contains('race3d-on')) {
          wrap.setAttribute('role', 'dialog');
          wrap.setAttribute('aria-modal', 'true');
          wrap.setAttribute('aria-label', '物理題目');
        }
        var first = document.querySelector('#pbr-options .quiz-option');
        if (first && document.body.classList.contains('race3d-on') && !busy) first.focus({ preventScroll: true });
        var verdict = $('pbr-verdict');
        if (!agree.ok && (race.questions || []).length) {
          if (verdict) {
            verdict.textContent = '題目未對上。今場仍用已鎖定的題目。';
            verdict.className = 'quiz-verdict';
          }
        } else if (stumble) {
          if (verdict) {
            verdict.textContent = '';
            verdict.className = 'quiz-verdict';
          }
          $('pbr-console').classList.add('stumbling');
        } else if (verdict && !verdict.textContent) {
          verdict.className = 'quiz-verdict';
          $('pbr-console').classList.remove('stumbling');
        }
      }
      Array.prototype.forEach.call($('pbr-options').querySelectorAll('button'), function (btn) {
        if (!btn.classList.contains('correct') && !btn.classList.contains('wrong')) {
          btn.disabled = busy || locked || stumble || state.room.status !== 'racing';
        }
      });
    }
    paintMotion();
  }

  function renderResults() {
    var rows = (state.race && state.race.runners) || [];
    rows = rows.slice().sort(function (a, b) { return (a.place || 99) - (b.place || 99); });
    /* v7.16.0: give online results the same result-panel language as solo. */
    var hero = $('pbr-result-hero');
    var meRow = youRunner();
    /* v7.18.0: one short line — teachers can review later in Records admin. */
    var archiveNote = $('pbr-results-archive-note');
    if (archiveNote) {
      archiveNote.textContent = '教師可於「紀錄 → 教師後台」稍後重溫本場。';
      archiveNote.hidden = false;
    }
    var podiumEl = $('pbr-podium');
    if (podiumEl) {
      var top3 = rows.slice(0, 3);
      if (top3.length >= 2) {
        var medals = ['1ST', '2ND', '3RD'];
        podiumEl.innerHTML = top3.map(function (r, idx) {
          var cls = 'pbr-pod-card p' + (idx + 1);
          return '<div class="' + cls + '"><div class="pbr-pod-medal">' + medals[idx] + '</div>' +
            '<div class="pbr-face">' + faceHTML(runnerName(r), r.bot ? null : r.avatar_url, r.bot ? r.scientist_id : '') + '</div>' +
            '<div class="pbr-pod-name">' + esc(runnerName(r)) + '</div>' +
            '<div class="pbr-pod-km">' + (Number(r.distance_km) || 0).toFixed(1) + ' KM</div></div>';
        }).join('');
        bindAvatars(podiumEl);
        podiumEl.hidden = false;
      } else {
        podiumEl.hidden = true;
        podiumEl.innerHTML = '';
      }
    }
    if (hero) {
      if (meRow) {
        var place = Number(meRow.place) || 0;
        var stampCls = (place > 0 && place <= 20) ? (' r' + place) : '';
        hero.innerHTML = '<div class="rr-stamp' + stampCls + '">' + (place || '–') + '</div>' +
          '<div class="result-title">STEEL BALL RUN COMPLETE<span>鋼鐵球競速 · 完賽</span></div>' +
          '<div class="pbr-result-stats"><span>' + (Number(meRow.distance_km) || 0).toFixed(1) + ' KM</span>' +
          '<span>答對 ' + (meRow.correct_n || 0) + '</span><span>最高連打 ' + (meRow.max_combo || 0) + '</span></div>';
        hero.hidden = false;
      } else hero.hidden = true;
    }
    $('pbr-results-list').innerHTML = rows.map(function (r) {
      var mine = r.user_id === uid() || r.self;
      var label = (r.status === 'dnf' || r.status === 'quit') ? 'DNF' : (r.tied ? '並列 #' + r.place : '#' + (r.place || '–'));
      if (r.champion) label = '冠軍 #' + r.place;
      return '<div class="pbr-result' + (mine ? ' you' : '') + '"><div class="pbr-face">' + faceHTML(runnerName(r), r.bot ? null : r.avatar_url, r.bot ? r.scientist_id : '') + '</div>' +
        '<div><b>' + esc(runnerName(r)) + (mine ? ' · 你' : '') + '</b><span>' + esc(label) +
        ' · ' + (Number(r.distance_km) || 0).toFixed(1) + ' KM · 答對 ' + (r.correct_n || 0) + ' · 連打 ' + (r.max_combo || 0) + '</span></div></div>';
    }).join('');
    bindAvatars($('pbr-results-list'));
    maybeApplyOnlineFinish();
    var host = !!(state.room && state.room.you_host);
    var originalHost = host && state.room.id !== joinedAsGuestRoomId;
    $('pbr-rematch').hidden = !originalHost;
    $('pbr-dismiss').hidden = !originalHost;
  }

  function render() {
    if (!state || !state.room) { show('mode'); return; }
    ensureLoops();
    var phase = state.room.status;
    /* v7.11.1: never leave a briefing modal over the server-timed countdown. */
    if (phase !== 'lobby' && window.PBARunBrief && PBARunBrief.close) PBARunBrief.close();
    if (phase !== 'lobby') closeQrModal();
    if (phase !== 'lobby') uploadedLobby = '';
    if (phase !== 'countdown' && phase !== 'racing') setQuizOpen(false);
    if (phase === 'lobby') {
      go('pbr');
      show('pbr-lobby');
      var route = routeOf(state.room.route_id);
      var lobbyTopics = state.room.topics || [];
      var topicList = $('pbr-lobby-topics');
      var topicMap = window.PBARunBridge && PBARunBridge.getTopicMap ? PBARunBridge.getTopicMap() : {};
      $('pbr-lobby-route').textContent = lobbyTopics.length
        ? (lobbyTopics.length + ' 個課題')
        : (route ? (route.en || route.zh) : state.room.route_id);
      if (topicList) {
        if (lobbyTopics.length) {
          topicList.hidden = false;
          topicList.innerHTML = lobbyTopics.map(function (tid) {
            var item = topicMap[tid];
            var topic = item && item.topic;
            var name = topic ? (topic.en || topic.zh || tid) : tid;
            return '<li>' + esc(name) + '</li>';
          }).join('');
        } else {
          topicList.hidden = true;
          topicList.innerHTML = '';
        }
      }
      $('pbr-room-code').textContent = state.room.code || '----';
      renderSeats();
      var me = null;
      (state.seats || []).forEach(function (s) { if (s.user_id === uid() || s.self) me = s; });
      var ready = readyHumanCount();
      var humans = humanCount();
      var host = !!(state.room && state.room.you_host);
      $('pbr-ready').hidden = host;
      $('pbr-ready').textContent = me && me.ready ? '取消 CANCEL' : '就緒 READY';
      if (host && me && !me.ready) {
        var rKey = String(state.room.id || '') + ':' + (state.room.status || '');
        if (hostAutoReadyKey !== rKey) {
          hostAutoReadyKey = rKey;
          rpc('pba_pbr_ready', { p_ready: true }).then(after).catch(function () {});
        }
      }
      var effectiveReady = ready + (host && me && !me.ready ? 1 : 0);
      $('pbr-start').hidden = !host;
      $('pbr-start').disabled = !host || effectiveReady < 2;
      note('pbr-lobby-note', host
        ? (effectiveReady < 2
          ? '已就緒 ' + effectiveReady + ' / 真人 ' + humans + '：等候至少一位同學按「就緒」即可開賽。'
          : '已就緒 ' + effectiveReady + ' / 真人 ' + humans + '：你是房主，可直接按「開賽 START」。未按「就緒」的騎師將不會隨隊起跑。')
        : '等候房主開賽。未按「就緒」的騎師將不會隨隊起跑。');
      /* v7.11.1: skill briefing on first lobby entry per session, not on mode entry. */
      if (window.PBARunBrief && PBARunBrief.maybeShow) PBARunBrief.maybeShow();
      maybeUpload();
      return;
    }
    if (phase === 'results' || phase === 'closed') {
      go('pbr');
      show('pbr-results');
      renderResults();
      return;
    }
    go('pbr-race');
    maybeRaceAudio();
    renderRace();
    if (phase === 'countdown') armStartTick();
  }

  function reenableAnswerOptions() {
    Array.prototype.forEach.call(document.querySelectorAll('#pbr-options .quiz-option'), function (b) {
      b.disabled = false;
      b.classList.remove('correct', 'wrong', 'reveal-correct');
    });
  }

  /* Play-state toast for answer gates (slowed / finished). Not 「未能作答」. */
  function playAnswerGate(msg) {
    var v;
    busy = false;
    holdQuestion = false;
    clearHoldTimer();
    reenableAnswerOptions();
    note('pbr-flag-note', '');
    note('pbr-lobby-note', '');
    v = $('pbr-verdict');
    if (v) {
      v.textContent = msg;
      v.className = 'quiz-verdict';
    }
    if (typeof showRaceVerdictToast === 'function') {
      showRaceVerdictToast(msg, false, 'pbr-arena');
    }
  }

  function isRetryableAnswerErr(err) {
    var code = errCode(err);
    if (code === 'stand_slowed' || code === 'stumble' || code === 'not_racing'
      || code === 'bad_ord' || code === 'bad_idem' || code === 'bad_choice'
      || code === 'no_golden' || code === 'not_in_room' || code === 'rate_limited'
      || code === 'unauthenticated' || code === 'forbidden') {
      return false;
    }
    return code === 'unknown' || code === 'ambiguous' || code === 'backend' || isTechnicalFail(code);
  }

  function answerPlayGateMsg(err) {
    var code = errCode(err);
    if (code === 'stand_slowed' || code === 'stumble') return PLAY_SLOWED;
    if (code === 'not_racing') return PLAY_FINISHED;
    return '';
  }

  function fail(err, opts) {
    var code = errCode(err);
    var msg = ERR[code] || ERR.unknown;
    var answering = !!(opts && opts.answering);
    var racing = !!(state && state.room && (state.room.status === 'racing' || state.room.status === 'countdown'));
    var gateMsg = answering ? answerPlayGateMsg(err) : '';
    var playMsg = gateMsg || (answering ? PLAY_ANSWER_FAIL : playFailMsg(err, false));
    var v;
    busy = false;
    holdQuestion = false;
    clearHoldTimer();
    /* Keep the same question for retry — never auto-leave or drop into solo. */
    reenableAnswerOptions();
    if (code === 'already_in_room') {
      /* Create/join handle this themselves (leave, then retry). Do not
         pull the player back into the previous room. */
      setJoinError(msg);
      note('pbr-lobby-note', msg);
      return;
    }
    /* Lobby / join notes keep mapped ERR text (already non-technical). */
    if (!answering && !racing) {
      setJoinError(msg);
      note('pbr-lobby-note', msg);
      return;
    }
    note('pbr-flag-note', '');
    note('pbr-lobby-note', '');
    v = $('pbr-verdict');
    if (v) {
      v.textContent = playMsg;
      v.className = 'quiz-verdict';
    }
    if (typeof showRaceVerdictToast === 'function') {
      showRaceVerdictToast(playMsg, false, 'pbr-arena');
    }
  }

  function after(next) {
    remember(next);
    if (!state) { show('mode'); go('pbr'); return; }
    if (state.room) subscribe(state.room.id);
    render();
  }

  function answer(choice) {
    var you, ord, prev, buttons, payload, submitOnce, finishOk;
    if (busy || holdQuestion || !state || !state.race || !state.race.you) return;
    you = state.race.you;
    if (!skillArmed(you)) return;
    /* Play gates: show game wording; never flash 「未能作答」. */
    if (state.room.status !== 'racing' || (you.status && you.status !== 'racing')) {
      playAnswerGate(PLAY_FINISHED);
      return;
    }
    if (parseTime(you.lock_until) > serverNow()) {
      playAnswerGate(PLAY_SLOWED);
      return;
    }
    if (parseTime(you.slow_until) > serverNow() || Date.now() < standSlowUntil) {
      playAnswerGate(PLAY_SLOWED);
      return;
    }
    clearHoldTimer();
    holdQuestion = false;
    ord = you.next_ord || 0;
    prev = {
      combo: you.combo || 0,
      correct_n: you.correct_n || 0,
      scored_km: Number(you.scored_km) || 0,
      golden: !!you.golden_armed,
      stand: !!you.stand_pending,
      q: (state.race.questions || [])[ord % Math.max(1, (state.race.questions || []).length)] || null
    };
    if (!idem[ord]) idem[ord] = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : newId();
    busy = true;
    buttons = document.querySelectorAll('#pbr-options .quiz-option');
    Array.prototype.forEach.call(buttons, function (b) { b.disabled = true; });
    payload = { p_ord: ord, p_choice: choice, p_idem: idem[ord], p_arm: false };
    submitOnce = function () { return rpc('pba_pbr_submit', payload); };
    finishOk = function (next) {
      /* RPC succeeded — client paint errors must not route through fail(). */
      var nextYou = next && next.race && next.race.you;
      var correct;
      busy = false;
      setQuizOpen(false);
      try {
        after(next);
      } catch (e) { /* keep race playable */ }
      if (!nextYou && state && state.race) nextYou = state.race.you;
      correct = L.answerWasCorrect(prev, nextYou || {});
      try {
        applyFeedback(correct, choice, prev, nextYou || {});
      } catch (e) { /* feedback is best-effort */ }
      if (correct && prev.stand && (Date.now() - lastSelfStandFxAt) >= 1200) {
        try {
          var data3d = rows3D();
          var targetRow = onlineStandTarget();
          var meRow = data3d.me;
          var myKm = meRow ? runnerKm(meRow) : 0;
          var matchIdx = -1;
          if (targetRow && data3d.others.length) {
            for (var k = 0; k < data3d.others.length; k++) {
              if (runnerKey(data3d.others[k]) === runnerKey(targetRow)) { matchIdx = k; break; }
            }
          }
          if (matchIdx < 0 && data3d.others.length > 0 && Math.abs(runnerKm(data3d.others[0]) - myKm) <= 25) {
            matchIdx = 0;
          }
          if (matchIdx >= 0 && window.PBR3D && PBR3D.standBurst) {
            lastSelfStandFxAt = Date.now();
            PBR3D.standBurst(0, matchIdx + 1);
            if (typeof playSfx === 'function') playSfx('stand_attack', 0.55);
          }
        } catch (e) { /* local VFX fallback is best-effort */ }
      }
      beginHold(900);
    };
    submitOnce().then(finishOk).catch(function (err) {
      var gate = answerPlayGateMsg(err);
      if (gate) {
        playAnswerGate(gate);
        refresh({ urgent: true });
        return;
      }
      if (!isRetryableAnswerErr(err)) {
        fail(err, { answering: true });
        refresh({ urgent: true });
        return;
      }
      /* Silent one retry with the same idem — do not flash 「未能作答」 first. */
      submitOnce().then(finishOk).catch(function (err2) {
        var gate2 = answerPlayGateMsg(err2);
        if (gate2) {
          playAnswerGate(gate2);
          refresh({ urgent: true });
          return;
        }
        fail(err2, { answering: true });
        refresh({ urgent: true });
      });
    });
  }

  function newId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }

  function requireClient(noteId) {
    if (!window.SupabaseAuth || !sb()) {
      note(noteId || 'pbr-flag-note', ERR.backend);
      return false;
    }
    if (!SupabaseAuth.user) {
      note(noteId || 'pbr-flag-note', ERR.unauthenticated);
      return false;
    }
    return true;
  }

  /* Host goes straight to the topic picker. Spoken codes join from the entry field. */
  function enterOnline() {
    if (!requireClient()) return;
    function goPick() {
      renderTopicPick();
      go('pbr-sci');
    }
    function proceed(room) {
      if (room && room.room) {
        /* Leftover seat: show it. Do not silently walk into topic pick. */
        show('mode');
        go('pbr');
        paintLeftover();
        return;
      }
      goPick();
    }
    if (inRoom()) {
      proceed(state);
      return;
    }
    peekRoom().then(proceed).catch(function (err) {
      note('pbr-flag-note', ERR[errCode(err)] || ERR.unknown);
    });
  }

  function openMode() {
    var token;
    var onlineCard = $('pbr-pick-online');
    var signedIn = !!(window.SupabaseAuth && SupabaseAuth.user && sb());
    if (onlineCard) onlineCard.classList.toggle('is-locked', !signedIn);
    if (inRoom() && insideRoomView()) { render(); return; }
    token = ++restoreToken;
    stopLoops();
    show('mode');
    note('pbr-flag-note', '');
    go('pbr');
    if (!window.SupabaseAuth || !SupabaseAuth.user || !sb()) return;
    peekRoom(token).catch(function (err) {
      if (token === restoreToken && view === 'pbr-mode') note('pbr-flag-note', ERR[errCode(err)] || ERR.unknown);
    });
  }

  function clearLocalRoom() {
    leaveGen++;
    restoreToken++;
    state = null;
    seenSeq = 0;
    idem = {};
    uploadedLobby = '';
    prevOnlineRank = null;
    onlineCalloutAt = 0;
    onlineOvertakes = 0;
    setQuizOpen(false);
    stopLoops();
    paintLeftover();
  }
  function roomCodeText(code) {
    var raw = String(code == null ? '' : code).trim();
    if (/^\d{4}$/.test(raw)) return raw;
    if (/^\d{1,3}$/.test(raw)) return ('0000' + raw).slice(-4);
    return '----';
  }
  function roomPhaseLabel(status) {
    if (status === 'countdown' || status === 'racing') return '比賽中';
    if (status === 'results') return '結算';
    return '候賽';
  }
  function paintLeftover() {
    var box = $('pbr-leftover');
    if (!box) return;
    var text = $('pbr-leftover-text');
    if (!state || !state.room || view !== 'pbr-mode') {
      box.hidden = true;
      if (text) text.textContent = '';
      return;
    }
    if (text) {
      text.innerHTML = '你仍在房間 <span class="pbr-code-digits">' + esc(roomCodeText(state.room.code)) + '</span>（' + roomPhaseLabel(state.room.status) + '）。可按「返回房間」，或直接開設／加入另一個房間（會先離開此房）。';
    }
    box.hidden = false;
  }
  /* Remember a leftover seat without opening the lobby. 返回房間 uses restoreRoom. */
  function peekRoom(token) {
    return rpc('pba_pbr_state').then(function (next) {
      if (token != null && token !== restoreToken) return null;
      remember(next);
      if (view === 'pbr-mode') paintLeftover();
      return (state && state.room) ? state : null;
    }).catch(function (err) {
      if (token != null && token !== restoreToken) return null;
      if (errCode(err) === 'not_in_room') {
        state = null;
        if (view === 'pbr-mode') paintLeftover();
        return null;
      }
      throw err;
    });
  }
  function insideRoomView() {
    return view === 'pbr-lobby' || view === 'pbr-results';
  }
  function returnToLeftover() {
    var token;
    if (!requireClient()) return;
    token = ++restoreToken;
    restoreRoom('', token).then(function (room) {
      if (room || token !== restoreToken) return;
      paintLeftover();
      note('pbr-flag-note', '找不到先前的房間。');
    }).catch(function (err) {
      if (token !== restoreToken) return;
      note('pbr-flag-note', ERR[errCode(err)] || ERR.unknown);
    });
  }
  function leaveLeftover() {
    var phase, racing, msg, ask, finish;
    if (!state || !state.room) { paintLeftover(); return; }
    if (confirmingLeave) return;
    phase = state.room.status;
    racing = phase === 'countdown' || phase === 'racing';
    finish = function () {
      return leaveRoom().then(function () {
        show('mode');
        go('pbr');
        note('pbr-flag-note', '已離開房間。可以開設或加入新房。');
      }).catch(fail);
    };
    if (!racing) { finish(); return; }
    msg = '確定要撤退嗎？ 離開後仍會按當下距離計入名次。\nRetreat from this race? Your current distance will still count toward ranking.';
    ask = (typeof showConfirm === 'function')
      ? showConfirm({ title: '撤退 RETREAT', msg: msg, okText: '撤退 RETREAT', danger: true })
      : Promise.resolve(typeof window.confirm === 'function' ? window.confirm(msg) : false);
    confirmingLeave = true;
    Promise.resolve(ask).then(function (ok) {
      confirmingLeave = false;
      if (!ok) return;
      return finish();
    }, function () {
      confirmingLeave = false;
    });
  }
  function leaveRoom() {
    if (leavePromise) return leavePromise;
    /* Capture finish data before local clear; confirmed leave must clear seat/UI immediately. */
    maybeApplyOnlineFinish();
    needsServerLeave = true;
    clearLocalRoom();
    leavePromise = rpc('pba_pbr_leave').then(function () {
      leavePromise = null;
      needsServerLeave = false;
      unloadLeaveSent = false;
    }).catch(function (err) {
      leavePromise = null;
      /* Already gone on the server counts as a successful leave. */
      if (errCode(err) === 'not_in_room') {
        needsServerLeave = false;
        return;
      }
      /* Optimistic clear already ran; restore leftover banner if the seat remains. */
      return peekRoom().then(function () {
        throw err;
      }, function () {
        throw err;
      });
    });
    return leavePromise;
  }
  function roomIsRacing(room) {
    var status = room && room.status;
    return status === 'countdown' || status === 'racing';
  }

  /* Mid-race leftover still needs a confirm. Lobby / results just leave. */
  function askLeaveOldRoom(room) {
    var msg, ask;
    if (!roomIsRacing(room)) return Promise.resolve(true);
    if (confirmingLeave) return Promise.resolve(false);
    msg = '賽事進行中離開即視為放棄，仍以當下距離列入名次與累計榜。\nLeave the race? You keep a distance rank.';
    ask = (typeof showConfirm === 'function')
      ? showConfirm({ title: '放棄退出 DROP OUT', msg: msg, okText: '放棄 DROP OUT', danger: true })
      : Promise.resolve(typeof window.confirm === 'function' ? window.confirm(msg) : false);
    confirmingLeave = true;
    return Promise.resolve(ask).then(function (ok) {
      confirmingLeave = false;
      return !!ok;
    }, function () {
      confirmingLeave = false;
      return false;
    });
  }

  /* After create/join returns already_in_room: leave the leftover seat,
     then retry the action once. Never auto-restore into the old room. */
  function leaveThenRetry(retryFn, noteId) {
    var el = noteId || 'pbr-flag-note';
    function afterLeave() {
      if (el) note(el, '正在離開先前的房間…');
      showSciEscape(false);
      return leaveRoom().then(function () {
        if (el) note(el, '');
        note('pbr-flag-note', '');
        return retryFn();
      }).catch(function (err) {
        var msg = ERR[errCode(err)] || ERR.unknown;
        if (el) note(el, msg);
        note('pbr-flag-note', msg);
      });
    }
    function withRoom(room) {
      return askLeaveOldRoom(room).then(function (ok) {
        if (!ok) {
          if (view === 'pbr-mode') paintLeftover();
          if (el === 'pbr-sci-note') noteTopic(ERR.already_in_room, true);
          return;
        }
        return afterLeave();
      });
    }
    if (state && state.room) return withRoom(state.room);
    return rpc('pba_pbr_state').then(function (next) {
      remember(next);
      if (state && state.room) return withRoom(state.room);
      return afterLeave();
    }).catch(function (err) {
      if (errCode(err) === 'not_in_room') {
        /* State may have rolled back a seat drop and lied with not_in_room.
           Still leave once; leave_room no-ops if the seat is truly gone. */
        clearLocalRoom();
        return afterLeave();
      }
      var msg = ERR[errCode(err)] || ERR.unknown;
      if (el) note(el, msg);
      note('pbr-flag-note', msg);
    });
  }

  function confirmLeave(target) {
    var phase, racing, msg, ask;
    if (confirmingLeave) return false;
    phase = state.room.status;
    racing = phase === 'countdown' || phase === 'racing';
    msg = racing
      ? '確定要撤退嗎？ 離開後仍會按當下距離計入名次。\nRetreat from this race? Your current distance will still count toward ranking.'
      : '你仍在房間 ' + (state.room.code || '----') + '。確定要離開房間嗎？\nLeave this room?';
    ask = (typeof showConfirm === 'function')
      ? showConfirm({
          title: racing ? '撤退 RETREAT' : '離開房間 LEAVE',
          msg: msg,
          okText: racing ? '撤退 RETREAT' : '離開 LEAVE',
          danger: true
        })
      : Promise.resolve(typeof window.confirm === 'function' ? window.confirm(msg) : false);
    confirmingLeave = true;
    Promise.resolve(ask).then(function (ok) {
      confirmingLeave = false;
      if (!ok) return;
      return leaveRoom().then(function () {
        go(target || 'home');
      }).catch(function (err) {
        fail(err);
      });
    }, function () {
      confirmingLeave = false;
    });
    return false;
  }

  api.onLeaveScreen = function (target) {
    if (!inRoom()) return true;
    var status = state && state.room && state.room.status;
    if (target === 'title' || status === 'results' || status === 'closed') {
      /* Logout or already-finished room: drop server seat quietly so next create/join works immediately. */
      leaveRoom().catch(function () {});
      return true;
    }
    return confirmLeave(target);
  };
  api.inRoom = inRoom;
  api.leaveRoom = leaveRoom;
  api.resume = function () {
    if (inRoom() && insideRoomView()) return refresh({ urgent: true });
    if (inRoom()) {
      show('mode');
      go('pbr');
    }
    return peekRoom().catch(function (err) {
      note('pbr-flag-note', ERR[errCode(err)] || ERR.unknown);
      return null;
    });
  };
  api.onDigit = function (n) {
    var btn = document.querySelector('#pbr-options .quiz-option:nth-child(' + n + ')');
    if (btn && !btn.disabled) btn.click();
  };
  api.onSkillKey = function (kind) {
    var btn = $(kind === 'stand' ? 'pbr-stand' : 'pbr-golden');
    if (btn && !btn.disabled) btn.click();
  };
  api.closeQr = closeQrModal;
  api.consumePendingRoom = consumePendingRoom;
  api.onVisible = function () {
    return refreshRealtimeAuth().then(function () {
      if (!inRoom()) return;
      if (!insideRoomView()) return peekRoom();
      return refresh();
    });
  };
  api.openMode = openMode;
  api.enterOnline = enterOnline;
  api.stopRaceView = stop3D;

  window.openBallRun = function () { openMode(); };
  api.solo = function () { restoreToken++; if (soloOpen) soloOpen(); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  var PENDING_ROOM_KEY = 'pba_pending_room';
  function captureRoomFromUrl() {
    var search = (typeof location !== 'undefined' && location.search) || '';
    var code = L.parseRoomCode ? L.parseRoomCode(search) : '';
    if (!code) return '';
    try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(PENDING_ROOM_KEY, code); } catch (e) {}
    var sub = $('title-cta-sub');
    if (sub && sub.textContent && sub.textContent.indexOf(code) < 0) {
      sub.textContent = sub.textContent + '（登入後將自動帶入房號 ' + code + '）';
    }
    try {
      if (typeof history !== 'undefined' && history.replaceState && typeof location !== 'undefined') {
        history.replaceState(null, '', (location.pathname || '/') + (location.hash || ''));
      }
    } catch (e) {}
    return code;
  }
  function consumePendingRoom() {
    var code = '';
    try {
      if (typeof sessionStorage !== 'undefined') {
        code = sessionStorage.getItem(PENDING_ROOM_KEY) || '';
        if (code) sessionStorage.removeItem(PENDING_ROOM_KEY);
      }
    } catch (e) { code = ''; }
    if (!/^\d{4}$/.test(code)) return false;
    if (inRoom()) return false;
    openMode();
    var inp = $('pbr-code');
    if (inp) inp.value = code;
    note('pbr-flag-note', '已自動填入邀請房號 ' + code + '，按「加入房間 JOIN」即可進入。');
    var form = $('pbr-join-form');
    var submit = form && form.querySelector ? form.querySelector('button[type="submit"]') : null;
    if (submit && typeof submit.focus === 'function') {
      setTimeout(function () { try { submit.focus(); } catch (e) {} }, 60);
    }
    return true;
  }
  function currentInviteUrl() {
    var code = roomCodeText(state && state.room && state.room.code);
    if (!/^\d{4}$/.test(code) || !L.inviteUrl) return '';
    var orig = (typeof location !== 'undefined' && location.origin) || 'https://pba-stand.pages.dev';
    var path = (typeof location !== 'undefined' && location.pathname) || '/';
    return L.inviteUrl(orig, path, code);
  }
  function openQrModal() {
    var modal = $('modal-pbr-qr');
    var code = roomCodeText(state && state.room && state.room.code);
    var url = currentInviteUrl();
    if (!modal || !url) return;
    var codeEl = $('pbr-qr-code-text');
    var urlEl = $('pbr-qr-url');
    var box = $('pbr-qr-box');
    if (codeEl) codeEl.textContent = code;
    if (urlEl) urlEl.textContent = url;
    if (box && L.qrSvg) box.innerHTML = L.qrSvg(url, { size: 260, label: '房號 ' + code + ' QR Code' });
    modal.style.display = 'flex';
    if (window.ModalFocus && ModalFocus.open) ModalFocus.open(modal, $('btn-pbr-qr-ok'));
  }
  function closeQrModal() {
    var modal = $('modal-pbr-qr');
    if (!modal || modal.style.display === 'none') return;
    modal.style.display = 'none';
    if (window.ModalFocus && ModalFocus.close) ModalFocus.close(modal);
  }

  function bind() {
    var solo = $('pbr-pick-solo');
    var online = $('pbr-pick-online');
    if (!solo) return;
    captureRoomFromUrl();
    solo.addEventListener('click', function () { api.solo(); });
    if (online) online.addEventListener('click', function () { enterOnline(); });
    on('pbr-mode-back', 'click', function () { go('home'); });
    on('pbr-sci-home', 'click', function () { go('home'); });
    on('pbr-leftover-return', 'click', returnToLeftover);
    on('pbr-leftover-leave', 'click', leaveLeftover);
    on('pbr-sci-back', 'click', function () {
      show('mode');
      go('pbr');
      if (inRoom()) {
        paintLeftover();
        return;
      }
      peekRoom().catch(function (err) {
        note('pbr-flag-note', ERR[errCode(err)] || ERR.unknown);
      });
    });
    /* Pass false explicitly. A raw click listener would feed the Event
       object in as `retried`, and a truthy Event skips leaveThenRetry. */
    on('pbr-sci-create', 'click', function () { createTopicRoom(false); });
    on('pbr-sci-return', 'click', function () { returnFromTopic(); });
    on('pbr-sci-leave', 'click', function () { leaveFromTopic(); });
    on('pbr-sci-last', 'click', function () {
      var prev = (window.PBARunBridge && PBARunBridge.getLastTopics) ? PBARunBridge.getLastTopics() : [];
      if (!prev.length) return;
      if (typeof playSound === 'function') playSound('click');
      pickedTopics = prev.slice();
      renderTopicPick();
    });
    on('pbr-sci-random', 'click', function () {
      if (!window.PBARunBridge || !PBARunBridge.getTopicGroups) return;
      var allGroups = PBARunBridge.getTopicGroups();
      var mainIds = (PBARunBridge.getMainZoneIds && PBARunBridge.getMainZoneIds()) || null;
      var groups = mainIds
        ? mainIds.map(function (id) { return allGroups.find(function (g) { return g.zone && g.zone.id === id; }); }).filter(Boolean)
        : allGroups;
      var pool = [];
      groups.forEach(function (g) { g.items.forEach(function (it) { pool.push(it.tid); }); });
      for (var i = pool.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
      }
      pickedTopics = pool.slice(0, 6);
      if (typeof playSound === 'function') playSound('click');
      renderTopicPick();
    });
    on('pbr-sci-clear', 'click', function () {
      if (!pickedTopics.length) return;
      if (typeof playSound === 'function') playSound('click');
      pickedTopics = [];
      renderTopicPick();
    });
    on('pbr-stand', 'click', armStandOnline);
    on('pbr-sci-tabs', 'click', function (e) {
      var node = e.target;
      var btn = node && node.closest ? node.closest('.topic-tab[data-zone-tab]') : null;
      if (!btn) return;
      activeOnlineZoneId = btn.getAttribute('data-zone-tab');
      if (typeof playSound === 'function') playSound('click');
      renderTopicPick();
    });
    on('pbr-sci-tray', 'click', function (e) {
      var node = e.target;
      var btn = node && node.closest ? node.closest('.topic-chip[data-remove-topic]') : null;
      if (!btn) return;
      var tid = btn.getAttribute('data-remove-topic');
      var idx = pickedTopics.indexOf(tid);
      if (idx >= 0) {
        pickedTopics.splice(idx, 1);
        if (typeof playSound === 'function') playSound('click');
        renderTopicPick();
      }
    });
    var sciGrid = $('pbr-sci-grid');
    if (sciGrid) {
      sciGrid.addEventListener('click', function (e) {
        var node = e.target;
        if (node && node.nodeType === 3) node = node.parentElement;
        var zBtn = node && node.closest ? node.closest('.sg-zone-toggle[data-zone-toggle]') : null;
        if (zBtn && sciGrid.contains(zBtn)) {
          if (typeof playSound === 'function') playSound('click');
          toggleOnlineZone(zBtn.getAttribute('data-zone-toggle'));
          return;
        }
        var card = node && node.closest ? node.closest('.sci-card[data-topic]') : null;
        if (card && sciGrid.contains(card)) toggleTopic(card.getAttribute('data-topic'), card);
      });
      sciGrid.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var node = e.target;
        var card = node && node.closest ? node.closest('.sci-card[data-topic]') : null;
        if (!card || !sciGrid.contains(card)) return;
        e.preventDefault();
        card.click();
      });
    }
    $('pbr-join-form').addEventListener('submit', function (e) {
      e.preventDefault();
      joinByCode(false);
    });
    if ($('pbr-code')) {
      $('pbr-code').addEventListener('input', function () {
        clearJoinError();
      });
    }
    on('pbr-copy-code', 'click', function () {
      var code = roomCodeText(state && state.room && state.room.code);
      if (!/^\d{4}$/.test(code)) return;
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () {
          note('pbr-lobby-note', '已複製房號 ' + code);
        }).catch(function () { note('pbr-lobby-note', '房號：' + code); });
      } else note('pbr-lobby-note', '房號：' + code);
    });
    on('pbr-room-code', 'click', function () {
      var b = $('pbr-copy-code');
      if (b) b.click();
    });
    function copyInviteLink(noteTarget) {
      var url = currentInviteUrl();
      if (!url) return;
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          note(noteTarget || 'pbr-lobby-note', '已複製邀請連結，學生點開登入即可加入');
        }).catch(function () { note(noteTarget || 'pbr-lobby-note', url); });
      } else note(noteTarget || 'pbr-lobby-note', url);
    }
    on('pbr-copy-link', 'click', function () { copyInviteLink('pbr-lobby-note'); });
    on('pbr-show-qr', 'click', function () {
      if (typeof playSound === 'function') playSound('open');
      openQrModal();
    });
    on('btn-pbr-qr-close', 'click', closeQrModal);
    on('btn-pbr-qr-ok', 'click', closeQrModal);
    on('btn-pbr-qr-copy', 'click', function () {
      copyInviteLink('pbr-lobby-note');
      var b = $('btn-pbr-qr-copy');
      if (b) {
        b.textContent = '已複製連結 COPIED ✓';
        setTimeout(function () { b.textContent = '複製邀請連結 COPY LINK'; }, 1800);
      }
    });
    if ($('modal-pbr-qr')) {
      $('modal-pbr-qr').addEventListener('click', function (e) {
        if (e.target && e.target.id === 'modal-pbr-qr') closeQrModal();
      });
    }
    $('pbr-ready').addEventListener('click', function () {
      var me = null;
      (state && state.seats || []).forEach(function (s) { if (s.self || s.user_id === uid()) me = s; });
      rpc('pba_pbr_ready', { p_ready: !(me && me.ready) }).then(after).catch(fail);
    });
    $('pbr-start').addEventListener('click', function () {
      var me = null;
      (state && state.seats || []).forEach(function (s) { if (s.self || s.user_id === uid()) me = s; });
      var effectiveReady = readyHumanCount() + (state && state.room && state.room.you_host && me && !me.ready ? 1 : 0);
      if (effectiveReady < 2) {
        note('pbr-flag-note', ERR.need_two);
        note('pbr-lobby-note', '等候至少一位同學按「就緒」才可開賽。未按「就緒」的騎師將不會隨隊起跑。');
        return;
      }
      var startBtn = $('pbr-start');
      if (startBtn) startBtn.disabled = true;
      note('pbr-lobby-note', '正在啟動比賽…');
      var goStart = workerUrl
        ? rpc('pba_pbr_start')
        : ((me && !me.ready) ? rpc('pba_pbr_ready', { p_ready: true }).then(after) : Promise.resolve())
            .then(function () { return uploadBank(); })
            .then(function () { return rpc('pba_pbr_start'); });
      goStart.then(after)
        .catch(function (err) {
          if (startBtn) startBtn.disabled = false;
          fail(err);
        });
    });
    if ($('pbr-bot-fill')) {
      $('pbr-bot-fill').addEventListener('change', function () {
        rpc('pba_pbr_bot_fill', { p_on: $('pbr-bot-fill').checked }).then(after).catch(fail);
      });
    }
    $('pbr-lobby-leave').addEventListener('click', function () {
      leaveRoom().then(function () { show('mode'); go('pbr'); }).catch(fail);
    });
    $('pbr-dropout').addEventListener('click', function () {
      var ask = (typeof showConfirm === 'function')
        ? showConfirm({ title: '撤退 RETREAT', msg: '確定要撤退嗎？ 離開後仍會按當下距離計入名次。\nRetreat from this race? Your current distance will still count toward ranking.', okText: '撤退 RETREAT', danger: true })
        : Promise.resolve(true);
      Promise.resolve(ask).then(function (ok) {
        if (!ok) return;
        if (typeof playSfx === 'function') playSfx('retreat', 0.5);
        if (typeof retreatFX === 'function') retreatFX();
        /* Send leave immediately; the 600ms is only for the retreat FX
           and the home transition, so a killed tab still dropped the seat. */
        var leaving = leaveRoom();
        setTimeout(function () {
          leaving.then(function () { go('home'); }).catch(fail);
        }, 600);
      });
    });
    $('pbr-results-leave').addEventListener('click', function () {
      leaveRoom().then(function () { go('home'); }).catch(fail);
    });
    $('pbr-rematch').addEventListener('click', function () {
      rpc('pba_pbr_rematch').then(function (next) {
        after(next);
        return uploadBank();
      }).catch(fail);
    });
    $('pbr-dismiss').addEventListener('click', function () {
      rpc('pba_pbr_dismiss').then(function () { state = null; uploadedLobby = ''; stopLoops(); go('home'); }).catch(fail);
    });
    $('pbr-golden').addEventListener('click', function () {
      var v;
      clearHoldTimer();
      holdQuestion = false;
      if ($('pbr-golden').disabled || busy) return;
      busy = true;
      rpc('pba_pbr_arm').then(function (next) {
        busy = false;
        onlineGoldenUses++;
        after(next);
        /* v7.12.0: no image popup, and no effect until the answer is correct. */
        v = $('pbr-verdict');
        if (v) {
          v.textContent = '黃金迴旋 — 答對即加速';
          v.className = 'quiz-verdict good';
        }
      }).catch(fail);
    });
  }

  var activeOnlineZoneId = '';
  function getOnlineMainGroups() {
    if (!window.PBARunBridge || !PBARunBridge.getTopicGroups) return [];
    var allGroups = PBARunBridge.getTopicGroups();
    var mainIds = (PBARunBridge.getMainZoneIds && PBARunBridge.getMainZoneIds()) || null;
    return mainIds
      ? mainIds.map(function (id) { return allGroups.find(function (g) { return g.zone && g.zone.id === id; }); }).filter(Boolean)
      : allGroups;
  }
  function renderTopicTabs(groups) {
    var tabsEl = $('pbr-sci-tabs');
    if (!tabsEl) return;
    if (!groups.some(function (g) { return g.zone.id === activeOnlineZoneId; }) && groups[0]) {
      activeOnlineZoneId = groups[0].zone.id;
    }
    tabsEl.innerHTML = groups.map(function (g) {
      var cnt = g.items.filter(function (it) { return pickedTopics.indexOf(it.tid) >= 0; }).length;
      var active = g.zone.id === activeOnlineZoneId;
      return '<button type="button" class="topic-tab' + (active ? ' active' : '') + '" role="tab" aria-selected="' + active + '" data-zone-tab="' + esc(g.zone.id) + '" style="--zc:' + esc(g.zone.color || '#c9a84c') + '">' +
        '<span class="topic-tab-dot" aria-hidden="true"></span>' +
        '<span class="tab-en-full">' + esc(g.zone.en || g.zone.zh || g.zone.id) + '</span>' +
        '<span class="tab-en-short">' + esc(({ '1':'Heat','2':'Force','3':'Wave','4':'E&M','5':'Radioactivity','E2':'Atomic','E3':'Energy' })[g.zone.id] || g.zone.en || g.zone.id) + '</span>' +
        '<span class="topic-tab-badge">' + (cnt ? cnt : '') + '</span></button>';
    }).join('');
  }
  function renderTopicTray() {
    var tray = $('pbr-sci-tray');
    if (!tray) return;
    if (!pickedTopics.length) { tray.hidden = true; tray.innerHTML = ''; return; }
    var map = (window.PBARunBridge && PBARunBridge.getTopicMap) ? PBARunBridge.getTopicMap() : {};
    tray.hidden = false;
    tray.innerHTML = '<span class="topic-tray-label">已選課題（點選移除）：</span>' +
      pickedTopics.map(function (tid, idx) {
        var it = map[tid];
        var lbl = it ? (it.topic.en || it.topic.zh || tid) : tid;
        return '<button type="button" class="topic-chip" data-remove-topic="' + esc(tid) + '"><b>' + (idx === 0 ? '★' : '#' + (idx + 1)) + '</b><span>' + esc(lbl) + '</span><i aria-hidden="true">×</i></button>';
      }).join('');
  }
  function renderTopicPick() {
    var grid = $('pbr-sci-grid');
    if (!grid || !window.PBARunBridge || !PBARunBridge.getTopicGroups) return;
    var groups = getOnlineMainGroups();
    renderTopicTabs(groups);
    var cur = groups.find(function (g) { return g.zone.id === activeOnlineZoneId; }) || groups[0];
    if (cur) {
      var cards = cur.items.map(function (item) {
        return PBARunBridge.topicCardHTML(item, pickedTopics.indexOf(item.tid) >= 0);
      }).join('');
      var allPicked = cur.items.length > 0 && cur.items.every(function (item) { return pickedTopics.indexOf(item.tid) >= 0; });
      grid.innerHTML = '<div class="sci-group run-topic-group" style="--zc:' + esc(cur.zone.color || '#999') + '">' +
        '<h3><span class="sg-en">' + esc(cur.zone.en || '') + '</span><span class="sg-zh">' + esc(cur.zone.zh || '') + '</span>' +
        '<button type="button" class="sg-zone-toggle" data-zone-toggle="' + esc(cur.zone.id) + '">' + (allPicked ? '取消本領域' : '全選本領域') + '</button></h3>' +
        '<div class="sci-grid">' + cards + '</div></div>';
    } else {
      grid.innerHTML = '';
    }
    updateTopicNote();
  }
  function toggleOnlineZone(zid) {
    if (!window.PBARunBridge || !PBARunBridge.getTopicGroups) return;
    var groups = PBARunBridge.getTopicGroups();
    var grp = null;
    for (var i = 0; i < groups.length; i++) {
      if (groups[i].zone && groups[i].zone.id === zid) { grp = groups[i]; break; }
    }
    if (!grp) return;
    var allPicked = grp.items.every(function (item) { return pickedTopics.indexOf(item.tid) >= 0; });
    var limitHit = false;
    if (allPicked) {
      var drop = {};
      grp.items.forEach(function (item) { drop[item.tid] = 1; });
      pickedTopics = pickedTopics.filter(function (tid) { return !drop[tid]; });
    } else {
      for (i = 0; i < grp.items.length; i++) {
        var tid = grp.items[i].tid;
        if (pickedTopics.indexOf(tid) >= 0) continue;
        if (pickedTopics.length >= 10) { limitHit = true; break; }
        pickedTopics.push(tid);
      }
    }
    renderTopicPick();
    if (limitHit) updateTopicNote(true);
  }

  function showSciEscape(on) {
    var box = $('pbr-sci-room-actions');
    if (box) box.hidden = !on;
  }
  function noteTopic(msg, blocked) {
    note('pbr-sci-note', msg);
    showSciEscape(!!blocked);
  }
  function withTopicRoom(fn) {
    if (state && state.room) return Promise.resolve(fn());
    return peekRoom().then(function (room) {
      if (room && room.room) return fn();
      noteTopic('找不到先前的房間。', false);
    }).catch(function (err) {
      if (errCode(err) === 'not_in_room') {
        noteTopic('你已離開房間。可以再按「開設房間」。', false);
        return;
      }
      noteTopic(ERR[errCode(err)] || ERR.unknown, false);
    });
  }
  function returnFromTopic() {
    withTopicRoom(function () { returnToLeftover(); });
  }
  function leaveFromTopic() {
    withTopicRoom(function () { leaveLeftover(); });
  }

  function updateTopicNote(limitHit) {
    var n = pickedTopics.length;
    noteTopic(limitHit
      ? ('已選 ' + n + ' / 10 · 最多 10 個')
      : ('已選 ' + n + ' / 10 · 最少 2 個課題'), false);
    var btn = $('pbr-sci-create');
    if (btn) {
      btn.disabled = n < 2;
      btn.title = n < 2 ? '至少選 2 個課題' : '';
    }
    var clearBtn = $('pbr-sci-clear');
    if (clearBtn) clearBtn.disabled = n === 0;
    var lastBtn = $('pbr-sci-last');
    if (lastBtn) {
      var prev = (window.PBARunBridge && PBARunBridge.getLastTopics) ? PBARunBridge.getLastTopics() : [];
      lastBtn.disabled = !prev.length;
    }
    var pCards = document.querySelectorAll('#pbr-sci-grid .sci-card[data-topic]');
    Array.prototype.forEach.call(pCards, function (c) {
      var idx = pickedTopics.indexOf(c.getAttribute('data-topic'));
      if (idx === 0) c.setAttribute('data-pick-order', '★ 主賽道');
      else if (idx > 0) c.setAttribute('data-pick-order', '#' + (idx + 1));
      else c.removeAttribute('data-pick-order');
    });
    renderTopicTabs(getOnlineMainGroups());
    renderTopicTray();
  }

  function toggleTopic(tid, card) {
    var i = pickedTopics.indexOf(tid);
    if (i >= 0) pickedTopics.splice(i, 1);
    else if (pickedTopics.length >= 10) { updateTopicNote(true); return; }
    else pickedTopics.push(tid);
    if (card) {
      var on = pickedTopics.indexOf(tid) >= 0;
      card.classList.toggle('picked', on);
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    updateTopicNote();
  }

  function joinByCode(retried) {
    var code;
    if (!requireClient() || busy) return;
    code = String(($('pbr-code') && $('pbr-code').value) || '').replace(/\D/g, '');
    if (!/^\d{4}$/.test(code)) {
      setJoinError(ERR.bad_code);
      if ($('pbr-code')) $('pbr-code').focus();
      return;
    }
    clearJoinError();
    busy = true;
    note('pbr-flag-note', retried ? '正在加入…' : '');
    rpc('pba_pbr_join', { p_code: code }).then(function (next) {
      busy = false;
      after(next);
      return workerUrl ? null : uploadBank();
    }).catch(function (err) {
      busy = false;
      if (errCode(err) === 'already_in_room' && !retried) {
        leaveThenRetry(function () { joinByCode(true); }, 'pbr-flag-note');
        return;
      }
      fail(err);
    });
  }

  function createTopicRoom(retried) {
    retried = retried === true;
    if (pickedTopics.length < 2) { noteTopic(ERR.bad_topics, false); return; }
    if (busy) { noteTopic('正在開房…', false); return; }
    if (!requireClient('pbr-sci-note')) return;
    var groups = window.PBARunBridge && PBARunBridge.getTopicGroups ? PBARunBridge.getTopicGroups() : [];
    var byId = {};
    groups.forEach(function (g) { g.items.forEach(function (item) { byId[item.tid] = item; }); });
    var picked = [];
    pickedTopics.forEach(function (tid) { if (byId[tid]) picked.push(byId[tid]); });
    if (picked.length < 2) { noteTopic(ERR.bad_topics, false); return; }
    var sids = [];
    picked.forEach(function (item) { if (sids.indexOf(item.sc.id) < 0) sids.push(item.sc.id); });
    var topicIds = picked.map(function (item) { return item.tid; });
    if (window.PBARunBridge && PBARunBridge.saveLastTopics) PBARunBridge.saveLastTopics(topicIds);
    var zone = picked[0].zone.id;
    busy = true;
    showSciEscape(false);
    note('pbr-sci-note', '正在開房…');
    rpc('pba_pbr_create_topic_room', { p_route: zone, p_sids: sids, p_topics: topicIds }).then(function (next) {
      busy = false;
      after(next);
      return workerUrl ? null : uploadBank();
    }).catch(function (err) {
      var code;
      busy = false;
      code = errCode(err);
      if (code === 'already_in_room' && !retried) {
        leaveThenRetry(function () { createTopicRoom(true); }, 'pbr-sci-note');
        return;
      }
      /* Retry still blocked: show the official return / leave actions.
         A finished race is not the 30s disconnect grace; the seat stays
         until leave or the results window expires. */
      noteTopic(ERR[code] || ERR.unknown, code === 'already_in_room');
    });
  }

  /* v7.12.0: no charge counts on either side. The server owns the cooldown
     timestamps; the client only renders them and gates the buttons. */
  function updateStandUI() {
    var btn = $('pbr-stand');
    if (!btn) return;
    var you = (state && state.race && state.race.you) || {};
    standPending = !!you.stand_pending;
    standReadyAt = parseTime(you.stand_ready_at);
    var cd = Math.max(0, standReadyAt - serverNow());
    var locked = you.status && you.status !== 'racing';
    var stumble = parseTime(you.lock_until) > serverNow();
    var racing = !!(state && state.room && state.race && state.room.status === 'racing');
    var hasTarget = !!onlineStandTarget();
    if (cd <= 0) standCdMax = 0;
    else standCdMax = Math.max(standCdMax || 6000, cd);
    var cdPct = standCdMax > 0 ? Math.min(100, Math.max(0, (cd / standCdMax) * 100)) : 0;
    var standUsable = !(busy || locked || stumble || !racing || standPending || goldenPending || cd > 0 || Date.now() < standSlowUntil || !hasTarget);
    btn.disabled = !standUsable;
    btn.classList.toggle('is-ready', standUsable);
    btn.classList.toggle('is-cooling', cd > 0);
    btn.style.setProperty('--cd-pct', cdPct.toFixed(1) + '%');
    var label = $('pbr-stand-left');
    if (label) label.textContent = standPending ? '答題中…'
      : (cd > 0 ? '冷卻 ' + Math.ceil(cd / 1000) + ' 秒'
        : (racing && !hasTarget ? '無範圍對手' : '替身攻擊'));
  }

  function updateGoldenUI() {
    var btn = $('pbr-golden');
    if (!btn) return;
    var you = (state && state.race && state.race.you) || {};
    goldenPending = !!you.golden_armed;
    goldenReadyAt = parseTime(you.golden_ready_at);
    var cd = Math.max(0, goldenReadyAt - serverNow());
    var locked = you.status && you.status !== 'racing';
    var stumble = parseTime(you.lock_until) > serverNow();
    var slowed = parseTime(you.slow_until) > serverNow() || Date.now() < standSlowUntil;
    var racing = !!(state && state.room && state.race && state.room.status === 'racing');
    if (cd <= 0) goldenCdMax = 0;
    else goldenCdMax = Math.max(goldenCdMax || 3000, cd);
    var cdPct = goldenCdMax > 0 ? Math.min(100, Math.max(0, (cd / goldenCdMax) * 100)) : 0;
    var goldenUsable = !(busy || locked || stumble || slowed || goldenPending || standPending || cd > 0 || !racing);
    btn.disabled = !goldenUsable;
    btn.classList.toggle('active', goldenPending);
    btn.classList.toggle('is-ready', goldenUsable);
    btn.classList.toggle('is-cooling', cd > 0);
    var raceStarted = state && state.race && state.race.starts_at ? parseTime(state.race.starts_at) : 0;
    var unanswered = (Number(you.correct_n) || 0) + (Number(you.wrong_n) || 0) === 0;
    btn.classList.toggle('needs-hint', goldenUsable && unanswered && raceStarted > 0 && (serverNow() - raceStarted) >= 6000);
    btn.style.setProperty('--cd-pct', cdPct.toFixed(1) + '%');
    var label = $('pbr-golden-left');
    if (label) label.textContent = goldenPending ? '答題中…'
      : (cd > 0 ? '冷卻 ' + Math.ceil(cd / 1000) + ' 秒' : '黃金迴旋');
  }

  /* v7.9.0: arm Stand Attack; the server fires it on the next correct answer. */
  function armStandOnline() {
    if (!inRoom() || busy) return;
    clearHoldTimer();
    holdQuestion = false;
    busy = true;
    rpc('pba_pbr_arm_stand', {}).then(function (next) {
      var v;
      busy = false;
      after(next);
      v = $('pbr-verdict');
      if (v) {
        v.textContent = '替身攻擊 — 答對即令對手減速';
        v.className = 'quiz-verdict good';
      }
      note('pbr-stand-note', '替身攻擊已準備 — 答對後令對手減速');
      setTimeout(function () { note('pbr-stand-note', ''); }, 2400);
    }).catch(function (err) {
      var msg = playFailMsg(err, false);
      busy = false;
      note('pbr-stand-note', msg);
      if (typeof showRaceVerdictToast === 'function') showRaceVerdictToast(msg, false, 'pbr-arena');
      setTimeout(function () { note('pbr-stand-note', ''); }, 1800);
    });
  }

  function onPageDying() {
    leaveViaBeacon();
  }
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('pagehide', onPageDying);
    window.addEventListener('beforeunload', onPageDying);
  }
})();
