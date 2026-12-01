// Race course constants. Distances are in meters along the road parameter.

export const ROAD_HALF = 34;
export const SHOULDER_HALF = 56;
export const PLAY_HALF = 32;
export const POST_LAT = 44;

export const STAGES = [
  { name: "第一段・沙海晨光", length: 824 },
  { name: "第二段・沙海正午", length: 954 },
  { name: "第三段・沙海午後", length: 1082 },
];

export function stageTable() {
  let cursor = 0;
  return STAGES.map((stage) => {
    const start = cursor;
    cursor += stage.length;
    return { name: stage.name, length: stage.length, start, end: cursor };
  });
}

export const TOTAL_LENGTH = STAGES.reduce((sum, stage) => sum + stage.length, 0);

/* v7.22.0: the playable corridor narrows by stage, so steering choices
   matter more as the race goes on. The visible road stays ±ROAD_HALF. */
/* Playable corridor stays close to the visible road (±ROAD_HALF 34) so the
   mid-road hard clamp does not feel like an invisible wall. Soft sand still
   slows outside GRIP. */
export const STAGE_PLAY_HALF = [32, 30, 28];
const STAGE_ENDS = (() => {
  let cursor = 0;
  return STAGES.map((stage) => (cursor += stage.length));
})();
const PLAY_BLEND = 70;
export function playHalfAt(s) {
  const idx = s < STAGE_ENDS[0] ? 0 : s < STAGE_ENDS[1] ? 1 : 2;
  const prevEnd = idx === 0 ? 0 : STAGE_ENDS[idx - 1];
  const from = STAGE_PLAY_HALF[Math.max(0, idx - 1)];
  const to = STAGE_PLAY_HALF[idx];
  const k = Math.max(0, Math.min(1, (s - (prevEnd - PLAY_BLEND)) / PLAY_BLEND));
  return from + (to - from) * k;
}

