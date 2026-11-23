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
  var startKickKey = '';
  var startKickTimer = null;
  var channel = null;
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

  function $(id) { return document.getElementById(id); }
  /* v7.3.0: 3D is a visual layer over the unchanged server race. */
  var pbr3dStarted = false;
  var boostUntil = {};
  var lastScored = {};
  var goldenBoostUntil = 0;
  var pickedSids = [];
  var standSlowUntil = 0;
  var standPending = false;
  var plates = [];
  var plateKeys = '';
  var ONLINE_HOST = {
    screenId: 'screen-pbr-race',
    canvasId: 'race-view',
    stageId: 'pbr-stage3d',
    failId: 'pbr-webgl-fail',
    stickId: 'pbr-race-stick',
    knobId: 'pbr-race-stick-knob',
    burstRowId: 'race-burst-pips',
    speedId: '',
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
    for (var i = 0; i < plates.length; i++) { if (plates[i].parentNode) plates[i].parentNode.removeChild(plates[i]); }
    plates = [];
    plateKeys = '';
    if (!pbr3dStarted) return;
    try { window.PBR3D.sleep(); } catch (e) {}
    document.body.classList.remove('race3d-on');
    pbr3dStarted = false;
  }
  function detectBoosts() {
    var rows = (state && state.race && state.race.runners) || [];
    var me = youRunner();
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var key = String(r.id || r.seat_no || r.user_id || i);
      var scored = Number(r.scored_km) || 0;
      var prev = lastScored[key];
      var now = serverNow();
      if (prev != null && scored > prev + 0.5) boostUntil[key] = now + 2200;
      if (prev != null && scored > prev + 3.5) goldenBoostUntil = now + 3200;
      lastScored[key] = scored;
    }
  }
  function rows3D() {
    var rows = (state && state.race && state.race.runners) || [];
    var me = youRunner();
    var others = [];
    for (var i = 0; i < rows.length && i < ONLINE_HOST.maxOpponents; i++) {
      var r = rows[i];
      if (me && (r === me || r.user_id === (me.user_id || me.self))) continue;
      others.push(r);
    }
    return { me: me, others: others };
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

  function updatePlates(info) {
    if (!plates.length || !info) return;
    var meIndex = plates.length && plates[0].classList.contains('you') ? 0 : -1;
    for (var i = 0; i < plates.length; i++) {
      var src = (i === meIndex) ? info.player : info.riders[i - (meIndex === 0 ? 1 : 0)];
      if (!src) { plates[i].style.display = 'none'; continue; }
      plates[i].style.display = src.visible ? '' : 'none';
      plates[i].style.left = (src.x * 100).toFixed(2) + '%';
      plates[i].style.top = (src.y * 100).toFixed(2) + '%';
      plates[i].style.opacity = src.dist > 180 ? '0' : '1';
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
      goal: L.GOAL || 60,
      dist: me ? runnerKm(me) : 0,
      over: !!(state && state.room && state.room.status !== 'racing' && state.room.status !== 'countdown'),
      racers: others,
      goldenActive: !!you.golden_armed,
      goldenBursting: now < goldenBoostUntil,
      goldenBoost: now < goldenBoostUntil,
    };
  }
  function note(id, text) { var el = $(id); if (el) el.textContent = text || ''; }
  function serverNow() { return Date.now() + offset; }
  function parseTime(v) { var t = Date.parse(v || ''); return isNaN(t) ? 0 : t; }
  function errCode(err) {
    var msg = String((err && (err.message || err.details || err)) || '');
    var i = msg.indexOf('pbr:');
    if (i < 0) {
      if (/PGRST202|function .* does not exist|404/.test(msg)) return 'backend';
      if (/JWT|not logged|session/i.test(msg)) return 'unauthenticated';
      return 'unknown';
    }
    return msg.slice(i + 4).split(/[^a-z0-9_]/i)[0] || 'unknown';
  }
  var ERR = {
    room_full: '房間已滿 ROOM FULL',
    need_two: '至少兩人就緒，才可開賽。',
    bank_mismatch: '題目未能對應。請重新整理後再試。',
    bank_missing: '題庫尚未齊全。請稍候再開賽。',
    race_locked: '賽事已開始，不能再加入。',
    unauthenticated: '請先以學校帳號登入。',
    forbidden: '只限學校帳號。',
    rate_limited: '操作過於頻繁，請稍候。',
    not_host: '只有房主可以操作。',
    stumble: '請稍候再答。',
    bad_ord: '題目已更新，請再答一次。',
    no_golden: '黃金回旋已經用完。',
    already_in_room: '你仍在另一個房間。請先離開。',
    bad_code: '請輸入四位房號。',
    code_exhausted: '暫無空房號。請稍後再試。',
    not_found: '找不到此房間。',
    not_in_room: '你已離開房間。',
    not_racing: '現在未能作答。',
    backend: '聯機尚未就緒，可改用單人模式。',
    bad_route: '此路線不能開賽。',
    bad_sids: '請選擇 2–10 位科學家，不可重複。',
    stand_empty: '替身攻擊次數用完。',
    stand_cooldown: '替身攻擊冷卻中。',
    stand_slowed: '你被替身攻擊減速，暫時不能作答。',
    no_target: '前方沒有可攻擊的對手。',
    unknown: '聯機暫時失敗。可返回單人模式。'
  };

  function sb() {
    return window.SupabaseAuth && SupabaseAuth.client;
  }
  function uid() {
    var u = window.SupabaseAuth && SupabaseAuth.user;
    return u && u.id;
  }
  function show(name) {
    var target = name.indexOf('pbr-') === 0 ? name : ('pbr-' + name);
    ['pbr-mode', 'pbr-join', 'pbr-routes', 'pbr-lobby', 'pbr-results'].forEach(function (id) {
      var el = $(id);
      if (el) el.hidden = id !== target;
    });
    view = target;
  }
  function go(screen) {
    var el = document.getElementById('screen-' + screen);
    if (el && el.classList.contains('active')) return;
    if (typeof showScreen === 'function') showScreen(screen);
  }

  function rpc(name, args) {
    var client = sb();
    if (!client) return Promise.reject(new Error('pbr:backend'));
    return client.rpc(name, args || {}).then(function (res) {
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
      return;
    }
    applyClock(next);
    if ((next.seq || 0) >= seenSeq) {
      seenSeq = next.seq || seenSeq;
      state = next;
    }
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
    var sids = state.room.sids;
    var route = sids && sids.length >= 2 ? { sids: sids } : routeOf(state.room.route_id);
    if (!route) return [];
    return L.collectRouteBank(route, PBARunBridge.getScientists(), PBARunBridge.getBank());
  }

  function stopLoops() {
    stop3D();
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    if (animTimer) { clearInterval(animTimer); animTimer = null; }
    if (startKickTimer) { clearTimeout(startKickTimer); startKickTimer = null; }
    startKickKey = '';
    if (channel && sb()) {
      sb().removeChannel(channel);
      channel = null;
    }
  }

  function ensureLoops() {
    if (!pollTimer) pollTimer = setInterval(function () { refresh().catch(function () {}); }, 4000);
    if (!animTimer) animTimer = setInterval(paintMotion, 250);
  }

  function refreshRealtimeAuth() {
    var client = sb();
    if (!client || !client.auth || !client.realtime || !client.realtime.setAuth) return Promise.resolve();
    return client.auth.getSession().then(function (res) {
      var token = res && res.data && res.data.session && res.data.session.access_token;
      if (token) return client.realtime.setAuth(token);
    }).catch(function () {});
  }

  function subscribe(roomId) {
    var client = sb();
    if (!client || !roomId || (channel && channel.topic === 'realtime:pbr:' + roomId)) return;
    if (channel) client.removeChannel(channel);
    channel = client.channel('pbr:' + roomId, { config: { private: true, presence: { key: uid() || roomId } } });
    channel.on('broadcast', { event: 'stand' }, function (msg) {
      var payload = (msg && msg.payload) || {};
      if (window.PBR3D && PBR3D.standBurst) {
        var others = rows3D().others;
        for (var k = 0; k < others.length; k++) {
          var r = others[k];
          if (String(r.user_id || r.id || r.seat_no) === String(payload.target)) {
            PBR3D.standBurst(k);
            break;
          }
        }
      }
      if (typeof playSfx === 'function') playSfx('stand_attack', 0.55);
      if (String(payload.target || '') === String(uid())) {
        standSlowUntil = Date.now() + 2500;
        note('pbr-stand-note', '被替身攻擊！短暫減速');
        setTimeout(function () { note('pbr-stand-note', ''); }, 2500);
      } else {
        note('pbr-stand-note', '有玩家發動替身攻擊！');
        setTimeout(function () { note('pbr-stand-note', ''); }, 1800);
      }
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
        }
      });
    });
  }

  function refresh() {
    return rpc('pba_pbr_state').then(function (next) {
      remember(next);
      if (state && state.room) subscribe(state.room.id);
      render();
      return state;
    }).catch(function (err) {
      var code = errCode(err);
      if (code === 'not_in_room') { state = null; show('mode'); go('pbr'); return; }
      note('pbr-lobby-note', ERR[code] || ERR.unknown);
      note('pbr-flag-note', ERR[code] || ERR.unknown);
    });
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
    if (r.user_id === uid() && Date.now() < standSlowUntil) return Number(r.scored_km) || 0;
    if (r.status && r.status !== 'racing') return Number(r.distance_km) || 0;
    if (r.bot) {
      var elapsed = (serverNow() - parseTime(state.race.starts_at)) / 1000;
      return L.botKm(r.pace, r.phase, elapsed);
    }
    return L.displayKm(Number(r.scored_km) || 0, parseTime(state.race.starts_at), serverNow(), parseTime(state.race.ends_at), null);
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

  function paintMotion() {
    if (!state || !state.race || state.room.status !== 'racing' && state.room.status !== 'countdown') {
      stop3D();
      return;
    }
    /* v7.3.0: drive the shared 3D view from the live server snapshot. */
    if (pbr3dWanted()) {
      detectBoosts();
      var snap3d = snapshot3D();
      ensurePlates();
      document.body.classList.add('race3d-on');
      if (!pbr3dStarted) pbr3dStarted = !!window.PBR3D.start(snap3d, ONLINE_HOST);
      else window.PBR3D.sync(snap3d);
    }
    var rows = state.race.runners || [];
    var lanes = document.querySelectorAll('#pbr-track .lane');
    var goal = L.GOAL;
    var i, km, pct, runner, dist;
    for (i = 0; i < rows.length && i < lanes.length; i++) {
      km = runnerKm(rows[i]);
      pct = Math.max(0, Math.min(100, km / goal * 100));
      runner = lanes[i].querySelector('.lane-runner');
      dist = lanes[i].querySelector('.lane-dist');
      if (runner) runner.style.left = pct.toFixed(1) + '%';
      if (dist) dist.textContent = Math.round(km) + ' KM';
    }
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
    paintGap();
    updateStandUI();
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
      refresh().catch(function () {});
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
      return '<div class="pbr-seat' + (you ? ' you' : '') + '">' +
        '<div class="pbr-face">' + faceHTML(s.display_name, s.avatar_url) + '</div>' +
        '<div><b>' + esc(s.display_name || '賽手') + (you ? ' · 你' : '') + '</b>' +
        '<span>座位 ' + s.seat_no + (s.host ? ' · 房主 HOST' : '') + (s.ready ? ' · 就緒 READY' : '') + '</span></div></div>';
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
    if (count && state && state.room) {
      count.textContent = '已就緒 ' + readyHumanCount() + ' / 真人 ' + humanCount();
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
    var box = $('pbr-combo');
    if (box) {
      box.classList.toggle('on', combo >= 2);
      box.classList.toggle('golden', golden);
    }
    var arena = $('pbr-arena');
    if (arena) arena.classList.toggle('golden', golden);
    var tusk = $('pbr-tusk');
    if (tusk) {
      var act = combo >= 8 ? '4' : combo >= 6 ? '3' : combo >= 4 ? '2' : '1';
      tusk.className = 'tusk-act' + (act === '1' ? '' : ' b-' + act);
      tusk.textContent = 'TUSK ACT' + act;
    }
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

  function trackBox() {
    var track = $('pbr-track');
    return track ? track.getBoundingClientRect() : null;
  }

  function burst(words, cls) {
    var rect, k;
    if (typeof reducedMotion !== 'undefined' && reducedMotion) return;
    rect = trackBox();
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
    var box = trackBox();
    var hitKey = combo >= 3 ? 'hit3' : (combo === 2 ? 'hit2' : 'hit1');
    if (hitGif && typeof gifFX === 'function') gifFX(hitGif, fxSide(), box);
    burst(km >= 18 ? ['オラ!', 'オラオラ!', 'オラッ!'] : ['オラ!', 'オラ!'], 'ora-burst');
    if (typeof dmgNumber === 'function' && box) dmgNumber(box.left + box.width / 2, box.bottom - 34, '+' + km + ' KM', false, typeof sfxMs === 'function' ? sfxMs(hitKey) : 1400);
    if (typeof playSfx === 'function') playSfx(hitKey, 0.38 + ((combo - 1) % 3 + 1) * 0.05);
  }

  function playHurtFx(prevCombo) {
    var box = trackBox();
    var failKey = prevCombo >= 4 ? 'fail3' : 'fail1';
    var gif = typeof SFX_GIF === 'undefined' ? null : (wrongCount >= 2 ? SFX_GIF.fail2 : SFX_GIF.fail1);
    if (typeof flashScreen === 'function') flashScreen('#e74c3c');
    document.body.classList.remove('shake');
    void document.body.offsetWidth;
    document.body.classList.add('shake');
    if (typeof gifFX === 'function') gifFX(gif, fxSide(), box);
    burst([prevCombo >= 4 ? '無駄無駄!' : '無駄ッ!'], 'ora-burst muda');
    if (typeof dmgNumber === 'function' && box) dmgNumber(box.left + box.width / 2, box.bottom - 34, 'COMBO ×0', true, typeof sfxMs === 'function' ? sfxMs(failKey) : 1400);
    if (typeof playSfx === 'function') playSfx(failKey, 0.4);
    var consoleEl = $('pbr-console');
    if (consoleEl) consoleEl.classList.add('stumbling');
  }

  function applyFeedback(correct, choice, prev, you) {
    var opts = document.querySelectorAll('#pbr-options .quiz-option');
    var v = $('pbr-verdict');
    var gained, fast, plain, kmShown, reveal;
    Array.prototype.forEach.call(opts, function (b) { b.disabled = true; });
    if (correct) {
      if (opts[choice]) opts[choice].classList.add('correct');
      gained = Math.round(((Number(you.scored_km) || 0) - (Number(prev.scored_km) || 0)) * 1000) / 1000;
      plain = L.scoreCorrect(you.combo || 1, 99, !!prev.golden);
      fast = gained + 0.05 >= plain + 1;
      kmShown = Math.max(0, Math.round(gained));
      if (v) {
        if ((you.combo || 0) >= 7 && (prev.combo || 0) < 7) v.textContent = 'GOLDEN SPIN — 黃金回旋・額外速度!!';
        else v.textContent = (prev.golden ? 'GOLDEN SPIN! ' : '') + (fast ? '⚡快答 — ' : '') + 'COMBO ×' + (you.combo || 0) + (kmShown >= 18 ? ' オラオラオラ!!' : ' オラ!');
        v.className = 'quiz-verdict good';
      }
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
      if (v) {
        v.textContent = prev.golden ? 'GOLDEN SPIN 消耗 — 答錯 · 踉蹌 STUMBLE' : '答錯 — COMBO 中斷 · 踉蹌 STUMBLE';
        v.className = 'quiz-verdict bad';
      }
      playHurtFx(prev.combo || 0);
    }
  }

  function beginHold(ms) {
    holdQuestion = true;
    if (holdTimer) clearTimeout(holdTimer);
    holdTimer = setTimeout(function () {
      holdTimer = null;
      holdQuestion = false;
      render();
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
    standLeft = 1; standReadyAt = 0; standRechargeAt = 0; standSlowUntil = 0; standPending = false;
    paintedOrd = null;
    if (typeof playSfx === 'function') playSfx('ball_run_start', 0.42);
    if (typeof playBallRunBGM === 'function') playBallRunBGM();
  }

  function renderRace() {
    var race = state.race;
    var route = routeOf(state.room.route_id) || { en: state.room.route_id, zh: '' };
    var you = state.race.you || {};
    var rows = race.runners || [];
    var agree = L.questionsAgree(localBank(), race.questions || []);
    var sids = state.room.sids;
    var sci = sids && sids.length ? (window.PBARunBridge && PBARunBridge.getScientists ? PBARunBridge.getScientists() : []) : [];
    var names = sids && sids.length ? sids.map(function (id) {
      var found = null;
      for (var k = 0; k < sci.length; k++) if (sci[k].id === id) { found = sci[k]; break; }
      return found ? (found.chineseName || found.englishName || id) : id;
    }) : [];
    var head = sids && sids.length
      ? 'MIXED · ' + sids.length + ' 位科學家 · 60 KM'
      : 'ROUTE ' + esc((route.en || route.zone || '').toUpperCase()) + ' · 60 KM';
    var sub = sids && sids.length ? names.join('、') : route.zh || '';
    $('pbr-stage').innerHTML = head + '<span class="stage-zh">' + esc(sub) + ' · 遠路才是最近的秘徑</span>';
    paintCombo(you);
    paintGap();
    var track = rows.map(function (r) {
      var mine = r.user_id === uid() || r.self;
      var km = runnerKm(r);
      var pct = Math.max(0, Math.min(100, km / L.GOAL * 100));
      return '<div class="lane' + (mine ? ' lane-you' : '') + (r.bot ? ' lane-bot' : '') + '">' +
        '<div class="lane-info"><div class="lane-name">' + esc(runnerName(r)) + (mine ? ' · 你' : '') + '</div>' +
        '<div class="lane-sub">' + (r.status === 'dnf' || r.status === 'quit' ? 'DNF' : ('COMBO ' + (r.combo || 0))) + '</div></div>' +
        '<div class="lane-rail"><div class="rail-line"></div><div class="finish-flag"></div>' +
        '<div class="lane-runner" style="left:' + pct.toFixed(1) + '%"><div class="run-face">' + faceHTML(runnerName(r), r.bot ? null : r.avatar_url, r.bot ? r.scientist_id : '') + '</div></div></div>' +
        '<div class="lane-dist">' + Math.round(km) + ' KM</div></div>';
    }).join('');
    $('pbr-track').innerHTML = track;
    bindAvatars($('pbr-track'));
    var q = (race.questions || [])[you.next_ord % Math.max(1, (race.questions || []).length)] || null;
    var locked = you.status && you.status !== 'racing';
    var stumble = parseTime(you.lock_until) > serverNow();
    $('pbr-qnum').textContent = Math.round(runnerKm(youRunner() || { scored_km: you.scored_km, status: you.status, distance_km: you.distance_km })) + ' / 60 KM';
    $('pbr-combo-num').textContent = String(you.combo || 0);
    $('pbr-golden-left').textContent = '使用黃金回旋 ×' + String(you.golden_left == null ? 1 : you.golden_left);
    $('pbr-golden').disabled = busy || locked || stumble || you.golden_armed || !(you.golden_left > 0);
    $('pbr-golden').classList.toggle('active', !!you.golden_armed);
    if (!holdQuestion) {
      var ord = you.next_ord || 0;
      var fresh = paintedOrd !== ord || !$('pbr-options').children.length;
      if (fresh) {
        paintedOrd = ord;
        if (!q) {
          $('pbr-question').textContent = '未有題目。';
          $('pbr-options').innerHTML = '';
        } else {
          $('pbr-question').textContent = q.prompt || '';
          $('pbr-options').innerHTML = (q.options || []).map(function (o, i) {
            return '<button class="quiz-option" type="button" data-i="' + i + '"><span class="opt-key">' + (i + 1) + '</span>' + esc(o) + '</button>';
          }).join('');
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
        } else if (verdict) {
          verdict.textContent = '';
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
    $('pbr-results-list').innerHTML = rows.map(function (r) {
      var mine = r.user_id === uid() || r.self;
      var label = (r.status === 'dnf' || r.status === 'quit') ? 'DNF' : (r.tied ? '並列 #' + r.place : '#' + (r.place || '–'));
      if (r.champion) label = '冠軍 #' + r.place;
      return '<div class="pbr-result' + (mine ? ' you' : '') + '"><div class="pbr-face">' + faceHTML(runnerName(r), r.bot ? null : r.avatar_url, r.bot ? r.scientist_id : '') + '</div>' +
        '<div><b>' + esc(runnerName(r)) + (mine ? ' · 你' : '') + '</b><span>' + esc(label) +
        ' · ' + (Number(r.distance_km) || 0).toFixed(1) + ' KM · 答對 ' + (r.correct_n || 0) + ' · 連打 ' + (r.max_combo || 0) + '</span></div></div>';
    }).join('');
    bindAvatars($('pbr-results-list'));
    var host = state.room && state.room.you_host;
    $('pbr-rematch').hidden = !host;
    $('pbr-dismiss').hidden = !host;
  }

  function render() {
    if (!state || !state.room) { show('mode'); return; }
    ensureLoops();
    var phase = state.room.status;
    if (phase !== 'lobby') uploadedLobby = '';
    if (phase === 'lobby') {
      go('pbr');
      show('pbr-lobby');
      var route = routeOf(state.room.route_id);
      $('pbr-lobby-route').textContent = route ? (route.zh || route.en) : state.room.route_id;
      $('pbr-room-code').textContent = state.room.code || '----';
      renderSeats();
      var me = null;
      (state.seats || []).forEach(function (s) { if (s.user_id === uid() || s.self) me = s; });
      $('pbr-ready').textContent = me && me.ready ? '取消 CANCEL' : '就緒 READY';
      var ready = readyHumanCount();
      var humans = humanCount();
      var host = !!state.room.you_host;
      $('pbr-start').hidden = !host;
      $('pbr-start').disabled = !host || ready < 2;
      note('pbr-lobby-note', host
        ? (ready < 2
          ? '已就緒 ' + ready + ' / 真人 ' + humans + '：至少兩人就緒才可開賽。未按就緒者開賽時會被移出。'
          : '已就緒 ' + ready + ' / 真人 ' + humans + '：可以開賽。未按就緒者開賽時會被移出。')
        : '等候房主開賽。未按就緒者開賽時會被移出。');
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

  function fail(err) {
    var code = errCode(err);
    var msg = ERR[code] || ERR.unknown;
    busy = false;
    if (code === 'already_in_room') {
      note('pbr-flag-note', '你仍在房間。已返回該房。');
      restoreRoom('你仍在房間。已返回該房。').catch(function () {});
      return;
    }
    note('pbr-flag-note', msg);
    note('pbr-lobby-note', msg);
    note('pbr-routes-note', msg);
    if ($('pbr-verdict')) $('pbr-verdict').textContent = msg;
  }

  function after(next) {
    remember(next);
    if (!state) { show('mode'); go('pbr'); return; }
    if (state.room) subscribe(state.room.id);
    render();
  }

  function answer(choice) {
    var you, ord, prev, buttons;
    if (busy || holdQuestion || !state || !state.race || !state.race.you) return;
    you = state.race.you;
    if (parseTime(you.lock_until) > serverNow()) return;
    ord = you.next_ord || 0;
    prev = {
      combo: you.combo || 0,
      correct_n: you.correct_n || 0,
      scored_km: Number(you.scored_km) || 0,
      golden: !!you.golden_armed,
      q: (state.race.questions || [])[ord % Math.max(1, (state.race.questions || []).length)] || null
    };
    if (!idem[ord]) idem[ord] = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : newId();
    busy = true;
    buttons = document.querySelectorAll('#pbr-options .quiz-option');
    Array.prototype.forEach.call(buttons, function (b) { b.disabled = true; });
    rpc('pba_pbr_submit', { p_ord: ord, p_choice: choice, p_idem: idem[ord], p_arm: false }).then(function (next) {
      var nextYou = next && next.race && next.race.you;
      var correct = L.answerWasCorrect(prev, nextYou || {});
      busy = false;
      holdQuestion = true;
      after(next);
      if (nextYou) applyFeedback(correct, choice, prev, nextYou);
      beginHold(correct ? 1100 : 1200);
    }).catch(function (err) { fail(err); refresh(); });
  }

  function newId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }

  function requireClient() {
    if (!window.SupabaseAuth || !SupabaseAuth.user || !sb()) {
      note('pbr-flag-note', ERR.backend);
      note('pbr-routes-note', ERR.backend);
      return false;
    }
    return true;
  }

  function enterOnline() {
    if (!requireClient()) return;
    if (inRoom()) { render(); return; }
    var token = ++restoreToken;
    show('pbr-join');
    note('pbr-flag-note', '正在檢查你的房間…');
    restoreRoom('', token).then(function (room) {
      if (room) return;
      if (token === restoreToken && view === 'pbr-join') note('pbr-flag-note', '');
    }).catch(function (err) {
      if (token !== restoreToken) return;
      fail(err);
      if (view !== 'pbr-join' && !inRoom()) show('pbr-join');
    });
  }

  function openMode() {
    if (inRoom()) { render(); return; }
    if (window.PBARunBrief) window.PBARunBrief.show();
    var token = ++restoreToken;
    stopLoops();
    show('mode');
    note('pbr-flag-note', '');
    go('pbr');
    if (!window.SupabaseAuth || !SupabaseAuth.user || !sb()) return;
    note('pbr-flag-note', '正在檢查你的房間…');
    restoreRoom('', token).then(function (room) {
      if (room) return;
      if (token === restoreToken && view === 'pbr-mode') note('pbr-flag-note', '');
    }).catch(function (err) {
      if (token === restoreToken && view === 'pbr-mode') note('pbr-flag-note', ERR[errCode(err)] || ERR.unknown);
    });
  }

  function leaveRoom() {
    if (leavePromise) return leavePromise;
    leavePromise = rpc('pba_pbr_leave').then(function () {
      state = null;
      uploadedLobby = '';
      stopLoops();
      leavePromise = null;
    }).catch(function (err) {
      leavePromise = null;
      throw err;
    });
    return leavePromise;
  }

  function confirmLeave(target) {
    var phase, racing, msg, ask;
    if (confirmingLeave) return false;
    phase = state.room.status;
    racing = phase === 'countdown' || phase === 'racing';
    msg = racing
      ? '賽事進行中，離開即視為放棄，進度不會保存。\nLeave the race? Progress will not be saved.'
      : '你仍在房間 ' + (state.room.code || '----') + '。確定要離開房間嗎？\nLeave this room?';
    ask = (typeof showConfirm === 'function')
      ? showConfirm({
          title: racing ? '放棄退出 DROP OUT' : '離開房間 LEAVE',
          msg: msg,
          okText: racing ? '放棄 DROP OUT' : '離開 LEAVE'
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
    if (target === 'title') {
      stopLoops();
      state = null;
      uploadedLobby = '';
      return true;
    }
    return confirmLeave(target);
  };
  api.inRoom = inRoom;
  api.leaveRoom = leaveRoom;
  api.resume = function () {
    if (inRoom()) return refresh();
    return probe().catch(function (err) {
      note('pbr-flag-note', ERR[errCode(err)] || ERR.unknown);
      return null;
    });
  };
  api.onDigit = function (n) {
    var btn = document.querySelector('#pbr-options .quiz-option:nth-child(' + n + ')');
    if (btn && !btn.disabled) btn.click();
  };
  api.onVisible = function () {
    return refreshRealtimeAuth().then(function () {
      if (inRoom()) return refresh();
    });
  };
  api.openMode = openMode;
  api.enterOnline = enterOnline;

  window.openBallRun = function () { openMode(); };
  api.solo = function () { restoreToken++; if (soloOpen) soloOpen(); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  function bind() {
    var solo = $('pbr-pick-solo');
    var online = $('pbr-pick-online');
    if (!solo) return;
    solo.addEventListener('click', function () { api.solo(); });
    online.addEventListener('click', function () { enterOnline(); });
    $('pbr-mode-back').addEventListener('click', function () { go('home'); });
    $('pbr-join-back').addEventListener('click', function () { show('mode'); });
    $('pbr-go-create').addEventListener('click', function () { renderSciPick(); go('pbr-sci'); });
    $('pbr-sci-back').addEventListener('click', function () { show('pbr-join'); go('pbr'); });
    $('pbr-sci-create').addEventListener('click', createMixedRoom);
    $('pbr-sci-route').addEventListener('click', function () { renderRoutePick(); show('pbr-routes'); go('pbr'); });
    $('pbr-stand').addEventListener('click', armStandOnline);
    $('pbr-routes-back').addEventListener('click', function () { show('pbr-join'); });
    var sciGrid = $('pbr-sci-grid');
    if (sciGrid) {
      sciGrid.addEventListener('click', function (e) {
        var node = e.target;
        if (node && node.nodeType === 3) node = node.parentElement;
        var card = node && node.closest ? node.closest('.sci-card') : null;
        if (card && sciGrid.contains(card)) toggleSci(card.getAttribute('data-sid'));
      });
    }
    var routeGrid = $('pbr-route-grid');
    if (routeGrid) {
      routeGrid.addEventListener('click', function (e) {
        var card = routeCardFromEvent(e);
        if (card) selectOnlineRoute(card);
      });
      routeGrid.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        var card = routeCardFromEvent(e);
        if (!card) return;
        e.preventDefault();
        selectOnlineRoute(card);
      });
    }
    $('pbr-join-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!requireClient()) return;
      var code = String($('pbr-code').value || '').replace(/\D/g, '');
      if (!/^\d{4}$/.test(code)) {
        note('pbr-flag-note', ERR.bad_code);
        $('pbr-code').focus();
        return;
      }
      busy = true;
      rpc('pba_pbr_join', { p_code: code }).then(function (next) {
        busy = false;
        after(next);
        return uploadBank();
      }).catch(fail);
    });
    $('pbr-ready').addEventListener('click', function () {
      var me = null;
      (state && state.seats || []).forEach(function (s) { if (s.self || s.user_id === uid()) me = s; });
      rpc('pba_pbr_ready', { p_ready: !(me && me.ready) }).then(after).catch(fail);
    });
    $('pbr-start').addEventListener('click', function () {
      if (readyHumanCount() < 2) {
        note('pbr-flag-note', ERR.need_two);
        note('pbr-lobby-note', '至少兩人就緒，才可開賽。未按就緒者開賽時會被移出。');
        return;
      }
      uploadBank().then(function () { return rpc('pba_pbr_start'); }).then(after).catch(fail);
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
        ? showConfirm({ title: '放棄退出 DROP OUT', msg: '確定要放棄此賽事嗎?進度將不會保存。\nAre you sure you want to drop out? Progress will not be saved.', okText: '放棄 DROP OUT' })
        : Promise.resolve(true);
      Promise.resolve(ask).then(function (ok) {
        if (!ok) return;
        if (typeof playSfx === 'function') playSfx('retreat', 0.5);
        if (typeof retreatFX === 'function') retreatFX();
        setTimeout(function () {
          leaveRoom().then(function () { go('home'); }).catch(fail);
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
      if ($('pbr-golden').disabled || busy || holdQuestion) return;
      rpc('pba_pbr_arm').then(function (next) {
        after(next);
        if (window.PBARunGoldenFX) window.PBARunGoldenFX('pbr-golden-fx');
        else if (typeof goldenFX === 'function') goldenFX();
        if (typeof playSfx === 'function') playSfx('golden_spin', 0.45);
        v = $('pbr-verdict');
        if (v) {
          v.textContent = 'GOLDEN SPIN — 黃金回旋!! 答對即發動';
          v.className = 'quiz-verdict good';
        }
      }).catch(fail);
    });
  }

  function routeCardFromEvent(e) {
    var node = e.target;
    if (node && node.nodeType === 3) node = node.parentElement;
    var card = node && node.closest ? node.closest('.route-card') : null;
    var grid = $('pbr-route-grid');
    if (!card || !grid || !grid.contains(card)) return null;
    return card;
  }

  function selectOnlineRoute(card) {
    var routes = window.PBARunBridge ? PBARunBridge.getRoutes() : [];
    var route = routes[Number(card.getAttribute('data-i'))];
    if (!route) {
      note('pbr-routes-note', ERR.bad_route);
      return;
    }
    if (!requireClient()) return;
    if (busy) return;
    note('pbr-routes-note', '');
    busy = true;
    rpc('pba_pbr_create_room', { p_route: route.zone }).then(function (next) {
      busy = false;
      after(next);
      return uploadBank();
    }).catch(fail);
  }

  function renderRoutePick() {
    var routes = window.PBARunBridge ? PBARunBridge.getRoutes() : [];
    var grid = $('pbr-route-grid');
    note('pbr-routes-note', '');
    /* Div, not <button>: iOS Safari does not deliver a tap that lands on a button's
       block-level or position:absolute children (portrait, zn-shade, title). Solo cards
       use the same inner markup on <div class="route-card" role="button">. */
    grid.innerHTML = routes.map(function (r, i) {
      var img = typeof cardImgAttrs === 'function'
        ? '<div class="zn-img"><img ' + cardImgAttrs(r.bg, i < 3) + ' alt="' + esc(r.en || '') + '"><div class="zn-shade"></div></div>'
        : '';
      return '<div class="route-card" role="button" tabindex="0" data-i="' + i + '" style="--zc:' + esc(r.color || '#999') + '" aria-label="' + esc(r.en || '') + ' ' + esc(r.zh || '') + '">' +
        img +
        '<div class="zn-body"><div class="zn-name">' + esc(r.en || '') + '</div><div class="zn-en">' + esc(r.zh || '') + '</div></div></div>';
    }).join('');
  }
  function renderSciPick() {
    var grid = $('pbr-sci-grid');
    if (!grid || !window.PBARunBridge) return;
    var scientists = PBARunBridge.getScientists() || [];
    var routes = PBARunBridge.getRoutes() || [];
    var bank = PBARunBridge.getBank() || {};
    var topicOf = function (zone) {
      for (var i = 0; i < routes.length; i++) if (routes[i].zone === zone) return routes[i].zh || routes[i].en || zone;
      return zone;
    };
    var groups = {};
    var order = [];
    scientists.forEach(function (sc) {
      if (!groups[sc.zone]) { groups[sc.zone] = []; order.push(sc.zone); }
      groups[sc.zone].push(sc);
    });
    var html = '';
    order.forEach(function (zone) {
      var cards = groups[zone].map(function (sc) {
        var count = L.collectRouteBank({ sids: [sc.id] }, [sc], bank).length;
        var picked = pickedSids.indexOf(sc.id) >= 0;
        return '<div class="sci-card' + (picked ? ' picked' : '') + '" role="button" tabindex="0" data-sid="' + esc(sc.id) + '">' +
          '<div class="sci-name">' + esc(sc.chineseName || sc.englishName || sc.id) + '</div>' +
          '<div class="sci-en">' + esc(sc.englishName || sc.id) + '</div>' +
          '<div class="sci-count">' + count + ' 題</div></div>';
      }).join('');
      html += '<div class="sci-group"><h3>' + esc(topicOf(zone)) + '</h3><div class="sci-grid">' + cards + '</div></div>';
    });
    grid.innerHTML = html;
    updateSciNote();
  }

  function updateSciNote() {
    note('pbr-sci-note', pickedSids.length
      ? '已選 ' + pickedSids.length + ' 位科學家（最少 2、最多 10）'
      : '請選擇至少兩位科學家，可跨領域混合。');
    var btn = $('pbr-sci-create');
    if (btn) btn.disabled = pickedSids.length < 2;
  }

  function toggleSci(sid) {
    var i = pickedSids.indexOf(sid);
    if (i >= 0) pickedSids.splice(i, 1);
    else if (pickedSids.length < 10) pickedSids.push(sid);
    renderSciPick();
  }

  function createMixedRoom() {
    if (pickedSids.length < 2) { note('pbr-sci-note', ERR.bad_sids); return; }
    if (!requireClient() || busy) return;
    var scientists = PBARunBridge.getScientists() || [];
    var first = null;
    for (var i = 0; i < scientists.length; i++) if (scientists[i].id === pickedSids[0]) { first = scientists[i]; break; }
    var zone = first ? first.zone : null;
    if (!zone) { note('pbr-sci-note', ERR.bad_sids); return; }
    busy = true;
    note('pbr-sci-note', '正在開房…');
    rpc('pba_pbr_create_room', { p_route: zone, p_sids: pickedSids }).then(function (next) {
      busy = false;
      after(next);
      return uploadBank();
    }).catch(function (err) { busy = false; note('pbr-sci-note', ERR[errCode(err)] || ERR.unknown); });
  }

  function updateStandUI() {
    var btn = $('pbr-stand');
    if (!btn) return;
    var now = Date.now();
    /* v7.8.0: authoritative charge count from the server; no time recharge. */
    var you = state && state.race && state.race.you;
    if (you && typeof you.stand_left === 'number') standLeft = you.stand_left;
    standPending = !!(you && you.stand_pending);
    var cd = Math.max(0, standReadyAt - now);
    var racing = state && state.room && state.race && state.room.status === 'racing';
    btn.disabled = !racing || standPending || standLeft <= 0 || cd > 0 || now < standSlowUntil;
    var label = $('pbr-stand-left');
    if (label) label.textContent = standPending ? '答題中…'
      : (cd > 0 ? (Math.ceil(cd / 1000) + 's')
      : (standLeft > 0 ? ('替身攻擊 ×' + standLeft) : '答對回充'));
  }

  /* v7.9.0: arm Stand Attack; the server fires it on the next correct answer. */
  function armStandOnline() {
    if (!inRoom() || busy) return;
    busy = true;
    rpc('pba_pbr_arm_stand', {}).then(function (next) {
      busy = false;
      standReadyAt = Date.now() + 6000;
      note('pbr-stand-note', '替身攻擊已準備 — 答對題目後發動');
      setTimeout(function () { note('pbr-stand-note', ''); }, 2400);
      if (next) remember(next);
      updateStandUI();
    }).catch(function (err) { busy = false; note('pbr-stand-note', ERR[errCode(err)] || ERR.unknown); });
  }
})();
