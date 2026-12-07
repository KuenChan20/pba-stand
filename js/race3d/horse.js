// Low-poly horse. The group's local -Z is the nose, matching frame.js.
// Riders differ by original western wardrobe (coat, poncho, scarf, hat), not by a copied likeness.
// 回旋爆發 is gold wind-ribbons and dust. There is no sphere and no metal projectile.

import { pbrMat } from "./shade.js?v=27";

const PALETTES = [
  { coat: 0x8d4e32, dark: 0x4a2c1c, mane: 0xf0e4d2, cloth: 0xc44822, hat: 0xf4efe4, skin: 0xc48a62 },
  { coat: 0x4a342c, dark: 0x2a1c16, mane: 0x1a1412, cloth: 0x2f5874, hat: 0x241e1a, skin: 0xb88868 },
  { coat: 0x6e5538, dark: 0x3e2e1c, mane: 0x2a241c, cloth: 0x6a7040, hat: 0x3a3328, skin: 0xc49a74 },
  { coat: 0x2c2422, dark: 0x161110, mane: 0x120e0c, cloth: 0xc4923e, hat: 0x3a2e24, skin: 0xa87256 },
  { coat: 0xc2a36a, dark: 0x7a6240, mane: 0xf6f1e6, cloth: 0x2f5e58, hat: 0x3e342c, skin: 0xd0a484 },
  { coat: 0x8a5a3c, dark: 0x5c3a24, mane: 0x3a2a22, cloth: 0x7a3030, hat: 0x2a2420, skin: 0xb07a58 },
  { coat: 0xd5cfc4, dark: 0x8e8880, mane: 0x5c564e, cloth: 0x4a3d72, hat: 0x2e2a28, skin: 0xc89878 },
  { coat: 0x5c4030, dark: 0x3a261c, mane: 0x241c18, cloth: 0xa45a68, hat: 0x342c26, skin: 0xa06a48 },
  { coat: 0x7a5a44, dark: 0x3e2a1e, mane: 0xd8c8a8, cloth: 0x3f6b5a, hat: 0x2a2620, skin: 0xb8815e },
  { coat: 0xb08050, dark: 0x6a4a2c, mane: 0x2a2420, cloth: 0x8a3a3a, hat: 0x3a3028, skin: 0xc79a72 },
  { coat: 0x3a2e2a, dark: 0x1c1512, mane: 0x14100e, cloth: 0x4a5a7a, hat: 0x22201e, skin: 0xa87354 },
];

const LOOKS = [
  { style: "duster", hat: "wide", scarf: "long", brim: 0.36, crownR: 0.145, crownH: 0.2, crownTaper: 0.92, scarfColor: 0xf4efe4 },
  { style: "short", hat: "pipe", scarf: "knot", brim: 0.18, crownR: 0.1, crownH: 0.36, crownTaper: 0.98, scarfColor: 0xe6d8c4 },
  { style: "poncho", hat: "round", scarf: "none", brim: 0.33, crownR: 0.19, crownH: 0.07, crownTaper: 1, scarfColor: 0 },
  { style: "vest", hat: "cattle", scarf: "band", brim: 0.32, crownR: 0.15, crownH: 0.17, crownTaper: 0.78, scarfColor: 0xd9c7a4 },
  { style: "coat", hat: "tall", scarf: "none", brim: 0.24, crownR: 0.12, crownH: 0.3, crownTaper: 1.18, scarfColor: 0 },
  { style: "cape", hat: "slouch", scarf: "none", brim: 0.31, crownR: 0.16, crownH: 0.12, crownTaper: 1.05, scarfColor: 0 },
  { style: "bolero", hat: "pinch", scarf: "wrap", brim: 0.27, crownR: 0.12, crownH: 0.22, crownTaper: 0.7, scarfColor: 0xf0e6d4 },
  { style: "halfponcho", hat: "upturn", scarf: "none", brim: 0.29, crownR: 0.14, crownH: 0.16, crownTaper: 1, scarfColor: 0 },
  { style: "short", hat: "cattle", scarf: "band", brim: 0.3, crownR: 0.13, crownH: 0.26, crownTaper: 0.95, scarfColor: 0xd8c8a8 },
  { style: "cape", hat: "wide", scarf: "none", brim: 0.35, crownR: 0.15, crownH: 0.18, crownTaper: 1.02, scarfColor: 0 },
  { style: "vest", hat: "slouch", scarf: "knot", brim: 0.28, crownR: 0.14, crownH: 0.15, crownTaper: 1, scarfColor: 0xb85a4a },
];

/* v7.0.4: silhouette + cloth variety per rider (not just colour). */
const RIDER_EXTRAS = [
  { shoulder: 1.04, cape: 1, coat: 1.05, sash: false, bandolier: true, pattern: "weave", accent: 0xd8b25a },
  { shoulder: 0.96, cape: 0, coat: 0, sash: true, bandolier: false, pattern: "stripe", accent: 0xd8b25a },
  { shoulder: 1.12, cape: 0, coat: 0, sash: false, bandolier: false, pattern: "poncho", accent: 0xc9a84c },
  { shoulder: 1.0, cape: 0, coat: 0, sash: false, bandolier: true, pattern: "quilt", accent: 0xd8b25a },
  { shoulder: 1.06, cape: 2, coat: 1.25, sash: false, bandolier: false, pattern: "weave", accent: 0xc9a84c },
  { shoulder: 1.08, cape: 2, coat: 1.35, sash: false, bandolier: false, pattern: "stripe", accent: 0xd8b25a },
  { shoulder: 1.0, cape: 0, coat: 0, sash: true, bandolier: false, pattern: "quilt", accent: 0xe8d8b0 },
  { shoulder: 1.1, cape: 0, coat: 0, sash: false, bandolier: false, pattern: "poncho", accent: 0xd8b25a },
  { shoulder: 0.98, cape: 0, coat: 0, sash: false, bandolier: true, pattern: "stripe", accent: 0xe8d8b0 },
  { shoulder: 1.12, cape: 1, coat: 1.1, sash: false, bandolier: true, pattern: "poncho", accent: 0xd8b25a },
  { shoulder: 1.0, cape: 0, coat: 0, sash: true, bandolier: false, pattern: "weave", accent: 0xc9a84c },
];
LOOKS.forEach((look, i) => Object.assign(look, RIDER_EXTRAS[i % RIDER_EXTRAS.length]));