function hash01(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Decorative markers. Laterals are track-right meters; the road itself is ±ROAD_HALF.
// Stage 1 stays open, stage 2 pulls taller rock toward the verge, stage 3 stretches silhouettes.
export function scenerySpecs() {
  const stages = stageTable();
  const end1 = stages[0].end;
  const end2 = stages[1].end;
  function stageAt(s) {
    if (s < end1) return 0;
    if (s < end2) return 1;
    return 2;
  }

  const mesas = [];
  for (let i = 0; i < 30; i++) {
    const s = 28 + (i * (TOTAL_LENGTH - 44)) / 30;
    if (s > TOTAL_LENGTH - 8) break;
    const stage = stageAt(s);
    const side = i % 2 === 0 ? -1 : 1;
    let lat = 64;
    let h = 5;
    let w = 16;
    let d = 12;
    if (stage === 0) {
      lat = 62 + (i % 5) * 8;
      h = 6.5 + (i % 3) * 2.2;
      w = 16 + (i % 4) * 3;
      d = 12;
    } else if (stage === 1) {
      lat = 58 + (i % 4) * 4;
      h = 16 + (i % 5) * 3.6;
      w = 12 + (i % 3) * 3;
      d = 10 + (i % 3) * 2;
    } else {
      lat = 60 + (i % 5) * 5;
      h = 11 + (i % 4) * 3.2;
      w = 22 + (i % 4) * 5;
      d = 13;
    }
    const hue = stage;
    mesas.push({ s, lat: side * lat, w, h, d, hue, lift: 0, far: false });
    mesas.push({
      s,
      lat: side * lat,
      w: w * 0.62,
      h: Math.max(1.4, h * 0.22),
      d: d * 0.62,
      hue,
      lift: h * 0.86,
      far: false,
    });
  }

  for (let i = 0; i < 18; i++) {
    const s = 16 + (i * (TOTAL_LENGTH - 24)) / 18;
    const stage = stageAt(s);
    const side = i % 2 === 0 ? 1 : -1;
    const lat = stage === 0 ? 150 + (i % 4) * 16 : stage === 1 ? 120 + (i % 3) * 12 : 110 + (i % 4) * 14;
    const h = stage === 0 ? 11 + (i % 3) * 4 : stage === 1 ? 34 + (i % 4) * 7 : 28 + (i % 4) * 7;
    const w = stage === 2 ? 42 + (i % 3) * 12 : 28 + (i % 3) * 6;
    mesas.push({
      s,
      lat: side * lat,
      w,
      h,
      d: 18,
      hue: stage,
      lift: 0,
      far: true,
    });
  }

  const cacti = [];
  for (let i = 0; i < 18; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    cacti.push({
      s: 36 + (i * (TOTAL_LENGTH - 50)) / 18,
      lat: side * (46 + (i % 5) * 6),
      scale: 0.9 + (i % 3) * 0.34,
    });
  }

  const mounds = [];
  for (let i = 0; i < 14; i++) {
    const s = 36 + (i * (TOTAL_LENGTH - 44)) / 14;
    const side = i % 2 === 0 ? 1 : -1;
    mounds.push({
      s,
      lat: side * (48 + (i % 4) * 8),
      r: 3.6 + (i % 3) * 1.7,
      hue: stageAt(s),
    });
  }

  const tufts = [];
  for (let s = 8; s <= TOTAL_LENGTH; s += 8) {
    const stage = stageAt(s);
    const copies = stage === 0 ? 2 : 1;
    for (let k = 0; k < copies; k++) {
      const side = (Math.floor(s / 8) + k) % 2 === 0 ? -1 : 1;
      const spread = stage === 0 ? 28 : 22;
      const n = hash01(s * 0.17 + k * 19.2);
      tufts.push({
        s: s + hash01(s + k * 3) * 5,
        lat: side * (44 + n * spread),
        scale: 0.65 + hash01(s * 1.3 + k) * 0.95,
        dry: hash01(s * 2.2 + k) > (stage === 0 ? 0.62 : 0.4),
      });
    }
  }

  const rocks = [];
  for (let s = 18; s <= TOTAL_LENGTH; s += 13) {
    const stage = stageAt(s);
    const n = hash01(s * 0.31);
    if (stage === 0 && n > 0.5) continue;
    if (stage === 2 && n > 0.72) continue;
    const side = hash01(s * 0.2) > 0.5 ? 1 : -1;
    rocks.push({
      s,
      lat: side * (40 + hash01(s * 0.77) * (stage === 1 ? 10 : 14)),
      scale: 0.32 + hash01(s * 1.13) * (stage === 1 ? 0.95 : 0.5),
      hue: stage,
    });
  }

  const trees = [];
  for (let s = 30; s <= TOTAL_LENGTH; s += 30) {
    const stage = stageAt(s);
    if (stage === 1 && hash01(s * 0.41) > 0.4) continue;
    const side = hash01(s * 0.13) > 0.5 ? 1 : -1;
    trees.push({
      s,
      lat: side * (46 + hash01(s * 0.91) * 28),
      scale: (stage === 2 ? 1.4 : 0.85) + hash01(s * 1.4) * 0.5,
      dusk: stage === 2,
      yaw: hash01(s * 2.6) * Math.PI,
    });
  }

  /* v7.0.6: road obstacles. They sit in the gaps between AI lanes (and a
     centre slalom corridor), so the pack never runs straight through them. */
  /* Boost pads align with server pba_pbr.boost_pad_s (sql/pbr_skill_align.sql):
     s starts 90, step 200 + hash01(s*0.61)*40 while s < TOTAL_LENGTH-40.
     Indices and track-s must match server claim_pickup proximity checks. */
  const boosts = [];
  (function buildBoostPads() {
    let s = 90;
    let i = 0;
    while (s < TOTAL_LENGTH - 40) {
      const group = Math.floor(i / 2);
      const amp = 9 + hash01(group * 2.7) * 5;
      const sign = group % 2 === 0 ? 1 : -1;
      const inPair = i % 2;
      boosts.push({
        s: s,
        lat: sign * amp * Math.sin((Math.PI * (inPair + 0.5)) / 2),
        hit: false,
        index: 0,
        group,
      });
      s += 200 + hash01(s * 0.61) * 40;
      i++;
      if (i > 64) break;
    }
  })();

  /* v7.2.0: wind flags along both shoulders, so the wind is visible in-world. */
  const flags = [];
  for (let s = 40; s < TOTAL_LENGTH - 20; s += 90) {
    flags.push({ s, lat: POST_LAT }, { s, lat: -POST_LAT });
  }

  const roadProps = [];
  const propKinds = ["saguaro", "crate", "tumble", "driftwood"];
  const safeLat = [0, 6, 12, 18, 24, 29];
  let propIndex = 0;
  function addProp(s, seed) {
    const corridor = safeLat[Math.floor(hash01(s * 0.73 + seed) * safeLat.length)];
    const jitter = (hash01(s * 1.17 + seed) - 0.5) * (corridor === 0 ? 5 : 2.0);
    const side = hash01(s * 2.31 + seed) > 0.5 ? 1 : -1;
    const kind = propKinds[propIndex % propKinds.length];
    roadProps.push({
      s,
      lat: corridor === 0 ? jitter : side * (corridor + jitter),
      kind,
      scale: 0.86 + hash01(s * 3.1 + seed) * 0.3,
      yaw: hash01(s * 4.7 + seed) * Math.PI * 2,
      r: kind === "saguaro" ? 1 : 0.9,
      index: 0,
      hit: false,
    });
    propIndex++;
  }
  /* v7.25.2: denser still (~7–12 m) after playtest asked for more obstacles. */
  for (let s = 32; s < TOTAL_LENGTH - 22; s += 7 + hash01(s * 1.31) * 5) {
    addProp(s, 0);
    if (hash01(s * 5.17) > 0.28) addProp(s + 3.5 + hash01(s * 2.9) * 2.5, 11);
    if (hash01(s * 7.3) > 0.55) addProp(s + 6 + hash01(s * 1.9) * 2, 23);
  }

  return { mesas, cacti, mounds, tufts, rocks, trees, roadProps, flags, boosts };
}
