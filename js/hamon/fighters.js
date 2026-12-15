import * as THREE from 'three';
import { FACTIONS } from './game.js';
import { createFighter, animateFighter, faceToward, restoreFighterMaterials } from './characters.js';
import { sfx } from './audio.js';

const FIGHTER_SCALE = 0.7;

function ringColorFor(state) {
  if (state.isPlayer) return 0xf0d060;
  return state.team === 'ally' ? 0x4cc9f0 : 0xe04858;
}

export class FighterBody {
  constructor(scene, game, arena, state, effects = null, skin = null) {
    this.scene = scene;
    this.game = game;
    this.arena = arena;
    this.state = state;
    this.effects = effects;
    this.skin = skin;
    this.radius = 0.66;
    this.position = new THREE.Vector3(state.spawn[0], 0, state.spawn[1]);
    this.vel = new THREE.Vector3();
    this.vy = 0;
    this.grounded = true;
    this.coyoteTimer = 0;
    this.jumpBuffer = 0;
    this.knockbackVel = new THREE.Vector3();
    this.dodgeTimer = 0;
    this.dodgeInvulnTimer = 0;
    this.dodgeCooldown = 0;
    this.dodgeMaxCooldown = 1.35;
    this.dodgeDir = new THREE.Vector3();
    this.afterImageTimer = 0;
    this.lungeTimer = 0;
    this.lungeVel = new THREE.Vector3();
    this.castPhase = null;
    this.comboStep = 0;
    this.comboResetTimer = 0;
    this.attackAnim = null;
    this.deathAge = 0;
    this.moving = false;
    this.squashY = 1;
    this.flashTimer = 0;
    this.stepTimer = 0;
    this.mesh = null;
    this.ringMesh = null;
    this.createMesh();
  }

