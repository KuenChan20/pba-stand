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
  var _accessToken = '';
  var _nameRepair = {}, _nickGen = 0;

  var NAME_MAX = 48;
  /* Google 傳來的顯示名稱(如 6D 16 LIU TSZ CHUNG MATTHEW 廖梓聰)→ 自訂欄位 → email 前綴 */
  function _googleName(u) {
    if (!u) return '';
    var md = u.user_metadata || {};
    var n = md.full_name || md.name || md.display_name || '';
    if (n) return String(n).trim().slice(0, NAME_MAX);
    var email = u.email || '';
    return email ? email.split('@')[0] : '';
  }
  /* 存檔若是 Google 全名的較短前綴（含舊客戶端 trim 後切 12 或 20 字，切在空格會少一字），還原全名（上限 48）。不是前綴的自訂暱稱保留。 */
  function _preferDisplayName(stored, u) {
    var google = _googleName(u);
    var s = String(stored || '').trim().slice(0, NAME_MAX);
    if (!s) return google;
    if (!google || s === google) return s;
    if (google.indexOf(s) === 0 && s.length < google.length) return google;
    return s;
  }
  /* 空、比 Google 全名短、或為其截斷前綴 → 要改成這次登入採用的名稱。 */
  function _nickNeedsRepair(nick, full) {
    var t = nick == null ? '' : String(nick).trim();
    if (!full) return !t;
    if (t === full) return false;
    if (!t) return true;
    if (t.length < full.length) return true;
    if (full.indexOf(t) === 0 && t.length < full.length) return true;
    return false;
  }
  function _cachedName(u) {
    return (u && _nicknameCache[u.id]) || _googleName(u);
  }
  function _updateNicknameChunks(uid, ids, resolved) {
    var i = 0;
    function next() {
      if (i >= ids.length) return Promise.resolve();
      var chunk = ids.slice(i, i + 80);
      i += chunk.length;
      return sb.from('results').update({ nickname: resolved }).eq('user_id', uid).in('id', chunk).select('id')
        .then(function (res) {
          if (res.error) {
            console.warn('Supabase nickname backfill update failed:', res.error);
            return;
          }
          var n = (res.data && res.data.length) || 0;
          if (n < chunk.length) {
            console.warn('Supabase nickname backfill updated ' + n + ' of ' + chunk.length + ' rows');
            if (n === 0) return;
          }
          return next();
        })
        .catch(function (e) { console.warn('Supabase nickname backfill update failed:', e); });
    }
    return next();
  }
  function _backfillResultNicknames(uid, full, resolved) {
    if (!uid || !resolved) return Promise.resolve();
    return sb.from('results').select('id,nickname').eq('user_id', uid)
      .order('created_at', { ascending: false }).limit(5000)
      .then(function (res) {
        if (res.error) {
          console.warn('Supabase nickname backfill read failed:', res.error);
          return;
        }
        var ids = [];
        var rows = res.data || [];
        for (var i = 0; i < rows.length; i++) {
          var nick = rows[i] && rows[i].nickname;
          if (_nickNeedsRepair(nick, full) && String(nick == null ? '' : nick).trim() !== resolved && rows[i].id != null)
            ids.push(rows[i].id);
        }
        if (!ids.length) return;
        return _updateNicknameChunks(uid, ids, resolved);
      })
      .catch(function (e) { console.warn('Supabase nickname backfill failed:', e); });
  }
  /* 登入後把截斷的 profile 還原並寫回；results 舊列盡力更新。不阻擋登入。 */
  function _ensureLoginName(u) {
    if (!u || !u.id) return Promise.resolve('');
    if (_nameRepair[u.id]) return _nameRepair[u.id];
    var genAtStart = _nickGen;
    var full = _googleName(u);
    var job = sb.from('user_profiles').select('display_name').eq('user_id', u.id).maybeSingle()
      .then(function (res) {
        if (genAtStart !== _nickGen) return _cachedName(u);
        if (res.error) {
          console.warn('Supabase profile name read failed:', res.error);
          if (_user && _user.id === u.id && !_nicknameCache[u.id]) _nicknameCache[u.id] = full;
          return _cachedName(u);
        }
        var stored = res.data ? res.data.display_name : '';
        var resolved = _preferDisplayName(stored, u) || full;
        if (_user && _user.id === u.id) _nicknameCache[u.id] = resolved;
        var profileP = Promise.resolve();
        if (resolved && String(stored || '').trim() !== resolved) {
          profileP = sb.from('user_profiles').upsert(
            { user_id: u.id, display_name: resolved },
            { onConflict: 'user_id' }
          ).then(function (up) {
            if (up.error) console.warn('Supabase profile name upsert failed:', up.error);
          }).catch(function (e) { console.warn('Supabase profile name upsert failed:', e); });
        }
        return Promise.all([profileP, _backfillResultNicknames(u.id, full, resolved)]).then(function () {
          return (_user && _user.id === u.id) ? _cachedName(u) : resolved;
        });
      })
      .catch(function (e) {
        console.warn('Supabase name repair failed:', e);
        delete _nameRepair[u.id];
        if (_user && _user.id === u.id && !_nicknameCache[u.id]) _nicknameCache[u.id] = full;
        return _cachedName(u);
      });
    _nameRepair[u.id] = job;
    return job;
  }
  function _nameForInsert(u) {
    var pending = u && _nameRepair[u.id];
    if (pending) return pending.then(function () { return _cachedName(u); }, function () { return _cachedName(u); });
    return Promise.resolve(_cachedName(u));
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
    if (u && !_checkDomain(u)) { _accessToken = ''; return; }
    _user = u;
    _accessToken = (session && session.access_token) || '';
    _ready = true;
    if (u) _ensureLoginName(u);
    _emit(u);
  });

  /* init: restore session from localStorage / URL hash */
  sb.auth.getSession().then(function (res) {
    _log('getSession', res.data.session ? 'found' : 'none');
    var s = res.data && res.data.session;
    var u = s && s.user ? s.user : null;
    if (u && !_checkDomain(u)) { _accessToken = ''; _ready = true; return; }
    _user = u;
    _accessToken = (s && s.access_token) || '';
    _ready = true;
    if (u) { _ensureLoginName(u); _emit(u); }
  }).catch(function (e) { _log('getSession error', e); _ready = true; });

  window.SupabaseAuth = {
    isConfigured: _isConfigured,
    allowedDomain: ALLOWED_DOMAIN,
    get user() { return _user; },
    get ready() { return _ready; },
    get isBlocked() { return _isBlocked; },
    /* Same browser client for Ball Run online RPCs and private Realtime. No service key. */
    get client() { return sb; },
    /* 只控制 UI 顯示;DB 權限(v6.18)改由 public.pba_teachers + pba_is_teacher() 決定 */
    isTeacher: function (email) {
      var e = String(email || (_user && _user.email) || '').toLowerCase();
      return e && TEACHERS.indexOf(e) >= 0;
    },

    signInWithGoogle: function () {
      _log('signInWithGoogle starting');
      return sb.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin, queryParams: { access_type: 'offline', prompt: 'consent', hd: (ALLOWED_DOMAIN || '@lstyoungkhl.edu.hk').replace(/^@/, '') } }
      }).then(function (r) {
        return { error: r.error ? String(r.error.message || r.error) : null };
      }).catch(function (e) {
        _log('signIn error', e);
        return { error: String(e.message || e) };
      });
    },

    signOut: function () {
      _user = null;
      _nicknameCache = {};
      _nameRepair = {};
      _nickGen++;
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
  var RANK_ORDER = { S: 4, A: 3, B: 2, C: 1 };
  function aggregateResultRows(rows) {
    var quizCombo = 0, runCombo = 0, level = 1, victories = 0, sRanks = 0;
    var correctSum = 0, answeredSum = 0;
    var runRaces = 0, runWins = 0, runBest = null;
    var sids = {}, sciRes = {};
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
        var rRank = String(r.rank || 'C');
        if (rRank === 'S') sRanks++;
        var rScore = Math.max(0, Math.floor(Number(r.score) || 0));
        var rTotal = Math.max(0, Math.floor(Number(r.total) || 0));
        correctSum += rScore;
        answeredSum += rTotal;
        if (sid) {
          sids[sid] = 1;
          var cur = sciRes[sid] || (sciRes[sid] = { count: 0, bestRank: 'C', maxCombo: 0, bestScore: 0, bestTotal: 0 });
          cur.count++;
          if ((RANK_ORDER[rRank] || 0) > (RANK_ORDER[cur.bestRank] || 0)) cur.bestRank = rRank;
          if (combo > cur.maxCombo) cur.maxCombo = combo;
          if (rScore > cur.bestScore || (rScore === cur.bestScore && rTotal > cur.bestTotal)) {
            cur.bestScore = rScore;
            cur.bestTotal = rTotal;
          }
        }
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
      scientistResults: sciRes,
      runRaces: runRaces,
      runWins: runWins,
      runBestRank: runBest,
      runBestCombo: runCombo,
    };
  }

  function _cleanSaveObj(saveObj) {
    if (saveObj === null || !saveObj || typeof saveObj !== 'object') return null;
    var clean = {};
    for (var k in saveObj) {
      if (Object.prototype.hasOwnProperty.call(saveObj, k) && k !== 'runState') {
        clean[k] = saveObj[k];
      }
    }
    return clean;
  }

  /* ==================== SupabaseAPI ==================== */
  window.SupabaseAPI = {
    isConfigured: _isConfigured,

    recordQuizResult: function (scientistId, zone, score, total, rank, maxCombo, level) {
      var u = _user;
      if (!u) return;
      var email = u.email || '';
      _nameForInsert(u).then(function (nickname) {
        return sb.from('results').insert({
          user_id: u.id,
          email: email,
          nickname: nickname,
          scientist_id: String(scientistId || ''),
          zone: (zone === null || zone === undefined) ? '' : String(zone).trim(),
          score: Number(score) || 0,
          total: Number(total) || 0,
          rank: String(rank || 'C'),
          max_combo: Number(maxCombo) || 0,
          level: Number(level) || 1,
        });
      }).then(function (res) {
        if (res && res.error) console.warn('Supabase insert error:', res.error);
      }).catch(function (e) {
        console.warn('Supabase insert failed:', e);
      });
    },

    recordRunResult: function (rank, score, total, maxCombo, level) {
      var u = _user;
      if (!u) return;
      var email = u.email || '';
      _nameForInsert(u).then(function (nickname) {
        return sb.from('results').insert({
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
        });
      }).then(function (res) {
        if (res && res.error) console.warn('Supabase insert error:', res.error);
      }).catch(function (e) {
        console.warn('Supabase insert failed:', e);
      });
    },

    recordAttempt: function (scientistId, questionId, correct, elapsedSec, meta) {
      var u = _user;
      if (!u) return;
      var qidStr = String(questionId || '');
      if (meta && typeof meta === 'object' && qidStr) {
        var m = meta.mode ? String(meta.mode).replace(/[^a-z0-9_-]/gi, '') : '';
        var att = Number(meta.attempt);
        if (m && Number.isFinite(att) && att >= 1) {
          qidStr = qidStr + '#' + m + ':' + Math.floor(att);
        } else if (m) {
          qidStr = qidStr + '#' + m;
        }
      }
      sb.from('question_attempts').insert({
        user_id: u.id,
        email: u.email || '',
        scientist_id: String(scientistId || ''),
        question_id: qidStr,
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

    /* v7.18.0: teacher Ball Run archive list + human roster (nicknames only) */
    adminPbrRaces: function () {
      return sb.rpc('pba_pbr_teacher_races')
        .then(function (res) {
          if (res.error) { _log('adminPbrRaces error', res.error); return { ok: false, rows: [] }; }
          var rows = res.data;
          if (!Array.isArray(rows)) rows = [];
          return { ok: true, rows: rows };
        }).catch(function (e) { _log('adminPbrRaces error', e); return { ok: false, rows: [] }; });
    },

    adminPbrRaceRoster: function (archiveId) {
      return sb.rpc('pba_pbr_teacher_race_roster', { p_archive_id: archiveId })
        .then(function (res) {
          if (res.error) { _log('adminPbrRaceRoster error', res.error); return { ok: false, rows: [] }; }
          var rows = res.data;
          if (!Array.isArray(rows)) rows = [];
          return { ok: true, rows: rows };
        }).catch(function (e) { _log('adminPbrRaceRoster error', e); return { ok: false, rows: [] }; });
    },

    leaderboardRun: function (limit) {
      var maxRows = limit || 50;
      return sb.rpc('pba_leaderboard_run', { p_limit: maxRows })
        .then(function (res) {
          if (res.error) { _log('leaderboardRun error', res.error); return { ok: false, board: [], me: null }; }
          var rows = res.data || [], board = [], me = null;
          for (var i = 0; i < rows.length; i++) {
            var r = rows[i] || {};
            var row = {
              rank: r.rank | 0,
              name: r.nickname || '未命名',
              score: r.score | 0, battles: r.battles | 0, wins: r.wins | 0, best: r.best | 0,
            };
            if (r.is_me) { row.me = true; me = { rank: row.rank, score: row.score, battles: row.battles, wins: row.wins }; }
            if (r.in_top) board.push(row);
          }
          board.sort(function (a, b) { return a.rank - b.rank; });
          _log('leaderboardRun', board.length + ' rows');
          return { ok: true, board: board, me: me };
        }).catch(function (e) { _log('leaderboardRun error', e); return { ok: false, board: [], me: null }; });
    },

    getNickname: function () {
      var u = _user;
      if (!u) return Promise.resolve('');
      var uid = u.id;
      if (_nameRepair[uid]) return _nameRepair[uid].then(function () { return _cachedName(u); });
      if (_nicknameCache[uid]) return Promise.resolve(_nicknameCache[uid]);
      return _ensureLoginName(u);
    },

    saveNickname: function (name) {
      var u = _user;
      if (!u) return;
      var v = String(name || '').trim().slice(0, NAME_MAX);
      if (!v) return;
      _nickGen++;
      _nicknameCache[u.id] = v;
      _log('saveNickname', v);
      sb.from('user_profiles').upsert({ user_id: u.id, display_name: v }, { onConflict: 'user_id' })
        .catch(function (e) { console.warn('Supabase nick save failed:', e); });
    },

    loadCloudSave: function () {
      var u = _user;
      if (!u) return Promise.resolve(null);
      return sb.from('user_profiles')
        .select('save_data,save_updated_at')
        .eq('user_id', u.id)
        .maybeSingle()
        .then(function (res) {
          if (res.error) { _log('loadCloudSave error', res.error); return null; }
          var d = res.data && res.data.save_data;
          return (d && typeof d === 'object') ? d : null;
        }).catch(function (e) { _log('loadCloudSave failed', e); return null; });
    },

    saveCloudSave: function (saveObj) {
      var u = _user;
      if (!u) return Promise.resolve(false);
      var clean = _cleanSaveObj(saveObj);
      return sb.from('user_profiles').upsert({
        user_id: u.id,
        save_data: clean,
        save_updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id' }).then(function (res) {
        if (res.error) { console.warn('Supabase saveCloudSave failed:', res.error); return false; }
        return true;
      }).catch(function (e) {
        console.warn('Supabase saveCloudSave failed:', e);
        return false;
      });
    },

    saveCloudSaveKeepalive: function (saveObj) {
      var u = _user;
      if (!u || !_accessToken || typeof fetch !== 'function') return false;
      try {
        var payload = {
          user_id: u.id,
          save_data: _cleanSaveObj(saveObj),
          save_updated_at: new Date().toISOString(),
        };
        fetch(SUPABASE_URL.replace(/\/+$/, '') + '/rest/v1/user_profiles?on_conflict=user_id', {
          method: 'POST',
          keepalive: true,
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: 'Bearer ' + _accessToken,
            'Content-Type': 'application/json',
            Prefer: 'resolution=merge-duplicates,return=minimal',
          },
          body: JSON.stringify(payload),
        }).catch(function () {});
        return true;
      } catch (e) { return false; }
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
      return sb.rpc('pba_leaderboard', { p_limit: maxRows })
        .then(function (res) {
          if (res.error) { _log('leaderboard error', res.error); return { ok: false, board: [], me: null }; }
          var rows = res.data || [], board = [], me = null;
          for (var i = 0; i < rows.length; i++) {
            var r = rows[i] || {};
            var row = {
              rank: r.rank | 0,
              name: r.nickname || '未命名',
              score: r.score | 0, battles: r.battles | 0, s: r.s_count | 0,
            };
            if (r.is_me) { row.me = true; me = { rank: row.rank, score: row.score, battles: row.battles, s: row.s }; }
            if (r.in_top) board.push(row);
          }
          board.sort(function (a, b) { return a.rank - b.rank; });
          _log('leaderboard', board.length + ' rows');
          return { ok: true, board: board, me: me };
        }).catch(function (e) { _log('leaderboard error', e); return { ok: false, board: [], me: null }; });
    },
  };

})();