let inkMat = null;
let animal = null;
/* v7.7.0: every horse used to allocate its own copies of identical primitive
   geometries (neck, head, saddle, trims, rings). 11 rivals => ~230 geometries.
   The helpers below memoize by parameter set; meshes share the same BufferGeometry. */
const primCache = new Map();
function cached(key, make) {
  if (!primCache.has(key)) primCache.set(key, make());
  return primCache.get(key);
}

function inkMaterial(THREE) {
  if (!inkMat) {
    inkMat = new THREE.MeshBasicMaterial({
      color: 0x16120e,
      side: THREE.BackSide,
    });
  }
  return inkMat;
}

function box(THREE, w, h, d, x, y, z, rx, ry, rz) {
  return cached(['box', w, h, d, x, y, z, rx, ry, rz].join('|'), () => {
    const geometry = new THREE.BoxGeometry(w, h, d);
    if (rx) geometry.rotateX(rx);
    if (ry) geometry.rotateY(ry);
    if (rz) geometry.rotateZ(rz);
    geometry.translate(x, y, z);
    return geometry;
  });
}

function cyl(THREE, rTop, rBot, h, seg, x, y, z, rx, rz) {
  return cached(['cyl', rTop, rBot, h, seg, x, y, z, rx, rz].join('|'), () => {
    const geometry = new THREE.CylinderGeometry(rTop, rBot, h, seg);
    if (rx) geometry.rotateX(rx);
    if (rz) geometry.rotateZ(rz);
    geometry.translate(x, y, z);
    return geometry;
  });
}

/* v7.0: rounded organic primitives so the horse reads as an animal, not boxes. */
function cap(THREE, r, len, x, y, z, rx, ry, rz) {
  return cached(['cap', r, len, x, y, z, rx, ry, rz].join('|'), () => {
    const geometry = new THREE.CapsuleGeometry(r, len, 6, 18);
    if (rx) geometry.rotateX(rx);
    if (ry) geometry.rotateY(ry);
    if (rz) geometry.rotateZ(rz);
    geometry.translate(x, y, z);
    return geometry;
  });
}

function sph(THREE, r, sx, sy, sz, x, y, z, rx) {
  return cached(['sph', r, sx, sy, sz, x, y, z, rx].join('|'), () => {
    const geometry = new THREE.SphereGeometry(r, 20, 14);
    geometry.scale(sx, sy, sz);
    if (rx) geometry.rotateX(rx);
    geometry.translate(x, y, z);
    return geometry;
  });
}

