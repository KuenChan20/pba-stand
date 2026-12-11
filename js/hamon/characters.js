import * as THREE from 'three';
import { pbrMat, celOutlineMat } from '../race3d/shade.js';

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

function addMesh(parent, geo, material, x, y, z, rx = 0, ry = 0, rz = 0, outline = true) {
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (outline) addCelOutline(THREE, mesh, 1.05, 0x0c0a14);
  parent.add(mesh);
  return mesh;
}

const texCache = new Map();
function faceTexture(role) {
  if (texCache.has(role)) return texCache.get(role);
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const isDio = role === 'dio';
  const isMask = role === 'mask';
  const base = isMask ? '#8a8f9a' : isDio ? '#ece2da' : '#dca87a';
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 128, 128);
  const cx = 64;
  if (isMask) {
    ctx.strokeStyle = '#383c48';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, 38); ctx.lineTo(cx, 88); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 14, 52); ctx.lineTo(cx + 14, 52); ctx.stroke();
    ctx.fillStyle = '#14141c';
    ctx.fillRect(cx - 13, 56, 9, 6);
    ctx.fillRect(cx + 4, 56, 9, 6);
    ctx.fillStyle = '#ff2848';
    ctx.fillRect(cx - 10, 58, 3, 3);
    ctx.fillRect(cx + 7, 58, 3, 3);
    ctx.fillStyle = '#cfd4e0';
    for (let i = -10; i <= 10; i += 5) ctx.fillRect(cx + i - 1, 79, 2, 7);
  } else {
    ctx.fillStyle = isDio ? '#b88630' : '#181a2c';
    ctx.beginPath();
    ctx.moveTo(cx - 15, 55); ctx.lineTo(cx - 4, isDio ? 58 : 53);
    ctx.lineTo(cx - 4, isDio ? 55 : 50); ctx.lineTo(cx - 15, 51);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 15, 55); ctx.lineTo(cx + 4, isDio ? 58 : 53);
    ctx.lineTo(cx + 4, isDio ? 55 : 50); ctx.lineTo(cx + 15, 51);
    ctx.fill();
    ctx.fillStyle = '#f8f8ff';
    ctx.fillRect(cx - 13, 58, 8, 5);
    ctx.fillRect(cx + 5, 58, 8, 5);
    ctx.fillStyle = isDio ? '#d82038' : '#2468d8';
    ctx.fillRect(cx - 10, 58, 4, 5);
    ctx.fillRect(cx + 8, 58, 4, 5);
    ctx.strokeStyle = 'rgba(28, 16, 18, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, 62); ctx.lineTo(cx - 2, 72); ctx.lineTo(cx + 1, 73);
    ctx.moveTo(cx - 12, 68); ctx.lineTo(cx - 9, 77);
    ctx.moveTo(cx + 12, 68); ctx.lineTo(cx + 9, 77);
    ctx.stroke();
    if (role === 'zeppeli') {
      ctx.fillStyle = '#181620';
      ctx.fillRect(cx - 11, 75, 22, 3);
      ctx.fillRect(cx - 13, 73, 4, 4);
      ctx.fillRect(cx + 9, 73, 4, 4);
    } else {
      ctx.strokeStyle = isDio ? '#7a1c28' : '#583024';
      ctx.beginPath();
      ctx.moveTo(cx - 6, 80); ctx.quadraticCurveTo(cx, isDio ? 83 : 79, cx + 7, isDio ? 77 : 80);
      ctx.stroke();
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
  dio:      { skin: 0xece2da, hair: 0xf7d85e, coat: 0x5c1434, shirt: 0xf0e8da, pants: 0x321024, boot: 0x241018, accent: 0xe6be4a },
  mask:     { skin: 0x8a8f9a, hair: 0x20182e, coat: 0x421a3a, shirt: 0x281026, pants: 0x1c1022, boot: 0x1a141c, accent: 0x9aa4b8 },
};

