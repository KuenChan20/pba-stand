import * as THREE from 'three';
import { PHASES } from './game.js';
import { sfx } from './audio.js';

export class Player {
  constructor(game, arena, body) {
    this.game = game;
    this.arena = arena;
    this.body = body;
    this.targetMove = new THREE.Vector3(0, 0, 0);
    this.sprint = false;
    this.buffered = null;
  }

  bufferAction(action) {
    if (this.game.phase !== PHASES.BATTLE || this.body.state.dead) return;
    this.buffered = { ...action, ttl: 0.16 };
  }

  tickBuffer(dt) {
    if (!this.buffered) return;
    this.buffered.ttl -= dt;
    if (this.buffered.ttl <= 0) this.buffered = null;
  }

  consumeBuffer() {
    const b = this.buffered;
    this.buffered = null;
    return b;
  }

  get position() { return this.body.position; }
  get mesh() { return this.body.mesh; }
  get moving() { return this.body.moving; }

  setMoveInput(x, z) { this.targetMove.set(x, 0, z); }
  setSprint(active) { this.sprint = !!active; }
  requestJump() { if (this.game.phase === PHASES.BATTLE) this.body.requestJump(); }

  requestDodge(fallbackDir = null) {
    if (this.game.phase !== PHASES.BATTLE) return false;
    let dx = this.targetMove.x, dz = this.targetMove.z;
    if (Math.hypot(dx, dz) <= 0.05 && fallbackDir) {
      dx = fallbackDir.x;
      dz = fallbackDir.z;
    }
    const ok = this.body.requestDodge(dx, dz);
    if (!ok && !this.body.state.dead) sfx.denied();
    return ok;
  }

  update(dt, rawDt = dt) {
    const s = this.body.state;
    const canMove = this.game.phase === PHASES.BATTLE && !s.dead && s.hitStunTimer <= 0;
    if (!canMove || this.body.dodgeTimer > 0 || this.body.lungeTimer > 0) {
      if (!canMove) this.body.steerMove(0, 0, 0, dt);
      this.body.update(dt, rawDt);
      return;
    }

    const len = Math.hypot(this.targetMove.x, this.targetMove.z);
    if (len > 0.05) {
      const mag = Math.min(1, len);
      const castSlow = (this.body.castPhase === 'windup' || this.body.castPhase === 'recovery') ? 0.35 : 1;
      const speed = (this.sprint ? 19 : s.speed) * mag * castSlow;
      this.body.steerMove(this.targetMove.x / len, this.targetMove.z / len, speed, dt);
    } else {
      this.body.steerMove(0, 0, 0, dt);
    }

    this.body.update(dt, rawDt);
  }
}
