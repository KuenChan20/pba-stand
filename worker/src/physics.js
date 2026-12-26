export const GOAL = 130;
export const RACE_SECONDS = 180;
export const DRIFT = 0.56;
export const QUICK_SEC = 4;
export const QUICK_KM = 0.5;
export const TRACK_TOTAL_LENGTH = 2860;

export function raceWindMult(angle) {
  const a = Number.isFinite(Number(angle)) ? Number(angle) : 0;
  return Math.round((1 - 0.1 * Math.cos(a)) * 10000) / 10000;
}

export function surfaceFromLat(lat) {
  const v = Math.abs(Number(lat) || 0);
  if (v <= 12) return 1;
  if (v <= 19) return Math.round((1 - ((v - 12) / 7) * 0.09) * 10000) / 10000;
  return 0.78;
}

export function scoreAnswer(comboAfter, elapsedSec, golden) {
  const combo = Math.min(Math.max((Number(comboAfter) || 0) - 1, 0) * 0.3, 1.5);
  const quick = (Number(elapsedSec) || 0) <= QUICK_SEC ? QUICK_KM : 0;
  const gold = golden ? 4 : 0;
  return Math.round((1 + combo + quick + gold) * 10000) / 10000;
}

export function cruiseRateAt(tMs, row, windMult) {
  let rate = DRIFT;
  if (row.burst_until != null && tMs < row.burst_until) {
    rate *= Math.max(Number(row.burst_mult) || 1, 1);
  }
  if (row.pickup_until != null && tMs < row.pickup_until) rate *= 1.6;
  if (row.slow_until != null && tMs < row.slow_until) rate *= 0.55;
  if (row.contact_until != null && tMs < row.contact_until) {
    const c = Number(row.contact_mult) || 0.55;
    rate *= Math.min(1, Math.max(0.4, c));
  }
  const surf = Number(row.surface_mult) || 1;
  rate *= Math.min(1, Math.max(0.78, surf));
  const w = Number(windMult) || 1;
  rate *= Math.min(1.1, Math.max(0.9, w));
  return rate;
}

export function accrueCruise(row, startsMs, endsMs, asOfMs, windMult) {
  let sum = Number(row.motion_km) || 0;
  if (startsMs == null) return Math.round(sum * 10000) / 10000;
  let from = row.motion_at != null ? row.motion_at : startsMs;
  if (from < startsMs) from = startsMs;
  let to = asOfMs;
  if (endsMs != null && to > endsMs) to = endsMs;
  if (!(to > from)) return Math.round(sum * 10000) / 10000;
  const edges = [from, to];
  for (const t of [row.burst_until, row.pickup_until, row.slow_until, row.contact_until]) {
    if (t != null && t > from && t < to && !edges.includes(t)) edges.push(t);
  }
  edges.sort((a, b) => a - b);
  for (let i = 1; i < edges.length; i++) {
    sum += cruiseRateAt(edges[i - 1], row, windMult) * ((edges[i] - edges[i - 1]) / 1000);
  }
  return Math.round(sum * 10000) / 10000;
}

export function humanOfficialKm(row, race, nowMs) {
  if (row.status && row.status !== 'racing' && row.frozen_km != null) {
    return Number(row.frozen_km);
  }
  const windMult = raceWindMult(race.wind_angle);
  const km = (Number(row.scored_km) || 0) + accrueCruise(row, race.starts_ms, race.ends_ms, nowMs, windMult);
  return Math.min(GOAL, Math.round(km * 10000) / 10000);
}

const BOT_CATALOG = [
  ['1', '1A', '攝氏'], ['1', '1B', '焦耳'], ['1', '1C', '波義耳'], ['1', '1D', '波茲曼'],
  ['2', '2A', '伽利略'], ['2', '2B', '牛頓 2B'], ['2', '2C', '笛卡兒'], ['2', '2D', '牛頓 2D'],
  ['3', '3A', '斯涅耳'], ['3', '3B', '惠更斯'], ['3', '3C', '湯瑪士楊'],
  ['4', '4A', '庫倫'], ['4', '4B', '歐姆'], ['4', '4C', '安培'], ['4', '4D', '法拉第'],
  ['5', '5A', '居禮'], ['5', '5B', '貝克勒爾'], ['5', '5C', '愛因斯坦'],
  ['E2', 'E2A', '愛因斯坦'], ['E2', 'E2B', '波耳'], ['E2', 'E2C', '德布羅意'],
  ['E1', 'E1A', '開普勒'], ['E1', 'E1B', '斯蒂芬'], ['E1', 'E1C', '多普勒'],
  ['E3', 'E3A', '朗伯'], ['E3', 'E3B', '傅立葉'], ['E3', 'E3C', '貝茲'],
  ['E4', 'E4A', '赫爾姆霍茲'], ['E4', 'E4B', '貝爾'], ['E4', 'E4C', '倫琴'],
];

