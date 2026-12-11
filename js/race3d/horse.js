// v7.33.0 Route A — Sculpted cel-shaded equine + stylized western jockey.
// The group's local -Z is the nose, matching frame.js.
// Riders differ by original western wardrobe (coat, poncho, scarf, hat), not by a copied likeness.
// 黃金迴旋 is gold wind-ribbons, halo rings, and dust. There is no sphere and no metal projectile.

import { pbrMat, toonMat, celOutlineMat } from "./shade.js?v=28";

const PALETTES = [
  /* Palette 0 (Hero default — Johnny style): palomino stallion + sky-blue star outfit */
  { coat: 0xc27038, dark: 0x4e2514, mane: 0xe8c98e, cloth: 0x5ab8ff, hat: 0x5ab8ff, skin: 0xdfa67e, hair: 0xf6d56b },
  /* Palette 1 (Rival 1 — Gyro style): plum-indigo western coat + golden-brown hair */
  { coat: 0x5c3e2e, dark: 0x241612, mane: 0x1a1311, cloth: 0x443266, hat: 0x261e38, skin: 0xc8906c, hair: 0xd6a648 },
  /* Palette 2 (Rival 2 — Diego style): turquoise racing sweater + blonde hair */
  { coat: 0x8a653a, dark: 0x443018, mane: 0x2b2118, cloth: 0x249688, hat: 0x1b5c66, skin: 0xd4a47c, hair: 0xf4d458 },
  { coat: 0x2c2426, dark: 0x141012, mane: 0x120d10, cloth: 0xd49632, hat: 0x3a2a20, skin: 0xb87e5c, hair: 0x1e1818 },
  { coat: 0xd8b272, dark: 0x7c5c34, mane: 0xf7efe0, cloth: 0x2e7a6c, hat: 0x3b322a, skin: 0xdcb08e, hair: 0xe6c88a },
  { coat: 0xa45434, dark: 0x562818, mane: 0x382018, cloth: 0x9c3238, hat: 0x2d2320, skin: 0xc48662, hair: 0x4e2d20 },
  { coat: 0xe2dcd0, dark: 0x867e74, mane: 0x524c46, cloth: 0x5b4694, hat: 0x2c2830, skin: 0xd6a686, hair: 0xc8c0b4 },
  { coat: 0x6e4430, dark: 0x382016, mane: 0x221612, cloth: 0xc4566c, hat: 0x342824, skin: 0xb67a56, hair: 0x3a241b },
  { coat: 0x8e6244, dark: 0x422a1b, mane: 0xebd8b4, cloth: 0x367d62, hat: 0x2a2520, skin: 0xc68e6a, hair: 0xd8be8c },
  { coat: 0xc48c50, dark: 0x6e4824, mane: 0x2c221b, cloth: 0xa83838, hat: 0x3c2e24, skin: 0xd4a47a, hair: 0x523422 },
  { coat: 0x3c302c, dark: 0x1a1311, mane: 0x14100f, cloth: 0x466698, hat: 0x222022, skin: 0xb8805c, hair: 0x2c2c34 },
];

const LOOKS = [
  { style: "duster", hat: "round", scarf: "long", brim: 0.24, crownR: 0.155, crownH: 0.16, crownTaper: 0.9, scarfColor: 0xf4efe4 },
  { style: "short", hat: "pipe", scarf: "knot", brim: 0.21, crownR: 0.11, crownH: 0.34, crownTaper: 0.94, scarfColor: 0xe6d8c4 },
  { style: "poncho", hat: "round", scarf: "none", brim: 0.34, crownR: 0.18, crownH: 0.11, crownTaper: 0.96, scarfColor: 0 },
  { style: "vest", hat: "cattle", scarf: "band", brim: 0.33, crownR: 0.15, crownH: 0.18, crownTaper: 0.78, scarfColor: 0xd9c7a4 },
  { style: "coat", hat: "tall", scarf: "none", brim: 0.25, crownR: 0.125, crownH: 0.28, crownTaper: 1.12, scarfColor: 0 },
  { style: "cape", hat: "slouch", scarf: "none", brim: 0.32, crownR: 0.16, crownH: 0.14, crownTaper: 1.0, scarfColor: 0 },
  { style: "bolero", hat: "pinch", scarf: "wrap", brim: 0.29, crownR: 0.125, crownH: 0.22, crownTaper: 0.74, scarfColor: 0xf0e6d4 },
  { style: "halfponcho", hat: "upturn", scarf: "none", brim: 0.3, crownR: 0.145, crownH: 0.17, crownTaper: 0.96, scarfColor: 0 },
  { style: "short", hat: "cattle", scarf: "band", brim: 0.31, crownR: 0.135, crownH: 0.25, crownTaper: 0.92, scarfColor: 0xd8c8a8 },
  { style: "cape", hat: "wide", scarf: "none", brim: 0.35, crownR: 0.15, crownH: 0.18, crownTaper: 0.98, scarfColor: 0 },
  { style: "vest", hat: "slouch", scarf: "knot", brim: 0.29, crownR: 0.14, crownH: 0.16, crownTaper: 0.96, scarfColor: 0xb85a4a },
];

