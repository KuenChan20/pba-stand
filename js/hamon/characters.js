import * as THREE from 'three';
import { pbrMat, celOutlineMat } from '../race3d/shade.js';

const geoCache = new Map();
function g(key, factory) {
  let geo = geoCache.get(key);
  if (!geo) {
    geo = factory();
    geo.userData._hamonCached = true;
    geoCache.set(key, geo);
  }
  return geo;
}

export function clearCharacterCaches() {
  for (const geo of geoCache.values()) {
    try { geo.dispose(); } catch (e) {}
  }
  geoCache.clear();
}

function addCelOutline(ThreeNs, mesh, scale = 1.045, color) {
  const out = new ThreeNs.Mesh(mesh.geometry, celOutlineMat(ThreeNs, color));
  out.scale.setScalar(scale);
  out.castShadow = false;
  out.receiveShadow = false;
  mesh.add(out);
  return out;
}

function mat(color, opts = {}) {
  return pbrMat(THREE, color, { bands: 3, ...opts });
}

function addMesh(parent, geo, material, x, y, z, rx = 0, ry = 0, rz = 0, outline = true, shadowCast = false) {
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = shadowCast;
  mesh.receiveShadow = false;
  if (outline) addCelOutline(THREE, mesh, 1.05, 0x0c0a14);
  parent.add(mesh);
  return mesh;
}

export const CHARACTER_ROSTER = {
  hamon: [
    { id: 'jonathan', name: '藍焰勇者', tag: '波紋直拳', color: '#22469c' },
    { id: 'zeppeli',  name: '紳士導師', tag: '格紋禮帽', color: '#322854' },
    { id: 'caesar',   name: '氣泡貴族', tag: '幾何頭帶', color: '#2678b8' },
    { id: 'lisa',     name: '紅巾宗師', tag: '緋紅長巾', color: '#8e1c38' },
    { id: 'joseph',   name: '機智戰士', tag: '護目戰衣', color: '#2e6b54' }
  ],
  vampire: [
    { id: 'dio',      name: '血色貴族', tag: '金髮披風', color: '#5c1434' },
    { id: 'mask',     name: '石鬼使徒', tag: '石面鎧甲', color: '#421a3a' },
    { id: 'knight',   name: '暗黑騎士', tag: '角盔黑甲', color: '#222230' },
    { id: 'pillar',   name: '古代戰神', tag: '古銅圖騰', color: '#583226' },
    { id: 'phantom',  name: '暗影伯爵', tag: '單片魔鏡', color: '#2a1842' }
  ]
};