export function createFighter(kind, skinConfig = null, archetype = null) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.name = 'body';
  root.add(body);

  const isHamon = kind === 'hamon';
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

  // Legs — thicker for high-cam readability
  const leftLeg = new THREE.Group();
  leftLeg.name = 'leftLeg';
  leftLeg.position.set(-0.28, 0.95, 0);
  body.add(leftLeg);
  addMesh(leftLeg, new THREE.CapsuleGeometry(0.17, 0.5, 4, 8), pants, 0, -0.18, 0);
  addMesh(leftLeg, new THREE.BoxGeometry(0.34, 0.34, 0.42), boots, 0, -0.69, 0.05);

  const rightLeg = new THREE.Group();
  rightLeg.name = 'rightLeg';
  rightLeg.position.set(0.28, 0.95, 0);
  body.add(rightLeg);
  addMesh(rightLeg, new THREE.CapsuleGeometry(0.17, 0.5, 4, 8), pants, 0, -0.18, 0);
  addMesh(rightLeg, new THREE.BoxGeometry(0.34, 0.34, 0.42), boots, 0, -0.69, 0.05);

  // Hip + torso stack
  addMesh(body, new THREE.BoxGeometry(0.72, 0.28, 0.42), pants, 0, 1.15, 0);
  addMesh(body, new THREE.CapsuleGeometry(0.32, 0.54, 4, 10), shirt, 0, 1.65, 0);
  addMesh(body, new THREE.BoxGeometry(0.95, 0.68, 0.52), coat, 0, 1.75, -0.02);
  addMesh(body, new THREE.BoxGeometry(1.06, 0.22, 0.58), coat, 0, 2.15, 0);

  const armMat = role === 'jonathan' ? skin : coat;
  const handMat = role === 'jonathan' ? boots : role === 'mask' ? coat : skin;
  addMesh(body, new THREE.SphereGeometry(0.23, 10, 8), role === 'mask' ? accent : coat, -0.53, 2.1, 0);
  addMesh(body, new THREE.SphereGeometry(0.23, 10, 8), role === 'mask' ? accent : coat, 0.53, 2.1, 0);

  const leftArm = new THREE.Group();
  leftArm.name = 'leftArm';
  leftArm.position.set(-0.6, 2.0, 0);
  body.add(leftArm);
  addMesh(leftArm, new THREE.CapsuleGeometry(0.13, 0.48, 3, 8), armMat, 0, -0.32, 0);
  addMesh(leftArm, new THREE.SphereGeometry(0.14, 8, 6), handMat, 0, -0.62, 0);

  const rightArm = new THREE.Group();
  rightArm.name = 'rightArm';
  rightArm.position.set(0.6, 2.0, 0);
  body.add(rightArm);
  addMesh(rightArm, new THREE.CapsuleGeometry(0.13, 0.48, 3, 8), armMat, 0, -0.32, 0);
  addMesh(rightArm, new THREE.SphereGeometry(0.14, 8, 6), handMat, 0, -0.62, 0);

  addMesh(body, new THREE.CylinderGeometry(0.14, 0.16, 0.2, 8), role === 'mask' ? hair : skin, 0, 2.38, 0);
  const head = addMesh(body, new THREE.SphereGeometry(0.34, 14, 12), faceMat, 0, 2.7, 0, 0, -Math.PI / 2, 0);
  head.name = 'head';

  if (role === 'jonathan') {
    addMesh(body, new THREE.SphereGeometry(0.36, 12, 10), hair, 0, 2.84, -0.06);
    addMesh(body, new THREE.ConeGeometry(0.15, 0.36, 6), hair, -0.14, 3.1, 0.12, 0.45, 0, 0.25);
    addMesh(body, new THREE.ConeGeometry(0.13, 0.4, 6), hair, 0.05, 3.16, 0.1, 0.4, 0, -0.08);
    addMesh(body, new THREE.ConeGeometry(0.12, 0.34, 6), hair, 0.22, 3.04, 0.05, 0.5, 0, -0.35);
    addMesh(body, new THREE.BoxGeometry(0.16, 1.02, 0.56), boots, 0, 1.74, 0, 0, 0, 0.62);
    const scarf = addMesh(body, new THREE.BoxGeometry(0.28, 0.92, 0.08), mat(0xd8a838, { roughness: 0.6 }), 0.16, 1.85, -0.34, 0.22, 0, -0.08);
    scarf.name = 'cape';
  } else if (role === 'zeppeli') {
    const hatMat = mat(0xffffff, { map: checkerHatTexture(), roughness: 0.72 });
    addMesh(body, new THREE.SphereGeometry(0.35, 12, 10), hair, 0, 2.82, -0.06);
    addMesh(body, new THREE.CylinderGeometry(0.46, 0.48, 0.06, 18), mat(0x181620), 0, 2.98, 0);
    addMesh(body, new THREE.CylinderGeometry(0.31, 0.28, 0.64, 18), hatMat, 0, 3.31, 0);
    addMesh(body, new THREE.CylinderGeometry(0.295, 0.295, 0.1, 18), accent, 0, 3.04, 0);
    addMesh(body, new THREE.BoxGeometry(0.34, 0.14, 0.12), accent, 0, 2.24, 0.28);
    const tails = addMesh(body, new THREE.BoxGeometry(0.86, 1.15, 0.1), coat, 0, 1.48, -0.34, 0.12, 0, 0);
    tails.name = 'cape';
  } else if (role === 'dio') {
    const crimson = mat(0x8e1628, { roughness: 0.7 });
    addMesh(body, new THREE.SphereGeometry(0.37, 12, 10), hair, 0, 2.88, -0.07);
    addMesh(body, new THREE.ConeGeometry(0.14, 0.42, 6), hair, -0.18, 3.12, 0.08, 0.55, 0.2, 0.35);
    addMesh(body, new THREE.ConeGeometry(0.13, 0.44, 6), hair, 0.14, 3.16, 0.05, 0.5, -0.2, -0.3);
    addMesh(body, new THREE.ConeGeometry(0.12, 0.38, 6), hair, -0.28, 2.66, 0.02, 0.2, 0, 0.25);
    addMesh(body, new THREE.ConeGeometry(0.12, 0.38, 6), hair, 0.28, 2.66, 0.02, 0.2, 0, -0.25);
    addMesh(body, new THREE.BoxGeometry(1.16, 0.56, 0.14), crimson, 0, 2.58, -0.28, -0.26, 0, 0);
    addMesh(body, new THREE.BoxGeometry(0.18, 0.35, 0.1), mat(0xd82038), 0, 2.15, 0.29);
    addMesh(body, new THREE.TorusGeometry(0.28, 0.05, 6, 14), accent, 0, 2.32, 0.04, Math.PI / 2, 0, 0);
    const cape = addMesh(body, new THREE.BoxGeometry(1.24, 1.68, 0.1), crimson, 0, 1.5, -0.38);
    cape.name = 'cape';
  } else {
    addMesh(body, new THREE.SphereGeometry(0.37, 12, 10), hair, 0, 2.86, -0.1);
    addMesh(body, new THREE.ConeGeometry(0.13, 0.44, 5), hair, -0.2, 3.12, 0.02, 0.7, 0.3, 0.35);
    addMesh(body, new THREE.ConeGeometry(0.12, 0.48, 5), hair, 0.18, 3.18, 0.0, 0.65, -0.25, -0.3);
    addMesh(body, new THREE.BoxGeometry(0.9, 0.16, 0.58), accent, 0, 1.92, 0);
    const cape = addMesh(body, new THREE.BoxGeometry(1.06, 1.48, 0.09), mat(0x5a1420, { roughness: 0.78 }), 0, 1.52, -0.36);
    cape.name = 'cape';
  }

  addMesh(body, new THREE.BoxGeometry(0.86, 0.13, 0.52), accent, 0, 1.32, 0);
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.58, 16),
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
  const t1 = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.035, 6, 20), auraMat1);
  t1.rotation.set(Math.PI / 2.4, 0.35, 0);
  const t2 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.03, 6, 20), auraMat2);
  t2.rotation.set(-Math.PI / 2.6, -0.45, 0.25);
  aura.add(t1, t2);
  for (let i = 0; i < 3; i++) {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 5), auraMat2);
    const a = (i / 3) * Math.PI * 2;
    orb.position.set(Math.cos(a) * 0.72, (i - 1) * 0.35, Math.sin(a) * 0.72);
    aura.add(orb);
  }
  body.add(aura);

  root.userData = {
    kind, body, leftLeg, rightLeg, leftArm, rightArm, aura,
    auraMats: [auraMat1, auraMat2],
    cape: body.getObjectByName('cape') || null,
    flashMats: [coat, shirt, accent],
    phase: Math.random() * Math.PI * 2
  };
  return root;
}

