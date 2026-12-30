/* Ball Run online — pure rules shared by the browser and node tests.
   Solo race code does not call this file. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.PBRLogic = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var ROUTE_IDS = { '1': 1, '2': 1, '3': 1, '4': 1, '5': 1, E1: 1, E2: 1, E3: 1, E4: 1 };
  /* Matches sql/pbr_online_180s_130km.sql. Solo app.js is not called from here. */
  var DRIFT = 0.56;
  var GOAL = 130;
  var RACE_SECONDS = 180;
  var QUICK_SEC = 4;
  var QUICK_KM = 0.5;

  function qidFallback(sid, text) {
    var h = 5381;
    var s = String(sid || '') + '|' + String(text || '');
    var i;
    for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return 'T:' + sid + ':' + (h >>> 0).toString(36);
  }

  function textOf(q) {
    if (!q) return '';
    if (typeof q.q === 'string') return q.q;
    if (q.q && (q.q.en || q.q.zh)) return q.q.en || q.q.zh;
    if (typeof q.prompt === 'string') return q.prompt;
    return '';
  }

  function optionsOf(q) {
    var src = q.options || q.opts || [];
    var out = [];
    var i, o;
    for (i = 0; i < src.length; i++) {
      o = src[i];
      if (typeof o === 'string') out.push(o);
      else if (o && (o.en || o.zh)) out.push(o.en || o.zh);
      else out.push('');
    }
    return out;
  }

  function collectRouteBank(route, scientists, questionBank, conceptBank) {
    var pool = [];
    var seen = {};
    var sids = (route && route.sids) || [];
    var topicSet = {};
    var topicCount = 0;
    var cpTopics = [];
    var topics = (route && route.topics) || [];
    var ti;
    for (ti = 0; ti < topics.length; ti++) {
      if (topics[ti]) {
        var tStr = String(topics[ti]);
        topicSet[tStr] = 1;
        topicCount++;
        if (/-cp-/.test(tStr)) cpTopics.push(tStr);
      }
    }
    var cb = conceptBank || ((typeof globalThis !== 'undefined' && globalThis.PBAConcept) ? globalThis.PBAConcept : null);
    var si, sid, s, cloud, src, qi, x, prompt, opts, qid, base, answer;
    for (si = 0; si < sids.length; si++) {
      sid = sids[si];
      s = null;
      for (var i = 0; i < (scientists || []).length; i++) {
        if (scientists[i].id === sid) { s = scientists[i]; break; }
      }
      cloud = (questionBank && questionBank[sid]) || [];
      src = cloud.length ? cloud : (s && s.questions) || [];
      if (cpTopics.length && cb && typeof cb.getQuestions === 'function') {
        var cpHits = [];
        for (ti = 0; ti < cpTopics.length; ti++) {
          var cList = cb.getQuestions(sid, cpTopics[ti]) || [];
          for (qi = 0; qi < cList.length; qi++) cpHits.push(cList[qi]);
        }
        var cloudCp = [];
        for (qi = 0; qi < src.length; qi++) {
          if (src[qi] && topicSet[String(src[qi].topic)]) cloudCp.push(src[qi]);
        }
        src = cpHits.length ? cpHits : cloudCp;
      } else if (topicCount) {
        var tagged = [];
        for (qi = 0; qi < src.length; qi++) {
          if (src[qi] && src[qi].topic) tagged.push(src[qi]);
        }
        if (tagged.length) {
          var filtered = [];
          for (qi = 0; qi < src.length; qi++) {
            if (src[qi] && topicSet[String(src[qi].topic)]) filtered.push(src[qi]);
          }
          if (filtered.length || cpTopics.length) src = filtered;
        } else if (cpTopics.length) {
          src = [];
        }
      }
      for (qi = 0; qi < src.length; qi++) {
        x = src[qi] || {};
        prompt = String(textOf(x) || '').trim();
        opts = optionsOf(x).map(function (o) { return String(o || '').trim(); });
        answer = Number(x.answer);
        if (!prompt || opts.length !== 4 || opts.some(function (o) { return !o; })) continue;
        if (!(answer >= 0 && answer <= 3)) continue;
        base = String(x.qid || '').trim() || qidFallback(sid, prompt);
        qid = seen[base] ? (base + '#' + seen[base]) : base;
        seen[base] = (seen[base] || 0) + 1;
        pool.push({ qid: qid, prompt: prompt, options: opts, answer: answer });
      }
    }
    return pool;
  }

  function questionsAgree(local, remote) {
    var byId = {};
    var i, item, other, a, b;
    if (!remote || !remote.length) return { ok: false, reason: 'empty' };
    for (i = 0; i < remote.length; i++) {
      item = remote[i] || {};
      if (Object.prototype.hasOwnProperty.call(item, 'answer') || Object.prototype.hasOwnProperty.call(item, 'answer_idx')) {
        return { ok: false, reason: 'answer_leaked' };
      }
    }
    for (i = 0; i < (local || []).length; i++) byId[local[i].qid] = local[i];
    if (remote.length !== (local || []).length) return { ok: false, reason: 'count' };
    for (i = 0; i < remote.length; i++) {
      item = remote[i] || {};
      other = byId[item.qid];
      if (!other) return { ok: false, reason: 'qid' };
      if (String(item.prompt || '').trim() !== String(other.prompt || '').trim()) return { ok: false, reason: 'prompt' };
      a = (item.options || []).map(String).slice().sort();
      b = (other.options || []).map(String).slice().sort();
      if (a.length !== 4 || a.join('\n') !== b.join('\n')) return { ok: false, reason: 'options' };
    }
    return { ok: true, reason: '' };
  }

  function initials(name) {
    var s = String(name || '').trim();
    var parts;
    if (!s || s.indexOf('@') >= 0) return '賽';
    if (/[\u3400-\u9fff]/.test(s) && !/[A-Za-z]/.test(s)) return s.slice(0, 1);
    parts = s.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    return s.slice(0, 2).toUpperCase();
  }

  function safeAvatar(url) {
    var u = String(url || '');
    if (!/^https:\/\/[^\s"'<>]+$/i.test(u)) return '';
    if (u.length > 400 || u.indexOf('@') >= 0) return '';
    return u;
  }

  function portraitFile(scientists, scientistId) {
    var id = String(scientistId || '');
    var i, row;
    if (!id) return '';
    for (i = 0; i < (scientists || []).length; i++) {
      row = scientists[i];
      if (row && row.id === id && row.file) return String(row.file);
    }
    return '';
  }

  function startRefreshDelay(startsAtMs, nowMs) {
    var wait = (Number(startsAtMs) || 0) - (Number(nowMs) || 0);
    if (!(wait > 0)) return 0;
    return wait;
  }

  function scoreCorrect(comboAfter, elapsedSec, golden) {
    /* Instant awards only (mirrors sql/pbr_skill_align.sql score_answer).
       Live bursts are separate: golden ×3.0/3.6s, normal ×2.2/2.2s. */
    var combo = Math.min(Math.max((Number(comboAfter) || 0) - 1, 0) * 0.3, 1.5);
    var quick = (Number(elapsedSec) || 0) <= QUICK_SEC ? QUICK_KM : 0;
    var gold = golden ? 4 : 0;
    return Math.round((1 + combo + quick + gold) * 10000) / 10000;
  }

  function cruiseRateAt(tMs, windows) {
    var w = windows || {};
    var rate = DRIFT;
    var surface;
    var contact;
    var wind;
    if (w.burstUntilMs != null && tMs < w.burstUntilMs) {
      rate *= Math.max(Number(w.burstMult) || 1, 1);
    }
    if (w.pickupUntilMs != null && tMs < w.pickupUntilMs) rate *= 1.6;
    if (w.slowUntilMs != null && tMs < w.slowUntilMs) rate *= 0.55;
    /* v7.26.0: mirror solo / sql drive windows. */
    if (w.contactUntilMs != null && tMs < w.contactUntilMs) {
      contact = Number(w.contactMult);
      if (!(contact > 0)) contact = 0.55;
      rate *= Math.min(1, Math.max(0.4, contact));
    }
    surface = Number(w.surfaceMult);
    if (!(surface > 0)) surface = 1;
    rate *= Math.min(1, Math.max(0.78, surface));
    wind = Number(w.windMult);
    if (!(wind > 0)) wind = 1;
    rate *= Math.min(1.1, Math.max(0.9, wind));
    return rate;
  }

  function accrueCruise(motionKm, motionAtMs, startsAtMs, endsAtMs, asofMs, windows) {
    var from = motionAtMs != null ? motionAtMs : startsAtMs;
    var to;
    var edges;
    var sum = Number(motionKm) || 0;
    var i;
    var prev;
    var next;
    var rate;
    if (startsAtMs == null || startsAtMs === '') return sum;
    if (from < startsAtMs) from = startsAtMs;
    to = asofMs;
    if (endsAtMs != null) to = Math.min(to, endsAtMs);
    if (!(to > from)) return Math.round(sum * 10000) / 10000;
    edges = [from, to];
    wPushEdge(edges, windows && windows.burstUntilMs, from, to);
    wPushEdge(edges, windows && windows.pickupUntilMs, from, to);
    wPushEdge(edges, windows && windows.slowUntilMs, from, to);
    wPushEdge(edges, windows && windows.contactUntilMs, from, to);
    edges.sort(function (a, b) { return a - b; });
    edges = uniqTimes(edges);
    prev = edges[0];
    for (i = 1; i < edges.length; i++) {
      next = edges[i];
      rate = cruiseRateAt(prev, windows);
      sum += rate * ((next - prev) / 1000);
      prev = next;
    }
    return Math.round(sum * 10000) / 10000;
  }

  function wPushEdge(edges, t, from, to) {
    if (t != null && t > from && t < to) edges.push(t);
  }

  function uniqTimes(arr) {
    var out = [];
    var i;
    for (i = 0; i < arr.length; i++) {
      if (!out.length || out[out.length - 1] !== arr[i]) out.push(arr[i]);
    }
    return out;
  }

  function parseIsoMs(v) {
    if (v == null || v === '') return null;
    if (typeof v === 'number' && isFinite(v)) return v;
    var t = Date.parse(v);
    return isNaN(t) ? null : t;
  }

  function raceWindMult(angle) {
    var a = Number(angle);
    if (!isFinite(a)) a = 0;
    return Math.round((1 - 0.1 * Math.cos(a)) * 10000) / 10000;
  }

  function motionWindowsFromRow(row, race) {
    row = row || {};
    race = race || {};
    return {
      burstUntilMs: parseIsoMs(row.burst_until),
      burstMult: row.burst_mult != null ? Number(row.burst_mult) : 1,
      pickupUntilMs: parseIsoMs(row.pickup_until),
      slowUntilMs: parseIsoMs(row.slow_until),
      contactUntilMs: parseIsoMs(row.contact_until),
      contactMult: row.contact_mult != null ? Number(row.contact_mult) : 1,
      surfaceMult: row.surface_mult != null ? Number(row.surface_mult) : 1,
      windMult: raceWindMult(race.wind_angle != null ? race.wind_angle : row.wind_angle)
    };
  }

  function answerWasCorrect(prev, next) {
    prev = prev || {};
    next = next || {};
    if ((Number(next.correct_n) || 0) > (Number(prev.correct_n) || 0)) return true;
    if ((Number(next.combo) || 0) > (Number(prev.combo) || 0)) return true;
    return false;
  }

  function revealedIndex(localQ, remoteOptions) {
    var text, i;
    if (!localQ || !remoteOptions || !localQ.options) return -1;
    if (!(localQ.answer >= 0) || localQ.answer >= localQ.options.length) return -1;
    text = String(localQ.options[localQ.answer]);
    for (i = 0; i < remoteOptions.length; i++) {
      if (String(remoteOptions[i]) === text) return i;
    }
    return -1;
  }

  function displayKm(scored, startsAtMs, nowMs, endsAtMs, frozen, motion) {
    var km;
    var m = motion || {};
    if (frozen != null && frozen !== '') return Number(frozen);
    if (startsAtMs == null || startsAtMs === '') km = Number(scored) || 0;
    else {
      km = (Number(scored) || 0) + accrueCruise(
        m.motionKm != null ? m.motionKm : 0,
        m.motionAtMs != null ? m.motionAtMs : startsAtMs,
        startsAtMs,
        endsAtMs,
        nowMs,
        m.windows || m
      );
      km = Math.round(km * 10000) / 10000;
    }
    if (km > GOAL) km = GOAL;
    return km;
  }

  /* Preferred client helper: same official KM as state_json / human_official_km. */
  function officialKmFromRow(row, startsAtMs, nowMs, endsAtMs, race) {
    row = row || {};
    if (row.frozen_km != null && row.frozen_km !== '') return Number(row.frozen_km);
    return displayKm(
      Number(row.scored_km) || 0,
      startsAtMs,
      nowMs,
      endsAtMs,
      null,
      {
        motionKm: Number(row.motion_km) || 0,
        motionAtMs: parseIsoMs(row.motion_at) != null ? parseIsoMs(row.motion_at) : startsAtMs,
        windows: motionWindowsFromRow(row, race)
      }
    );
  }

  function bucketOf(outcome) {
    if (outcome === 'finished') return 0;
    if (outcome === 'dnf' || outcome === 'quit') return 2;
    return 1;
  }

  function sameKey(a, b) {
    if (bucketOf(a.outcome) !== bucketOf(b.outcome)) return false;
    if (bucketOf(a.outcome) === 0) return a.finishAt === b.finishAt && a.finishSeq === b.finishSeq;
    return a.distance === b.distance && a.eventAt === b.eventAt && a.eventSeq === b.eventSeq;
  }

  function placeRunners(rows) {
    var sorted = (rows || []).slice().sort(function (a, b) {
      var ba = bucketOf(a.outcome), bb = bucketOf(b.outcome);
      if (ba !== bb) return ba - bb;
      if (ba === 0) {
        if (a.finishAt !== b.finishAt) return a.finishAt < b.finishAt ? -1 : 1;
        return (a.finishSeq || 0) - (b.finishSeq || 0);
      }
      if (a.distance !== b.distance) return b.distance - a.distance;
      if (a.eventAt !== b.eventAt) return a.eventAt < b.eventAt ? -1 : 1;
      return (a.eventSeq || 0) - (b.eventSeq || 0);
    });
    var places = [];
    var i, place, peers;
    for (i = 0; i < sorted.length; i++) {
      if (i > 0 && sameKey(sorted[i], sorted[i - 1])) place = places[i - 1];
      else place = i + 1;
      places.push(place);
    }
    return sorted.map(function (row, idx) {
      peers = 0;
      for (i = 0; i < places.length; i++) if (places[i] === places[idx]) peers++;
      return {
        id: row.id,
        place: places[idx],
        tied: peers > 1,
        champion: places[idx] === 1 && bucketOf(row.outcome) < 2,
        outcome: row.outcome
      };
    });
  }

  function botKm(pace, phase, elapsed) {
    var t = Number(elapsed);
    var speed = Number(pace);
    var ph = Number(phase);
    var omega, raw;
    if (!(t > 0) || !(speed > 0)) return 0;
    omega = 2 * Math.PI / 8;
    raw = speed * (t + (0.15 / omega) * (Math.cos(ph) - Math.cos(omega * t + ph)));
    if (raw < 0) raw = 0;
    if (raw > GOAL) raw = GOAL;
    return Math.round(raw * 10000) / 10000;
  }

  function broadcastHint(payload) {
    return {
      applyState: false,
      refresh: true,
      seq: payload && payload.seq
    };
  }

  function parseRoomCode(search) {
    var raw = String(search || '');
    var q = raw.charAt(0) === '?' ? raw.slice(1) : raw;
    var parts = q.split('&');
    var i, kv, k, v;
    for (i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      kv = parts[i].split('=');
      k = decodeURIComponent(kv[0] || '');
      if (k !== 'room') continue;
      v = decodeURIComponent(kv.slice(1).join('=') || '').trim();
      return /^\d{4}$/.test(v) ? v : '';
    }
    return '';
  }

  function inviteUrl(origin, pathname, code) {
    var c = String(code == null ? '' : code).trim();
    if (!/^\d{4}$/.test(c)) return '';
    var o = String(origin || '').replace(/\/+$/, '');
    var p = String(pathname || '/').split('?')[0].split('#')[0] || '/';
    if (p.charAt(0) !== '/') p = '/' + p;
    return o + p + '?room=' + c;
  }

  /* Pure-JS ISO/IEC 18004 QR Code (Versions 1-5, EC Level L, Byte Mode). */
  var QR_VERSIONS = [
    null,
    { size: 21, dataCW: 19, ecCW: 7 },
    { size: 25, dataCW: 34, ecCW: 10 },
    { size: 29, dataCW: 55, ecCW: 15 },
    { size: 33, dataCW: 80, ecCW: 20 },
    { size: 37, dataCW: 108, ecCW: 26 }
  ];
  var QR_EXP = new Array(512);
  var QR_LOG = new Array(256);
  (function initGF() {
    var x = 1, i;
    for (i = 0; i < 255; i++) {
      QR_EXP[i] = x;
      QR_EXP[i + 255] = x;
      QR_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    QR_LOG[0] = 0;
  })();

  function gfMul(a, b) {
    if (!a || !b) return 0;
    return QR_EXP[QR_LOG[a] + QR_LOG[b]];
  }

  function rsGenPoly(ecLen) {
    var poly = [1], i, j, next;
    for (i = 0; i < ecLen; i++) {
      next = new Array(poly.length + 1);
      for (j = 0; j < next.length; j++) next[j] = 0;
      for (j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], QR_EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsRemainder(data, ecLen) {
    var gen = rsGenPoly(ecLen);
    var res = data.slice();
    var i, j, factor;
    for (i = 0; i < ecLen; i++) res.push(0);
    for (i = 0; i < data.length; i++) {
      factor = res[i];
      if (!factor) continue;
      for (j = 0; j <= ecLen; j++) res[i + j] ^= gfMul(gen[j], factor);
    }
    return res.slice(data.length);
  }

  function utf8Bytes(str) {
    var enc = unescape(encodeURIComponent(String(str)));
    var out = new Array(enc.length);
    for (var i = 0; i < enc.length; i++) out[i] = enc.charCodeAt(i) & 0xff;
    return out;
  }

  function qrFormatBits(mask) {
    var data = (1 << 3) | (mask & 7); /* EC Level L = 01 */
    var rem = data;
    for (var i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    return ((data << 10) | rem) ^ 0x5412;
  }

  function qrMaskCond(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
      case 6: return ((r * c) % 2 + (r * c) % 3) % 2 === 0;
      default: return ((r + c) % 2 + (r * c) % 3) % 2 === 0;
    }
  }

  function qrPenalty(m) {
    var n = m.length, score = 0, r, c, run, prev, dark = 0;
    for (r = 0; r < n; r++) {
      run = 0; prev = -1;
      for (c = 0; c < n; c++) {
        if (m[r][c]) dark++;
        if (m[r][c] === prev) { run++; if (run === 5) score += 3; else if (run > 5) score++; }
        else { run = 1; prev = m[r][c]; }
        if (r < n - 1 && c < n - 1 && m[r][c] === m[r][c + 1] && m[r][c] === m[r + 1][c] && m[r][c] === m[r + 1][c + 1]) {
          score += 3;
        }
      }
    }
    for (c = 0; c < n; c++) {
      run = 0; prev = -1;
      for (r = 0; r < n; r++) {
        if (m[r][c] === prev) { run++; if (run === 5) score += 3; else if (run > 5) score++; }
        else { run = 1; prev = m[r][c]; }
      }
    }
    var pct = Math.abs(dark * 100 / (n * n) - 50);
    score += Math.floor(pct / 5) * 10;
    return score;
  }

  function qrMatrix(text) {
    if (!text) return null;
    var bytes = utf8Bytes(text);
    if (!bytes.length) return null;
    var ver = 0, spec = null, v;
    for (v = 1; v < QR_VERSIONS.length; v++) {
      if (bytes.length <= QR_VERSIONS[v].dataCW - 2) { ver = v; spec = QR_VERSIONS[v]; break; }
    }
    if (!spec) return null;

    var bits = [];
    function pushBits(val, len) {
      for (var k = len - 1; k >= 0; k--) bits.push((val >> k) & 1);
    }
    pushBits(4, 4); /* Byte mode 0100 */
    pushBits(bytes.length, 8);
    for (var bi = 0; bi < bytes.length; bi++) pushBits(bytes[bi], 8);
    var capBits = spec.dataCW * 8;
    var term = Math.min(4, capBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);
    var padIdx = 0;
    while (bits.length < capBits) {
      pushBits((padIdx & 1) ? 0x11 : 0xec, 8);
      padIdx++;
    }
    var dataCW = [];
    for (var ci = 0; ci < spec.dataCW; ci++) {
      var b = 0;
      for (var bk = 0; bk < 8; bk++) b = (b << 1) | bits[ci * 8 + bk];
      dataCW.push(b);
    }
    var ecCW = rsRemainder(dataCW, spec.ecCW);
    var allCW = dataCW.concat(ecCW);
    var allBits = [];
    for (ci = 0; ci < allCW.length; ci++) {
      for (bk = 7; bk >= 0; bk--) allBits.push((allCW[ci] >> bk) & 1);
    }

    var size = spec.size;
    var base = [], isFunc = [];
    var r, c;
    for (r = 0; r < size; r++) {
      base.push(new Array(size));
      isFunc.push(new Array(size));
      for (c = 0; c < size; c++) { base[r][c] = 0; isFunc[r][c] = false; }
    }
    function setFn(rr, cc, val) {
      if (rr < 0 || cc < 0 || rr >= size || cc >= size) return;
      base[rr][cc] = val ? 1 : 0;
      isFunc[rr][cc] = true;
    }
    function drawFinder(r0, c0) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var rr = r0 + dr, cc = c0 + dc;
          if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
          var d = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          setFn(rr, cc, d !== 2 && d !== 4);
        }
      }
    }
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    if (ver >= 2) {
      var ac = size - 7;
      for (var ar = -2; ar <= 2; ar++) {
        for (var acc = -2; acc <= 2; acc++) {
          setFn(ac + ar, ac + acc, Math.max(Math.abs(ar), Math.abs(acc)) !== 1);
        }
      }
    }
    for (var t = 8; t <= size - 9; t++) {
      setFn(6, t, t % 2 === 0);
      setFn(t, 6, t % 2 === 0);
    }
    setFn(4 * ver + 9, 8, 1);

    for (var fi = 0; fi <= 8; fi++) {
      if (!isFunc[8][fi]) isFunc[8][fi] = true;
      if (!isFunc[fi][8]) isFunc[fi][8] = true;
    }
    for (fi = size - 8; fi < size; fi++) {
      isFunc[8][fi] = true;
      if (fi >= size - 7) isFunc[fi][8] = true;
    }

    var bitIdx = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (var j = 0; j < 2; j++) {
          var cc = right - j;
          var upward = ((right + 1) & 2) === 0;
          var rr = upward ? (size - 1 - vert) : vert;
          if (!isFunc[rr][cc] && bitIdx < allBits.length) {
            base[rr][cc] = allBits[bitIdx++];
          }
        }
      }
    }

    var bestMat = null, bestScore = 1e9, mask;
    for (mask = 0; mask < 8; mask++) {
      var m = new Array(size);
      for (r = 0; r < size; r++) {
        m[r] = base[r].slice();
        for (c = 0; c < size; c++) {
          if (!isFunc[r][c] && qrMaskCond(mask, r, c)) m[r][c] ^= 1;
        }
      }
      var fbits = qrFormatBits(mask);
      for (var i = 0; i < 15; i++) {
        var bit = (fbits >> i) & 1;
        if (i < 6) m[i][8] = bit;
        else if (i < 8) m[i + 1][8] = bit;
        else if (i === 8) m[8][7] = bit;
        else m[8][14 - i] = bit;
        if (i < 8) m[8][size - 1 - i] = bit;
        else m[size - 15 + i][8] = bit;
      }
      var pen = qrPenalty(m);
      if (pen < bestScore) { bestScore = pen; bestMat = m; }
    }
    return { version: ver, size: size, modules: bestMat };
  }

  function qrSvg(text, opts) {
    var qr = qrMatrix(text);
    if (!qr) return '';
    var o = opts || {};
    var quiet = o.quiet != null ? o.quiet : 4;
    var px = o.size || 240;
    var total = qr.size + quiet * 2;
    var label = String(o.label || 'QR Code').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    var d = [];
    for (var r = 0; r < qr.size; r++) {
      for (var c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          d.push('M' + (c + quiet) + ' ' + (r + quiet) + 'h1v1h-1z');
        }
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" width="' + px + '" height="' + px + '" shape-rendering="crispEdges" role="img" aria-label="' + label + '">' +
      '<rect width="100%" height="100%" fill="#ffffff"/>' +
      '<path fill="#111111" d="' + d.join('') + '"/>' +
      '</svg>';
  }

  return {
    ROUTE_IDS: ROUTE_IDS,
    DRIFT: DRIFT,
    GOAL: GOAL,
    RACE_SECONDS: RACE_SECONDS,
    QUICK_SEC: QUICK_SEC,
    QUICK_KM: QUICK_KM,
    raceWindMult: raceWindMult,
    qidFallback: qidFallback,
    collectRouteBank: collectRouteBank,
    questionsAgree: questionsAgree,
    initials: initials,
    safeAvatar: safeAvatar,
    portraitFile: portraitFile,
    startRefreshDelay: startRefreshDelay,
    scoreCorrect: scoreCorrect,
    answerWasCorrect: answerWasCorrect,
    revealedIndex: revealedIndex,
    displayKm: displayKm,
    cruiseRateAt: cruiseRateAt,
    accrueCruise: accrueCruise,
    officialKmFromRow: officialKmFromRow,
    motionWindowsFromRow: motionWindowsFromRow,
    parseIsoMs: parseIsoMs,
    botKm: botKm,
    placeRunners: placeRunners,
    broadcastHint: broadcastHint,
    parseRoomCode: parseRoomCode,
    inviteUrl: inviteUrl,
    qrMatrix: qrMatrix,
    qrSvg: qrSvg
  };
});