const RIDER_EXTRAS = [
  { shoulder: 1.06, cape: 2, coat: 1.08, sash: false, bandolier: true, pattern: "stars", accent: 0xf7d85e },
  { shoulder: 0.98, cape: 1, coat: 0, sash: true, bandolier: false, pattern: "stripe", accent: 0xe8be54 },
  { shoulder: 1.12, cape: 0, coat: 0, sash: false, bandolier: false, pattern: "poncho", accent: 0xd8b25a },
  { shoulder: 1.02, cape: 1, coat: 0, sash: false, bandolier: true, pattern: "quilt", accent: 0xe8be54 },
  { shoulder: 1.08, cape: 2, coat: 1.22, sash: false, bandolier: false, pattern: "weave", accent: 0xd8b25a },
  { shoulder: 1.08, cape: 2, coat: 1.3, sash: false, bandolier: false, pattern: "stripe", accent: 0xe8be54 },
  { shoulder: 1.02, cape: 1, coat: 0, sash: true, bandolier: false, pattern: "quilt", accent: 0xf0dc9c },
  { shoulder: 1.1, cape: 0, coat: 0, sash: false, bandolier: false, pattern: "poncho", accent: 0xe8be54 },
  { shoulder: 1.0, cape: 1, coat: 0, sash: false, bandolier: true, pattern: "stripe", accent: 0xf0dc9c },
  { shoulder: 1.12, cape: 1, coat: 1.1, sash: false, bandolier: true, pattern: "poncho", accent: 0xe8be54 },
  { shoulder: 1.0, cape: 0, coat: 0, sash: true, bandolier: false, pattern: "weave", accent: 0xd8b25a },
];
LOOKS.forEach((look, i) => Object.assign(look, RIDER_EXTRAS[i % RIDER_EXTRAS.length]));

let animal = null;
const primCache = new Map();
function cached(key, make) {
  if (!primCache.has(key)) primCache.set(key, make());
  return primCache.get(key);
}

function box(THREE, w, h, d, x, y, z, rx, ry, rz) {
  return cached(["box", w, h, d, x, y, z, rx, ry, rz].join("|"), () => {
    const geometry = new THREE.BoxGeometry(w, h, d);
    if (rx) geometry.rotateX(rx);
    if (ry) geometry.rotateY(ry);
    if (rz) geometry.rotateZ(rz);
    geometry.translate(x, y, z);
    return geometry;
  });
}

function cyl(THREE, rTop, rBot, h, seg, x, y, z, rx, ry, rz) {
  return cached(["cyl", rTop, rBot, h, seg, x, y, z, rx, ry, rz].join("|"), () => {
    const geometry = new THREE.CylinderGeometry(rTop, rBot, h, seg);
    if (rx) geometry.rotateX(rx);
    if (ry) geometry.rotateY(ry);
    if (rz) geometry.rotateZ(rz);
    geometry.translate(x, y, z);
    return geometry;
  });
}

function cone(THREE, r, h, seg, x, y, z, rx, ry, rz) {
  return cached(["cone", r, h, seg, x, y, z, rx, ry, rz].join("|"), () => {
    const geometry = new THREE.ConeGeometry(r, h, seg);
    if (rx) geometry.rotateX(rx);
    if (ry) geometry.rotateY(ry);
    if (rz) geometry.rotateZ(rz);
    geometry.translate(x, y, z);
    return geometry;
  });
}

function cap(THREE, r, len, x, y, z, rx, ry, rz) {
  return cached(["cap", r, len, x, y, z, rx, ry, rz].join("|"), () => {
    const geometry = new THREE.CapsuleGeometry(r, len, 6, 16);
    if (rx) geometry.rotateX(rx);
    if (ry) geometry.rotateY(ry);
    if (rz) geometry.rotateZ(rz);
    geometry.translate(x, y, z);
    return geometry;
  });
}

function sph(THREE, r, sx, sy, sz, x, y, z, rx) {
  return cached(["sph", r, sx, sy, sz, x, y, z, rx].join("|"), () => {
    const geometry = new THREE.SphereGeometry(r, 18, 12);
    geometry.scale(sx, sy, sz);
    if (rx) geometry.rotateX(rx);
    geometry.translate(x, y, z);
    return geometry;
  });
}

/* Build a tapered organic TubeGeometry along a CatmullRomCurve3 by scaling
   radial ring vertices toward the spline centerline according to radiusFn(t). */