export function animateFighter(root, dt, opts = {}) {
  if (!root || !root.userData || !root.userData.body) return;
  const u = root.userData;
  const s = typeof opts === 'boolean' ? { moving: opts } : opts;
  const { moving = false, airborne = false, dodging = false, squashY = 1, quota = 0, attackId = null, attackPhase = null, attackT = 0, hitStunT = 0, flashT = 0, dead = false, deathAge = 0 } = s;

  if (dead) {
    if (u.aura) u.aura.visible = false;
    const fall = Math.min(1, deathAge / 0.45);
    u.body.rotation.x = -fall * (Math.PI / 2);
    u.body.position.y = fall * 0.35;
    const opacity = Math.max(0, 1 - Math.max(0, deathAge - 0.35) / 0.75);
    u.body.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        if (!obj.material.transparent) { obj.material = obj.material.clone(); obj.material.transparent = true; }
        obj.material.opacity = opacity;
      }
    });
    return;
  }

  u.phase += dt * (moving ? 11 : 2.2);
  const breath = Math.sin(u.phase * 0.5) * 0.015;
  const sy = Math.max(0.75, Math.min(1.25, squashY + breath));
  const sxz = 1 / Math.sqrt(sy);
  u.body.scale.set(sxz, sy, sxz);
  u.body.position.y = -breath * 0.4;
  u.body.rotation.x = airborne ? 0.1 : moving ? 0.16 : 0;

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
    m.emissive.setHex(flashT > 0 ? 0xffffff : 0x000000);
    m.emissiveIntensity = flashT > 0 ? flashT * 1.6 : 0;
  }
  if (u.cape) u.cape.rotation.x = (dodging ? 0.72 : airborne ? 0.45 : moving ? 0.28 : 0.08) + Math.sin(u.phase * 0.7) * 0.08;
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
