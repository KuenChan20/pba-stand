import { FACTIONS, PHASES, HAMON_SKILLS, VAMPIRE_SKILLS, BASIC_ATTACK } from './game.js';

export class AIManager {
  constructor(game, arena, bodies, skills) {
    this.game = game;
    this.arena = arena;
    this.bodies = bodies;
    this.skills = skills;
    this.cooldowns = { ally: 0.7, enemy1: 1.0, enemy2: 1.4 };
    this.dodgeChecks = {};
  }

  avoidPillars(body, dirX, dirZ) {
    const ax = body.position.x + dirX * 2.1;
    const az = body.position.z + dirZ * 2.1;
    for (const c of this.arena.circleColliders) {
      const dx = ax - c.x, dz = az - c.z;
      const safeR = c.r + body.radius + 0.55;
      if (dx * dx + dz * dz < safeR * safeR) {
        const tx1 = -dz, tz1 = dx;
        const dot = tx1 * dirX + tz1 * dirZ;
        const sx = dot >= 0 ? tx1 : -tx1;
        const sz = dot >= 0 ? tz1 : -tz1;
        const sl = Math.hypot(sx, sz) || 1;
        const bx = dirX * 0.4 + (sx / sl) * 0.85;
        const bz = dirZ * 0.4 + (sz / sl) * 0.85;
        const bl = Math.hypot(bx, bz) || 1;
        return [bx / bl, bz / bl];
      }
    }
    return [dirX, dirZ];
  }

  pickTarget(actorBody) {
    const enemies = this.bodies.filter((b) => !b.state.dead && b.state.team !== actorBody.state.team);
    if (enemies.length === 0) return { target: null, dist: Infinity };
    let best = enemies[0], bestDist = this.arena.distance(actorBody.position, best.position);
    for (let i = 1; i < enemies.length; i++) {
      const d = this.arena.distance(actorBody.position, enemies[i].position);
      if (d < bestDist) { bestDist = d; best = enemies[i]; }
    }
    const player = this.bodies[0];
    if (actorBody.state.id === 'ally' && enemies.length > 1 && player && !player.state.dead && bestDist > 4.5) {
      let peel = enemies[0], pMin = Infinity;
      for (const e of enemies) {
        const pd = this.arena.distance(player.position, e.position);
        if (pd < pMin) { pMin = pd; peel = e; }
      }
      if (pMin < 7.5) return { target: peel, dist: this.arena.distance(actorBody.position, peel.position) };
    }
    return { target: best, dist: bestDist };
  }

  update(dt, rawDt = dt) {
    for (const body of this.bodies) {
      if (!body.state.isPlayer) this.updateOne(body, dt, rawDt);
    }
  }

  updateOne(body, dt, rawDt) {
    const s = body.state;
    if (this.game.phase !== PHASES.BATTLE || s.dead || s.hitStunTimer > 0) {
      body.steerMove(0, 0, 0, dt);
      body.update(dt, rawDt);
      return;
    }

    this.cooldowns[s.id] = Math.max(0, (this.cooldowns[s.id] || 0) - dt);
    this.dodgeChecks[s.id] = Math.max(0, (this.dodgeChecks[s.id] || 0) - dt);
    const { target, dist } = this.pickTarget(body);
    if (!target) {
      body.steerMove(0, 0, 0, dt);
      body.update(dt, rawDt);
      return;
    }

    if (this.dodgeChecks[s.id] <= 0 && body.dodgeCooldown <= 0 && body.dodgeTimer <= 0) {
      this.dodgeChecks[s.id] = 0.45;
      const threat = this.bodies.find((b) => !b.state.dead && b.state.team !== s.team && b.castPhase === 'windup' && this.arena.distance(body.position, b.position) < 9.5);
      if (threat && Math.random() < 0.22) {
        const tx = threat.position.x - body.position.x, tz = threat.position.z - body.position.z;
        body.requestDodge(-tz, tx);
      }
    }

    if (body.dodgeTimer > 0 || body.lungeTimer > 0 || body.castPhase === 'windup') {
      body.update(dt, rawDt);
      return;
    }

    const dx = target.position.x - body.position.x;
    const dz = target.position.z - body.position.z;
    const len = Math.hypot(dx, dz) || 1;
    let mx = 0, mz = 0;
    if (s.faction === FACTIONS.VAMPIRE && s.quota >= 2 && dist < 14) {
      if (this.arena.raycastPillars(body.position, target.position).blocked) {
        mx = -dz / len; mz = dx / len;
      } else if (dist < 6.5) {
        mx = -dx / len; mz = -dz / len;
      }
    } else if (dist > 2.2) {
      mx = dx / len; mz = dz / len;
    }

    if (mx !== 0 || mz !== 0) {
      const [ax, az] = this.avoidPillars(body, mx, mz);
      body.steerMove(ax, az, s.speed, dt);
      const aheadX = body.position.x + ax * 1.6;
      const aheadZ = body.position.z + az * 1.6;
      if (body.grounded && this.arena.getGroundHeight(aheadX, aheadZ, 1.5) > 0.5 && body.position.y < 0.5) {
        body.requestJump();
      }
    } else {
      body.steerMove(0, 0, 0, dt);
    }

    body.update(dt, rawDt);
    if (this.cooldowns[s.id] <= 0) this.tryUseSkill(body, target, dist);
  }

  tryUseSkill(body, target, dist) {
    const s = body.state;
    const list = s.faction === FACTIONS.VAMPIRE ? VAMPIRE_SKILLS : HAMON_SKILLS;
    let chosen = null;
    if (s.quota >= list[1].cost && dist <= list[1].range - 0.5) {
      if (!list[1].beam || !this.arena.raycastPillars(body.position, target.position).blocked) {
        chosen = list[1];
      }
    }
    if (!chosen && s.quota >= list[0].cost && dist <= list[0].range - 0.3) chosen = list[0];
    if (!chosen && dist <= BASIC_ATTACK.range - 0.3) chosen = BASIC_ATTACK;

    if (chosen && this.skills.cast(body, chosen, this.bodies, target)) {
      this.cooldowns[s.id] = chosen.cost === 0 ? 0.65 : 1.25;
    }
  }
}