function taperedTube(THREE, pts, tubSeg, radSeg, radiusFn) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const geo = new THREE.TubeGeometry(curve, tubSeg, 1, radSeg, false);
  const pos = geo.attributes.position;
  const ringVerts = radSeg + 1;
  for (let i = 0; i <= tubSeg; i++) {
    const t = i / tubSeg;
    const center = curve.getPointAt(t);
    const r = radiusFn(t);
    for (let j = 0; j < ringVerts; j++) {
      const idx = i * ringVerts + j;
      if (idx >= pos.count) break;
      const vx = pos.getX(idx);
      const vy = pos.getY(idx);
      const vz = pos.getZ(idx);
      pos.setXYZ(
        idx,
        center.x + (vx - center.x) * r,
        center.y + (vy - center.y) * r,
        center.z + (vz - center.z) * r,
      );
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function mergeGeos(THREE, geos) {
  const parts = geos.map((geometry) => (geometry.index ? geometry.toNonIndexed() : geometry));
  let length = 0;
  for (const geometry of parts) length += geometry.getAttribute("position").array.length;
  const positions = new Float32Array(length);
  const normals = new Float32Array(length);
  const uvs = new Float32Array((length / 3) * 2);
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

function horseBarrelGeo(THREE) {
  /* Smooth anatomical equine barrel/chest/croup via LatheGeometry rotated along Z. */
  const prof = [
    new THREE.Vector2(0.01, -0.74),
    new THREE.Vector2(0.24, -0.64),
    new THREE.Vector2(0.36, -0.44),
    new THREE.Vector2(0.37, -0.18),
    new THREE.Vector2(0.33, 0.14),
    new THREE.Vector2(0.37, 0.44),
    new THREE.Vector2(0.35, 0.64),
    new THREE.Vector2(0.22, 0.76),
    new THREE.Vector2(0.01, 0.80),
  ];
  const lathe = new THREE.LatheGeometry(prof, 18);
  lathe.rotateX(Math.PI / 2);
  lathe.scale(0.84, 1.08, 1.0);
  lathe.translate(0, 1.24, 0.02);
  lathe.computeVertexNormals();
  return lathe;
}

function animalGeos(THREE) {
  if (animal) return animal;

  const neckTube = taperedTube(
    THREE,
    [
      [0, 1.32, -0.52],
      [0, 1.62, -0.78],
      [0, 1.92, -1.04],
      [0, 2.08, -1.24],
    ],
    10,
    12,
    (t) => 0.27 * (1 - t * 0.42),
  );

  const headMuzzle = cyl(THREE, 0.10, 0.175, 0.56, 12, 0, 1.98, -1.44, -Math.PI / 2 - 0.34, 0, 0);

  const bodyGeo = mergeGeos(THREE, [
    horseBarrelGeo(THREE),
    /* Muscular shoulders & hindquarters */
    sph(THREE, 0.25, 0.88, 1.12, 1.0, -0.11, 1.22, -0.42),
    sph(THREE, 0.25, 0.88, 1.12, 1.0, 0.11, 1.22, -0.42),
    sph(THREE, 0.26, 0.9, 1.1, 1.05, -0.11, 1.28, 0.46),
    sph(THREE, 0.26, 0.9, 1.1, 1.05, 0.11, 1.28, 0.46),
    /* Withers crest + arched neck + sculpted cranium/muzzle/ears */
    sph(THREE, 0.21, 0.75, 1.0, 1.2, 0, 1.54, -0.46),
    neckTube,
    sph(THREE, 0.185, 0.86, 0.98, 1.16, 0, 2.07, -1.26, -0.2),
    headMuzzle,
    sph(THREE, 0.145, 0.82, 0.86, 1.1, 0, 1.96, -1.32, -0.25),
    /* Pointed alert horse ears */
    cone(THREE, 0.058, 0.21, 7, -0.095, 2.24, -1.19, 0.18, 0, 0.24),
    cone(THREE, 0.058, 0.21, 7, 0.095, 2.24, -1.19, 0.18, 0, -0.24),
  ]);
  const bodyCenter = centerOf(THREE, bodyGeo);

  /* Western saddle, cantle, pommel horn, stirrups & leather bridle/reins */
  const saddleGeo = mergeGeos(THREE, [
    box(THREE, 0.48, 0.09, 0.56, 0, 1.54, 0.03),
    new THREE.TorusGeometry(0.2, 0.042, 8, 14, Math.PI).rotateY(Math.PI / 2).rotateZ(-0.22).translate(0, 1.61, 0.24),
    cyl(THREE, 0.055, 0.075, 0.12, 8, 0, 1.65, -0.22, -0.15, 0, 0),
    box(THREE, 0.06, 0.42, 0.06, 0.29, 1.22, 0.03),
    box(THREE, 0.06, 0.42, 0.06, -0.29, 1.22, 0.03),
    /* Bridle noseband + cheek straps */
    new THREE.TorusGeometry(0.115, 0.018, 6, 12).rotateX(Math.PI / 2 - 0.35).translate(0, 1.90, -1.56),
    taperedTube(THREE, [[-0.14, 1.88, -1.52], [-0.22, 1.72, -0.95], [-0.14, 1.74, -0.24]], 8, 6, () => 0.016),
    taperedTube(THREE, [[0.14, 1.88, -1.52], [0.22, 1.72, -0.95], [0.14, 1.74, -0.24]], 8, 6, () => 0.016),
  ]);
  const saddleCenter = centerOf(THREE, saddleGeo);

  /* Flowing multi-lock curved mane crest */
  const maneGeo = mergeGeos(THREE, [
    cone(THREE, 0.11, 0.34, 7, 0, 0.16, 0.02, 1.05, 0, 0.08),
    cone(THREE, 0.12, 0.38, 7, 0.02, 0.06, 0.20, 1.25, 0, -0.06),
    cone(THREE, 0.12, 0.38, 7, -0.01, -0.06, 0.38, 1.38, 0, 0.08),
    cone(THREE, 0.10, 0.32, 7, 0.02, -0.18, 0.54, 1.48, 0, -0.06),
    cone(THREE, 0.08, 0.24, 7, 0, 0.22, -0.14, -0.45, 0, 0),
  ]);

  /* Sweeping S-curved sculpted horse tail */
  const tailGeo = mergeGeos(THREE, [
    taperedTube(
      THREE,
      [
        [0, 0, 0],
        [0, -0.05, 0.26],
        [0.02, -0.26, 0.50],
        [-0.02, -0.60, 0.64],
        [0, -0.84, 0.72],
      ],
      12,
      8,
      (t) => (t < 0.35 ? 0.09 + t * 0.18 : Math.max(0.02, 0.155 * (1 - (t - 0.35) / 0.65))),
    ),
    taperedTube(
      THREE,
      [
        [0, -0.04, 0.18],
        [0.09, -0.24, 0.42],
        [0.10, -0.56, 0.58],
      ],
      8,
      6,
      (t) => 0.085 * (1 - t * 0.75),
    ),
    taperedTube(
      THREE,
      [
        [0, -0.04, 0.18],
        [-0.08, -0.26, 0.44],
        [-0.09, -0.58, 0.60],
      ],
      8,
      6,
      (t) => 0.08 * (1 - t * 0.75),
    ),
  ]);

  /* Sculpted articulated leg geometries: upper thigh/forearm + knee/hock joint,
     cannon bone + fetlock (relative to knee y=-0.35), and beveled hoof. */
  const legUpper = mergeGeos(THREE, [
    cyl(THREE, 0.135, 0.092, 0.34, 10, 0, -0.16, 0.01),
    sph(THREE, 0.085, 0.95, 1.0, 1.05, 0, -0.35, 0.01),
  ]);
  const legLower = mergeGeos(THREE, [
    cyl(THREE, 0.068, 0.054, 0.40, 10, 0, -0.21, -0.01),
    sph(THREE, 0.066, 1.0, 1.0, 1.0, 0, -0.42, 0.01),
  ]);
  const legHoof = mergeGeos(THREE, [
    cyl(THREE, 0.056, 0.068, 0.08, 10, 0, -0.46, 0.01),
    cyl(THREE, 0.072, 0.112, 0.12, 10, 0, -0.55, 0.02),
  ]);

  animal = {
    bodyGeo,
    bodyCenter: { x: bodyCenter.x, y: bodyCenter.y, z: bodyCenter.z },
    saddleGeo,
    saddleCenter: { x: saddleCenter.x, y: saddleCenter.y, z: saddleCenter.z },
    maneGeo,
    tailGeo,
    legUpper,
    legLower,
    legHoof,
  };
  return animal;
}

function riderBits(THREE, style) {
  const bits = [
    /* Tapered athletic western torso + chest + broad shoulders + bent arms */
    cyl(THREE, 0.21, 0.155, 0.46, 12, 0, 1.80, 0.02),
    sph(THREE, 0.13, 1.05, 0.92, 1.05, -0.22, 1.99, 0.02),
    sph(THREE, 0.13, 1.05, 0.92, 1.05, 0.22, 1.99, 0.02),
    cap(THREE, 0.056, 0.28, -0.25, 1.82, -0.04, 0.42, 0, 0.16),
    cap(THREE, 0.056, 0.28, 0.25, 1.82, -0.04, 0.42, 0, -0.16),
    cap(THREE, 0.048, 0.24, -0.20, 1.71, -0.18, 1.05, 0, -0.15),
    cap(THREE, 0.048, 0.24, 0.20, 1.71, -0.18, 1.05, 0, 0.15),
  ];
  if (style === "duster") {
    bits.push(box(THREE, 0.46, 0.14, 0.26, 0, 2.02, 0.02));
  } else if (style === "short") {
    bits.push(box(THREE, 0.46, 0.28, 0.28, 0, 1.79, 0.04));
  } else if (style === "poncho") {
    bits.push(new THREE.CylinderGeometry(0.19, 0.46, 0.48, 12, 1, true).translate(0, 1.93, 0.04));
    bits.push(new THREE.TorusGeometry(0.46, 0.024, 6, 16).rotateX(Math.PI / 2).translate(0, 1.69, 0.04));
    bits.push(box(THREE, 0.54, 0.30, 0.09, 0, 1.70, 0.30));
  } else if (style === "vest") {
    bits.push(box(THREE, 0.32, 0.38, 0.18, 0, 1.86, 0.06));
  } else if (style === "coat") {
    bits.push(box(THREE, 0.44, 0.72, 0.22, 0, 1.66, 0.12));
  } else if (style === "cape") {
    bits.push(box(THREE, 0.62, 0.18, 0.34, 0, 2.02, 0.06, 0.35));
  } else if (style === "bolero") {
    bits.push(box(THREE, 0.56, 0.20, 0.28, 0, 2.01, 0.02));
  } else if (style === "halfponcho") {
    bits.push(new THREE.CylinderGeometry(0.19, 0.42, 0.42, 10, 1, true).translate(0.06, 1.98, 0.06));
    bits.push(box(THREE, 0.26, 0.54, 0.10, 0.32, 1.64, 0.16));
  }
  /* Thighs & western riding boots */
  bits.push(cap(THREE, 0.072, 0.38, -0.18, 1.44, 0.05, 0.18, 0, 0.06));
  bits.push(cap(THREE, 0.072, 0.38, 0.18, 1.44, 0.05, 0.18, 0, -0.06));
  bits.push(cyl(THREE, 0.058, 0.052, 0.30, 10, -0.21, 1.18, 0.10, 0.08, 0, 0.04));
  bits.push(cyl(THREE, 0.058, 0.052, 0.30, 10, 0.21, 1.18, 0.10, 0.08, 0, -0.04));
  return bits;
}

function hatBits(THREE, look) {
  let brimTilt = 0.03;
  if (look.hat === "upturn") brimTilt = 0.32;
  else if (look.hat === "slouch") brimTilt = -0.22;
  else if (look.hat === "cattle") brimTilt = 0.10;
  else if (look.hat === "pipe") brimTilt = 0;

  const hs = 1.12;
  const brim = look.brim * hs;
  const crownR = look.crownR * hs;
  const crownH = look.crownH * hs;

  /* Sculpted curved Stetson brim: curled up on left/right sides, gently dipped front/back */
  const brimGeo = new THREE.CylinderGeometry(brim, brim, 0.036, 28, 2);
  const pos = brimGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const sideLift = Math.pow(Math.min(1, Math.abs(vx) / Math.max(0.05, brim)), 1.7) * 0.105;
    const frontDip = (vz / Math.max(0.05, brim)) * 0.025;
    pos.setY(i, vy + sideLift + frontDip);
  }
  brimGeo.computeVertexNormals();
  brimGeo.rotateX(brimTilt);
  brimGeo.translate(0, 2.52, -0.03);

  const bits = [brimGeo];
  if (look.hat === "pinch") {
    bits.push(cyl(THREE, crownR * 0.72, crownR, crownH, 16, 0, 2.54 + crownH * 0.5, -0.03));
  } else {
    bits.push(cyl(THREE, crownR * look.crownTaper, crownR, crownH, 24, 0, 2.54 + crownH * 0.5, -0.03));
  }
  return bits;
}

/* Golden Spin emblem texture (spiral + steel-ball core). */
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
  const bloom = ctx.createRadialGradient(cx, cy, 8, cx, cy, 118);
  bloom.addColorStop(0, "rgba(255,238,175,0.96)");
  bloom.addColorStop(0.45, "rgba(255,196,70,0.58)");
  bloom.addColorStop(1, "rgba(255,160,40,0)");
  ctx.fillStyle = bloom;
  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.fill();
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
    ctx.strokeStyle = arm === 0 ? "rgba(255,248,210,0.96)" : "rgba(255,204,76,0.9)";
    ctx.lineWidth = 10 - arm * 1.5;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,236,155,0.6)";
    ctx.lineWidth = 3.5;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.setLineDash([10, 8]);
  ctx.arc(cx, cy, 108, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,216,100,0.88)";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.setLineDash([]);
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
      haloOuter: new THREE.TorusGeometry(1.48, 0.044, 10, 48),
      haloInner: new THREE.TorusGeometry(1.12, 0.032, 8, 40),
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

  const accentMat = emblemMat.clone();
  accentMat.opacity = 0;
  const accent = new THREE.Mesh(gg.disc, accentMat);
  accent.rotation.x = -Math.PI / 2;
  accent.scale.setScalar(0.72);
  accent.position.y = 0.08;
  root.add(accent);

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

  /* v7.33.0 Route A: tilted luminous 3D orbital halo rings around horse & rider. */
  const haloMatA = new THREE.MeshBasicMaterial({
    color: 0xffe88a,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const haloA = new THREE.Mesh(gg.haloOuter, haloMatA);
  haloA.position.y = 0.15;
  haloA.rotation.set(0.42, 0.2, -0.32);
  root.add(haloA);

  const haloMatB = new THREE.MeshBasicMaterial({
    color: 0xffc94a,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  });
  const haloB = new THREE.Mesh(gg.haloInner, haloMatB);
  haloB.position.y = 0.12;
  haloB.rotation.set(-0.38, -0.2, 0.36);
  root.add(haloB);

  root.visible = false;
  root.userData.emblemMat = emblemMat;
  root.userData.accentMat = accentMat;
  root.userData.emblem = emblem;
  root.userData.accent = accent;
  root.userData.pulseRing = pulseRing;
  root.userData.pulseMat = ringMat;
  root.userData.rippleRing = rippleRing;
  root.userData.rippleMat = rippleMat;
  root.userData.haloRings = [
    { mesh: haloA, mat: haloMatA, spin: 2.2 },
    { mesh: haloB, mat: haloMatB, spin: -2.8 },
  ];
  root.userData.igniteAt = 0;
  root.userData.material = emblemMat;
  root.userData.materials = [emblemMat, accentMat, ringMat, rippleMat, haloMatA, haloMatB];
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
function clothTexture(THREE, kind) {
  const key = kind || "weave";
  if (clothMaps.has(key)) return clothMaps.get(key);
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (key === "stars") {
    ctx.fillStyle = "#7a90a8";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#ffffff";
    for (const [cx, cy] of [[32, 32], [96, 96], [96, 28], [28, 96]]) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 15 : 6.5;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        else ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    }
  } else {
    const image = ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = (y * size + x) * 4;
        let v = 0.96;
        if (key === "stripe") {
          v = (x % 32) < 15 ? 0.84 : 1;
        } else if (key === "poncho") {
          const d = (x + y) % 48;
          const e = (x - y + size) % 48;
          v = d < 9 ? 0.78 : e < 9 ? 0.88 : 1;
        } else if (key === "quilt") {
          v = (x % 32 < 2 || y % 32 < 2) ? 0.8 : 1;
        } else if (key === "leather") {
          const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
          v = 0.88 + (n - Math.floor(n)) * 0.1;
        } else {
          v = 0.93 + (Math.sin(x * 1.7) + Math.cos(y * 1.9)) * 0.025;
        }
        const c = Math.max(185, Math.min(255, Math.round(v * 255)));
        image.data[i] = c;
        image.data[i + 1] = c;
        image.data[i + 2] = c;
        image.data[i + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.4, 2.4);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  clothMaps.set(key, texture);
  return texture;
}

export function createHorse(THREE, paletteIndex, lowDetail) {
  const low = !!lowDetail;
  const pidx = ((paletteIndex % PALETTES.length) + PALETTES.length) % PALETTES.length;
  const palette = PALETTES[pidx];
  const look = LOOKS[paletteIndex % LOOKS.length];
  const geos = animalGeos(THREE);
  const ink = celOutlineMat(THREE);
  const inks = [];

  let coat = pbrMat(THREE, palette.coat, { bands: 4 });
  const dark = pbrMat(THREE, palette.dark, { bands: 3 });
  const maneMat = pbrMat(THREE, palette.mane, { bands: 3 });
  const clothMap = clothTexture(THREE, look.pattern || "weave");
  const leatherMap = clothTexture(THREE, "leather");
  let cloth = pbrMat(THREE, palette.cloth, { bands: 3, map: clothMap });
  /* Clone player-only coat/cloth so hit-flash emissive never mutates shared cached materials. */
  if (!low) {
    coat = coat.clone();
    cloth = cloth.clone();
  }
  const gold = pbrMat(THREE, look.accent || 0xf2c95a, { roughness: 0.25, metalness: 0.86 });
  const leather = pbrMat(THREE, palette.hat, { bands: 3, map: leatherMap });
  const panelMat = toonMat(THREE, palette.cloth, { bands: 3, side: THREE.DoubleSide, map: clothMap });
  const accentPanel = toonMat(THREE, look.accent || 0xf2c95a, {
    bands: 3,
    side: THREE.DoubleSide,
    emissive: 0x5c3e08,
    emissiveIntensity: 0.35,
  });
  const skin = pbrMat(THREE, palette.skin, { bands: 3 });
  const hairMat = pbrMat(THREE, palette.hair || 0xf4cf68, { bands: 3 });

  function place(parent, geometry, material, x, y, z, opts) {
    const settings = opts || {};
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = settings.shadow === true;
    mesh.receiveShadow = false;
    parent.add(mesh);
    /* Route A: both player and rivals get sepia-ink outlines on primary forms
       so opponents look cleanly cel-shaded too (only minor limbs/trims skip). */
    const wantInk = settings.ink === true || (!low && settings.ink !== false);
    if (wantInk) {
      const shell = new THREE.Mesh(geometry, ink);
      shell.position.set(x, y, z);
      shell.scale.setScalar(settings.inkScale || 1.045);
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

  const riderPivot = new THREE.Group();
  riderPivot.position.set(0, HIP_Y, HIP_Z);
  body.add(riderPivot);
  function placeRider(geometry, material, x, y, z, opts) {
    return place(riderPivot, geometry, material, x, y - HIP_Y, z - HIP_Z, opts);
  }

  const bodyCenter = geos.bodyCenter;
  place(body, geos.bodyGeo, coat, bodyCenter.x, bodyCenter.y, bodyCenter.z, { ink: true, inkScale: 1.042, shadow: !low });
  /* Nose muzzle & saddle */
  place(body, cyl(THREE, 0.088, 0.105, 0.14, 10, 0, 0, 0, Math.PI / 2 - 0.34, 0, 0), dark, 0, 1.88, -1.66, {
    inkScale: 1.04,
    shadow: false,
  });
  const sc = geos.saddleCenter;
  place(body, geos.saddleGeo, leather, sc.x, sc.y, sc.z, { ink: false, shadow: false });
  place(body, box(THREE, 0.64, 0.045, 0.80, 0, 0, 0), cloth, 0, 1.51, 0.03, { ink: false, shadow: false });
  place(body, box(THREE, 0.66, 0.025, 0.82, 0, 0, 0), gold, 0, 1.48, 0.03, { ink: false, shadow: false });

  const manePivot = new THREE.Group();
  manePivot.position.set(0, 1.9, -0.92);
  body.add(manePivot);
  place(manePivot, geos.maneGeo, maneMat, 0, 0, 0, { shadow: false, inkScale: 1.04 });

  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 1.40, 0.74);
  body.add(tailPivot);
  place(tailPivot, geos.tailGeo, maneMat, 0, 0, 0, { ink: true, shadow: false, inkScale: 1.045 });

  /* Indices: 0 LF, 1 RF, 2 LH, 3 RH (−Z is forward / head). */
  const legs = [];
  const legWhere = [
    [-0.2, -0.46],
    [0.2, -0.46],
    [-0.2, 0.44],
    [0.2, 0.44],
  ];
  const legOffset = [0, Math.PI, Math.PI, 0];
  const legIsHind = [false, false, true, true];
  for (const spot of legWhere) {
    const upperPivot = new THREE.Group();
    upperPivot.position.set(spot[0], 1.04, spot[1]);
    body.add(upperPivot);
    place(upperPivot, geos.legUpper, coat, 0, 0, 0, { inkScale: 1.04, shadow: !low });
    const lowerPivot = new THREE.Group();
    lowerPivot.position.set(0, -0.35, 0);
    upperPivot.add(lowerPivot);
    place(lowerPivot, geos.legLower, coat, 0, 0, 0, { inkScale: 1.04, shadow: false });
    place(lowerPivot, geos.legHoof, dark, 0, 0, 0, { inkScale: 1.04, shadow: false });
    legs.push({ upper: upperPivot, lower: lowerPivot });
  }

  const riderGeo = mergeGeos(THREE, riderBits(THREE, look.style));
  riderGeo.scale(look.shoulder || 1, 1, 1);
  const riderCenter = centerOf(THREE, riderGeo);
  placeRider(riderGeo, cloth, riderCenter.x, riderCenter.y, riderCenter.z, { ink: true, inkScale: 1.045, shadow: !low });
  placeRider(cap(THREE, 0.075, 0.18, 0, 2.12, -0.01), skin, 0, 0, 0, { inkScale: 1.03, shadow: false });
  placeRider(sph(THREE, 0.155, 0.96, 1.08, 1.0, 0, 0, 0), skin, 0, 2.30, -0.02, { ink: true, inkScale: 1.035, shadow: false });

  /* Windswept stylized anime hair peeking beneath the hat back */
  let hairPivot = null;
  if (!low) {
    hairPivot = new THREE.Group();
    hairPivot.position.set(0, 2.36 - HIP_Y, 0.09 - HIP_Z);
    riderPivot.add(hairPivot);
    const hairGeo = mergeGeos(THREE, [
      cone(THREE, 0.075, 0.28, 6, -0.09, -0.02, 0.06, 0.85, 0, 0.35),
      cone(THREE, 0.085, 0.32, 6, 0, -0.01, 0.08, 0.92, 0, 0),
      cone(THREE, 0.075, 0.28, 6, 0.09, -0.02, 0.06, 0.85, 0, -0.35),
    ]);
    place(hairPivot, hairGeo, hairMat, 0, 0, 0, { inkScale: 1.04, shadow: false });
  }

  const hatGeo = mergeGeos(THREE, hatBits(THREE, look));
  const hatCenter = centerOf(THREE, hatGeo);
  placeRider(hatGeo, pidx === 0 ? cloth : leather, hatCenter.x, hatCenter.y, hatCenter.z, { ink: true, inkScale: 1.038, shadow: !low });
  placeRider(cyl(THREE, look.crownR * 1.16, look.crownR * 1.16, 0.048, 24, 0, 2.54 + look.crownH * 0.22, -0.03), gold, 0, 0, 0, {
    shadow: false,
    ink: false,
  });
  if (pidx === 0) {
    /* Hero horseshoe crest mounted at cap back for chase-camera readability. */
    const crestGeo = cached("heroCrest", () => {
      const g = new THREE.TorusGeometry(0.08, 0.022, 6, 12, Math.PI * 1.45);
      g.rotateZ(-Math.PI * 0.22);
      return g;
    });
    placeRider(crestGeo, gold, 0, 2.52, 0.14, { shadow: false, ink: false });
  } else if (pidx === 1) {
    /* Rival 1 (Gyro style): emerald belt pouches clipped to hips. */
    const emerald = pbrMat(THREE, 0x2ca862, { bands: 3, roughness: 0.35, metalness: 0.4 });
    placeRider(cyl(THREE, 0.075, 0.075, 0.14, 10, 0, 0, 0), emerald, -0.25, 1.72, 0.04, { shadow: false, inkScale: 1.05 });
    placeRider(cyl(THREE, 0.075, 0.075, 0.14, 10, 0, 0, 0), emerald, 0.25, 1.72, 0.04, { shadow: false, inkScale: 1.05 });
  } else if (pidx === 2) {
    /* Rival 2 (Diego style): racing helmet visor trim. */
    placeRider(box(THREE, 0.28, 0.03, 0.12, 0, 0, 0), gold, 0, 2.46, -0.18, { shadow: false, ink: false });
  }

  const coatTails = [];
  if (!low && look.style === "duster") {
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.16, 1.96 - HIP_Y, 0.16 - HIP_Z);
      riderPivot.add(pivot);
      const tail = box(THREE, 0.2, 0.045, 0.96, 0, -0.08, 0.48, 0.2);
      place(pivot, tail, cloth, 0, 0, 0, { shadow: false, inkScale: 1.04 });
      coatTails.push(pivot);
    }
  }

  let scarfPivot = null;
  if (!low && (look.scarf === "long" || look.scarf === "wrap")) {
    scarfPivot = new THREE.Group();
    scarfPivot.position.set(0, 2.1 - HIP_Y, 0.04 - HIP_Z);
    riderPivot.add(scarfPivot);
    const scarfMat = pbrMat(THREE, look.scarfColor, { bands: 3, map: clothMap });
    const scarfGeo = look.scarf === "long"
      ? box(THREE, 0.14, 0.042, 1.15, 0.26, -0.02, 0.56)
      : box(THREE, 0.42, 0.26, 0.2, 0, 0.02, 0.08);
    place(scarfPivot, scarfGeo, scarfMat, 0, 0, 0, { shadow: false, inkScale: 1.03 });
  } else if (!low && (look.scarf === "knot" || look.scarf === "band")) {
    const knot = look.scarf === "knot"
      ? box(THREE, 0.3, 0.1, 0.22, 0, 2.08, 0.04)
      : box(THREE, 0.36, 0.07, 0.16, 0, 2.06, 0.06);
    const knotCenter = centerOf(THREE, knot);
    placeRider(knot, pbrMat(THREE, look.scarfColor, { bands: 3, map: clothMap }), knotCenter.x, knotCenter.y, knotCenter.z, {
      shadow: false,
      inkScale: 1.04,
    });
  }

  const clothPanels = [];
  function addPanel(width, length, x, y, z, base, phase, segX = 6, segY = 8) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y - HIP_Y, z - HIP_Z);
    pivot.rotation.x = base;
    riderPivot.add(pivot);
    const geo = new THREE.PlaneGeometry(width, length, segX, segY);
    geo.translate(0, -length / 2, 0);
    const positions = geo.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const t = -positions.getY(i) / Math.max(0.001, length);
      positions.setX(i, positions.getX(i) * (0.64 + 0.44 * t));
    }
    geo.computeVertexNormals();
    const basePos = new Float32Array(positions.array);
    const panel = new THREE.Mesh(geo, panelMat);
    panel.castShadow = !low;
    pivot.add(panel);
    const hem = new THREE.Mesh(new THREE.PlaneGeometry(width * 1.06, 0.058), accentPanel);
    hem.position.set(0, -length + 0.029, 0.004);
    pivot.add(hem);
    clothPanels.push({ pivot, base, phase, geo, basePos, length });
  }
  if (look.cape) {
    const len = (look.cape === 2 ? 1.12 : 0.85) * (look.coat || 1);
    addPanel(low ? 0.62 : 0.78, len, 0, 1.98, 0.2, -0.22, 0.4, low ? 3 : 6, low ? 4 : 8);
  }
  if (!low && look.coat) {
    const len = 0.9 * look.coat;
    addPanel(0.24, len, -0.22, 1.9, 0.14, 0.12, 1.1, 2, 4);
    addPanel(0.24, len, 0.22, 1.9, 0.14, 0.12, 2.3, 2, 4);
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

  group.userData.paletteIndex = paletteIndex;
  const goldRing = makeGoldRing(THREE);
  group.add(goldRing);
  let goldGlow = null;
  if (!low) {
    goldGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: goldGlowTexture(THREE),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
      toneMapped: false,
    }));
    goldGlow.scale.set(4.4, 3.2, 1);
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
  let bankAngle = 0;
  function animate(phase, speed, stumble, flourish, dt, ringLevel, extra) {
    const ex = extra || {};
    const steer = ex.steer || 0;
    const recoil = ex.recoil || 0;
    const hitFlash = ex.hitFlash || 0;
    const hitFlashColor = ex.hitFlashColor || 0xffb866;

    const surge = typeof ringLevel === "number" ? Math.max(0, Math.min(1, ringLevel)) : 0;
    const speedK = Math.max(0, Math.min(1, (speed - 5) / 16));
    const gait = Math.min(1.2, Math.max(0.32, 0.35 + speedK * 0.55 + surge * 0.35));
    const stride = Math.min(1, gait);
    const leanTarget = -(0.06 + 0.16 * speedK + 0.14 * surge) + (stumble ? 0.1 : 0);
    const pitchTarget = -(0.015 + 0.055 * speedK + 0.07 * surge);
    const bankTarget = Math.max(-0.22, Math.min(0.22, -steer * 0.55));
    if (dt > 0) {
      riderLean += (leanTarget - riderLean) * (1 - Math.exp(-7 * dt));
      bodyPitch += (pitchTarget - bodyPitch) * (1 - Math.exp(-6 * dt));
      bankAngle += (bankTarget - bankAngle) * (1 - Math.exp(-9 * dt));
    }
    const lift = Math.sin(phase);
    const bob = (0.028 + 0.04 * stride + 0.05 * surge) * (0.35 + Math.max(0, -lift) * 0.9)
      + Math.abs(Math.sin(phase * 2)) * 0.02 * stride;
    body.position.y = bob + (stumble ? -0.1 : 0);
    const gaitRoll = Math.sin(phase * 0.5) * (0.018 - 0.008 * speedK) * stride * (1 - surge * 0.7);
    body.rotation.x = Math.sin(phase) * 0.04 * stride
      + bodyPitch + recoil * 0.22 + (stumble ? Math.sin(phase * 4.5) * 0.07 : 0);
    body.rotation.z = gaitRoll + bankAngle + (stumble ? Math.sin(phase * 5.2) * 0.1 : 0);
    body.rotation.y = 0;
    riderPivot.rotation.x = riderLean + recoil * 0.26 + Math.sin(phase) * 0.012 * stride;
    riderPivot.rotation.z = -gaitRoll * 0.35 - bankAngle * 0.35 + (stumble ? Math.sin(phase * 5.2) * 0.05 : 0);
    riderPivot.position.y = HIP_Y - bob * 0.22;
    group.userData.bodyRoll = body.rotation.z;
    group.userData.riderLean = riderLean;
    manePivot.rotation.x = -0.10 - 0.16 * surge + Math.sin(phase * 2) * 0.28 * gait;
    manePivot.rotation.z = Math.sin(phase) * 0.05 * gait;
    tailPivot.rotation.x = 0.24 - 0.18 * surge + Math.sin(phase * 2 + 0.7) * 0.42 * gait;
    tailPivot.rotation.z = Math.sin(phase + 0.4) * 0.08 * gait;
    for (let i = 0; i < legs.length; i++) {
      const hind = legIsHind[i];
      const amp = (hind ? 1.08 : 0.95) * (0.7 + 0.32 * stride + 0.22 * surge);
      let swing = Math.sin(phase + legOffset[i]) * amp;
      if (stumble) swing += Math.sin(phase * 4.2 + i * 1.4) * 0.18;
      legs[i].upper.rotation.x = swing;
      const bend = Math.max(0, Math.cos(phase + legOffset[i]));
      legs[i].lower.rotation.x = hind
        ? -bend * (0.62 + 0.30 * stride)
        : bend * (0.72 + 0.35 * stride) + recoil * 0.45;
    }
    if (!low) {
      if (hitFlash > 0.01) {
        coat.emissive.setHex(hitFlashColor);
        cloth.emissive.setHex(hitFlashColor);
        coat.emissiveIntensity = hitFlash * 0.9;
        cloth.emissiveIntensity = hitFlash * 0.9;
      } else if (coat.emissiveIntensity !== 0) {
        coat.emissiveIntensity = 0;
        cloth.emissiveIntensity = 0;
      }
    }
    for (let i = 0; i < coatTails.length; i++) {
      const sign = i === 0 ? 1 : -1;
      coatTails[i].rotation.x = 0.22 + 0.15 * surge + Math.sin(phase * 2 + i) * 0.32 * gait;
      coatTails[i].rotation.z = sign * (0.12 + Math.sin(phase * 2) * 0.1 * gait);
    }
    if (hairPivot) {
      hairPivot.rotation.x = 0.12 + 0.22 * surge + Math.sin(phase * 2.2) * 0.14 * gait;
      hairPivot.rotation.z = Math.sin(phase * 1.3) * 0.08 * gait;
    }
    if (scarfPivot) {
      scarfPivot.rotation.y = Math.sin(phase * 2) * 0.18 * gait;
      scarfPivot.rotation.z = 0.18 + 0.12 * surge;
      scarfPivot.rotation.x = -0.08 * surge + Math.sin(phase) * 0.1 * gait;
    }
    for (let i = 0; i < clothPanels.length; i++) {
      const panel = clothPanels[i];
      panel.pivot.rotation.x = panel.base
        + Math.sin(phase * 2.1 + panel.phase) * 0.10 * gait
        + flourish * 0.32
        + surge * 0.26;
      panel.pivot.rotation.z = Math.sin(phase * 1.6 + panel.phase) * 0.05 * gait;
      if (!low && panel.geo && panel.basePos) {
        const posAttr = panel.geo.attributes.position;
        const bp = panel.basePos;
        const lenInv = 1 / Math.max(0.001, panel.length);
        const amp = 0.075 + 0.065 * gait + 0.07 * surge;
        for (let vi = 0; vi < posAttr.count; vi++) {
          const i3 = vi * 3;
          const t = Math.max(0, Math.min(1, -bp[i3 + 1] * lenInv));
          const wave = Math.sin(phase * 2.5 - t * 4.4 + bp[i3] * 2.1 + panel.phase) * amp * t;
          posAttr.setZ(vi, bp[i3 + 2] + wave);
        }
        posAttr.needsUpdate = true;
      }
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
    const haloRings = goldRing.userData.haloRings;
    if (ringOn) {
      const em = goldRing.userData.emblemMat;
      const ac = goldRing.userData.accentMat;
      const igniteAge = (performance.now() - (goldRing.userData.igniteAt || 0)) / 1000;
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
      if (haloRings) {
        for (let hi = 0; hi < haloRings.length; hi++) {
          const h = haloRings[hi];
          h.mesh.rotation.z += dt * h.spin * (0.8 + k);
          h.mat.opacity = (0.72 - hi * 0.14) * k;
        }
      }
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
      if (haloRings) {
        for (let hi = 0; hi < haloRings.length; hi++) haloRings[hi].mat.opacity = 0;
      }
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
