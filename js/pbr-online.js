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
  var leaving = false;
  var busy = false;
  var uploadedLobby = '';

  function $(id) { return document.getElementById(id); }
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
    room_full: '房間已滿（最多 6 人，包括房主）。',
    need_two: '至少兩名已就緒先可以開賽。未就緒嘅人未有被移走。',
    bank_mismatch: '大家嘅題目內容不一致。請重新整理頁面後再試。',
    bank_missing: '有人未有交到題庫。請等幾秒再按開賽。',
    race_locked: '比賽已開始，不能再加入。',
    unauthenticated: '請先用學校 Google 帳號登入。',
    forbidden: '只限學校帳號。',
    rate_limited: '操作太密，請稍等再試。',
    not_host: '只有房主可以做這個操作。',
    stumble: '踉蹌中，請稍等。',
    bad_ord: '題目已經更新，請再答一次。',
    no_golden: '黃金回旋已經用完。',
    already_in_room: '你已經在另一間房。請先離開。',
    bad_code: '請輸入 4 位數字房號。',
    code_exhausted: '暫時沒有可用房號。請稍後再試。',
    not_found: '找不到這間房，或者已經關閉。',
    not_in_room: '你已經不在房間裡。',
    not_racing: '而家未可以作答。',
    backend: '聯機後端未安裝。可以繼續單人模式。',
    bad_route: '這條路線不能用來開房。',
    unknown: '聯機暫時失敗。可以返回單人模式。'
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
    var route = routeOf(state.room.route_id);
    if (!route || !window.PBARunBridge) return [];
    return L.collectRouteBank(route, PBARunBridge.getScientists(), PBARunBridge.getBank());
  }

  function stopLoops() {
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
    if (!state || !state.race || state.room.status !== 'racing' && state.room.status !== 'countdown') return;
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
        '<span>座位 ' + s.seat_no + (s.host ? ' · 房主' : '') + (s.ready ? ' · 就緒' : '') + '</span></div></div>';
    }).join('');
    var box = $('pbr-seats');
    if (box) { box.innerHTML = html; bindAvatars(box); }
    var bots = computers.map(function (c) {
      return '<div class="pbr-seat bot">' +
        '<div class="pbr-face">' + faceHTML(c.display_name, null, c.scientist_id) + '</div>' +
        '<div><b>' + esc(c.display_name || '電腦') + '</b><span>電腦 · 不佔真人座位</span></div></div>';
    }).join('');
    var botBox = $('pbr-computers');
    if (botBox) { botBox.innerHTML = bots; bindAvatars(botBox); }
    var count = $('pbr-seat-count');
    if (count && state && state.room) {
      count.textContent = '真人 ' + (state.room.human_count || seats.length) + ' / 6';
    }
    var fill = $('pbr-bot-fill');
    var fillLabel = $('pbr-fill-label');
    var host = state && state.room && state.room.you_host && state.room.status === 'lobby';
    if (fillLabel) fillLabel.hidden = !host;
    if (fill && host) fill.checked = state.room.bot_fill !== false;
  }

  function renderRace() {
    var race = state.race;
    var route = routeOf(state.room.route_id) || { en: state.room.route_id, zh: '' };
    var you = state.race.you || {};
    var rows = race.runners || [];
    var agree = L.questionsAgree(localBank(), race.questions || []);
    $('pbr-stage').textContent = 'ONLINE ' + (route.en || route.zone || '') + ' · 60 KM';
    var track = rows.map(function (r) {
      var mine = r.user_id === uid() || r.self;
      var km = runnerKm(r);
      var pct = Math.max(0, Math.min(100, km / L.GOAL * 100));
      return '<div class="lane' + (mine ? ' lane-you' : '') + (r.bot ? ' lane-bot' : '') + '">' +
        '<div class="lane-info"><div class="lane-name">' + esc(r.display_name || '賽手') + (mine ? ' · 你' : '') + (r.bot ? ' <span class="pbr-cpu">電腦</span>' : '') + '</div>' +
        '<div class="lane-sub">' + (r.bot ? '電腦' : (r.status === 'dnf' || r.status === 'quit' ? 'DNF' : ('COMBO ' + (r.combo || 0)))) + '</div></div>' +
        '<div class="lane-rail"><div class="rail-line"></div><div class="finish-flag"></div>' +
        '<div class="lane-runner" style="left:' + pct.toFixed(1) + '%"><div class="run-face">' + faceHTML(r.display_name, r.bot ? null : r.avatar_url, r.bot ? r.scientist_id : '') + '</div></div></div>' +
        '<div class="lane-dist">' + Math.round(km) + ' KM</div></div>';
    }).join('');
    $('pbr-track').innerHTML = track;
    bindAvatars($('pbr-track'));
    var q = (race.questions || [])[you.next_ord % Math.max(1, (race.questions || []).length)] || null;
    var locked = you.status && you.status !== 'racing';
    var stumble = parseTime(you.lock_until) > serverNow();
    $('pbr-qnum').textContent = Math.round(runnerKm(youRunner() || { scored_km: you.scored_km, status: you.status, distance_km: you.distance_km })) + ' / 60 KM';
    $('pbr-combo-num').textContent = String(you.combo || 0);
    $('pbr-golden-left').textContent = String(you.golden_left == null ? 3 : you.golden_left);
    $('pbr-golden').disabled = busy || locked || stumble || you.golden_armed || !(you.golden_left > 0);
    $('pbr-golden').classList.toggle('active', !!you.golden_armed);
    if (!q) {
      $('pbr-question').textContent = '未有題目快照。';
      $('pbr-options').innerHTML = '';
    } else {
      $('pbr-question').textContent = q.prompt || '';
      $('pbr-options').innerHTML = (q.options || []).map(function (o, i) {
        return '<button class="quiz-option" type="button" data-i="' + i + '"><span class="opt-key">' + (i + 1) + '</span>' + esc(o) + '</button>';
      }).join('');
      Array.prototype.forEach.call($('pbr-options').querySelectorAll('button'), function (btn) {
        btn.disabled = busy || locked || stumble || state.room.status !== 'racing';
        btn.addEventListener('click', function () { answer(Number(btn.getAttribute('data-i'))); });
      });
      if (typeof renderMathInElement === 'function') {
        var opts = { delimiters: [
          { left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true }
        ], throwOnError: false };
        renderMathInElement($('pbr-question'), opts);
        renderMathInElement($('pbr-options'), opts);
      }
    }
    if (!agree.ok && (race.questions || []).length) {
      $('pbr-verdict').textContent = '本機題庫同伺服器快照不一致。畫面只用伺服器鎖定嘅題目。';
    } else if (stumble) {
      $('pbr-verdict').textContent = '踉蹌 STUMBLE…';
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
      return '<div class="pbr-result' + (mine ? ' you' : '') + '"><div class="pbr-face">' + faceHTML(r.display_name, r.bot ? null : r.avatar_url, r.bot ? r.scientist_id : '') + '</div>' +
        '<div><b>' + esc(r.display_name || '賽手') + (mine ? ' · 你' : '') + (r.bot ? ' <span class="pbr-cpu">電腦</span>' : '') + '</b><span>' + esc(label) +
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
      $('pbr-seat-count').textContent = '座位 ' + (state.room.seat_count || 0) + ' / 6';
      renderSeats();
      var me = null;
      (state.seats || []).forEach(function (s) { if (s.user_id === uid() || s.self) me = s; });
      $('pbr-ready').textContent = me && me.ready ? '取消就緒' : '就緒';
      $('pbr-start').hidden = !state.room.you_host;
      note('pbr-lobby-note', state.room.you_host ? '至少兩人就緒先可以開賽。未就緒嘅人不會被拖進比賽。' : '等房主開賽。');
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
    renderRace();
    if (phase === 'countdown') armStartTick();
  }

  function fail(err) {
    var code = errCode(err);
    var msg = ERR[code] || ERR.unknown;
    note('pbr-flag-note', msg);
    note('pbr-lobby-note', msg);
    note('pbr-routes-note', msg);
    if ($('pbr-verdict')) $('pbr-verdict').textContent = msg;
    busy = false;
  }

  function after(next) {
    remember(next);
    if (!state) { show('mode'); go('pbr'); return; }
    if (state.room) subscribe(state.room.id);
    render();
  }

  function answer(choice) {
    if (busy || !state || !state.race || !state.race.you) return;
    var ord = state.race.you.next_ord || 0;
    if (!idem[ord]) idem[ord] = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : newId();
    busy = true;
    rpc('pba_pbr_submit', { p_ord: ord, p_choice: choice, p_idem: idem[ord], p_arm: false }).then(function (next) {
      busy = false;
      after(next);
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

  function openMode() {
    stopLoops();
    state = null;
    show('mode');
    note('pbr-flag-note', '');
    go('pbr');
  }

  api.onLeaveScreen = function () {
    if (leaving) return;
    leaving = true;
    stopLoops();
    if (state && state.room) {
      rpc('pba_pbr_leave').catch(function () {}).then(function () { leaving = false; state = null; });
    } else leaving = false;
  };
  api.onDigit = function (n) {
    var btn = document.querySelector('#pbr-options .quiz-option:nth-child(' + n + ')');
    if (btn && !btn.disabled) btn.click();
  };
  api.onVisible = function () {
    return refreshRealtimeAuth().then(function () {
      if (state) return refresh();
    });
  };
  api.openMode = openMode;

  window.openBallRun = function () { openMode(); };
  api.solo = function () { if (soloOpen) soloOpen(); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  function bind() {
    var solo = $('pbr-pick-solo');
    var online = $('pbr-pick-online');
    if (!solo) return;
    solo.addEventListener('click', function () { api.solo(); });
    online.addEventListener('click', function () {
      if (!requireClient()) return;
      show('pbr-join');
      note('pbr-flag-note', '');
    });
    $('pbr-mode-back').addEventListener('click', function () { go('home'); });
    $('pbr-join-back').addEventListener('click', function () { show('mode'); });
    $('pbr-go-create').addEventListener('click', function () { renderRoutePick(); show('pbr-routes'); });
    $('pbr-routes-back').addEventListener('click', function () { show('pbr-join'); });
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
      uploadBank().then(function () { return rpc('pba_pbr_start'); }).then(after).catch(fail);
    });
    if ($('pbr-bot-fill')) {
      $('pbr-bot-fill').addEventListener('change', function () {
        rpc('pba_pbr_bot_fill', { p_on: $('pbr-bot-fill').checked }).then(after).catch(fail);
      });
    }
    $('pbr-lobby-leave').addEventListener('click', function () {
      rpc('pba_pbr_leave').then(function () { state = null; show('mode'); }).catch(fail);
    });
    $('pbr-dropout').addEventListener('click', function () {
      rpc('pba_pbr_leave').then(function () { state = null; stopLoops(); go('home'); }).catch(fail);
    });
    $('pbr-results-leave').addEventListener('click', function () {
      rpc('pba_pbr_leave').then(function () { state = null; stopLoops(); go('home'); }).catch(fail);
    });
    $('pbr-rematch').addEventListener('click', function () {
      rpc('pba_pbr_rematch').then(function (next) {
        after(next);
        return uploadBank();
      }).catch(fail);
    });
    $('pbr-dismiss').addEventListener('click', function () {
      rpc('pba_pbr_dismiss').then(function () { state = null; stopLoops(); go('home'); }).catch(fail);
    });
    $('pbr-golden').addEventListener('click', function () {
      rpc('pba_pbr_arm').then(after).catch(fail);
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
})();
