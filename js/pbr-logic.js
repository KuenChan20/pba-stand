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

  function collectRouteBank(route, scientists, questionBank) {
    var pool = [];
    var seen = {};
    var sids = (route && route.sids) || [];
    var topicSet = {};
    var topicCount = 0;
    var topics = (route && route.topics) || [];
    var ti;
    for (ti = 0; ti < topics.length; ti++) {
      if (topics[ti]) { topicSet[String(topics[ti])] = 1; topicCount++; }
    }
    var si, sid, s, cloud, src, qi, x, prompt, opts, qid, base, answer;
    for (si = 0; si < sids.length; si++) {
      sid = sids[si];
      s = null;
      for (var i = 0; i < (scientists || []).length; i++) {
        if (scientists[i].id === sid) { s = scientists[i]; break; }
      }
      cloud = (questionBank && questionBank[sid]) || [];
      src = cloud.length ? cloud : (s && s.questions) || [];
      if (topicCount) {
        var tagged = [];
        for (qi = 0; qi < src.length; qi++) {
          if (src[qi] && src[qi].topic) tagged.push(src[qi]);
        }
        if (tagged.length) {
          var filtered = [];
          for (qi = 0; qi < src.length; qi++) {
            if (src[qi] && topicSet[String(src[qi].topic)]) filtered.push(src[qi]);
          }
          if (filtered.length) src = filtered;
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
    broadcastHint: broadcastHint
  };
});
