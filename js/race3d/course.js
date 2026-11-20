// Race course constants. Distances are in meters along the road parameter.

export const ROAD_HALF = 48;
export const SHOULDER_HALF = 62;
export const PLAY_HALF = 46;
export const POST_LAT = 60;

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
      lat = 64 + (i % 5) * 6;
      h = 4.2 + (i % 3) * 1.6;
      w = 16 + (i % 4) * 3;
      d = 12;
    } else if (stage === 1) {
      lat = 36 + (i % 4) * 2.2;
      h = 16 + (i % 5) * 3.6;
      w = 12 + (i % 3) * 3;
      d = 10 + (i % 3) * 2;
    } else {
      lat = 44 + (i % 5) * 4;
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
    const lat = stage === 0 ? 150 + (i % 4) * 14 : stage === 1 ? 112 + (i % 3) * 10 : 98 + (i % 4) * 12;
    const h = stage === 0 ? 7 + (i % 3) * 3 : stage === 1 ? 28 + (i % 4) * 6 : 22 + (i % 4) * 6;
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
      lat: side * (58 + (i % 5) * 4.5),
      scale: 0.9 + (i % 3) * 0.34,
    });
  }

  const mounds = [];
  for (let i = 0; i < 14; i++) {
    const s = 36 + (i * (TOTAL_LENGTH - 44)) / 14;
    const side = i % 2 === 0 ? 1 : -1;
    mounds.push({
      s,
      lat: side * (64 + (i % 4) * 7),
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
      const spread = stage === 0 ? 34 : 26;
      const n = hash01(s * 0.17 + k * 19.2);
      tufts.push({
        s: s + hash01(s + k * 3) * 5,
        lat: side * (56 + n * spread),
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
      lat: side * (18.8 + hash01(s * 0.77) * (stage === 1 ? 12 : 18)),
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
      lat: side * (26 + hash01(s * 0.91) * 26),
      scale: (stage === 2 ? 1.4 : 0.85) + hash01(s * 1.4) * 0.5,
      dusk: stage === 2,
      yaw: hash01(s * 2.6) * Math.PI,
    });
  }

  /* v7.0.6: road obstacles. They sit in the gaps between AI lanes (and a
     centre slalom corridor), so the pack never runs straight through them. */
  /* v7.5.0: collectible gold horseshoes -> short speed boost. */
  const boosts = [];
  for (let s = 90; s < TOTAL_LENGTH - 40; s += 200 + hash01(s * 0.61) * 40) {
    boosts.push({ s, lat: (hash01(s * 1.7) - 0.5) * 30, hit: false, index: 0 });
  }

  /* v7.2.0: wind flags along both shoulders, so the wind is visible in-world. */
  const flags = [];
  for (let s = 40; s < TOTAL_LENGTH - 20; s += 90) {
    flags.push({ s, lat: POST_LAT }, { s, lat: -POST_LAT });
  }

  const roadProps = [];
  const propKinds = ["saguaro", "crate", "tumble", "driftwood"];
  const safeLat = [0, 9.6, 17.6, 25.6, 33.6, 41.4];
  let propIndex = 0;
  for (let s = 52; s < TOTAL_LENGTH - 22; s += 36 + hash01(s * 1.31) * 9) {
    const corridor = safeLat[Math.floor(hash01(s * 0.73) * safeLat.length)];
    const jitter = (hash01(s * 1.17) - 0.5) * (corridor === 0 ? 6 : 2.4);
    const side = hash01(s * 2.31) > 0.5 ? 1 : -1;
    const kind = propKinds[propIndex % propKinds.length];
    roadProps.push({
      s,
      lat: corridor === 0 ? jitter : side * (corridor + jitter),
      kind,
      scale: 0.86 + hash01(s * 3.1) * 0.3,
      yaw: hash01(s * 4.7) * Math.PI * 2,
      r: kind === "saguaro" ? 1 : 0.9,
      index: 0,
      hit: false,
    });
    propIndex++;
  }

  return { mesas, cacti, mounds, tufts, rocks, trees, roadProps, flags, boosts };
}
