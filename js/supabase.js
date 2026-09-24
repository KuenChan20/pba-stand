'use strict';
/* ==========================================================================
   PBA Supabase — Auth (Google SSO popup) + Score Store
   部署時填入下方兩個值(從 Supabase Settings → API 複製)
   ========================================================================== */
(function () {
  var T = (window.PBA_THEME && window.PBA_THEME.supabase) || {};
  var SUPABASE_URL = T.url || '';
  var SUPABASE_ANON_KEY = T.anonKey || '';
  var ALLOWED_DOMAIN = T.allowedDomain || '';
  var TEACHERS = (T.teachers || []).map(function (e) { return String(e).toLowerCase(); });
  var _isConfigured = !!(SUPABASE_URL && SUPABASE_ANON_KEY);

  if (!_isConfigured) {
    console.warn('Supabase not configured — skipping supabase.js');
    return;
  }

  if (!window.supabase) {
    console.warn('Supabase SDK not loaded — skipping supabase.js');
    return;
  }

  var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  /* ==================== SupabaseAuth ==================== */
  var _user = null, _ready = false, _isBlocked = false, _listeners = [], _nicknameCache = {};

  /* Google 傳來的顯示名稱(如 CHAN TAT MAN 1A 01)→ 自訂欄位 → email 前綴 */
  function _googleName(u) {
    if (!u) return '';
    var md = u.user_metadata || {};
    var n = md.full_name || md.name || md.display_name || '';
    if (n) return String(n).trim().slice(0, 20);
    var email = u.email || '';
    return email ? email.split('@')[0] : '';
  }

  /* debug 日誌僅在網址帶 ?debug=1 時輸出,且永不記錄 token/session/email */
  var _debug = /[?&]debug=1/.test(window.location.search);
  function _log(msg, data) { if (_debug) console.log('[Supabase]', msg, data || ''); }
  function _emit(user) {
    _log('emit');
    for (var i = 0; i < _listeners.length; i++) _listeners[i](user);
  }

  /* domain check */
  function _checkDomain(user) {
    if (!user || !user.email) return true;
    if (user.email.slice(-ALLOWED_DOMAIN.length).toLowerCase() !== ALLOWED_DOMAIN) {
      _log('domain blocked');
      _isBlocked = true;
      sb.auth.signOut().catch(function () {});
      _emit(null);
      return false;
    }
    _isBlocked = false;
    return true;
  }

  sb.auth.onAuthStateChange(function (event, session) {
    _log('authStateChange', event);
    var u = session && session.user ? session.user : null;
    if (u && !_checkDomain(u)) return;
    _user = u;
    _ready = true;
    _emit(u);
  });

  /* init: restore session from localStorage / URL hash */
  sb.auth.getSession().then(function (res) {
    _log('getSession', res.data.session ? 'found' : 'none');
    var s = res.data && res.data.session;
    var u = s && s.user ? s.user : null;
    if (u && !_checkDomain(u)) { _ready = true; return; }
    _user = u;
    _ready = true;
    if (u) _emit(u);
  }).catch(function (e) { _log('getSession error', e); _ready = true; });

  window.SupabaseAuth = {
    isConfigured: _isConfigured,
    allowedDomain: ALLOWED_DOMAIN,
    get user() { return _user; },
    get ready() { return _ready; },
    get isBlocked() { return _isBlocked; },
    isTeacher: function (email) {
      var e = String(email || (_user && _user.email) || '').toLowerCase();
      return e && TEACHERS.indexOf(e) >= 0;
    },

    signInWithGoogle: function () {
      _log('signInWithGoogle starting');
      return sb.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin, queryParams: { access_type: 'offline', prompt: 'consent' } }
      }).then(function (r) {
        return { error: r.error ? String(r.error.message || r.error) : null };
      }).catch(function (e) {
        _log('signIn error', e);
        return { error: String(e.message || e) };
      });
    },

    signOut: function () {
      _user = null;
      sb.auth.signOut().catch(function () {});
    },

    onAuthChange: function (fn) {
    _listeners.push(fn);
    /* 若 session 已還原但 listener 較晚註冊 → 立刻回放目前狀態 */
    if (_user) fn(_user);
  },

    clearBlocked: function () { _isBlocked = false; },
  };

  /* 由 results 列彙總首頁橫幅（純函數，不寫入存檔） */
  function aggregateResultRows(rows) {
    var quizCombo = 0, runCombo = 0, level = 1, victories = 0, sRanks = 0;
    var correctSum = 0, answeredSum = 0;
    var runRaces = 0, runWins = 0, runBest = null;
    var sids = {};
    var list = rows || [];
    for (var i = 0; i < list.length; i++) {
      var r = list[i] || {};
      var sid = String(r.scientist_id || '');
      var lv = Math.floor(Number(r.level) || 1);
      if (lv > level) level = lv;
      var combo = Math.max(0, Math.floor(Number(r.max_combo) || 0));
      if (sid === 'RUN') {
        runRaces++;
        if (combo > runCombo) runCombo = combo;
        var rk = parseInt(r.rank, 10);
        if (rk === 1) runWins++;
        if (rk >= 1 && (runBest === null || rk < runBest)) runBest = rk;
      } else {
        victories++;
        if (combo > quizCombo) quizCombo = combo;
        if (String(r.rank) === 'S') sRanks++;
        correctSum += Math.max(0, Math.floor(Number(r.score) || 0));
        answeredSum += Math.max(0, Math.floor(Number(r.total) || 0));
        if (sid) sids[sid] = 1;
      }
    }
    if (level < 1) level = 1;
    return {
      hasData: list.length > 0,
      level: level,
      victories: victories,
      sRanks: sRanks,
      bestCombo: quizCombo,
      correctSum: correctSum,
      answeredSum: answeredSum,
      scientistIds: Object.keys(sids),
      runRaces: runRaces,
      runWins: runWins,
      runBestRank: runBest,
      runBestCombo: runCombo,
    };
  }

  /* ==================== SupabaseAPI ==================== */
  window.SupabaseAPI = {
    isConfigured: _isConfigured,

    recordQuizResult: function (scientistId, zone, score, total, rank, maxCombo, level) {
      var u = _user;
      if (!u) return;
      var email = u.email || '';
      var nickname = _nicknameCache[u.id] || _googleName(u);
      sb.from('results').insert({
        user_id: u.id,
        email: email,
        nickname: nickname,
        scientist_id: String(scientistId || ''),
        zone: Number(zone) || 0,
        score: Number(score) || 0,
        total: Number(total) || 0,
        rank: String(rank || 'C'),
        max_combo: Number(maxCombo) || 0,
        level: Number(level) || 1,
      }).then(function (res) {
        if (res.error) console.warn('Supabase insert error:', res.error);
      }).catch(function (e) {
        console.warn('Supabase insert failed:', e);
      });
    },

    recordRunResult: function (rank, score, total, maxCombo, level) {
      var u = _user;
      if (!u) return;
      var email = u.email || '';
      var nickname = _nicknameCache[u.id] || _googleName(u);
      sb.from('results').insert({
        user_id: u.id,
        email: email,
        nickname: nickname,
        scientist_id: 'RUN',
        zone: 0,
        score: Number(score) || 0,
        total: Number(total) || 0,
        rank: String(rank || ''),
        max_combo: Number(maxCombo) || 0,
        level: Number(level) || 1,
      }).then(function (res) {
        if (res.error) console.warn('Supabase insert error:', res.error);
      }).catch(function (e) {
        console.warn('Supabase insert failed:', e);
      });
    },

    recordAttempt: function (scientistId, questionId, correct, elapsedSec) {
      var u = _user;
      if (!u) return;
      sb.from('question_attempts').insert({
        user_id: u.id,
        email: u.email || '',
        scientist_id: String(scientistId || ''),
        question_id: String(questionId || ''),
        correct: !!correct,
        elapsed: Math.round(Number(elapsedSec) || 0),
      }).then(function (res) {
        if (res.error) console.warn('Supabase attempt error:', res.error);
      }).catch(function (e) {
        console.warn('Supabase attempt failed:', e);
      });
    },

    /* 教師後台:逐題作答(最新5000筆)+ 成績明細(最新5000筆) */
    adminAttempts: function () {
      return sb.from('question_attempts').select('email,scientist_id,question_id,correct,created_at').order('created_at', { ascending: false }).limit(5000)
        .then(function (res) {
          if (res.error) return { ok: false, rows: [] };
          return { ok: true, rows: res.data || [] };
        }).catch(function () { return { ok: false, rows: [] }; });
    },

    adminResults: function () {
      return sb.from('results').select('email,nickname,scientist_id,score,rank,created_at').order('created_at', { ascending: false }).limit(5000)
        .then(function (res) {
          if (res.error) return { ok: false, rows: [] };
          return { ok: true, rows: res.data || [] };
        }).catch(function () { return { ok: false, rows: [] }; });
    },

    leaderboardRun: function (limit) {
      var maxRows = limit || 50;
      return sb.from('results').select('email,nickname,score,rank,created_at').eq('scientist_id', 'RUN').limit(5000)
        .then(function (res) {
          if (res.error) return { ok: false, board: [], me: null };
          var rows = res.data || [];
          var agg = {};
          for (var i = 0; i < rows.length; i++) {
            var r = rows[i];
            var email = String(r.email || '').toLowerCase();
            if (!email) continue;
            var a = agg[email] || (agg[email] = { email: email, nickname: '', score: 0, battles: 0, wins: 0, best: 99, ts: '' });
            /* 暱稱取最新一列(舊 s2xxxxx 在下次上傳後自動變新名) */
            if (r.nickname && String(r.created_at || '') >= a.ts) { a.nickname = r.nickname; a.ts = String(r.created_at || ''); }
            a.score += Number(r.score) || 0;
            a.battles++;
            if (String(r.rank) === '1') a.wins++;
            var rk = parseInt(r.rank, 10);
            if (rk >= 1 && rk < a.best) a.best = rk;
          }
          var sorted = Object.keys(agg).map(function (k) { return agg[k]; })
            .sort(function (x, y) { return (y.wins - x.wins) || (y.score - x.score) || (x.best - y.best) || (x.battles - y.battles); });
          var myEmail = (_user && _user.email) ? _user.email.toLowerCase() : null;
          var board = [];
          for (var si = 0; si < Math.min(sorted.length, maxRows); si++) {
            var x = sorted[si];
            var row = {
              rank: si + 1,
              name: x.nickname || _maskEmail(x.email),
              em: _maskEmail(x.email),
              score: x.score, battles: x.battles, wins: x.wins, best: x.best,
            };
            if (myEmail && x.email === myEmail) row.me = true;
            board.push(row);
          }
          var me = null;
          if (myEmail) {
            for (var mj = 0; mj < sorted.length; mj++) {
              if (sorted[mj].email === myEmail) {
                me = { rank: mj + 1, score: sorted[mj].score, battles: sorted[mj].battles, wins: sorted[mj].wins };
                break;
              }
            }
          }
          _log('leaderboardRun', board.length + ' rows');
          return { ok: true, board: board, me: me };
        }).catch(function (e) { _log('leaderboardRun error', e); return { ok: false, board: [], me: null }; });
    },

    getNickname: function () {
      var u = _user;
      if (!u) return Promise.resolve('');
      var uid = u.id;
      if (_nicknameCache[uid]) return Promise.resolve(_nicknameCache[uid]);
      return sb.from('user_profiles').select('display_name').eq('user_id', uid).maybeSingle()
        .then(function (res) {
          var name = (res.data && res.data.display_name) || _googleName(u);
          _nicknameCache[uid] = name;
          _log('getNickname', name);
          return name;
        }).catch(function () {
          var fallback = _googleName(u);
          _nicknameCache[uid] = fallback;
          return fallback;
        });
    },

    saveNickname: function (name) {
      var u = _user;
      if (!u) return;
      var v = String(name || '').trim().slice(0, 20);
      if (!v) return;
      _nicknameCache[u.id] = v;
      _log('saveNickname', v);
      sb.from('user_profiles').upsert({ user_id: u.id, display_name: v }, { onConflict: 'user_id' })
        .catch(function (e) { console.warn('Supabase nick save failed:', e); });
    },

    /* 目前登入者的 results 彙總。空陣列 = 沒有戰績；null = 查詢失敗（沿用快取）。 */
    aggregateResultRows: aggregateResultRows,
    myProgress: function () {
      var u = _user;
      if (!u) return Promise.resolve(null);
      return sb.from('results')
        .select('scientist_id,score,total,rank,max_combo,level')
        .eq('user_id', u.id)
        .order('created_at', { ascending: false })
        .limit(5000)
        .then(function (res) {
          if (res.error) { _log('myProgress error', res.error); return null; }
          var summary = aggregateResultRows(res.data || []);
          _log('myProgress', summary.victories + ' quiz / ' + summary.runRaces + ' run');
          return summary;
        }).catch(function (e) { _log('myProgress failed', e); return null; });
    },

    leaderboard: function (limit) {
      var maxRows = limit || 50;
      return sb.from('results').select('email,nickname,score,rank,created_at').neq('scientist_id', 'RUN').limit(5000)
        .then(function (res) {
          if (res.error) return { ok: false, board: [], me: null };
          var rows = res.data || [];
          var agg = {};
          for (var i = 0; i < rows.length; i++) {
            var r = rows[i];
            var email = String(r.email || '').toLowerCase();
            if (!email) continue;
            var a = agg[email] || (agg[email] = { email: email, nickname: '', score: 0, battles: 0, s: 0, ts: '' });
            /* 暱稱取最新一列(舊 s2xxxxx 在下次上傳後自動變新名) */
            if (r.nickname && String(r.created_at || '') >= a.ts) { a.nickname = r.nickname; a.ts = String(r.created_at || ''); }
            a.score += Number(r.score) || 0;
            a.battles++;
            if (String(r.rank) === 'S') a.s++;
          }
          var sorted = Object.keys(agg).map(function (k) { return agg[k]; })
            .sort(function (x, y) { return (y.score - x.score) || (y.s - x.s) || (x.battles - y.battles); });
          var myEmail = (_user && _user.email) ? _user.email.toLowerCase() : null;
          var board = [];
          for (var si = 0; si < Math.min(sorted.length, maxRows); si++) {
            var x = sorted[si];
            var row = {
              rank: si + 1,
              name: x.nickname || _maskEmail(x.email),
              em: _maskEmail(x.email),
              score: x.score, battles: x.battles, s: x.s,
            };
            if (myEmail && x.email === myEmail) row.me = true;
            board.push(row);
          }
          var me = null;
          if (myEmail) {
            for (var mj = 0; mj < sorted.length; mj++) {
              if (sorted[mj].email === myEmail) {
                me = { rank: mj + 1, score: sorted[mj].score, battles: sorted[mj].battles, s: sorted[mj].s };
                break;
              }
            }
          }
          _log('leaderboard', board.length + ' rows');
          return { ok: true, board: board, me: me };
        }).catch(function (e) { _log('leaderboard error', e); return { ok: false, board: [], me: null }; });
    },
  };

  function _maskEmail(email) {
    var at = String(email || '').indexOf('@');
    return at <= 0 ? '***' : email.charAt(0) + '***' + email.slice(at);
  }

})();