export function pickBots(routeId, count) {
  const n = Math.min(Math.max(0, Number(count) || 0), 5);
  if (n <= 0) return [];
  const ordered = BOT_CATALOG.map((row, idx) => ({ row, idx })).sort((a, b) => {
    const am = a.row[0] === routeId ? 0 : 1;
    const bm = b.row[0] === routeId ? 0 : 1;
    return am !== bm ? am - bm : a.idx - b.idx;
  });
  const out = [];
  for (let i = 0; i < n && i < ordered.length; i++) {
    const botNo = i + 1;
    const pace = Math.round(((0.18 - i * 0.03 + (0.82 * 3) / 7.5) * 13 / 9) * 10000) / 10000;
    out.push({
      bot_no: botNo,
      bot_id: crypto.randomUUID(),
      scientist_id: ordered[i].row[1],
      display_name: `${ordered[i].row[2]} · 電腦`,
      pace,
      phase: Math.round(((botNo * 1.37) % (Math.PI * 2)) * 10000) / 10000,
    });
  }
  return out;
}

export function botKm(pace, phase, elapsedSec) {
  if (!(elapsedSec > 0) || !(pace > 0)) return 0;
  const omega = (2 * Math.PI) / 8;
  const raw = pace * (elapsedSec + (0.15 / omega) * (Math.cos(phase) - Math.cos(omega * elapsedSec + phase)));
  return Math.min(GOAL, Math.max(0, Math.round(raw * 10000) / 10000));
}

export function botOfficialKm(bot, race, nowMs) {
  if (bot.status && bot.status !== 'racing' && bot.frozen_km != null) return Number(bot.frozen_km);
  if (race.starts_ms == null) return 0;
  const asOf = Math.min(nowMs, race.ends_ms || nowMs);
  if (bot.motion_at == null && (bot.slow_until == null || bot.slow_until <= asOf)) {
    return botKm(bot.pace, bot.phase, Math.max(0, (asOf - race.starts_ms) / 1000));
  }
  let sum = Number(bot.motion_km) || 0;
  let from = Math.max(race.starts_ms, bot.motion_at != null ? bot.motion_at : race.starts_ms);
  if (!(asOf > from)) return Math.min(GOAL, Math.round(sum * 10000) / 10000);
  const edges = [from, asOf];
  if (bot.slow_until != null && bot.slow_until > from && bot.slow_until < asOf) edges.push(bot.slow_until);
  edges.sort((a, b) => a - b);
  const omega = (2 * Math.PI) / 8;
  for (let i = 1; i < edges.length; i++) {
    const t0 = (edges[i - 1] - race.starts_ms) / 1000;
    const t1 = (edges[i] - race.starts_ms) / 1000;
    const baseDelta = bot.pace * ((t1 - t0) + (0.15 / omega) * (Math.cos(omega * t0 + bot.phase) - Math.cos(omega * t1 + bot.phase)));
    const mult = (bot.slow_until != null && edges[i - 1] < bot.slow_until) ? 0.55 : 1;
    sum += baseDelta * mult;
  }
  return Math.min(GOAL, Math.round(sum * 10000) / 10000);
}