function mergeGeos(THREE, geos) {
  const parts = geos.map((geometry) => (geometry.index ? geometry.toNonIndexed() : geometry));
  let length = 0;
  for (const geometry of parts) length += geometry.getAttribute("position").array.length;
  const positions = new Float32Array(length);
  const normals = new Float32Array(length);
  const uvs = new Float32Array(length / 3 * 2);
  const hasUv = parts.every((geometry) => geometry.getAttribute("uv"));
  let cursor = 0;
  let uvCursor = 0;
  for (const geometry of parts) {
    const position = geometry.getAttribute("position").array;
    const normal = geometry.getAttribute("normal").array;
    positions.set(position, cursor);
    normals.set(normal, cursor);
    if (hasUv) {
      const uv = geometry.getAttribute("uv").array;
      uvs.set(uv, uvCursor);
      uvCursor += uv.length;
    }
    cursor += position.length;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  if (hasUv) geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geometry;
}

function centerOf(THREE, geometry) {
  geometry.computeBoundingBox();
  const center = new THREE.Vector3();
  geometry.boundingBox.getCenter(center);
  geometry.translate(-center.x, -center.y, -center.z);
  return center;
}

function animalGeos(THREE) {
  if (animal) return animal;
  const bodyGeo = mergeGeos(THREE, [
    /* v7.21.0: a longer, slightly broader barrel reads as a horse from the
       chase camera instead of disappearing under the rider. */
    cap(THREE, 0.34, 0.72, 0, 1.22, 0.02, Math.PI / 2, 0, 0),
    cap(THREE, 0.25, 0.22, 0, 1.16, -0.5, Math.PI / 2, 0, 0),
    cap(THREE, 0.27, 0.22, 0, 1.28, 0.52, Math.PI / 2, 0, 0),
    cap(THREE, 0.17, 0.64, 0, 1.68, -0.86, Math.PI / 2 - 0.55, 0, 0),
    sph(THREE, 0.19, 1.0, 0.85, 1.7, 0, 1.96, -1.24, -0.22),
    box(THREE, 0.07, 0.2, 0.07, -0.1, 2.16, -1.12, 0, 0, 0.3),
    box(THREE, 0.07, 0.2, 0.07, 0.1, 2.16, -1.12, 0, 0, -0.3),
    box(THREE, 0.52, 0.1, 0.62, 0, 1.52, 0.02),
    box(THREE, 0.16, 0.1, 0.18, 0, 1.6, -0.22),
    box(THREE, 0.08, 0.36, 0.07, 0.28, 1.16, 0.04),
    box(THREE, 0.08, 0.36, 0.07, -0.28, 1.16, 0.04),
    box(THREE, 0.025, 0.025, 1.15, 0.12, 1.78, -0.78),
    box(THREE, 0.025, 0.025, 1.15, -0.12, 1.78, -0.78),
  ]);
  const bodyCenter = centerOf(THREE, bodyGeo);
  const maneGeo = mergeGeos(THREE, [
    box(THREE, 0.1, 0.26, 0.48, 0, 0.1, 0.2, 0.55),
    box(THREE, 0.08, 0.2, 0.38, 0.02, 0.04, 0.46, 0.95),
    box(THREE, 0.07, 0.16, 0.22, 0, 0.14, -0.1, -0.45),
  ]);
  const tailGeo = mergeGeos(THREE, [
    box(THREE, 0.12, 0.14, 0.58, 0, -0.04, 0.3, 0.35),
    box(THREE, 0.1, 0.12, 0.5, 0.03, -0.12, 0.58, 0.7),
    box(THREE, 0.08, 0.1, 0.36, -0.03, -0.16, 0.5, 0.5),
  ]);
  const legCoat = mergeGeos(THREE, [
    cap(THREE, 0.11, 0.22, 0, -0.2, 0.02),
    cap(THREE, 0.075, 0.24, 0, -0.56, -0.02),
  ]);
  const legHoof = cap(THREE, 0.10, 0.05, 0, -0.88, 0.02);
  animal = {
    bodyGeo,
    bodyCenter: { x: bodyCenter.x, y: bodyCenter.y, z: bodyCenter.z },
    maneGeo,
    tailGeo,
    legCoat,
    legHoof,
  };
  return animal;
}

function riderBits(THREE, style) {
  const bits = [
    cap(THREE, 0.19, 0.22, 0, 1.74, 0.02),
    /* v7.4.0: shoulders + arms give the rider a readable human silhouette
       instead of a head poking out of a giant flat robe. */
    sph(THREE, 0.13, 1.0, 0.85, 1.0, -0.23, 1.99, 0.02),
    sph(THREE, 0.13, 1.0, 0.85, 1.0, 0.23, 1.99, 0.02),
    cap(THREE, 0.055, 0.5, -0.3, 1.74, 0.04, 0, 0, 0.32),
    cap(THREE, 0.055, 0.5, 0.3, 1.74, 0.04, 0, 0, -0.32),
  ];
  if (style === "duster") {
    bits.push(box(THREE, 0.5, 0.16, 0.26, 0, 2.02, 0.02));
    bits.push(cap(THREE, 0.05, 0.3, -0.24, 1.84, -0.08, 0.7));
    bits.push(cap(THREE, 0.05, 0.3, 0.24, 1.84, -0.08, 0.7));
  } else if (style === "short") {
    bits.push(box(THREE, 0.5, 0.32, 0.28, 0, 1.78, 0.04));
    bits.push(cap(THREE, 0.05, 0.28, -0.26, 1.7, 0.02, 0.4));
    bits.push(cap(THREE, 0.05, 0.28, 0.26, 1.7, 0.02, 0.4));
  } else if (style === "poncho") {
    /* Cone poncho instead of a 1 m flat slab. */
    bits.push(new THREE.CylinderGeometry(0.2, 0.48, 0.52, 9, 1, true).translate(0, 1.93, 0.04));
    bits.push(new THREE.TorusGeometry(0.48, 0.025, 4, 12).rotateX(Math.PI / 2).translate(0, 1.67, 0.04));
    bits.push(box(THREE, 0.6, 0.34, 0.1, 0, 1.7, 0.32));
  } else if (style === "vest") {
    bits.push(box(THREE, 0.32, 0.4, 0.16, 0, 1.86, 0.08));
    bits.push(cap(THREE, 0.05, 0.32, -0.24, 1.78, 0));
    bits.push(cap(THREE, 0.05, 0.32, 0.24, 1.78, 0));
  } else if (style === "coat") {
    bits.push(box(THREE, 0.46, 0.78, 0.22, 0, 1.64, 0.14));
    bits.push(cap(THREE, 0.05, 0.28, -0.24, 1.86, -0.02, 0.5));
    bits.push(cap(THREE, 0.05, 0.28, 0.24, 1.86, -0.02, 0.5));
  } else if (style === "cape") {
    bits.push(box(THREE, 0.78, 0.22, 0.4, 0, 2.02, 0.08, 0.45));
    bits.push(box(THREE, 0.34, 0.36, 0.2, 0, 1.78, 0.02));
  } else if (style === "bolero") {
    bits.push(box(THREE, 0.66, 0.2, 0.3, 0, 2.02, 0.02));
    bits.push(box(THREE, 0.34, 0.26, 0.2, 0, 1.78, 0.04));
    bits.push(cap(THREE, 0.055, 0.22, -0.28, 1.84, 0));
    bits.push(cap(THREE, 0.055, 0.22, 0.28, 1.84, 0));
  } else if (style === "halfponcho") {
    bits.push(new THREE.CylinderGeometry(0.19, 0.44, 0.44, 8, 1, true).translate(0.08, 1.98, 0.06));
    bits.push(box(THREE, 0.26, 0.58, 0.1, 0.34, 1.62, 0.18));
    bits.push(box(THREE, 0.34, 0.32, 0.2, 0, 1.78, 0.02));
  }
  bits.push(cap(THREE, 0.065, 0.4, -0.17, 1.45, 0.06, 0.16, 0, 0.05));
  bits.push(cap(THREE, 0.065, 0.4, 0.17, 1.45, 0.06, 0.16, 0, -0.05));
  bits.push(cap(THREE, 0.05, 0.16, -0.19, 1.18, 0.12, 0.1, 0, 0.04));
  bits.push(cap(THREE, 0.05, 0.16, 0.19, 1.18, 0.12, 0.1, 0, -0.04));
  return bits;
}

function hatBits(THREE, look) {
  let brimTilt = 0.04;
  if (look.hat === "upturn") brimTilt = 0.42;
  else if (look.hat === "slouch") brimTilt = -0.28;
  else if (look.hat === "cattle") brimTilt = 0.16;
  else if (look.hat === "pipe") brimTilt = 0;
  /* v7.4.0: hats grow with the new head (+47% head volume). */
  const hs = 1.12;
  const brim = look.brim * hs;
  const crownR = look.crownR * hs;
  const crownH = look.crownH * hs;
  const bits = [
    cyl(THREE, brim, brim, 0.04, 24, 0, 2.52, -0.03, brimTilt, 0),
  ];
  if (look.hat === "pinch") {
    bits.push(box(THREE, 0.14, 0.27, 0.18, -0.05, 2.66, -0.03, 0, 0, 0.4));
    bits.push(box(THREE, 0.14, 0.27, 0.18, 0.05, 2.66, -0.03, 0, 0, -0.4));
  } else {
    bits.push(cyl(
      THREE,
      crownR * look.crownTaper,
      crownR,
      crownH,
      24,
      0,
      2.54 + crownH * 0.5,
      -0.03,
    ));
  }
  return bits;
}

/* Golden Spin: designed emblem (drawn spiral + steel-ball core), not bare
   concentric RingGeometry. Spins about local Y; chase cam reads a golden
   whirl / 鋼玉 imprint around the rider. */
let spinEmblemMap = null;
function spinEmblemTexture(THREE) {
  if (spinEmblemMap) return spinEmblemMap;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const cx = size / 2;
  const cy = size / 2;
  ctx.clearRect(0, 0, size, size);
  /* Soft gold bloom under the mark. */
  const bloom = ctx.createRadialGradient(cx, cy, 8, cx, cy, 118);
  bloom.addColorStop(0, "rgba(255,236,170,0.95)");
  bloom.addColorStop(0.45, "rgba(255,196,70,0.55)");
  bloom.addColorStop(1, "rgba(255,160,40,0)");
  ctx.fillStyle = bloom;
  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.fill();
  /* Three golden spiral arms (Steel Ball–style spin). */
  for (let arm = 0; arm < 3; arm++) {
    ctx.beginPath();
    for (let i = 0; i <= 56; i++) {
      const t = i / 56;
      const ang = arm * ((Math.PI * 2) / 3) + t * Math.PI * 2.15;
      const r = 18 + t * 96;
      const x = cx + Math.cos(ang) * r;
      const y = cy + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = arm === 0 ? "rgba(255,245,200,0.95)" : "rgba(255,200,70,0.88)";
    ctx.lineWidth = 10 - arm * 1.5;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,230,140,0.55)";
    ctx.lineWidth = 3.5;
    ctx.stroke();
  }
  /* Outer dashed gold ring (designed frame, not a mesh ring stack). */
  ctx.beginPath();
  ctx.setLineDash([10, 8]);
  ctx.arc(cx, cy, 108, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,214,96,0.85)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.setLineDash([]);
  /* Core steel-ball. */
  const core = ctx.createRadialGradient(cx - 6, cy - 8, 2, cx, cy, 22);
  core.addColorStop(0, "#fff8dc");
  core.addColorStop(0.45, "#ffd24a");
  core.addColorStop(1, "#c88818");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,240,180,0.9)";
  ctx.lineWidth = 2;
  ctx.stroke();
  spinEmblemMap = new THREE.CanvasTexture(canvas);
  spinEmblemMap.colorSpace = THREE.SRGBColorSpace;
  spinEmblemMap.anisotropy = 8;
  return spinEmblemMap;
}