  createMesh() {
    if (this.mesh) this.scene.remove(this.mesh);
    const kind = this.state.faction === FACTIONS.VAMPIRE ? 'vampire' : 'hamon';
    const isEven = ((this.state.archetypeIndex || 0) % 2) === 0;
    const archetype = this.state.archetype || (kind === 'vampire'
      ? (isEven ? 'dio' : 'mask')
      : (isEven ? 'jonathan' : 'zeppeli'));
    const isCoarse = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const liteOutline = this.game.teamSize >= 4 || isCoarse;
    this.mesh = createFighter(kind, this.skin, archetype, { liteOutline });
    this.mesh.scale.setScalar(FIGHTER_SCALE);
    this.ringMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.84, 24),
      new THREE.MeshBasicMaterial({
        color: ringColorFor(this.state),
        transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false
      })
    );
    this.ringMesh.rotation.x = -Math.PI / 2;
    this.ringMesh.position.y = 0.05;
    this.mesh.add(this.ringMesh);
    this.mesh.position.copy(this.position);
    this.scene.add(this.mesh);
    faceToward(this.mesh, this.position, new THREE.Vector3(0, 0, this.state.team === 'ally' ? -10 : 10));
  }

  updateMeshPosition() {
    if (this.mesh) this.mesh.position.copy(this.position);
  }

  respawnAt(x, z) {
    this.position.set(x, 0, z);
    this.vel.set(0, 0, 0);
    this.vy = 0;
    this.grounded = true;
    this.knockbackVel.set(0, 0, 0);
    this.dodgeTimer = 0;
    this.dodgeInvulnTimer = 0;
    this.dodgeCooldown = 0;
    this.lungeTimer = 0;
    this.castPhase = null;
    this.attackAnim = null;
    this.deathAge = 0;
    this.flashTimer = 0;
    this.squashY = 1;
    if (this.mesh) {
      this.mesh.visible = true;
      restoreFighterMaterials(this.mesh);
    }
    if (this.ringMesh) this.ringMesh.visible = true;
    this.updateMeshPosition();
  }

  requestJump() {
    if (!this.state.dead && this.state.hitStunTimer <= 0) this.jumpBuffer = 0.11;
  }

  isInvulnerable() { return this.dodgeInvulnTimer > 0; }

  requestDodge(dirX = 0, dirZ = 0) {
    if (this.state.dead || this.state.hitStunTimer > 0 || this.dodgeTimer > 0 || this.dodgeCooldown > 0) return false;
    let dx = dirX, dz = dirZ;
    const len = Math.hypot(dx, dz);
    if (len < 0.05) {
      const yaw = this.mesh ? this.mesh.rotation.y : 0;
      dx = -Math.sin(yaw);
      dz = -Math.cos(yaw);
    } else {
      dx /= len;
      dz /= len;
    }
    this.dodgeDir.set(dx, 0, dz);
    this.dodgeTimer = 0.22;
    this.dodgeInvulnTimer = 0.18;
    this.dodgeCooldown = this.dodgeMaxCooldown;
    this.afterImageTimer = 0;
    this.lungeTimer = 0;
    this.castPhase = null;
    this.attackAnim = null;
    this.squashY = 0.86;
    if (this.mesh) this.mesh.rotation.y = Math.atan2(dx, dz);
    sfx.dash();
    if (this.effects) this.effects.dustBurst(this.position);
    return true;
  }

  startLunge(dirVec, dist, duration = 0.14) {
    if (!dirVec || dist <= 0.05 || duration <= 0) return;
    const d = dirVec.clone().setY(0);
    if (d.lengthSq() < 1e-6) return;
    this.lungeTimer = duration;
    this.lungeVel.copy(d.normalize().multiplyScalar(dist / duration));
  }

  triggerAttack(skillId, duration = 0.36, phase = 'active', step = 1) {
    this.attackAnim = { id: skillId, timer: 0, duration: Math.max(0.05, duration), phase, step };
  }

  applyHit(dirVec, knockbackDist) {
    if (this.state.dead) return;
    const shielded = (this.state.shieldTimer || 0) > 0;
    if (!shielded) {
      this.state.hitStunTimer = 0.24;
      this.lungeTimer = 0;
    }
    this.flashTimer = 0.22;
    this.squashY = shielded ? 0.94 : 0.84;
    const kbScale = shielded ? 0.4 : 1;
    if (knockbackDist > 0 && dirVec) {
      const dir = dirVec.clone().setY(0);
      if (dir.lengthSq() > 1e-6) {
        dir.normalize();
        this.knockbackVel.copy(dir.multiplyScalar(knockbackDist * 5.2 * kbScale));
      }
    }
  }

  moveBy(deltaVec) {
    this.position.add(deltaVec);
    this.arena.resolveCollisions(this.position, this.radius, this.position.y);
    this.updateMeshPosition();
  }

  steerMove(dirX, dirZ, speed, dt) {
    const rate = (dirX !== 0 || dirZ !== 0) ? 78 : 68;
    const tx = dirX * speed;
    const tz = dirZ * speed;
    const step = rate * dt;
    const dx = tx - this.vel.x, dz = tz - this.vel.z;
    const d = Math.hypot(dx, dz);
    if (d <= step) { this.vel.x = tx; this.vel.z = tz; }
    else if (d > 1e-5) { this.vel.x += (dx / d) * step; this.vel.z += (dz / d) * step; }

    this.moving = this.vel.x * this.vel.x + this.vel.z * this.vel.z > 0.35;
    if (this.moving) {
      this.moveBy(new THREE.Vector3(this.vel.x * dt, 0, this.vel.z * dt));
      if (this.mesh) {
        const targetYaw = Math.atan2(this.vel.x, this.vel.z);
        let diff = targetYaw - this.mesh.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.mesh.rotation.y += Math.sign(diff) * Math.min(Math.abs(diff), 13 * dt);
      }
      if (this.grounded && this.state.isPlayer && (this.stepTimer -= dt) <= 0) {
        this.stepTimer = 0.26;
        sfx.step();
      }
    }
  }

  update(dt, rawDt = dt) {
    const s = this.state;
    if (this.flashTimer > 0) this.flashTimer = Math.max(0, this.flashTimer - rawDt);
    this.squashY += (1 - this.squashY) * (1 - Math.exp(-16 * rawDt));

    if (s.dead) {
      this.deathAge += dt;
      if (this.ringMesh) this.ringMesh.visible = false;
      if (this.mesh) {
        animateFighter(this.mesh, dt, { dead: true, deathAge: this.deathAge });
        if (this.deathAge > 1.2) this.mesh.visible = false;
      }
      return;
    }

    if (s.hitStunTimer > 0) s.hitStunTimer = Math.max(0, s.hitStunTimer - dt);
    if (s.shieldTimer > 0) s.shieldTimer = Math.max(0, s.shieldTimer - dt);
    if (this.comboResetTimer > 0) {
      this.comboResetTimer = Math.max(0, this.comboResetTimer - dt);
      if (this.comboResetTimer <= 0) this.comboStep = 0;
    }
    if (this.lungeTimer > 0) {
      this.lungeTimer = Math.max(0, this.lungeTimer - dt);
      this.moveBy(this.lungeVel.clone().multiplyScalar(dt));
    }
    if (this.dodgeCooldown > 0) this.dodgeCooldown = Math.max(0, this.dodgeCooldown - dt);
    if (this.dodgeInvulnTimer > 0) this.dodgeInvulnTimer = Math.max(0, this.dodgeInvulnTimer - dt);
    if (this.dodgeTimer > 0) {
      this.dodgeTimer = Math.max(0, this.dodgeTimer - dt);
      this.moveBy(this.dodgeDir.clone().multiplyScalar(32 * dt));
      this.afterImageTimer -= dt;
      if (this.afterImageTimer <= 0 && this.effects) {
        this.afterImageTimer = 0.065;
        this.effects.afterImage(this.position, this.mesh ? this.mesh.rotation.y : 0, s.faction);
      }
    }
    if (this.attackAnim && (this.attackAnim.timer += dt) >= this.attackAnim.duration) this.attackAnim = null;

    if (this.knockbackVel.lengthSq() > 0.04) {
      this.moveBy(this.knockbackVel.clone().multiplyScalar(dt));
      this.knockbackVel.multiplyScalar(Math.exp(-8.5 * dt));
    } else this.knockbackVel.set(0, 0, 0);

    this.coyoteTimer = this.grounded ? 0.1 : Math.max(0, this.coyoteTimer - dt);
    if (this.jumpBuffer > 0) this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    if (this.jumpBuffer > 0 && this.coyoteTimer > 0) {
      this.vy = 13.5; this.grounded = false; this.coyoteTimer = 0; this.jumpBuffer = 0;
      this.squashY = 1.15; sfx.jump();
      if (this.effects) this.effects.dustBurst(this.position);
    }

    this.vy -= 34 * dt;
    this.position.y += this.vy * dt;
    const floorY = this.arena.getGroundHeight(this.position.x, this.position.z, this.position.y);
    if (this.position.y <= floorY) {
      if (!this.grounded && this.vy < -6) {
        this.squashY = 0.86;
        if (s.isPlayer) sfx.land();
        if (this.effects) this.effects.dustBurst(this.position);
      }
      this.position.y = floorY; this.vy = 0; this.grounded = true;
    } else this.grounded = false;

    this.updateMeshPosition();
    if (this.mesh) {
      animateFighter(this.mesh, dt, {
        moving: this.moving, airborne: !this.grounded, dodging: this.dodgeTimer > 0, squashY: this.squashY, quota: s.quota,
        attackId: this.attackAnim ? this.attackAnim.id : null,
        attackPhase: this.attackAnim ? this.attackAnim.phase : null,
        attackStep: this.attackAnim ? this.attackAnim.step : 1,
        attackT: this.attackAnim ? Math.min(1, this.attackAnim.timer / this.attackAnim.duration) : 0,
        hitStunT: s.hitStunTimer > 0 ? s.hitStunTimer / 0.24 : 0,
        flashT: this.flashTimer > 0 ? this.flashTimer / 0.22 : 0,
        shielded: (s.shieldTimer || 0) > 0
      });
    }
  }
}