function hash01(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function boostPadS(index) {
  if (index == null || index < 0) return null;
  let s = 90;
  let i = 0;
  while (s < TRACK_TOTAL_LENGTH - 40) {
    if (i === index) return Math.round(s * 10000) / 10000;
    s = s + 200 + hash01(s * 0.61) * 40;
    i += 1;
    if (i > 64) break;
  }
  return null;
}

export function canonBank(questions) {
  if (!Array.isArray(questions) || !questions.length) return [];
  const out = [];
  for (const q of questions) {
    if (!q) continue;
    const prompt = String(q.prompt || '').trim();
    const opts = Array.isArray(q.options) ? q.options.map((o) => String(o || '').trim()) : [];
    const answer = Number(q.answer);
    const qid = String(q.qid || '').trim();
    if (!qid || !prompt || opts.length !== 4 || opts.some((o) => !o)) continue;
    if (!Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    out.push({ qid, prompt, options: opts, answer });
  }
  return out;
}

export function shuffleDeck(bank) {
  const items = bank.slice();
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  const publicDeck = [];
  const answerMap = {};
  for (let ord = 0; ord < items.length; ord++) {
    const q = items[ord];
    const perm = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    const opts = perm.map((idx) => q.options[idx]);
    const newAns = perm.indexOf(q.answer);
    publicDeck.push({ ord, qid: q.qid, prompt: q.prompt, options: opts });
    answerMap[ord] = newAns;
  }
  return { publicDeck, answerMap };
}

export function shuffleDeckIndices(bank) {
  const n = bank.length;
  const order = new Array(n);
  for (let i = 0; i < n; i++) order[i] = i;
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const perms = new Array(n);
  const answerMap = {};
  for (let ord = 0; ord < n; ord++) {
    const perm = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    perms[ord] = perm;
    answerMap[ord] = perm.indexOf(bank[order[ord]].answer);
  }
  return { order, perms, answerMap };
}

export function buildPublicDeck(bank, meta) {
  if (!Array.isArray(bank) || !bank.length) return [];
  if (!meta) return [];
  if (Array.isArray(meta)) return meta; // legacy deck compatibility
  const { order, perms } = meta;
  if (!Array.isArray(order) || !Array.isArray(perms)) return [];
  const out = new Array(order.length);
  for (let ord = 0; ord < order.length; ord++) {
    const q = bank[order[ord]];
    if (!q) continue;
    const perm = perms[ord] || [0, 1, 2, 3];
    out[ord] = { ord, qid: q.qid, prompt: q.prompt, options: perm.map((idx) => q.options[idx]) };
  }
  return out;
}

function bucketOf(outcome) {
  if (outcome === 'finished') return 0;
  if (outcome === 'dnf' || outcome === 'quit') return 2;
  return 1;
}

export function rankRace(runners, bots, race, nowMs) {
  const rows = [];
  for (const r of runners) {
    const dist = humanOfficialKm(r, race, nowMs);
    const outcome = r.status === 'racing' ? 'time' : (r.status || 'time');
    rows.push({ kind: 'human', ref: r, distance: dist, outcome, finishAt: r.finish_at || 0, finishSeq: r.finish_seq || 0, eventAt: r.event_at || 0, eventSeq: r.event_seq || 0 });
  }
  for (const b of bots) {
    const dist = botOfficialKm(b, race, nowMs);
    const outcome = b.status === 'racing' ? 'time' : (b.status || 'time');
    rows.push({ kind: 'bot', ref: b, distance: dist, outcome, finishAt: b.finish_at || 0, finishSeq: b.finish_seq || 0, eventAt: 0, eventSeq: b.bot_no || 0 });
  }
  rows.sort((a, b) => {
    const ba = bucketOf(a.outcome), bb = bucketOf(b.outcome);
    if (ba !== bb) return ba - bb;
    if (ba === 0) return a.finishAt !== b.finishAt ? a.finishAt - b.finishAt : a.finishSeq - b.finishSeq;
    if (a.distance !== b.distance) return b.distance - a.distance;
    return a.eventAt !== b.eventAt ? a.eventAt - b.eventAt : a.eventSeq - b.eventSeq;
  });
  const places = rows.map((row, idx) => {
    if (idx > 0) {
      const p = rows[idx - 1];
      if (bucketOf(row.outcome) === bucketOf(p.outcome) &&
          (bucketOf(row.outcome) === 0 ? (row.finishAt === p.finishAt && row.finishSeq === p.finishSeq)
            : (row.distance === p.distance && row.eventAt === p.eventAt && row.eventSeq === p.eventSeq))) {
        return idx; // placeholder adjusted below
      }
    }
    return idx + 1;
  });
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i], p = rows[i - 1];
    if (bucketOf(row.outcome) === bucketOf(p.outcome) &&
        (bucketOf(row.outcome) === 0 ? (row.finishAt === p.finishAt && row.finishSeq === p.finishSeq)
          : (row.distance === p.distance && row.eventAt === p.eventAt && row.eventSeq === p.eventSeq))) {
      places[i] = places[i - 1];
    }
  }
  for (let i = 0; i < rows.length; i++) {
    const peers = places.filter((x) => x === places[i]).length;
    rows[i].ref.status = rows[i].outcome;
    rows[i].ref.frozen_km = rows[i].distance;
    rows[i].ref.place = places[i];
    rows[i].ref.tied = peers > 1;
    rows[i].ref.champion = places[i] === 1 && bucketOf(rows[i].outcome) < 2;
  }
}
