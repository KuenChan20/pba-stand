import * as THREE from 'three';
import { makeGlowSprite } from '../race3d/shade.js';

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.active = [];
    this.lightPool = [];
    for (let i = 0; i < 2; i++) {
      const light = new THREE.PointLight(0xffd760, 0, 14, 2);
      this.scene.add(light);
      this.lightPool.push({ light, age: 1, life: 0.25, peak: 0 });
    }
  }

  flashLight(pos, color = 0xffd760, intensity = 22, life = 0.25) {
    let slot = this.lightPool.find((l) => l.age >= l.life);
    if (!slot) slot = this.lightPool[0];
    slot.light.position.set(pos.x, pos.y + 1.6, pos.z);
    slot.light.color.setHex(color);
    slot.light.intensity = intensity;
    slot.peak = intensity;
    slot.life = life;
    slot.age = 0;
  }

  groundDecal(pos, radius = 2.2, color = 0xffaa30, duration = 2.4) {
    const group = new THREE.Group();
    group.position.set(pos.x, pos.y + 0.05, pos.z);
    const discMat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.48, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.85, 24), discMat);
    disc.rotation.x = -Math.PI / 2;
    const ring = new THREE.Mesh(new THREE.RingGeometry(radius * 0.85, radius, 28), ringMat);
    ring.rotation.x = -Math.PI / 2;
    group.add(disc, ring);
    this.spawn(group, duration, (fx, t) => {
      discMat.opacity = 0.24 * (1 - t);
      ringMat.opacity = 0.48 * (1 - t);
    });
  }

  update(dt) {
    for (const slot of this.lightPool) {
      if (slot.age < slot.life) {
        slot.age += dt;
        const k = Math.max(0, 1 - slot.age / slot.life);
        slot.light.intensity = slot.peak * k * k;
      } else if (slot.light.intensity !== 0) {
        slot.light.intensity = 0;
      }
    }
    for (let i = this.active.length - 1; i >= 0; i--) {
      const fx = this.active[i];
      fx.age += dt;
      const t = fx.age / fx.life;
      if (t >= 1) {
        this.scene.remove(fx.mesh);
        fx.mesh.traverse((obj) => {
          if (obj.geometry && !obj.isSprite && !(obj.geometry.userData && obj.geometry.userData._shared)) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        this.active.splice(i, 1);
        continue;
      }
      if (fx.tick) fx.tick(fx, t, dt);
    }
  }

  spawn(mesh, life, tick) {
    this.scene.add(mesh);
    this.active.push({ mesh, life, age: 0, tick });
  }

  hamonPunch(pos) {
    this.flashLight(pos, 0xffd740, 18, 0.22);
    const group = new THREE.Group();
    group.position.copy(pos);
    group.position.y = pos.y + 1.2;
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.2 + i * 0.15, 0.35 + i * 0.15, 24),
        new THREE.MeshBasicMaterial({
          color: 0xffd700, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.userData.delay = i * 0.05;
      group.add(ring);
    }
    const burst = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    const glow = makeGlowSprite(THREE, 0xffe066, 3.2, 0.85);
    group.add(burst, glow);
    this.spawn(group, 0.7, (fx, t) => {
      group.children.forEach((child, i) => {
        if (child.geometry && child.geometry.type === 'RingGeometry') {
          const s = 1 + t * (2.5 + i);
          child.scale.set(s, s, s);
          child.material.opacity = 0.85 * (1 - t);
        } else if (child.isSprite) {
          child.scale.setScalar((child.userData.baseScale || 3.2) * (1 + t * 1.4));
          child.material.opacity = (child.userData.baseOpacity || 0.85) * (1 - t);
        } else {
          child.scale.setScalar(1 + t * 2);
          child.material.opacity = 0.7 * (1 - t);
        }
      });
    });
  }

  waterRipple(from, to) {
    const group = new THREE.Group();
    const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
    mid.y = 0.45;
    group.position.copy(mid);

    const dir = new THREE.Vector3().subVectors(to, from);
    const len = Math.max(2, dir.length());
    const ribbon = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, len),
      new THREE.MeshBasicMaterial({
        color: 0x66ddff,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    ribbon.rotation.x = -Math.PI / 2;
    ribbon.rotation.z = Math.atan2(dir.x, dir.z);
    group.add(ribbon);

    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.3, 0.55, 20),
        new THREE.MeshBasicMaterial({
          color: 0x88e8ff,
          transparent: true,
          opacity: 0.7,
          side: THREE.DoubleSide,
          depthWrite: false
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(
        (from.x + (to.x - from.x) * (i / 3)) - mid.x,
        0,
        (from.z + (to.z - from.z) * (i / 3)) - mid.z
      );
      group.add(ring);
    }

    this.spawn(group, 0.9, (fx, t) => {
      group.children.forEach((c) => {
        c.material.opacity = 0.7 * (1 - t);
        if (c.geometry && c.geometry.type === 'RingGeometry') {
          c.scale.setScalar(1 + t * 1.8);
        }
      });
    });
  }

  yellowOverdrive(pos) {
    this.flashLight(pos, 0xffe066, 34, 0.35);
    this.groundDecal(pos, 8.4, 0xffb830, 2.8);
    const group = new THREE.Group();
    group.position.set(pos.x, pos.y + 1.1, pos.z);
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(0.6, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    group.add(sun);
    for (let i = 0; i < 8; i++) {
      const ray = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 2.4, 0.12),
        new THREE.MeshBasicMaterial({ color: 0xffd700, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      ray.rotation.z = (i / 8) * Math.PI * 2;
      group.add(ray);
    }
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.9, 32),
      new THREE.MeshBasicMaterial({ color: 0xfff3a0, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    ring.rotation.x = -Math.PI / 2;
    const halo = makeGlowSprite(THREE, 0xffdf60, 8.8, 0.92);
    group.add(ring, halo);
    this.spawn(group, 0.85, (fx, t) => {
      group.scale.setScalar(1 + t * 2.8);
      group.rotation.y = t * 2;
      group.children.forEach((c) => {
        if (c.material) c.material.opacity = (c.isSprite ? 0.92 : 0.8) * (1 - t);
      });
    });
  }

  dashStreak(from, to) {
    const group = new THREE.Group();
    const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
    mid.y += 1.1;
    group.position.copy(mid);
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = Math.max(1, dir.length());
    const streak = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.25, len),
      new THREE.MeshBasicMaterial({ color: 0xaa2244, transparent: true, opacity: 0.75, depthWrite: false })
    );
    streak.lookAt(to.x - mid.x + mid.x, mid.y, to.z - mid.z + mid.z);
    // orient along movement on XZ
    streak.rotation.y = Math.atan2(dir.x, dir.z);
    group.add(streak);
    for (let i = 0; i < 6; i++) {
      const mote = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 6, 6),
        new THREE.MeshBasicMaterial({ color: 0xff6688, transparent: true, opacity: 0.8, depthWrite: false })
      );
      mote.position.set((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * len * 0.4);
      group.add(mote);
    }
    this.spawn(group, 0.45, (fx, t) => {
      group.children.forEach((c) => {
        if (c.material) c.material.opacity = 0.75 * (1 - t);
      });
      group.scale.z = 1 + t * 0.3;
    });
  }

  freezeMist(pos) {
    this.flashLight(pos, 0x70d8ff, 14, 0.24);
    this.groundDecal(pos, 2.4, 0x70d8ff, 2.5);
    const group = new THREE.Group();
    group.position.set(pos.x, pos.y + 1.0, pos.z);
    for (let i = 0; i < 14; i++) {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(0.25 + Math.random() * 0.25, 8, 6),
        new THREE.MeshBasicMaterial({
          color: 0xa8e0ff,
          transparent: true,
          opacity: 0.45,
          depthWrite: false
        })
      );
      puff.position.set(
        (Math.random() - 0.5) * 1.4,
        Math.random() * 1.2,
        (Math.random() - 0.5) * 1.4
      );
      puff.userData.vy = 0.4 + Math.random() * 0.6;
      group.add(puff);
    }
    const coreGlow = makeGlowSprite(THREE, 0x78e4ff, 3.6, 0.65);
    group.add(coreGlow);
    this.spawn(group, 1.0, (fx, t, dt) => {
      group.children.forEach((c) => {
        if (c.isSprite) {
          c.scale.setScalar((c.userData.baseScale || 3.6) * (1 + t * 0.8));
          c.material.opacity = (c.userData.baseOpacity || 0.65) * (1 - t);
        } else {
          c.position.y += c.userData.vy * dt;
          c.material.opacity = 0.45 * (1 - t);
          c.scale.setScalar(1 + t);
        }
      });
    });
  }

  eyeBeam(from, to) {
    this.flashLight(to, 0xff2244, 24, 0.28);
    this.groundDecal(to, 1.8, 0xff3355, 2.2);
    const group = new THREE.Group();
    const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
    mid.y += 1.8;
    group.position.copy(mid);
    const dir = new THREE.Vector3().subVectors(to, from);
    dir.y = 0;
    const len = Math.max(1, dir.length());
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, len, 8),
      new THREE.MeshBasicMaterial({ color: 0xff2244, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, len, 6),
      new THREE.MeshBasicMaterial({ color: 0xffd8e0, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dir.x, 0.15, dir.z).normalize());
    beam.quaternion.copy(q);
    core.quaternion.copy(q);
    group.add(beam, core);
    const tip = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffa0a0, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    tip.position.set(to.x - mid.x, 0.2, to.z - mid.z);
    const tipGlow = makeGlowSprite(THREE, 0xff3858, 2.8, 0.95);
    tipGlow.position.copy(tip.position);
    const originGlow = makeGlowSprite(THREE, 0xff5570, 2.0, 0.85);
    originGlow.position.set(from.x - mid.x, 0.15, from.z - mid.z);
    group.add(tip, tipGlow, originGlow);
    this.spawn(group, 0.55, (fx, t) => {
      group.children.forEach((c) => {
        if (c.material) c.material.opacity = (c.isSprite ? (c.userData.baseOpacity || 0.9) : 0.9) * (1 - t);
      });
    });
  }

  play(skillId, actorPos, targetPos) {
    if (skillId === 'hamon_punch') this.hamonPunch(targetPos.clone().lerp(actorPos, 0.35));
    else if (skillId === 'water_punch') this.waterRipple(actorPos, targetPos);
    else if (skillId === 'yellow_overdrive') this.yellowOverdrive(actorPos);
    else if (skillId === 'dash') this.dashStreak(actorPos, targetPos);
    else if (skillId === 'freeze') this.freezeMist(targetPos);
    else if (skillId === 'eye_beam') this.eyeBeam(actorPos, targetPos);
  }

  hitBurst(pos, heavy = false, color = 0xffd760) {
    this.flashLight(pos, color, heavy ? 28 : 14, 0.22);
    const group = new THREE.Group();
    group.position.set(pos.x, pos.y + 1.5, pos.z);
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(heavy ? 0.6 : 0.42, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.4, 0.8, 18),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -1.2;
    const flare = makeGlowSprite(THREE, color, heavy ? 4.4 : 2.4, heavy ? 0.92 : 0.72);
    group.add(core, ring, flare);
    const sparks = [];
    for (let i = 0; i < 5; i++) {
      const spark = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, heavy ? 1.2 : 0.85, 0.09),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      spark.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, (i / 5) * Math.PI);
      group.add(spark);
      sparks.push(spark);
    }
    this.spawn(group, heavy ? 0.34 : 0.26, (fx, t) => {
      core.scale.setScalar(1 + t * 2.2);
      core.material.opacity = 0.95 * (1 - t);
      ring.scale.setScalar(1 + t * 2.8);
      ring.material.opacity = 0.9 * (1 - t);
      flare.scale.setScalar((flare.userData.baseScale || 2.4) * (1 + t * 0.9));
      flare.material.opacity = (flare.userData.baseOpacity || 0.72) * (1 - t);
      for (const sp of sparks) {
        sp.scale.set(1 - t * 0.4, 1 + t * 2.2, 1 - t * 0.4);
        sp.material.opacity = 0.9 * (1 - t);
      }
    });
  }

  dustBurst(pos) {
    const group = new THREE.Group();
    group.position.set(pos.x, pos.y + 0.15, pos.z);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const p = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 6, 5),
        new THREE.MeshBasicMaterial({ color: 0xc8b08a, transparent: true, opacity: 0.55, depthWrite: false })
      );
      p.userData = { vx: Math.cos(a) * 2.4, vz: Math.sin(a) * 2.4 };
      group.add(p);
    }
    this.spawn(group, 0.32, (fx, t, dt) => {
      group.children.forEach((c) => {
        c.position.x += c.userData.vx * dt;
        c.position.z += c.userData.vz * dt;
        c.position.y += 0.9 * dt;
        c.scale.setScalar(1 + t * 1.4);
        c.material.opacity = 0.55 * (1 - t);
      });
    });
  }

  afterImage(pos, yaw, kind) {
    const color = kind === 'vampire' ? 0xe03858 : 0xf0d060;
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.52, depthWrite: false });
    const group = new THREE.Group();
    group.position.copy(pos);
    group.rotation.y = yaw;
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.36, 0.72, 3, 8), mat);
    torso.position.y = 1.5;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 6), mat);
    head.position.y = 2.62;
    group.add(torso, head);
    this.spawn(group, 0.26, (fx, t) => {
      mat.opacity = 0.52 * (1 - t);
      group.scale.setScalar(1 + t * 0.08);
    });
  }

  dodgeFlash(pos) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xa8f5ff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.78, 24), mat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(pos.x, pos.y + 1.0, pos.z);
    this.spawn(ring, 0.25, (fx, t) => {
      ring.scale.setScalar(1 + t * 2.2);
      mat.opacity = 0.9 * (1 - t);
    });
  }

  telegraphRing(pos, radius, duration, color = 0xffd740) {
    const group = new THREE.Group();
    group.position.set(pos.x, pos.y + 0.08, pos.z);
    const outerMat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false
    });
    const fillMat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false
    });
    const outer = new THREE.Mesh(new THREE.RingGeometry(radius * 0.92, radius, 36), outerMat);
    outer.rotation.x = -Math.PI / 2;
    const fill = new THREE.Mesh(new THREE.CircleGeometry(radius, 32), fillMat);
    fill.rotation.x = -Math.PI / 2;
    fill.scale.setScalar(0.15);
    group.add(outer, fill);
    this.spawn(group, duration, (fx, t) => {
      fill.scale.setScalar(0.15 + t * 0.85);
      fillMat.opacity = 0.16 + t * 0.26;
      outerMat.opacity = 0.78 * (1 - t * 0.25);
    });
  }

  telegraphBeam(from, to, duration, color = 0xff3355) {
    const dir = new THREE.Vector3().subVectors(to, from);
    dir.y = 0;
    const len = Math.max(1, dir.length());
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, depthWrite: false });
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len, 6), mat);
    mesh.position.set((from.x + to.x) * 0.5, from.y + 1.65, (from.z + to.z) * 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    this.spawn(mesh, duration, (fx, t) => {
      mat.opacity = (0.35 + 0.5 * Math.abs(Math.sin(t * Math.PI * 4))) * (1 - t * 0.2);
    });
  }

  perfectDodgeBurst(pos, kind = 'hamon') {
    const c = kind === 'vampire' ? 0x99f6ff : 0xffe885;
    this.flashLight(pos, c, 24, 0.24);
    const group = new THREE.Group();
    group.position.set(pos.x, pos.y + 1.0, pos.z);
    const m1 = new THREE.MeshBasicMaterial({ color: 0x88f4ff, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    const m2 = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    const r1 = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.95, 24), m1);
    const r2 = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.65, 24), m2);
    r1.rotation.x = -Math.PI / 2;
    r2.rotation.x = Math.PI / 3;
    group.add(r1, r2);
    this.spawn(group, 0.34, (fx, t) => {
      group.scale.setScalar(1 + t * 2.6);
      r2.rotation.z = t * 3.0;
      m1.opacity = 0.95 * (1 - t);
      m2.opacity = 0.85 * (1 - t);
    });
  }

  shieldFlash(pos) {
    this.flashLight(pos, 0xffe066, 18, 0.28);
    const m = new THREE.MeshBasicMaterial({ color: 0xffdf68, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.05, 8, 24), m);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(pos.x, pos.y + 1.25, pos.z);
    this.spawn(ring, 0.45, (fx, t) => {
      ring.scale.setScalar(0.9 + t * 0.75);
      ring.rotation.z = t * 2.5;
      m.opacity = 0.82 * (1 - t);
    });
  }

  lightSlash(pos, yaw, kind, step = 1) {
    const color = kind === 'vampire' ? 0xff4466 : 0xffe066;
    if (step === 3) this.flashLight(pos, color, 20, 0.18);
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const group = new THREE.Group();
    group.position.set(pos.x, pos.y + 1.35, pos.z);
    group.rotation.y = yaw;
    const span = step === 3 ? 2.4 : step === 2 ? 2.1 : 1.85;
    const arc = new THREE.Mesh(new THREE.RingGeometry(0.7, step === 3 ? 1.6 : 1.4, 16, 1, -Math.PI * 0.5 - span * 0.5, span), mat);
    arc.rotation.x = -Math.PI / 2;
    arc.rotation.y = step === 3 ? 0.14 : (step === 2 ? -0.38 : 0.36);
    group.add(arc);
    if (step === 3) {
      const arc2 = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.85, 16, 1, -Math.PI * 0.5 - 1.25, 2.5), mat);
      arc2.rotation.x = -Math.PI / 2;
      arc2.rotation.y = -0.2;
      group.add(arc2);
    }
    this.spawn(group, step === 3 ? 0.24 : 0.18, (fx, t) => {
      group.scale.setScalar(1 + t * (step === 3 ? 0.9 : 0.5));
      mat.opacity = 0.9 * (1 - t);
    });
  }
}

export function createTargetReticle(scene) {
  const group = new THREE.Group();
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0xf0d060, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false
  });
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0xf0d060, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false
  });
  const outer = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.28, 32), outerMat);
  outer.rotation.x = -Math.PI / 2;
  const inner = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.84, 6), innerMat);
  inner.rotation.x = -Math.PI / 2;
  group.add(outer, inner);
  group.visible = false;
  group.userData.setColor = (hex) => {
    outerMat.color.setHex(hex);
    innerMat.color.setHex(hex);
  };
  scene.add(group);
  return group;
}
