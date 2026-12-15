import * as THREE from 'three';
import { toonMat, pbrMat, celOutlineMat, makeGlowSprite } from '../race3d/shade.js';

function addCelOutline(ThreeNs, mesh, scale = 1.045, color) {
  const out = new ThreeNs.Mesh(mesh.geometry, celOutlineMat(ThreeNs, color));
  out.scale.setScalar(scale);
  out.castShadow = false;
  out.receiveShadow = false;
  mesh.add(out);
  return out;
}

function hash01(n) {
  const x = Math.sin(n * 127.1 + 31.7) * 43758.5453;
  return x - Math.floor(x);
}

function makeCanvasTex(size, drawFn, repeat) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  drawFn(c.getContext('2d'), size);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeat) tex.repeat.set(repeat[0], repeat[1]);
  return tex;
}

function sandTexture() {
  return makeCanvasTex(512, (ctx, s) => {
    ctx.fillStyle = '#9c8360';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 4500; i++) {
      const x = hash01(i * 1.1) * s;
      const y = hash01(i * 2.3) * s;
      const v = 135 + Math.floor(hash01(i * 3.7) * 45);
      ctx.fillStyle = `rgb(${v},${Math.floor(v * 0.84)},${Math.floor(v * 0.62)})`;
      ctx.fillRect(x, y, 2.5, 2.5);
    }
    ctx.strokeStyle = 'rgba(72, 54, 34, 0.25)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.arc(s * 0.5, s * 0.5, 24 + i * 13, hash01(i) * 6, hash01(i) * 6 + 1.4);
      ctx.stroke();
    }
  }, [6, 6]);
}

function stoneTexture() {
  return makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#8b806e';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(42, 36, 28, 0.35)';
    ctx.lineWidth = 2;
    for (let y = 0; y < s; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(s, y); ctx.stroke();
      const off = (y / 32) % 2 ? 32 : 0;
      for (let x = off; x < s; x += 64) {
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 32); ctx.stroke();
      }
    }
  }, [2, 2]);
}

const arenaTexCache = {};
function nightSkyTexture() {
  if (arenaTexCache.sky) return arenaTexCache.sky;
  const c = document.createElement('canvas');
  c.width = 16; c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#050816');
  g.addColorStop(0.38, '#0f1834');
  g.addColorStop(0.56, '#262044');
  g.addColorStop(1, '#12101e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.userData._shared = true;
  arenaTexCache.sky = tex;
  return tex;
}

function sandNormalTexture() {
  if (arenaTexCache.sandN) return arenaTexCache.sandN;
  const tex = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = 'rgb(128,128,255)';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 1400; i++) {
      const x = hash01(i * 1.3) * s, y = hash01(i * 2.7) * s;
      const nx = 114 + Math.floor(hash01(i * 4.1) * 28);
      const ny = 114 + Math.floor(hash01(i * 5.3) * 28);
      ctx.fillStyle = `rgb(${nx},${ny},248)`;
      ctx.fillRect(x, y, 3, 2);
    }
  }, [6, 6]);
  tex.userData._shared = true;
  arenaTexCache.sandN = tex;
  return tex;
}

function stoneNormalTexture() {
  if (arenaTexCache.stoneN) return arenaTexCache.stoneN;
  const tex = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = 'rgb(128,128,255)';
    ctx.fillRect(0, 0, s, s);
    ctx.lineWidth = 3;
    for (let y = 0; y < s; y += 32) {
      ctx.strokeStyle = 'rgb(128,88,240)';
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(s, y); ctx.stroke();
      const off = (y / 32) % 2 ? 32 : 0;
      ctx.strokeStyle = 'rgb(88,128,240)';
      for (let x = off; x < s; x += 64) {
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 32); ctx.stroke();
      }
    }
  }, [2, 2]);
  tex.userData._shared = true;
  arenaTexCache.stoneN = tex;
  return tex;
}

function moonBeamTexture() {
  if (arenaTexCache.beam) return arenaTexCache.beam;
  const c = document.createElement('canvas');
  c.width = 16; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.65)');
  g.addColorStop(0.75, 'rgba(255,255,255,0.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.userData._shared = true;
  arenaTexCache.beam = tex;
  return tex;
}

