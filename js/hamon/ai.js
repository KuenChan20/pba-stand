import { FACTIONS, PHASES, HAMON_SKILLS, VAMPIRE_SKILLS } from './game.js';

export class AIManager {
  constructor(game, arena, bodies, skills) {
    this.game = game;
    this.arena = arena;
    this.bodies = bodies;
    this.skills = skills;
    this.enabled = true;
    this.cooldowns = {};
    this.dodgeChecks = {};
    this.targetMap = new Map();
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

    const counts = new Map();
    for (const mate of this.bodies) {
      if (mate === actorBody || mate.state.dead || mate.state.team !== actorBody.state.team || mate.state.isPlayer) continue;
      const tid = this.targetMap.get(mate.state.id);
      if (tid) counts.set(tid, (counts.get(tid) || 0) + 1);
    }

    const player = this.bodies.find((b) => b.state.isPlayer) || this.bodies[0];
    const isAlly = actorBody.state.team === 'ally';
    let best = enemies[0];
    let bestDist = Infinity;
    let bestScore = Infinity;

    for (const e of enemies) {
      const d = this.arena.distance(actorBody.position, e.position);
      const crowd = counts.get(e.state.id) || 0;
      let score = d + crowd * 9.5;
      if (isAlly && player && !player.state.dead) {
        const pd = this.arena.distance(player.position, e.position);
        if (pd < 6.5) score -= 6.0;
      }
      if (score < bestScore) {
        bestScore = score;
        best = e;
        bestDist = d;
      }
    }
    this.targetMap.set(actorBody.state.id, best.state.id);
    return { target: best, dist: bestDist };
  }

  update(dt, rawDt = dt) {
    if (!this.enabled) return;
    if (this.game.phase !== PHASES.BATTLE && this.targetMap.size > 0) this.targetMap.clear();
    for (const body of this.bodies) {
      if (!body.state.isPlayer && !body.state.isRemote) this.updateOne(body, dt, rawDt);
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
      const threat = this.bodies.find((b) => !b.state.dead && b.state.team !== s.team && b.castPhase === 'windup' && this.arena.distance(body.position, b.position) < 13.0);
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
    const list = s.faction === FACTIONS.VAMPIRE ? VAMPIRE_SKILLS : HAMON_SKILLS;
    if (s.quota < list[0].cost) {
      if (dist < 9.0) { mx = -dx / len; mz = -dz / len; }
      else if (dist > 15.0) { mx = dx / len; mz = dz / len; }
      else { mx = -dz / len; mz = dx / len; }
    } else if (s.faction === FACTIONS.VAMPIRE && s.quota >= 2 && dist < 20.0) {
      if (this.arena.raycastPillars(body.position, target.position).blocked) {
        mx = -dz / len; mz = dx / len;
      } else if (dist < 9.0) {
        mx = -dx / len; mz = -dz / len;
      }
    } else if (dist > 3.0) {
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

    if (chosen && this.skills.cast(body, chosen, this.bodies, target)) {
      this.cooldowns[s.id] = 1.25;
    }
  }
}