let sharedGoldGeos = null;
function goldGeos(THREE) {
  if (!sharedGoldGeos) {
    sharedGoldGeos = {
      disc: new THREE.PlaneGeometry(3.4, 3.4),
      ring: new THREE.RingGeometry(1.05, 1.28, 48),
    };
  }
  return sharedGoldGeos;
}

function makeGoldRing(THREE) {
  const gg = goldGeos(THREE);
  const root = new THREE.Group();
  root.position.y = 1.72;
  const emblemMat = new THREE.MeshBasicMaterial({
    map: spinEmblemTexture(THREE),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const emblem = new THREE.Mesh(gg.disc, emblemMat);
  emblem.rotation.x = -Math.PI / 2;
  root.add(emblem);
  /* Counter-spin secondary plate — thinner, warmer, reads as layered spin. */
  const accentMat = emblemMat.clone();
  accentMat.opacity = 0;
  const accent = new THREE.Mesh(gg.disc, accentMat);
  accent.rotation.x = -Math.PI / 2;
  accent.scale.setScalar(0.72);
  accent.position.y = 0.08;
  root.add(accent);
  /* Single expanding ring mesh — one clean circle, not orbiting orbs. */
  const ringGeo = gg.ring;
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xffe08a,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const pulseRing = new THREE.Mesh(ringGeo, ringMat);
  pulseRing.rotation.x = -Math.PI / 2;
  pulseRing.visible = false;
  root.add(pulseRing);
  const rippleMat = new THREE.MeshBasicMaterial({
    color: 0xffc64a,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const rippleRing = new THREE.Mesh(ringGeo, rippleMat);
  rippleRing.rotation.x = -Math.PI / 2;
  rippleRing.visible = false;
  root.add(rippleRing);
  root.visible = false;
  root.userData.emblemMat = emblemMat;
  root.userData.accentMat = accentMat;
  root.userData.emblem = emblem;
  root.userData.accent = accent;
  root.userData.pulseRing = pulseRing;
  root.userData.pulseMat = ringMat;
  root.userData.rippleRing = rippleRing;
  root.userData.rippleMat = rippleMat;
  root.userData.igniteAt = 0;
  root.userData.material = emblemMat;
  root.userData.materials = [emblemMat, accentMat, ringMat, rippleMat];
  return root;
}

let goldGlowMap = null;
function goldGlowTexture(THREE) {
  if (goldGlowMap) return goldGlowMap;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
  g.addColorStop(0, "rgba(255,240,180,0.92)");
  g.addColorStop(0.34, "rgba(255,202,86,0.4)");
  g.addColorStop(1, "rgba(255,176,48,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  goldGlowMap = new THREE.CanvasTexture(canvas);
  goldGlowMap.colorSpace = THREE.SRGBColorSpace;
  return goldGlowMap;
}

const clothMaps = new Map();

/* v7.0.4: tiny procedural pattern atlas shared by riders and saddle cloth. */
function clothTexture(THREE, kind) {
  const key = kind || "weave";
  if (clothMaps.has(key)) return clothMaps.get(key);
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      let v = 0.94;
      if (key === "stripe") {
        v = (x % 32) < 15 ? 0.78 : 1;
      } else if (key === "poncho") {
        const d = (x + y) % 48;
        const e = (x - y + size) % 48;
        v = d < 9 ? 0.7 : e < 9 ? 0.82 : 1;
      } else if (key === "quilt") {
        v = (x % 32 < 2 || y % 32 < 2) ? 0.72 : 1;
      } else if (key === "leather") {
        const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        v = 0.82 + (n - Math.floor(n)) * 0.16;
      } else {
        v = 0.9 + (Math.sin(x * 1.7) + Math.cos(y * 1.9)) * 0.035;
      }
      const c = Math.max(170, Math.min(255, Math.round(v * 255)));
      image.data[i] = c;
      image.data[i + 1] = c;
      image.data[i + 2] = c;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.4, 2.4);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  clothMaps.set(key, texture);
  return texture;
}

/* v7.7.0: opponents use a lighter rig (no ink shells, capes, scarf,
   pulses or trims); the player keeps the full authored silhouette. */
export function createHorse(THREE, paletteIndex, lowDetail) {
  const low = !!lowDetail;
  const palette = PALETTES[paletteIndex % PALETTES.length];
  const look = LOOKS[paletteIndex % LOOKS.length];
  const geos = animalGeos(THREE);
  const ink = inkMaterial(THREE);
  const inks = [];
  const coat = pbrMat(THREE, palette.coat, { roughness: 0.62, metalness: 0.03 });
  const dark = pbrMat(THREE, palette.dark, { roughness: 0.68, metalness: 0.03 });
  const maneMat = pbrMat(THREE, palette.mane, { roughness: 0.86, metalness: 0.02 });
  const clothMap = clothTexture(THREE, look.pattern || "weave");
  const leatherMap = clothTexture(THREE, "leather");
  const cloth = pbrMat(THREE, palette.cloth, { roughness: 0.82, metalness: 0.02, map: clothMap });
  const gold = pbrMat(THREE, look.accent || 0xd8b25a, { roughness: 0.28, metalness: 0.85 });
  const leather = pbrMat(THREE, palette.hat, { roughness: 0.66, metalness: 0.04, map: leatherMap });
  const panelMat = cloth.clone();
  panelMat.side = THREE.DoubleSide;
  const accentPanel = gold.clone();
  accentPanel.side = THREE.DoubleSide;
  const hatMat = pbrMat(THREE, palette.hat, { roughness: 0.7, metalness: 0.04 });
  const skin = pbrMat(THREE, palette.skin, { roughness: 0.55, metalness: 0.02 });

  function place(parent, geometry, material, x, y, z, opts) {
    const settings = opts || {};
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    /* v7.7.0: only the silhouette pieces cast. Small trims used to add
       ~15 shadow draws per horse with no visible grounding benefit. */
    mesh.castShadow = settings.shadow === true;
    mesh.receiveShadow = false;
    parent.add(mesh);
    if (!low && settings.ink !== false) {
      const shell = new THREE.Mesh(geometry, ink);
      shell.position.set(x, y, z);
      shell.scale.setScalar(settings.inkScale || 1.05);
      shell.castShadow = false;
      shell.receiveShadow = false;
      shell.userData.ink = true;
      parent.add(shell);
      inks.push(shell);
    }
    return mesh;
  }

  const HIP_Y = 1.52;
  const HIP_Z = 0.04;
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  /* v7.12.1: the rider is its own pivot at the saddle. The horse can roll and
     pitch with the stride while the jockey stays steady and leans forward. */
  const riderPivot = new THREE.Group();
  riderPivot.position.set(0, HIP_Y, HIP_Z);
  body.add(riderPivot);
  function placeRider(geometry, material, x, y, z, opts) {
    return place(riderPivot, geometry, material, x, y - HIP_Y, z - HIP_Z, opts);
  }

  const bodyCenter = geos.bodyCenter;
  place(body, geos.bodyGeo, coat, bodyCenter.x, bodyCenter.y, bodyCenter.z, { inkScale: 1.05, shadow: !low });
  place(body, box(THREE, 0.18, 0.14, 0.28, 0, 0, 0), dark, 0, 1.9, -1.56, { inkScale: 1.04, shadow: false });

  const manePivot = new THREE.Group();
  manePivot.position.set(0, 1.9, -0.92);
  body.add(manePivot);
  place(manePivot, geos.maneGeo, maneMat, 0, 0, 0, { shadow: false, inkScale: 1.04 });

  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 1.4, 0.74);
  body.add(tailPivot);
  place(tailPivot, geos.tailGeo, maneMat, 0, 0, 0, { shadow: false, inkScale: 1.04 });

  /* Indices: 0 LF, 1 RF, 2 LH, 3 RH (−Z is forward / head). */
  const legs = [];
  const legWhere = [
    [-0.2, -0.48],
    [0.2, -0.48],
    [-0.2, 0.42],
    [0.2, 0.42],
  ];
  /* v7.25.1: diagonal trot — LF+RH together, RF+LH together.
     Same-side front+hind are always opposite, so they never yank
     forward/back as one stiff pair (the v7.25.0 paired-gallop bug). */
  const legOffset = [0, Math.PI, Math.PI, 0];
  const legIsHind = [false, false, true, true];
  for (const spot of legWhere) {
    const pivot = new THREE.Group();
    pivot.position.set(spot[0], 1.04, spot[1]);
    body.add(pivot);
    /* Opponents skip leg shadows — biggest solo stutter with 18 AI. */
    place(pivot, geos.legCoat, coat, 0, 0, 0, { inkScale: 1.04, shadow: !low });
    place(pivot, geos.legHoof, dark, 0, 0, 0, { inkScale: 1.04, shadow: false });
    legs.push(pivot);
  }

  const riderGeo = mergeGeos(THREE, riderBits(THREE, look.style));
  riderGeo.scale(look.shoulder || 1, 1, 1);
  const riderCenter = centerOf(THREE, riderGeo);
  placeRider(riderGeo, cloth, riderCenter.x, riderCenter.y, riderCenter.z, { inkScale: 1.05, shadow: !low });
  /* v7.4.0: visible neck + 47% larger head. */
  placeRider(cap(THREE, 0.075, 0.18, 0, 2.12, -0.01), skin, 0, 0, 0, { inkScale: 1.03, shadow: false });
  placeRider(sph(THREE, 0.155, 1.0, 1.08, 1.0, 0, 0, 0), skin, 0, 2.3, -0.02, { inkScale: 1.03, shadow: false });

  const hatGeo = mergeGeos(THREE, hatBits(THREE, look));
  const hatCenter = centerOf(THREE, hatGeo);
  placeRider(hatGeo, leather, hatCenter.x, hatCenter.y, hatCenter.z, { inkScale: 1.035, shadow: !low });
  placeRider(cyl(THREE, look.crownR * 1.15, look.crownR * 1.15, 0.045, 24, 0, 2.54 + look.crownH * 0.22, -0.03), gold, 0, 0, 0, { shadow: false, ink: false });
  place(body, box(THREE, 0.38, 0.05, 0.26, 0, 0, 0), gold, 0, 1.62, 0.03, { shadow: false, ink: false });
  place(body, box(THREE, 0.54, 0.03, 0.64, 0, 0, 0), gold, 0, 1.55, 0.02, { shadow: false, ink: false });

  const coatTails = [];
  if (!low && look.style === "duster") {
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.16, 1.96 - HIP_Y, 0.16 - HIP_Z);
      riderPivot.add(pivot);
      const tail = box(THREE, 0.2, 0.045, 1.05, 0, -0.08, 0.52, 0.2);
      place(pivot, tail, cloth, 0, 0, 0, { shadow: false, inkScale: 1.04 });
      coatTails.push(pivot);
    }
  }

  let scarfPivot = null;
  if (!low && (look.scarf === "long" || look.scarf === "wrap")) {
    scarfPivot = new THREE.Group();
    scarfPivot.position.set(0, 2.1 - HIP_Y, 0.04 - HIP_Z);
    riderPivot.add(scarfPivot);
    const scarfMat = pbrMat(THREE, look.scarfColor, { roughness: 0.8, map: clothMap });
    const scarfGeo = look.scarf === "long"
      ? box(THREE, 0.14, 0.045, 1.2, 0.28, -0.02, 0.58)
      : box(THREE, 0.42, 0.28, 0.2, 0, 0.02, 0.08);
    place(scarfPivot, scarfGeo, scarfMat, 0, 0, 0, { shadow: false, inkScale: 1.03 });
  } else if (!low && (look.scarf === "knot" || look.scarf === "band")) {
    const knot = look.scarf === "knot"
      ? box(THREE, 0.3, 0.1, 0.22, 0, 2.08, 0.04)
      : box(THREE, 0.36, 0.07, 0.16, 0, 2.06, 0.06);
    const knotCenter = centerOf(THREE, knot);
    placeRider(knot, pbrMat(THREE, look.scarfColor, { roughness: 0.8, map: clothMap }), knotCenter.x, knotCenter.y, knotCenter.z, {
      shadow: false,
      inkScale: 1.04,
    });
  }

  const clothPanels = [];
  function addPanel(width, length, x, y, z, base, phase) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y - HIP_Y, z - HIP_Z);
    pivot.rotation.x = base;
    riderPivot.add(pivot);
    const geo = new THREE.PlaneGeometry(width, length, 3, 5);
    geo.translate(0, -length / 2, 0);
    /* Taper: narrow at the shoulders, full width at the hem. */
    const positions = geo.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const t = -positions.getY(i) / Math.max(0.001, length);
      positions.setX(i, positions.getX(i) * (0.7 + 0.3 * t));
    }
    geo.computeVertexNormals();
    const panel = new THREE.Mesh(geo, panelMat);
    panel.castShadow = true;
    pivot.add(panel);
    const hem = new THREE.Mesh(new THREE.PlaneGeometry(width, 0.05), accentPanel);
    hem.position.set(0, -length + 0.025, 0.002);
    pivot.add(hem);
    clothPanels.push({ pivot, base, phase });
  }
  if (!low && look.cape) {
    const len = (look.cape === 2 ? 1.15 : 0.85) * (look.coat || 1);
    addPanel(0.6, len, 0, 1.98, 0.2, -0.18, 0.4);
  }
  if (!low && look.coat) {
    const len = 0.92 * look.coat;
    addPanel(0.24, len, -0.22, 1.9, 0.14, 0.12, 1.1);
    addPanel(0.24, len, 0.22, 1.9, 0.14, 0.12, 2.3);
  }
  if (!low && look.sash) {
    placeRider(box(THREE, 0.07, 0.56, 0.05, 0, 0, 0, 0, 0, 0.72), cloth, 0, 1.84, 0.14, { shadow: false, ink: false });
  }
  if (!low && look.bandolier) {
    placeRider(box(THREE, 0.06, 0.62, 0.05, 0, 0, 0, 0, 0, -0.78), leather, 0, 1.83, 0.12, { shadow: false, ink: false });
    placeRider(box(THREE, 0.08, 0.08, 0.06, 0, 0, 0), gold, 0.13, 1.72, 0.15, { shadow: false, ink: false });
  }
  if (!low) {
    placeRider(cap(THREE, 0.09, 0.1, -0.24, 1.92, 0.02, 0, 0, 0.45), cloth, 0, 0, 0, { shadow: false, ink: false });
    placeRider(cap(THREE, 0.09, 0.1, 0.24, 1.92, 0.02, 0, 0, -0.45), cloth, 0, 0, 0, { shadow: false, ink: false });
  }
  place(body, box(THREE, 0.64, 0.05, 0.82, 0, 0, 0), cloth, 0, 1.52, 0.03, { shadow: false, ink: false });
  if (!low) place(body, box(THREE, 0.66, 0.02, 0.84, 0, 0, 0), gold, 0, 1.49, 0.03, { shadow: false, ink: false });

  group.userData.paletteIndex = paletteIndex;
  const goldRing = makeGoldRing(THREE);
  group.add(goldRing);
  /* v7.1.0: soft gold aura for the player's Golden Spin only. */
  let goldGlow = null;
  if (!low) goldGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: goldGlowTexture(THREE),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
    toneMapped: false,
  }));
  if (goldGlow) {
    goldGlow.scale.set(4.2, 3, 1);
    goldGlow.position.set(0, 1.9, 0);
    goldGlow.visible = false;
    group.add(goldGlow);
  }

  let inkOn = true;
  function setInk(on) {
    if (inkOn === on) return;
    inkOn = on;
    for (const shell of inks) shell.visible = on;
  }

  let riderLean = 0;
  let bodyPitch = 0;
  function animate(phase, speed, stumble, flourish, dt, ringLevel) {
    /* v7.25.0: chase-cam readable gallop — cut body roll (it read as sway),
       drive speed with forward lean + cadence + vertical bob + leg reach. */
    const surge = typeof ringLevel === "number" ? Math.max(0, Math.min(1, ringLevel)) : 0;
    const speedK = Math.max(0, Math.min(1, (speed - 5) / 16));
    const gait = Math.min(1.2, Math.max(0.32, 0.35 + speedK * 0.55 + surge * 0.35));
    const stride = Math.min(1, gait);
    /* Burst = lean forward harder, NOT roll harder. */
    const leanTarget = -(0.06 + 0.16 * speedK + 0.14 * surge) + (stumble ? 0.1 : 0);
    const pitchTarget = -(0.015 + 0.055 * speedK + 0.07 * surge);
    if (dt > 0) {
      riderLean += (leanTarget - riderLean) * (1 - Math.exp(-7 * dt));
      bodyPitch += (pitchTarget - bodyPitch) * (1 - Math.exp(-6 * dt));
    }
    /* One suspension valley per stride cycle — reads as "air time" from behind. */
    const lift = Math.sin(phase);
    const bob = (0.028 + 0.04 * stride + 0.05 * surge) * (0.35 + Math.max(0, -lift) * 0.9)
      + Math.abs(Math.sin(phase * 2)) * 0.02 * stride;
    body.position.y = bob + (stumble ? -0.1 : 0);
    /* Tiny residual roll only; shrink further as speed rises. */
    const gaitRoll = Math.sin(phase * 0.5) * (0.018 - 0.008 * speedK) * stride * (1 - surge * 0.7);
    body.rotation.x = Math.sin(phase) * 0.04 * stride
      + bodyPitch + (stumble ? Math.sin(phase * 4.5) * 0.07 : 0);
    body.rotation.z = gaitRoll + (stumble ? Math.sin(phase * 5.2) * 0.1 : 0);
    body.rotation.y = 0;
    riderPivot.rotation.x = riderLean + Math.sin(phase) * 0.012 * stride;
    riderPivot.rotation.z = -gaitRoll * 0.35
      + (stumble ? Math.sin(phase * 5.2) * 0.05 : 0);
    riderPivot.position.y = HIP_Y - bob * 0.22;
    group.userData.bodyRoll = body.rotation.z;
    group.userData.riderLean = riderLean;
    /* Mane / tail: stream backward with speed; cut left-right flap. */
    manePivot.rotation.x = -0.12 - 0.18 * surge + Math.sin(phase * 2) * 0.35 * gait;
    manePivot.rotation.z = Math.sin(phase) * 0.06 * gait;
    tailPivot.rotation.x = 0.32 - 0.2 * surge + Math.sin(phase * 2 + 0.7) * 0.55 * gait;
    tailPivot.rotation.z = Math.sin(phase + 0.4) * 0.1 * gait;
    for (let i = 0; i < legs.length; i++) {
      const hind = legIsHind[i];
      const amp = (hind ? 1.08 : 0.95) * (0.7 + 0.32 * stride + 0.22 * surge);
      /* Diagonal pairs share the same sin; same-side front/hind stay opposite
         via legOffset (no extra hind sign flip — that re-synced them). */
      let swing = Math.sin(phase + legOffset[i]) * amp;
      if (stumble) swing += Math.sin(phase * 4.2 + i * 1.4) * 0.18;
      legs[i].rotation.x = swing;
    }
    for (let i = 0; i < coatTails.length; i++) {
      const sign = i === 0 ? 1 : -1;
      coatTails[i].rotation.x = 0.22 + 0.15 * surge + Math.sin(phase * 2 + i) * 0.35 * gait;
      coatTails[i].rotation.z = sign * (0.12 + Math.sin(phase * 2) * 0.1 * gait);
    }
    if (scarfPivot) {
      scarfPivot.rotation.y = Math.sin(phase * 2) * 0.18 * gait;
      scarfPivot.rotation.z = 0.18 + 0.12 * surge;
      scarfPivot.rotation.x = -0.08 * surge + Math.sin(phase) * 0.1 * gait;
    }
    for (let i = 0; i < clothPanels.length; i++) {
      const panel = clothPanels[i];
      panel.pivot.rotation.x = panel.base
        + Math.sin(phase * 2.1 + panel.phase) * 0.12 * gait
        + flourish * 0.35
        + surge * 0.2;
      panel.pivot.rotation.z = Math.sin(phase * 1.6 + panel.phase) * 0.06 * gait;
    }
    const ring = typeof ringLevel === "number" ? ringLevel : flourish;
    const k = Math.min(1, ring);
    const ringOn = ring > 0.08;
    const wasOn = !!group.userData.ringVisible;
    goldRing.visible = ringOn;
    group.userData.ringVisible = ringOn;
    if (ringOn && !wasOn) goldRing.userData.igniteAt = performance.now();
    const pulseRing = goldRing.userData.pulseRing;
    const pulseMat = goldRing.userData.pulseMat;
    const rippleRing = goldRing.userData.rippleRing;
    const rippleMat = goldRing.userData.rippleMat;
    if (ringOn) {
      const em = goldRing.userData.emblemMat;
      const ac = goldRing.userData.accentMat;
      const igniteAge = (performance.now() - (goldRing.userData.igniteAt || 0)) / 1000;
      /* One-shot: expand a complete circle (0→~0.55s), then settle to emblem spin. */
      const ignite = Math.max(0, Math.min(1, igniteAge / 0.55));
      const expand = ignite < 1 ? (0.35 + ignite * 1.35) : (1 + Math.sin(phase * 2.4) * 0.04 * k);
      const fade = ignite < 1 ? Math.sin(ignite * Math.PI) : 0;
      if (em) em.opacity = (ignite < 1 ? 0.55 + 0.4 * ignite : 0.9) * k;
      if (ac) ac.opacity = (ignite < 1 ? 0.35 * ignite : 0.5) * k;
      goldRing.rotation.y += dt * (3.6 + k * 5.5);
      if (goldRing.userData.accent) {
        goldRing.userData.accent.rotation.z -= dt * (4.2 + k * 4);
      }
      goldRing.scale.setScalar(expand);
      if (pulseRing && pulseMat) {
        if (ignite < 1) {
          pulseRing.visible = true;
          pulseRing.scale.setScalar(0.55 + ignite * 1.9);
          pulseRing.position.y = ignite * 0.14;
          pulseMat.opacity = 0.95 * fade;
        } else {
          pulseRing.visible = false;
          pulseRing.position.y = 0;
          pulseMat.opacity = 0;
        }
      }
      if (rippleRing && rippleMat) {
        if (igniteAge >= 0.14 && igniteAge <= 0.78) {
          const rK = (igniteAge - 0.14) / 0.64;
          rippleRing.visible = true;
          rippleRing.scale.setScalar(0.45 + rK * 2.45);
          rippleRing.position.y = -0.14 + rK * 0.42;
          rippleMat.opacity = 0.72 * Math.sin(rK * Math.PI) * k;
        } else if (ignite >= 1 && k >= 0.85) {
          const cyc = ((igniteAge - 0.78) % 1.15) / 1.15;
          if (cyc < 0.62) {
            const rK = cyc / 0.62;
            rippleRing.visible = true;
            rippleRing.scale.setScalar(0.7 + rK * 1.95);
            rippleRing.position.y = -0.06 + rK * 0.24;
            rippleMat.opacity = 0.45 * Math.sin(rK * Math.PI) * k;
          } else {
            rippleRing.visible = false;
            rippleMat.opacity = 0;
          }
        } else {
          rippleRing.visible = false;
          rippleMat.opacity = 0;
        }
      }
    } else {
      if (pulseRing && pulseMat) {
        pulseRing.visible = false;
        pulseRing.position.y = 0;
        pulseMat.opacity = 0;
      }
      if (rippleRing && rippleMat) {
        rippleRing.visible = false;
        rippleRing.position.y = 0;
        rippleMat.opacity = 0;
      }
    }
    const showGlow = ringOn && !!group.userData.isPlayer;
    if (goldGlow) goldGlow.visible = showGlow;
    if (goldGlow && showGlow) {
      const igniteBoost = (performance.now() - (goldRing.userData.igniteAt || 0)) < 550 ? 1.2 : 1;
      goldGlow.material.opacity = 0.62 * k;
      const pulse = (1 + Math.sin(phase * 2.6) * 0.08 * k + k * 0.12) * igniteBoost;
      goldGlow.scale.set(5.4 * pulse, 3.8 * pulse, 1);
    }
  }

  return { group, animate, setInk };
}

let sharedGhostMat = null;
export function createGhostHorse(THREE) {
  if (!sharedGhostMat) {
    sharedGhostMat = new THREE.MeshBasicMaterial({
      color: 0xffdf7a,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
    });
  }
  const h = createHorse(THREE, 0, true);
  h.setInk(false);
  h.group.traverse((obj) => {
    if (!obj || !obj.isMesh) return;
    if (obj.userData && obj.userData.ink) return;
    obj.castShadow = false;
    obj.receiveShadow = false;
    obj.material = sharedGhostMat;
  });
  return h;
}