export class Arena {
  constructor(scene, renderer, opts = {}) {
    this.scene = scene;
    this.renderer = renderer;
    this.lowPower = !!opts.lowPower;
    this.teamSize = Math.max(2, Math.min(5, opts.teamSize || 2));
    this.radius = this.radiusForSize(this.teamSize);
    this.playRadius = this.radius - 1.5;
    this.clock = 0;
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.slabs = [];
    this.circleColliders = [];
    this.cameraPillars = [];
    this.flames = [];
    this.fireLights = [];
    this.emberPoints = null;
    this.stoneTex = stoneTexture();
    this.build();
  }

  radiusForSize(n) {
    if (n >= 5) return 120;
    if (n === 4) return 104;
    if (n === 3) return 88;
    return 74;
  }

  dispose() {
    if (this.group) {
      this.group.traverse((obj) => {
        if (obj.geometry && !obj.isSprite && !(obj.geometry.userData && obj.geometry.userData._shared)) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (m && m.map && m.map !== this.stoneTex && !(m.map.userData && m.map.userData._shared)) m.map.dispose();
            if (m && m.normalMap && !(m.normalMap.userData && m.normalMap.userData._shared)) m.normalMap.dispose();
            if (m && typeof m.dispose === 'function' && !m.userData?.shared) m.dispose();
          }
        }
      });
      this.scene.remove(this.group);
    }
    this.slabs = [];
    this.circleColliders = [];
    this.cameraPillars = [];
    this.flames = [];
    this.fireLights = [];
  }

  rebuildForSize(teamSize) {
    const n = Math.max(2, Math.min(5, teamSize || 2));
    if (n === this.teamSize) return;
    this.dispose();
    this.teamSize = n;
    this.radius = this.radiusForSize(n);
    this.playRadius = this.radius - 1.5;
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.build();
  }

  build() {
    this.buildSkyAndLighting();
    this.buildSandFloor();
    this.buildColosseumWalls();
    this.buildBraziers();
    this.buildTacticalCover();
  }

  buildSkyAndLighting() {
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(420, 24, 14),
      new THREE.MeshBasicMaterial({ map: nightSkyTexture(), side: THREE.BackSide, fog: false, depthWrite: false })
    );
    this.group.add(sky);
    this.scene.background = new THREE.Color(0x0a1022);
    this.scene.fog = new THREE.FogExp2(0x161932, Math.max(0.0018, 0.175 / this.radius));

    const starPos = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i++) {
      const theta = hash01(i * 1.7) * Math.PI * 2;
      const phi = hash01(i * 2.9) * Math.PI * 0.44 + 0.04;
      const r = 360;
      starPos[i * 3] = Math.cos(theta) * Math.cos(phi) * r;
      starPos[i * 3 + 1] = Math.sin(phi) * r;
      starPos[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * r;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.group.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xdbe8ff, size: 1.4, fog: false })));

    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(7.2, 20, 14),
      new THREE.MeshBasicMaterial({ color: 0xeaf2ff, fog: false, toneMapped: false })
    );
    moon.position.set(-75, 92, -110);
    const moonHalo = makeGlowSprite(THREE, 0xc8dcff, 36, 0.38, { fog: false });
    moonHalo.position.copy(moon.position);
    this.group.add(moon, moonHalo);

    this.group.add(new THREE.HemisphereLight(0x46649c, 0x523f2c, 1.05));
    const key = new THREE.DirectionalLight(0xc4dcff, 2.3);
    key.position.set(-42, 58, -50);
    key.castShadow = true;
    const sMap = this.lowPower ? 1024 : 2048;
    key.shadow.mapSize.set(sMap, sMap);
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.03;
    const cam = key.shadow.camera;
    const s = this.radius + 10;
    cam.left = -s; cam.right = s; cam.top = s; cam.bottom = -s;
    cam.near = 4; cam.far = Math.max(160, this.radius * 3.2);
    this.group.add(key);

    const rim = new THREE.DirectionalLight(0xffa654, 0.58);
    rim.position.set(34, 18, 36);
    this.group.add(rim);

    const beamGeo = new THREE.CylinderGeometry(2.2, 7.0, 56, 10, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xa8c8ff, map: moonBeamTexture(), transparent: true, opacity: 0.08,
      depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false
    });
    const beamOffsets = this.lowPower ? [[0, 0]] : [[0, 0], [-14, 10], [12, -12]];
    const beamDir = new THREE.Vector3(-55, 68, -80).normalize();
    const beamQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), beamDir);
    for (const [bx, bz] of beamOffsets) {
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.set(bx - 12, 22, bz - 16);
      beam.quaternion.copy(beamQuat);
      this.group.add(beam);
    }
  }

  buildSandFloor() {
    const rep = Math.max(6, Math.round(this.radius / 5.5));
    const sandTex = sandTexture();
    sandTex.repeat.set(rep, rep);
    const sandNorm = sandNormalTexture();
    sandNorm.repeat.set(rep, rep);
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(this.radius + 0.5, 64),
      new THREE.MeshStandardMaterial({
        map: sandTex, normalMap: sandNorm, normalScale: new THREE.Vector2(0.55, 0.55),
        roughness: 0.9, metalness: 0.02
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);

    const outer = new THREE.Mesh(
      new THREE.RingGeometry(this.radius, 380, 48),
      new THREE.MeshStandardMaterial({ color: 0x161820, roughness: 0.98 })
    );
    outer.rotation.x = -Math.PI / 2;
    outer.position.y = -0.05;
    this.group.add(outer);

    const stoneNorm = stoneNormalTexture();
    const mosaicMat = new THREE.MeshStandardMaterial({
      color: 0x56483a, map: this.stoneTex, normalMap: stoneNorm, normalScale: new THREE.Vector2(0.65, 0.65), roughness: 0.85
    });
    const ringR = Math.round(this.radius * 0.25);
    const ring = new THREE.Mesh(new THREE.RingGeometry(ringR, ringR + 1.1, 48), mosaicMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    ring.receiveShadow = true;
    this.group.add(ring);

    const centerDisc = new THREE.Mesh(new THREE.CircleGeometry(this.teamSize >= 3 ? 4.4 : 2.6, 32), mosaicMat);
    centerDisc.rotation.x = -Math.PI / 2;
    centerDisc.position.y = 0.02;
    centerDisc.receiveShadow = true;
    this.group.add(centerDisc);
  }

  buildColosseumWalls() {
    const stoneNorm = stoneNormalTexture();
    const stoneMat = toonMat(THREE, 0x9c8e78, {
      map: this.stoneTex, normalMap: stoneNorm, normalScale: new THREE.Vector2(0.7, 0.7), bands: 4, side: THREE.DoubleSide
    });
    const darkArchMat = toonMat(THREE, 0x1e1c26, { bands: 3 });
    const r0 = this.radius + 2.2;
    const podium = new THREE.Mesh(new THREE.CylinderGeometry(r0, r0, 4.2, 48, 1, true), stoneMat);
    podium.position.y = 2.1;
    podium.receiveShadow = true;
    this.group.add(podium);

    for (let t = 0; t < 3; t++) {
      const rIn = r0 + t * 2.2;
      const yTop = 4.2 + t * 1.9;
      const riser = new THREE.Mesh(new THREE.CylinderGeometry(rIn, rIn, 1.9, 48, 1, true), stoneMat);
      riser.position.y = yTop + 0.95;
      riser.receiveShadow = true;
      const ledge = new THREE.Mesh(new THREE.RingGeometry(rIn, rIn + 2.3, 48), stoneMat);
      ledge.rotation.x = -Math.PI / 2;
      ledge.position.y = yTop;
      ledge.receiveShadow = true;
      this.group.add(riser, ledge);
    }

    const N = Math.round(this.radius * 0.92);
    const pierGeo = new THREE.BoxGeometry(1.5, 5.2, 2.0);
    const lintelGeo = new THREE.BoxGeometry(8.4, 1.35, 2.2);
    const archBackGeo = new THREE.BoxGeometry(6.6, 4.8, 0.7);
    const piers = new THREE.InstancedMesh(pierGeo, stoneMat, N * 3);
    const lintels = new THREE.InstancedMesh(lintelGeo, stoneMat, N * 3);
    const backs = new THREE.InstancedMesh(archBackGeo, darkArchMat, N * 3);
    piers.castShadow = false; piers.receiveShadow = true;
    lintels.castShadow = false; lintels.receiveShadow = true;

    const dummy = new THREE.Object3D();
    let idx = 0;
    const rWall = r0 + 4.3;
    for (let tier = 0; tier < 3; tier++) {
      const r = rWall + tier * 1.1;
      const y = 6.8 + tier * 5.6;
      for (let i = 0; i < N; i++) {
        if (tier === 2 && (i > Math.floor(N * 0.38) && i < Math.ceil(N * 0.62))) continue;
        const a = (i / N) * Math.PI * 2;
        const ma = ((i + 0.5) / N) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        dummy.rotation.set(0, -a + Math.PI / 2, 0);
        dummy.updateMatrix();
        piers.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(Math.cos(ma) * r, y + 2.6, Math.sin(ma) * r);
        dummy.rotation.set(0, -ma + Math.PI / 2, 0);
        dummy.updateMatrix();
        lintels.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(Math.cos(ma) * (r + 1.0), y, Math.sin(ma) * (r + 1.0));
        dummy.updateMatrix();
        backs.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
    piers.count = idx; lintels.count = idx; backs.count = idx;
    this.group.add(piers, lintels, backs);
  }

  buildBraziers() {
    const bronzeMat = pbrMat(THREE, 0x6b4b2a, { roughness: 0.45, metalness: 0.65 });
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xff9233, transparent: true, opacity: 0.9, toneMapped: false });
    const bowlGeo = new THREE.CylinderGeometry(0.9, 0.45, 1.5, 10);
    const flameGeo = new THREE.ConeGeometry(0.65, 1.8, 7);
    const count = this.teamSize >= 4 ? 18 : 14;
    const bowls = new THREE.InstancedMesh(bowlGeo, bronzeMat, count);
    const d = new THREE.Object3D();
    const rBrazier = this.playRadius - 1.1;
    const lightStep = Math.ceil(count / 4);

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const x = Math.cos(a) * rBrazier;
      const z = Math.sin(a) * rBrazier;
      d.position.set(x, 0.75, z);
      d.updateMatrix();
      bowls.setMatrixAt(i, d.matrix);
      this.circleColliders.push({ x, z, r: 0.95 });

      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.set(x, 2.2, z);
      flame.userData.phase = i * 1.1;
      this.group.add(flame);
      this.flames.push(flame);

      if (!this.lowPower || i % 2 === 0) {
        const torchGlow = makeGlowSprite(THREE, 0xff9638, 3.8, 0.42);
        torchGlow.position.set(x, 2.55, z);
        this.group.add(torchGlow);
      }

      if (!this.lowPower && i % lightStep === 0) {
        const pl = new THREE.PointLight(0xff8432, 34, 30, 1.6);
        pl.position.set(x * 0.92, 3.2, z * 0.92);
        this.group.add(pl);
        this.fireLights.push({ light: pl, phase: i });
      }
    }
    this.group.add(bowls);
  }

  addPillar(x, z, h, pillarMat) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.8, 3.2), pillarMat);
    base.position.set(x, 0.4, z);
    base.castShadow = false; base.receiveShadow = true;
    addCelOutline(THREE, base, 1.025, 0x0c0a16);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.45, h, 14), pillarMat);
    col.position.set(x, h * 0.5 + 0.6, z);
    col.castShadow = true; col.receiveShadow = true;
    addCelOutline(THREE, col, 1.028, 0x0c0a16);
    this.group.add(base, col);
    this.circleColliders.push({ x, z, r: 1.65 });
    this.cameraPillars.push({ x, z, r: 1.85, maxY: h + 0.6 });
  }

  addSlab(x, z, w, d, topY, slabMat) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w, topY, d), slabMat);
    slab.position.set(x, topY * 0.5, z);
    slab.castShadow = true; slab.receiveShadow = true;
    this.group.add(slab);
    this.slabs.push({ minX: x - w * 0.5, maxX: x + w * 0.5, minZ: z - d * 0.5, maxZ: z + d * 0.5, topY });
  }

  buildTacticalCover() {
    const stoneNorm = stoneNormalTexture();
    const pillarMat = toonMat(THREE, 0x9e907a, { map: this.stoneTex, normalMap: stoneNorm, normalScale: new THREE.Vector2(0.7, 0.7), bands: 4 });
    const slabMat = toonMat(THREE, 0x807462, { map: this.stoneTex, normalMap: stoneNorm, normalScale: new THREE.Vector2(0.7, 0.7), bands: 4 });
    const heights = [6.4, 8.2, 5.6, 7.4, 6.8, 7.8, 6.0, 7.2];
    if (this.teamSize >= 3) this.addSlab(0, 0, 7.6, 7.6, 0.85, slabMat);

    const n = this.teamSize;
    if (n <= 2) {
      let i = 0;
      const rIn = this.radius * 0.29;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) this.addPillar(sx * rIn, sz * rIn, heights[i++], pillarMat);
    } else if (n === 3) {
      const rIn = this.radius * 0.33;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        this.addPillar(Math.cos(a) * rIn, Math.sin(a) * rIn, heights[i], pillarMat);
      }
    } else {
      let i = 0;
      const rInX = this.radius * 0.18;
      const rInZ = this.radius * 0.16;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) this.addPillar(sx * rInX, sz * rInZ, heights[i++], pillarMat);
      const rOut = this.radius * 0.62;
      for (const [ax, az] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) this.addPillar(ax * rOut, az * rOut, heights[i++], pillarMat);
    }

    const rMid = this.radius * 0.40;
    for (const [x, z, w, d] of [[0, rMid, 5.4, 3.2], [0, -rMid, 5.4, 3.2], [rMid, 0, 3.2, 5.4], [-rMid, 0, 3.2, 5.4]]) {
      this.addSlab(x, z, w, d, 1.45, slabMat);
    }
    if (n >= 4) {
      const rFlank = this.radius * 0.48;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) this.addSlab(sx * rFlank, sz * rFlank, 4.4, 4.4, 1.65, slabMat);
    }
  }

  update(dt) {
    this.clock += dt;
    for (const f of this.flames) {
      const p = this.clock * 7 + f.userData.phase;
      f.scale.set(1 + Math.sin(p) * 0.14, 1 + Math.cos(p * 1.3) * 0.22, 1 + Math.sin(p * 0.9) * 0.14);
      f.rotation.y += dt * 1.4;
    }
    for (const fl of this.fireLights) {
      fl.light.intensity = 28 + Math.sin(this.clock * 9 + fl.phase) * 7;
    }
  }

  getGroundHeight(x, z, currentY = 0) {
    for (const s of this.slabs) {
      if (x >= s.minX - 0.35 && x <= s.maxX + 0.35 && z >= s.minZ - 0.35 && z <= s.maxZ + 0.35) {
        if (currentY >= s.topY - 0.45) return s.topY;
      }
    }
    return 0;
  }

  resolveCollisions(pos, radius = 0.66, currentY = 0) {
    for (let pass = 0; pass < 2; pass++) {
      for (const s of this.slabs) {
        if (currentY >= s.topY - 0.35) continue;
        const cx = Math.max(s.minX, Math.min(pos.x, s.maxX));
        const cz = Math.max(s.minZ, Math.min(pos.z, s.maxZ));
        const dx = pos.x - cx, dz = pos.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= radius * radius) continue;
        if (d2 > 1e-6) {
          const d = Math.sqrt(d2);
          pos.x += (dx / d) * (radius - d);
          pos.z += (dz / d) * (radius - d);
        } else {
          pos.z = Math.abs(pos.z - s.minZ) < Math.abs(pos.z - s.maxZ) ? s.minZ - radius : s.maxZ + radius;
        }
      }
      for (const c of this.circleColliders) {
        const dx = pos.x - c.x, dz = pos.z - c.z;
        const minD = c.r + radius;
        const d2 = dx * dx + dz * dz;
        if (d2 >= minD * minD) continue;
        const d = Math.sqrt(d2) || 0.001;
        pos.x = c.x + (dx / d) * minD;
        pos.z = c.z + (dz / d) * minD;
      }
      const rMax = this.playRadius - radius;
      const r2 = pos.x * pos.x + pos.z * pos.z;
      if (r2 > rMax * rMax) {
        const r = Math.sqrt(r2);
        pos.x = (pos.x / r) * rMax;
        pos.z = (pos.z / r) * rMax;
      }
    }
  }

  resolveFighterSeparation(bodies) {
    const minDist = 1.32;
    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      if (a.state.dead) continue;
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j];
        if (b.state.dead || Math.abs(a.position.y - b.position.y) > 1.3) continue;
        const dx = b.position.x - a.position.x, dz = b.position.z - a.position.z;
        const d2 = dx * dx + dz * dz;
        if (d2 >= minDist * minDist) continue;
        const d = Math.sqrt(d2) || 0.01;
        const push = (minDist - d) * 0.5;
        a.position.x -= (dx / d) * push; a.position.z -= (dz / d) * push;
        b.position.x += (dx / d) * push; b.position.z += (dz / d) * push;
        this.resolveCollisions(a.position, a.radius, a.position.y);
        this.resolveCollisions(b.position, b.radius, b.position.y);
      }
    }
  }

  clipCameraSegment(pivot, idealPos, minDist = 3.8) {
    const dir = new THREE.Vector3().subVectors(idealPos, pivot);
    const fullDist = dir.length();
    if (fullDist < 0.01) return idealPos.clone();
    let bestT = 1.0;
    const steps = 16;
    const p = new THREE.Vector3();
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      p.copy(pivot).addScaledVector(dir, t);
      if (Math.hypot(p.x, p.z) > this.playRadius + 0.7) { bestT = Math.min(bestT, t); break; }
      for (const c of this.cameraPillars) {
        if (p.y < c.maxY && Math.hypot(p.x - c.x, p.z - c.z) < c.r) {
          bestT = Math.min(bestT, Math.max(0.2, (i - 1) / steps));
          break;
        }
      }
    }
    const clampedDist = Math.max(Math.min(minDist, fullDist), bestT * fullDist);
    const out = pivot.clone().addScaledVector(dir.normalize(), clampedDist);
    out.y = Math.max(1.2, out.y);
    return out;
  }

  raycastPillars(from, to) {
    const dx = to.x - from.x;
    const dz = to.z - from.z;
    const a = dx * dx + dz * dz;
    if (a < 1e-6) return { blocked: false, t: 1, hitPoint: null };
    let bestT = 1;
    let blocked = false;
    for (const c of this.circleColliders) {
      const fx = from.x - c.x;
      const fz = from.z - c.z;
      const b = 2 * (fx * dx + fz * dz);
      const cc = fx * fx + fz * fz - c.r * c.r;
      const disc = b * b - 4 * a * cc;
      if (disc < 0) continue;
      const sqrtD = Math.sqrt(disc);
      const t1 = (-b - sqrtD) / (2 * a);
      const t2 = (-b + sqrtD) / (2 * a);
      const t = (t1 >= 0 && t1 <= 1) ? t1 : (t2 >= 0 && t2 <= 1) ? t2 : -1;
      if (t >= 0 && t < bestT) {
        bestT = t;
        blocked = true;
      }
    }
    const hitPoint = blocked
      ? new THREE.Vector3(from.x + dx * bestT, from.y + (to.y - from.y) * bestT, from.z + dz * bestT)
      : null;
    return { blocked, t: bestT, hitPoint };
  }

  distance(a, b) {
    return Math.hypot(a.x - b.x, a.z - b.z);
  }
}