const texCache = new Map();
function faceTexture(role) {
  if (texCache.has(role)) return texCache.get(role);
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.scale(2, 2);
  const isVamp = ['dio', 'mask', 'knight', 'pillar', 'phantom'].includes(role);
  const baseMap = { mask: '#8a8f9a', knight: '#2e303c', pillar: '#b67d56', dio: '#ece2da', phantom: '#ddd6e4' };
  ctx.fillStyle = baseMap[role] || '#dca87a';
  ctx.fillRect(0, 0, 128, 128);
  const cx = 64;
  if (role === 'mask' || role === 'knight') {
    ctx.strokeStyle = role === 'knight' ? '#b8943a' : '#383c48';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, 38); ctx.lineTo(cx, 88); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 14, 52); ctx.lineTo(cx + 14, 52); ctx.stroke();
    ctx.fillStyle = '#12121a';
    ctx.fillRect(cx - 14, 56, 10, 6); ctx.fillRect(cx + 4, 56, 10, 6);
    ctx.fillStyle = role === 'knight' ? '#ff9830' : '#ff2848';
    ctx.fillRect(cx - 10, 58, 3, 3); ctx.fillRect(cx + 7, 58, 3, 3);
    ctx.fillStyle = '#cfd4e0';
    for (let i = -10; i <= 10; i += 5) ctx.fillRect(cx + i - 1, 79, 2, 7);
  } else {
    ctx.fillStyle = 'rgba(30, 14, 24, 0.14)';
    ctx.fillRect(cx - 18, 49, 36, 7);
    ctx.fillStyle = isVamp ? '#d4a438' : role === 'caesar' ? '#c89e38' : '#181a2c';
    ctx.fillRect(cx - 15, 51, 11, 4); ctx.fillRect(cx + 4, 51, 11, 4);
    ctx.fillStyle = '#f8f8ff';
    ctx.fillRect(cx - 13, 58, 8, 5); ctx.fillRect(cx + 5, 58, 8, 5);
    ctx.fillStyle = isVamp ? '#d82038' : role === 'caesar' ? '#249868' : '#2468d8';
    ctx.fillRect(cx - 10, 58, 4, 5); ctx.fillRect(cx + 8, 58, 4, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 10, 58.5, 1.8, 1.8); ctx.fillRect(cx + 8, 58.5, 1.8, 1.8);
    ctx.strokeStyle = 'rgba(28, 14, 22, 0.42)'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(cx - 16, 68); ctx.lineTo(cx - 12, 74); ctx.moveTo(cx + 16, 68); ctx.lineTo(cx + 12, 74); ctx.stroke();
    if (role === 'lisa') {
      ctx.fillStyle = '#18141c';
      ctx.fillRect(cx - 15, 56, 12, 8); ctx.fillRect(cx + 3, 56, 12, 8); ctx.fillRect(cx - 3, 58, 6, 2);
    } else if (role === 'phantom') {
      ctx.strokeStyle = '#e6be4a'; ctx.lineWidth = 2; ctx.strokeRect(cx + 4, 55, 11, 9);
      ctx.fillStyle = 'rgba(200, 90, 255, 0.45)'; ctx.fillRect(cx + 5, 56, 9, 7);
    } else if (role === 'caesar') {
      ctx.fillStyle = '#2090d8'; ctx.fillRect(cx - 14, 67, 5, 3); ctx.fillRect(cx + 9, 67, 5, 3);
    } else if (role === 'pillar') {
      ctx.fillStyle = '#d83828'; ctx.fillRect(cx - 15, 65, 6, 4); ctx.fillRect(cx + 9, 65, 6, 4);
    }
    ctx.strokeStyle = 'rgba(28, 16, 18, 0.65)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx, 62); ctx.lineTo(cx - 2, 72); ctx.lineTo(cx + 1, 73); ctx.stroke();
    if (role === 'zeppeli') {
      ctx.fillStyle = '#181620';
      ctx.fillRect(cx - 11, 75, 22, 3); ctx.fillRect(cx - 13, 73, 4, 4); ctx.fillRect(cx + 9, 73, 4, 4);
    } else {
      ctx.strokeStyle = isVamp ? '#7a1c28' : '#583024';
      ctx.beginPath(); ctx.moveTo(cx - 6, 80); ctx.quadraticCurveTo(cx, isVamp ? 83 : 79, cx + 7, isVamp ? 77 : 80); ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(role, tex);
  return tex;
}

function checkerHatTexture() {
  if (texCache.has('zeppeli_hat')) return texCache.get('zeppeli_hat');
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 16; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? '#f4f0e8' : '#14121c';
      ctx.fillRect(x * 8, y * 16, 8, 16);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set('zeppeli_hat', tex);
  return tex;
}

const PALETTES = {
  jonathan: { skin: 0xdca87a, hair: 0x1b2c6b, coat: 0x22469c, shirt: 0x1a3374, pants: 0x1c2c58, boot: 0x56321a, accent: 0xe6be4a },
  zeppeli:  { skin: 0xdca87a, hair: 0x241d28, coat: 0x322854, shirt: 0xeae4d6, pants: 0x241f3c, boot: 0x281e1c, accent: 0xc82838 },
  caesar:   { skin: 0xdfb082, hair: 0xf0cc5c, coat: 0x2678b8, shirt: 0xf4eee0, pants: 0x204878, boot: 0x3b2a22, accent: 0x6ce8ff },
  lisa:     { skin: 0xe2b68c, hair: 0x14131c, coat: 0x8e1c38, shirt: 0x1c1824, pants: 0x1a1622, boot: 0x24181c, accent: 0xe8b848 },
  joseph:   { skin: 0xd8a274, hair: 0x3a261c, coat: 0x2e6b54, shirt: 0x1e2c26, pants: 0x3c342a, boot: 0x482c1a, accent: 0xd8a842 },
  dio:      { skin: 0xece2da, hair: 0xf7d85e, coat: 0x5c1434, shirt: 0xf0e8da, pants: 0x321024, boot: 0x241018, accent: 0xe6be4a },
  mask:     { skin: 0x8a8f9a, hair: 0x20182e, coat: 0x421a3a, shirt: 0x281026, pants: 0x1c1022, boot: 0x1a141c, accent: 0x9aa4b8 },
  knight:   { skin: 0x2e303c, hair: 0x181822, coat: 0x222230, shirt: 0x161620, pants: 0x181824, boot: 0x121218, accent: 0xc89a38 },
  pillar:   { skin: 0xb67d56, hair: 0x521828, coat: 0x583226, shirt: 0xa86e48, pants: 0x2c1a18, boot: 0x3a2418, accent: 0xe6be4a },
  phantom:  { skin: 0xddd6e4, hair: 0x241838, coat: 0x2a1842, shirt: 0x1c142a, pants: 0x181224, boot: 0x141018, accent: 0xb868ff }
};

export function createFighter(kind, skinConfig = null, archetype = null, opts = {}) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.name = 'body';
  root.add(body);

  const lite = !!opts.liteOutline;
  const det = !lite;
  const isHamon = kind === 'hamon';
  const mat = (color, o = {}) => pbrMat(THREE, color, {
    bands: 3,
    rimColor: isHamon ? 0xffe28a : 0xff628c,
    rimStrength: 0.42,
    shadowTint: isHamon ? 0x241d42 : 0x2e122c,
    ...o,
  });
  const role = archetype || (isHamon ? 'jonathan' : 'dio');
  const pal = PALETTES[role] || PALETTES.jonathan;
  const sk = skinConfig || {};

  const skin = mat(sk.skinTone ?? pal.skin, { roughness: 0.6 });
  const faceMat = mat(0xffffff, { map: faceTexture(role), roughness: 0.58 });
  const hair = mat(sk.hairColor ?? pal.hair, { roughness: 0.8 });
  const coat = mat(sk.coatColor ?? pal.coat, { roughness: 0.68 });
  const shirt = mat(sk.shirtColor ?? pal.shirt, { roughness: 0.65 });
  const pants = mat(sk.pantsColor ?? pal.pants, { roughness: 0.8 });
  const boots = mat(sk.bootColor ?? pal.boot, { roughness: 0.88 });
  const accent = mat(sk.accentColor ?? pal.accent, { roughness: 0.3, metalness: 0.65 });

  // Legs — sculpted capsule legs + tapered boots
  const legGeo = g('leg', () => new THREE.CapsuleGeometry(0.17, 0.5, 4, 8));
  const bootGeo = g('boot', () => {
    const geo = new THREE.CylinderGeometry(0.155, 0.195, 0.35, 10);
    geo.scale(0.95, 1, 1.24);
    return geo;
  });
  const leftLeg = new THREE.Group();
  leftLeg.name = 'leftLeg';
  leftLeg.position.set(-0.28, 0.95, 0);
  body.add(leftLeg);
  addMesh(leftLeg, legGeo, pants, 0, -0.18, 0, 0, 0, 0, det, true);
  addMesh(leftLeg, bootGeo, boots, 0, -0.69, 0.05, 0, 0, 0, det, false);

  const rightLeg = new THREE.Group();
  rightLeg.name = 'rightLeg';
  rightLeg.position.set(0.28, 0.95, 0);
  body.add(rightLeg);
  addMesh(rightLeg, legGeo, pants, 0, -0.18, 0, 0, 0, 0, det, true);
  addMesh(rightLeg, bootGeo, boots, 0, -0.69, 0.05, 0, 0, 0, det, false);

  // Hip + V-tapered torso stack
  addMesh(body, g('hip', () => { const geo = new THREE.CylinderGeometry(0.35, 0.31, 0.28, 10); geo.scale(1.12, 1, 0.72); return geo; }), pants, 0, 1.15, 0, 0, 0, 0, det, false);
  addMesh(body, g('shirt', () => new THREE.CapsuleGeometry(0.32, 0.54, 4, 10)), shirt, 0, 1.65, 0, 0, 0, 0, det, false);
  addMesh(body, g('coat', () => { const geo = new THREE.CylinderGeometry(0.49, 0.34, 0.72, 12); geo.scale(1.06, 1, 0.64); return geo; }), coat, 0, 1.75, -0.02, 0, 0, 0, true, true);
  addMesh(body, g('collar', () => { const geo = new THREE.CylinderGeometry(0.52, 0.46, 0.2, 12); geo.scale(1.08, 1, 0.66); return geo; }), coat, 0, 2.15, 0, 0, 0, 0, det);

  const armMat = (role === 'jonathan' || role === 'joseph' || role === 'pillar') ? skin : coat;
  const handMat = (role === 'jonathan' || role === 'joseph') ? boots : (role === 'mask' || role === 'knight') ? accent : skin;
  const shGeo = g('sh', () => new THREE.SphereGeometry(0.23, 10, 8));
  addMesh(body, shGeo, (role === 'mask' || role === 'knight') ? accent : coat, -0.53, 2.1, 0, 0, 0, 0, det);
  addMesh(body, shGeo, (role === 'mask' || role === 'knight') ? accent : coat, 0.53, 2.1, 0, 0, 0, 0, det);

  const armGeo = g('arm', () => new THREE.CapsuleGeometry(0.13, 0.48, 3, 8));
  const handGeo = g('hand', () => new THREE.SphereGeometry(0.14, 8, 6));
  const leftArm = new THREE.Group();
  leftArm.name = 'leftArm';
  leftArm.position.set(-0.6, 2.0, 0);
  body.add(leftArm);
  addMesh(leftArm, armGeo, armMat, 0, -0.32, 0, 0, 0, 0, det);
  addMesh(leftArm, handGeo, handMat, 0, -0.62, 0, 0, 0, 0, det);

  const rightArm = new THREE.Group();
  rightArm.name = 'rightArm';
  rightArm.position.set(0.6, 2.0, 0);
  body.add(rightArm);
  addMesh(rightArm, armGeo, armMat, 0, -0.32, 0, 0, 0, 0, det);
  addMesh(rightArm, handGeo, handMat, 0, -0.62, 0, 0, 0, 0, det);

  addMesh(body, g('neck', () => new THREE.CylinderGeometry(0.14, 0.16, 0.2, 8)), role === 'mask' ? hair : skin, 0, 2.38, 0, 0, 0, 0, det, false);
  const head = addMesh(body, g('head', () => new THREE.SphereGeometry(0.34, 14, 12)), faceMat, 0, 2.7, 0, 0, -Math.PI / 2, 0, true, true);
  head.name = 'head';

  if (role === 'jonathan') {
    addMesh(body, g('j_hair', () => new THREE.SphereGeometry(0.36, 12, 10)), hair, 0, 2.84, -0.06, 0, 0, 0, det);
    addMesh(body, g('j_c1', () => new THREE.ConeGeometry(0.15, 0.36, 6)), hair, -0.14, 3.1, 0.12, 0.45, 0, 0.25, det);
    addMesh(body, g('j_c2', () => new THREE.ConeGeometry(0.13, 0.4, 6)), hair, 0.05, 3.16, 0.1, 0.4, 0, -0.08, det);
    addMesh(body, g('j_c3', () => new THREE.ConeGeometry(0.12, 0.34, 6)), hair, 0.22, 3.04, 0.05, 0.5, 0, -0.35, det);
    addMesh(body, g('j_strap', () => new THREE.BoxGeometry(0.16, 1.02, 0.56)), boots, 0, 1.74, 0, 0, 0, 0.62, det);
    const scarf = addMesh(body, g('j_scarf', () => new THREE.BoxGeometry(0.28, 0.92, 0.08)), mat(0xd8a838, { roughness: 0.6 }), 0.16, 1.85, -0.34, 0.22, 0, -0.08, true);
    scarf.name = 'cape';
  } else if (role === 'zeppeli') {
    const hatMat = mat(0xffffff, { map: checkerHatTexture(), roughness: 0.72 });
    addMesh(body, g('z_hair', () => new THREE.SphereGeometry(0.35, 12, 10)), hair, 0, 2.82, -0.06, 0, 0, 0, det);
    addMesh(body, g('z_brim', () => new THREE.CylinderGeometry(0.46, 0.48, 0.06, 18)), mat(0x181620), 0, 2.98, 0, 0, 0, 0, det);
    addMesh(body, g('z_hat', () => new THREE.CylinderGeometry(0.31, 0.28, 0.64, 18)), hatMat, 0, 3.31, 0, 0, 0, 0, true);
    addMesh(body, g('z_band', () => new THREE.CylinderGeometry(0.295, 0.295, 0.1, 18)), accent, 0, 3.04, 0, 0, 0, 0, det);
    addMesh(body, g('z_bow', () => new THREE.BoxGeometry(0.34, 0.14, 0.12)), accent, 0, 2.24, 0.28, 0, 0, 0, det);
    const tails = addMesh(body, g('z_tails', () => new THREE.BoxGeometry(0.86, 1.15, 0.1)), coat, 0, 1.48, -0.34, 0.12, 0, 0, true);
    tails.name = 'cape';
  } else if (role === 'dio') {
    const crimson = mat(0x8e1628, { roughness: 0.7 });
    addMesh(body, g('d_hair', () => new THREE.SphereGeometry(0.37, 12, 10)), hair, 0, 2.88, -0.07, 0, 0, 0, det);
    addMesh(body, g('d_c1', () => new THREE.ConeGeometry(0.14, 0.42, 6)), hair, -0.18, 3.12, 0.08, 0.55, 0.2, 0.35, det);
    addMesh(body, g('d_c2', () => new THREE.ConeGeometry(0.13, 0.44, 6)), hair, 0.14, 3.16, 0.05, 0.5, -0.2, -0.3, det);
    addMesh(body, g('d_c3', () => new THREE.ConeGeometry(0.12, 0.38, 6)), hair, -0.28, 2.66, 0.02, 0.2, 0, 0.25, det);
    addMesh(body, g('d_c4', () => new THREE.ConeGeometry(0.12, 0.38, 6)), hair, 0.28, 2.66, 0.02, 0.2, 0, -0.25, det);
    addMesh(body, g('d_col', () => new THREE.BoxGeometry(1.16, 0.56, 0.14)), crimson, 0, 2.58, -0.28, -0.26, 0, 0, det);
    addMesh(body, g('d_tie', () => new THREE.BoxGeometry(0.18, 0.35, 0.1)), mat(0xd82038), 0, 2.15, 0.29, 0, 0, 0, det);
    addMesh(body, g('d_tor', () => new THREE.TorusGeometry(0.28, 0.05, 6, 14)), accent, 0, 2.32, 0.04, Math.PI / 2, 0, 0, det);
    const cape = addMesh(body, g('d_cape', () => new THREE.BoxGeometry(1.24, 1.68, 0.1)), crimson, 0, 1.5, -0.38, 0, 0, 0, true);
    cape.name = 'cape';
  } else if (role === 'caesar') {
    addMesh(body, g('c_hair', () => new THREE.SphereGeometry(0.36, 12, 10)), hair, 0, 2.86, -0.06, 0, 0, 0, det);
    addMesh(body, g('c_band', () => new THREE.CylinderGeometry(0.355, 0.355, 0.11, 14)), mat(0xfff0d0), 0, 2.9, 0, 0, 0, 0, det);
    addMesh(body, g('c_gem', () => new THREE.OctahedronGeometry(0.11, 0)), accent, 0, 2.91, 0.34, 0, 0, 0, det);
    addMesh(body, g('c_feather', () => new THREE.BoxGeometry(0.14, 0.55, 0.06)), mat(0xf4eee0), 0.34, 2.88, -0.08, -0.25, 0, -0.35, det);
    const sash = addMesh(body, g('c_sash', () => new THREE.BoxGeometry(0.32, 1.05, 0.09)), accent, -0.18, 1.48, -0.34, 0.15, 0, 0.1, true);
    sash.name = 'cape';
  } else if (role === 'lisa') {
    addMesh(body, g('l_hair', () => new THREE.SphereGeometry(0.36, 12, 10)), hair, 0, 2.84, -0.07, 0, 0, 0, det);
    addMesh(body, g('l_bun', () => new THREE.SphereGeometry(0.22, 10, 8)), hair, 0, 2.74, -0.38, 0, 0, 0, det);
    addMesh(body, g('l_collar', () => new THREE.TorusGeometry(0.28, 0.07, 6, 14)), coat, 0, 2.34, 0.02, Math.PI / 2, 0, 0, det);
    const scarf = addMesh(body, g('l_scarf', () => new THREE.BoxGeometry(0.46, 1.48, 0.09)), mat(0xd82048, { roughness: 0.65 }), 0.08, 1.56, -0.36, 0.18, 0, -0.06, true);
    scarf.name = 'cape';
  } else if (role === 'joseph') {
    addMesh(body, g('jo_hair', () => new THREE.SphereGeometry(0.36, 12, 10)), hair, 0, 2.85, -0.06, 0, 0, 0, det);
    addMesh(body, g('jo_g1', () => new THREE.CylinderGeometry(0.1, 0.1, 0.08, 10)), accent, -0.13, 2.94, 0.3, Math.PI / 2, 0, 0, det);
    addMesh(body, g('jo_g2', () => new THREE.CylinderGeometry(0.1, 0.1, 0.08, 10)), accent, 0.13, 2.94, 0.3, Math.PI / 2, 0, 0, det);
    addMesh(body, g('jo_ball1', () => new THREE.SphereGeometry(0.14, 10, 8)), mat(0x52c878, { roughness: 0.3, metalness: 0.6 }), -0.44, 1.25, 0.14, 0, 0, 0, det);
    const scarf = addMesh(body, g('jo_scarf', () => new THREE.BoxGeometry(0.34, 1.05, 0.08)), mat(0xe8a838), -0.14, 1.82, -0.35, 0.24, 0, 0.1, true);
    scarf.name = 'cape';
  } else if (role === 'knight') {
    addMesh(body, g('k_helm', () => new THREE.CylinderGeometry(0.35, 0.37, 0.42, 10)), coat, 0, 2.88, -0.04, 0, 0, 0, det);
    addMesh(body, g('k_h1', () => new THREE.ConeGeometry(0.11, 0.56, 6)), accent, -0.28, 3.22, 0, 0, 0, 0.42, det);
    addMesh(body, g('k_h2', () => new THREE.ConeGeometry(0.11, 0.56, 6)), accent, 0.28, 3.22, 0, 0, 0, -0.42, det);
    addMesh(body, g('k_crest', () => new THREE.BoxGeometry(0.12, 0.45, 0.48)), mat(0x9a1828), 0, 3.16, -0.14, 0.2, 0, 0, det);
    const cape = addMesh(body, g('k_cape', () => new THREE.BoxGeometry(1.16, 1.62, 0.09)), mat(0x28101c, { roughness: 0.8 }), 0, 1.48, -0.37, 0, 0, 0, true);
    cape.name = 'cape';
  } else if (role === 'pillar') {
    addMesh(body, g('p_hair', () => new THREE.SphereGeometry(0.37, 12, 10)), hair, 0, 2.86, -0.08, 0, 0, 0, det);
    addMesh(body, g('p_turban', () => new THREE.TorusGeometry(0.31, 0.12, 7, 14)), mat(0xe6dec8), 0, 2.98, -0.02, Math.PI / 2, 0, 0, det);
    addMesh(body, g('p_horn', () => new THREE.ConeGeometry(0.09, 0.48, 6)), mat(0xf4ecd8), 0, 3.26, 0.14, 0.35, 0, 0, det);
    addMesh(body, g('p_strap', () => new THREE.BoxGeometry(0.22, 1.06, 0.56)), accent, 0, 1.74, 0, 0, 0, -0.62, det);
    const loin = addMesh(body, g('p_cape', () => new THREE.BoxGeometry(0.86, 1.15, 0.1)), mat(0x6e1828), 0, 1.38, -0.34, 0.1, 0, 0, true);
    loin.name = 'cape';
  } else if (role === 'phantom') {
    addMesh(body, g('ph_hair', () => new THREE.SphereGeometry(0.35, 12, 10)), hair, 0, 2.84, -0.06, 0, 0, 0, det);
    addMesh(body, g('ph_brim', () => new THREE.CylinderGeometry(0.54, 0.54, 0.05, 18)), coat, 0, 2.98, 0, 0, 0, 0, det);
    addMesh(body, g('ph_top', () => new THREE.CylinderGeometry(0.3, 0.32, 0.44, 16)), coat, 0, 3.22, 0, 0, 0, 0, true);
    addMesh(body, g('ph_band', () => new THREE.CylinderGeometry(0.315, 0.315, 0.08, 16)), accent, 0, 3.04, 0, 0, 0, 0, det);
    const cloak = addMesh(body, g('ph_cape', () => new THREE.BoxGeometry(1.18, 1.64, 0.09)), mat(0x1e1032), 0, 1.5, -0.37, 0, 0, 0, true);
    cloak.name = 'cape';
  } else {
    addMesh(body, g('m_hair', () => new THREE.SphereGeometry(0.37, 12, 10)), hair, 0, 2.86, -0.1, 0, 0, 0, det);
    addMesh(body, g('m_c1', () => new THREE.ConeGeometry(0.13, 0.44, 5)), hair, -0.2, 3.12, 0.02, 0.7, 0.3, 0.35, det);
    addMesh(body, g('m_c2', () => new THREE.ConeGeometry(0.12, 0.48, 5)), hair, 0.18, 3.18, 0.0, 0.65, -0.25, -0.3, det);
    addMesh(body, g('m_paul', () => new THREE.BoxGeometry(0.9, 0.16, 0.58)), accent, 0, 1.92, 0, 0, 0, 0, det);
    const cape = addMesh(body, g('m_cape', () => new THREE.BoxGeometry(1.06, 1.48, 0.09)), mat(0x5a1420, { roughness: 0.78 }), 0, 1.52, -0.36, 0, 0, 0, true);
    cape.name = 'cape';
  }

  addMesh(body, g('belt', () => { const geo = new THREE.CylinderGeometry(0.38, 0.38, 0.14, 12); geo.scale(1.1, 1, 0.72); return geo; }), accent, 0, 1.32, 0, 0, 0, 0, det);
  const shadow = new THREE.Mesh(
    g('shad', () => new THREE.CircleGeometry(0.58, 16)),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  body.add(shadow);

  const aura = new THREE.Group();
  aura.position.y = 1.45;
  aura.visible = false;
  const auraColor = sk.auraColor ?? (isHamon ? 0xffd740 : 0xff2a55);
  const auraMat1 = new THREE.MeshBasicMaterial({
    color: auraColor, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending
  });
  const auraMat2 = new THREE.MeshBasicMaterial({
    color: isHamon ? 0xfff0a0 : 0xff7088, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending
  });
  const t1 = new THREE.Mesh(g('a_t1', () => new THREE.TorusGeometry(0.78, 0.035, 6, 20)), auraMat1);
  t1.rotation.set(Math.PI / 2.4, 0.35, 0);
  aura.add(t1);
  if (!lite) {
    const t2 = new THREE.Mesh(g('a_t2', () => new THREE.TorusGeometry(0.68, 0.03, 6, 20)), auraMat2);
    t2.rotation.set(-Math.PI / 2.6, -0.45, 0.25);
    aura.add(t2);
  }
  const orbGeo = g('a_orb', () => new THREE.SphereGeometry(0.075, 6, 5));
  const orbCount = lite ? 1 : 3;
  for (let i = 0; i < orbCount; i++) {
    const orb = new THREE.Mesh(orbGeo, auraMat2);
    const a = (i / orbCount) * Math.PI * 2;
    orb.position.set(Math.cos(a) * 0.72, (i - 1) * 0.35, Math.sin(a) * 0.72);
    aura.add(orb);
  }
  aura.userData._isAura = true;
  body.add(aura);

  root.userData = {
    kind, body, leftLeg, rightLeg, leftArm, rightArm, aura,
    auraMats: [auraMat1, auraMat2],
    cape: body.getObjectByName('cape') || null,
    flashMats: [coat, shirt, accent],
    _isFaded: false,
    phase: Math.random() * Math.PI * 2
  };
  return root;
}

function isUnderAura(obj, body, aura) {
  let cur = obj;
  while (cur && cur !== body) {
    if (cur === aura || (cur.userData && cur.userData._isAura)) return true;
    cur = cur.parent;
  }
  return false;
}

export function restoreFighterMaterials(root) {
  if (!root || !root.userData || !root.userData.body) return;
  const u = root.userData;
  u.body.traverse((obj) => {
    if (obj.isMesh && obj.userData && obj.userData._origMat) {
      obj.material = obj.userData._origMat;
    }
  });
  u.body.rotation.x = 0;
  u.body.position.y = 0;
  u._isFaded = false;
}

export function animateFighter(root, dt, opts = {}) {
  if (!root || !root.userData || !root.userData.body) return;
  const u = root.userData;
  const s = typeof opts === 'boolean' ? { moving: opts } : opts;
  const { moving = false, airborne = false, dodging = false, squashY = 1, quota = 0, attackId = null, attackPhase = null, attackStep = 1, attackT = 0, hitStunT = 0, flashT = 0, shielded = false, dead = false, deathAge = 0 } = s;

  if (dead) {
    if (u.aura) u.aura.visible = false;
    const fall = Math.min(1, deathAge / 0.45);
    u.body.rotation.x = -fall * (Math.PI / 2);
    u.body.position.y = fall * 0.35;
    const opacity = Math.max(0, 1 - Math.max(0, deathAge - 0.35) / 0.75);
    u.body.traverse((obj) => {
      if (!obj.isMesh || !obj.material || isUnderAura(obj, u.body, u.aura)) return;
      if (!obj.userData._origMat) {
        obj.userData._origMat = obj.material;
        const fadeMat = obj.material.clone();
        fadeMat.transparent = true;
        obj.userData._fadeMat = fadeMat;
      }
      obj.material = obj.userData._fadeMat;
      obj.material.opacity = opacity * (obj.userData._origMat.opacity ?? 1);
    });
    u._isFaded = true;
    return;
  }

  if (u._isFaded) restoreFighterMaterials(root);

  u.phase += dt * (moving ? 11 : 2.2);
  const breath = Math.sin(u.phase * 0.5) * 0.015;
  const sy = Math.max(0.75, Math.min(1.25, squashY + breath));
  const sxz = 1 / Math.sqrt(sy);
  u.body.scale.set(sxz, sy, sxz);
  u.body.position.y = -breath * 0.4;
  u.body.rotation.x = airborne ? 0.1 : moving ? 0.16 : 0;
  u.body.rotation.y = 0;

  if (airborne) {
    u.leftLeg.rotation.x = 0.45;
    u.rightLeg.rotation.x = -0.35;
    u.leftArm.rotation.x = -0.65;
    u.rightArm.rotation.x = -0.5;
  } else if (moving) {
    const swing = Math.sin(u.phase) * 0.52;
    u.leftLeg.rotation.x = swing;
    u.rightLeg.rotation.x = -swing;
    u.leftArm.rotation.x = -swing * 0.75;
    u.rightArm.rotation.x = swing * 0.75;
  } else {
    u.leftLeg.rotation.x *= 0.85;
    u.rightLeg.rotation.x *= 0.85;
    u.leftArm.rotation.x = Math.sin(u.phase * 0.3) * 0.08;
    u.rightArm.rotation.x = -Math.sin(u.phase * 0.3) * 0.08;
  }

  if (attackId) {
    const swing = Math.sin(attackT * Math.PI);
    if (attackPhase === 'windup') {
      const pull = Math.min(1, attackT * 1.4);
      u.body.rotation.x = -0.22 * pull;
      u.leftArm.rotation.x = -0.85 * pull;
      u.rightArm.rotation.x = -0.95 * pull;
    } else if (attackId === 'yellow_overdrive' || attackId === 'eye_beam') {
      u.body.rotation.x = 0.24 * swing;
      u.leftArm.rotation.x = -1.6 * swing;
      u.rightArm.rotation.x = -1.6 * swing;
    } else if (attackId === 'basic_combo') {
      if (attackStep === 1) {
        u.body.rotation.x = 0.22 * swing;
        u.body.rotation.y = -0.36 * swing;
        u.leftArm.rotation.x = -1.78 * swing;
        u.rightArm.rotation.x = -0.45;
      } else if (attackStep === 2) {
        u.body.rotation.x = 0.26 * swing;
        u.body.rotation.y = 0.48 * swing;
        u.rightArm.rotation.x = -1.88 * swing;
        u.leftArm.rotation.x = 0.55 * swing;
      } else {
        u.body.rotation.x = 0.36 * swing;
        u.leftArm.rotation.x = -1.95 * swing;
        u.rightArm.rotation.x = -1.95 * swing;
      }
    } else {
      u.body.rotation.x = 0.28 * swing;
      u.rightArm.rotation.x = -1.7 * swing;
      u.leftArm.rotation.x = 0.5 * swing;
    }
  }

  if (hitStunT > 0) {
    u.body.rotation.x = -0.42 * hitStunT;
    u.leftArm.rotation.x = -0.45 * hitStunT;
    u.rightArm.rotation.x = -0.45 * hitStunT;
  }

  if (dodging) {
    u.body.rotation.x = 0.36;
    u.leftArm.rotation.x = 0.65;
    u.rightArm.rotation.x = 0.65;
  }

  for (const m of u.flashMats || []) {
    if (flashT > 0) {
      m.emissive.setHex(0xffffff);
      m.emissiveIntensity = flashT * 1.6;
    } else if (shielded) {
      m.emissive.setHex(0xffd050);
      m.emissiveIntensity = 0.45;
    } else {
      m.emissive.setHex(0x000000);
      m.emissiveIntensity = 0;
    }
  }
  if (u.cape) {
    u.cape.rotation.x = (dodging ? 0.72 : airborne ? 0.45 : moving ? 0.28 : 0.08) + Math.sin(u.phase * 0.7) * 0.08;
    u.cape.rotation.z = Math.sin(u.phase * 1.1) * (moving ? 0.08 : 0.025);
  }
  if (u.aura) {
    u.aura.visible = quota >= 1;
    if (u.aura.visible) {
      const high = quota >= 2;
      u.aura.rotation.y += dt * (high ? 4.2 : 2.0);
      u.aura.scale.setScalar(high ? 1.08 + Math.sin(u.phase * 1.6) * 0.08 : 0.78);
      for (const am of u.auraMats || []) am.opacity = high ? 0.65 : 0.28;
    }
  }
}

export function faceToward(root, from, to) {
  const dx = to.x - from.x;
  const dz = to.z - from.z;
  if (dx * dx + dz * dz < 0.01) return;
  root.rotation.y = Math.atan2(dx, dz);
}
