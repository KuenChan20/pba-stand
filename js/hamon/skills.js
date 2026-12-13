import * as THREE from 'three';
import { faceToward } from './characters.js';
import { sfx } from './audio.js';

export class Skills {
  constructor(game, arena, effects) {
    this.game = game;
    this.arena = arena;
    this.effects = effects || null;
    this.pendingCasts = [];
  }

  clear() {
    for (const c of this.pendingCasts) {
      if (c.actorBody) c.actorBody.castPhase = null;
    }
    this.pendingCasts = [];
  }

  getNearestEnemy(actorBody, bodies) {
    let best = null;
    let bestDist = Infinity;
    for (const b of bodies) {
      if (b.state.dead || b.state.team === actorBody.state.team) continue;
      const d = this.arena.distance(actorBody.position, b.position);
      if (d < bestDist) { bestDist = d; best = b; }
    }
    return { target: best, dist: bestDist };
  }

  pointToSegDistXZ(p, a, b) {
    const abx = b.x - a.x, abz = b.z - a.z;
    const len2 = abx * abx + abz * abz;
    if (len2 < 1e-6) return Math.hypot(p.x - a.x, p.z - a.z);
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.z - a.z) * abz) / len2));
    return Math.hypot(p.x - (a.x + abx * t), p.z - (a.z + abz * t));
  }

  getAimDir(actorBody, targetBody) {
    const dir = new THREE.Vector3(0, 0, -1);
    if (targetBody) dir.subVectors(targetBody.position, actorBody.position).setY(0);
    else if (actorBody.mesh) dir.set(Math.sin(actorBody.mesh.rotation.y), 0, Math.cos(actorBody.mesh.rotation.y));
    if (dir.lengthSq() < 1e-6) dir.set(0, 0, -1);
    return dir.normalize();
  }

  applyHit(actorBody, targetBody, skill, step = 1) {
    const isFinisher = skill.id === 'basic_combo' && step === 3;
    const baseDmg = isFinisher ? 8 : skill.dmg;
    const kb = isFinisher ? 1.6 : skill.kb;
    const boosted = actorBody.state.isPlayer && skill.cost > 0 && this.game.streakBonusPct > 0;
    const dmg = (actorBody.state.isPlayer && skill.cost > 0) ? this.game.consumePlayerBonus(baseDmg) : baseDmg;
    const dir = new THREE.Vector3().subVectors(targetBody.position, actorBody.position).setY(0);
    const dealt = this.game.dealDamage(targetBody.state.id, dmg, actorBody.state.isPlayer, actorBody.state.id);
    targetBody.applyHit(dir, kb);
    if (skill.id === 'shadow_freeze') this.game.applyHalfQuotaDebuff(targetBody.state.id);
    const fxColor = actorBody.state.faction === 'vampire' ? 0xff4466 : 0xffd760;
    if (this.effects) this.effects.hitBurst(targetBody.position, skill.heavy || isFinisher, fxColor);
    if (skill.id === 'basic_combo' && !isFinisher) sfx.lightHit(step);
    else sfx.hit(skill.heavy);
    if (skill.heavy) this.game.triggerHitstop(70, 0.05);
    else if (isFinisher) this.game.triggerHitstop(40, 0.22);
    if (this.game.onHitImpact) {
      this.game.onHitImpact(targetBody.state.id, skill.heavy || isFinisher, skill.id, {
        dmg: dealt || dmg, pos: targetBody.position, boosted
      });
    }
    return dealt || dmg;
  }

  handleDodge(targetBody) {
    this.game.grantPerfectDodge(targetBody.state.id);
    sfx.perfectDodge();
    if (this.effects) this.effects.perfectDodgeBurst(targetBody.position, targetBody.state.faction);
    if (targetBody.state.isPlayer) this.game.triggerHitstop(85, 0.18);
    if (this.game.onDodgePopup) this.game.onDodgePopup(targetBody.position, true);
  }

  cast(actorBody, skill, bodies, preferredTarget = null) {
    const s = actorBody.state;
    if (s.dead || s.hitStunTimer > 0 || actorBody.dodgeTimer > 0) return false;
    if (actorBody.castPhase === 'windup' || actorBody.castPhase === 'active') return false;
    if (actorBody.castPhase === 'recovery' && skill.cost === 0 && skill.id !== 'basic_combo') return false;
    if (skill.cost > 0 && !this.game.spendQuota(s, skill)) return false;

    this.pendingCasts = this.pendingCasts.filter((c) => c.actorBody !== actorBody);
    const validPref = preferredTarget && !preferredTarget.state.dead && preferredTarget.state.team !== s.team;
    const target = validPref ? preferredTarget : this.getNearestEnemy(actorBody, bodies).target;
    if (target && actorBody.mesh) faceToward(actorBody.mesh, actorBody.position, target.position);
    const aimDir = this.getAimDir(actorBody, target);

    if (skill.id === 'basic_combo') {
      actorBody.comboStep = (actorBody.comboStep % 3) + 1;
      actorBody.comboResetTimer = 0.85;
    }
    const windup = skill.windup ?? 0.14;
    const recovery = skill.recovery ?? 0.22;
    const activeDur = (skill.aoe || skill.beam) ? 0 : (skill.lungeDist > 0 ? 0.15 : 0.08);
    actorBody.castPhase = 'windup';
    actorBody.triggerAttack(skill.id, windup, 'windup', actorBody.comboStep);
    actorBody.squashY = 1.08;

    if (this.effects) {
      if (skill.telegraph === 'ring') {
        this.effects.telegraphRing(actorBody.position, skill.range, windup, 0xffd740);
        sfx.charge();
      } else if (skill.telegraph === 'beam') {
        const rawEnd = actorBody.position.clone().addScaledVector(aimDir, skill.range);
        const ray = this.arena.raycastPillars(actorBody.position, rawEnd);
        this.effects.telegraphBeam(actorBody.position, ray.blocked ? ray.hitPoint : rawEnd, windup, 0xff3355);
        sfx.charge();
      } else if (skill.telegraph === 'line') {
        const dashEnd = actorBody.position.clone().addScaledVector(aimDir, Math.min(skill.range, 7.5));
        this.effects.telegraphBeam(actorBody.position, dashEnd, windup, 0xdd3366);
      }
    }

    this.pendingCasts.push({
      actorBody, skill, target, aimDir, step: actorBody.comboStep,
      phase: 'windup', timer: windup, maxWindup: windup, activeTimer: activeDur, recTimer: recovery,
      hitIds: new Set(), dodgedIds: new Set(), hits: 0, dodges: 0
    });
    return true;
  }

  update(dt, bodies) {
    for (let i = this.pendingCasts.length - 1; i >= 0; i--) {
      const c = this.pendingCasts[i];
      const ab = c.actorBody;
      if (!ab || ab.state.dead || ab.state.hitStunTimer > 0 || ab.dodgeTimer > 0) {
        if (ab) ab.castPhase = null;
        this.pendingCasts.splice(i, 1);
        continue;
      }
      if (c.phase === 'windup') {
        c.timer -= dt;
        const elapsedRatio = 1 - Math.max(0, c.timer) / Math.max(0.01, c.maxWindup);
        if (elapsedRatio < 0.75 && c.target && !c.target.state.dead) {
          c.aimDir.copy(this.getAimDir(ab, c.target));
          if (ab.mesh) faceToward(ab.mesh, ab.position, c.target.position);
        }
        if (c.timer <= 0) {
          if (c.skill.aoe || c.skill.beam) {
            this.resolveAoeBeam(c, bodies);
            c.phase = 'recovery';
            ab.castPhase = 'recovery';
            ab.triggerAttack(c.skill.id, c.recTimer, 'active', c.step);
          } else {
            this.startMeleeActive(c);
            c.phase = 'active';
            ab.castPhase = 'active';
            ab.triggerAttack(c.skill.id, c.activeTimer + c.recTimer, 'active', c.step);
            this.scanMeleeHits(c, bodies);
          }
        }
      } else if (c.phase === 'active') {
        c.activeTimer -= dt;
        this.scanMeleeHits(c, bodies);
        if (c.activeTimer <= 0) {
          this.finishMeleeActive(c);
          c.phase = 'recovery';
          ab.castPhase = 'recovery';
        }
      } else {
        c.recTimer -= dt;
        if (c.recTimer <= 0) {
          ab.castPhase = null;
          this.pendingCasts.splice(i, 1);
        }
      }
    }
  }

  resolveAoeBeam(c, bodies) {
    const { actorBody, skill, aimDir, step } = c;
    const who = actorBody.state.isPlayer ? '' : actorBody.state.label + '：';
    const enemies = bodies.filter((b) => !b.state.dead && b.state.team !== actorBody.state.team);
    let hits = 0, dodged = 0;

    if (skill.aoe) {
      sfx.hamonBurst();
      if (this.effects) this.effects.yellowOverdrive(actorBody.position);
      for (const e of enemies) {
        if (this.arena.distance(actorBody.position, e.position) <= skill.range && Math.abs(actorBody.position.y - e.position.y) <= 3.2) {
          if (e.isInvulnerable && e.isInvulnerable()) { dodged++; this.handleDodge(e); }
          else { this.applyHit(actorBody, e, skill, step); hits++; }
        }
      }
      this.game.lastLog = hits > 0 ? who + skill.name + '命中 ×' + hits : (dodged > 0 ? '閃避成功！' : who + skill.name + '打空');
      return;
    }

    sfx.laser();
    const rawEnd = actorBody.position.clone().addScaledVector(aimDir, skill.range);
    const ray = this.arena.raycastPillars(actorBody.position, rawEnd);
    const beamEnd = ray.blocked ? ray.hitPoint : rawEnd;
    if (this.effects) this.effects.eyeBeam(actorBody.position, beamEnd);
    for (const e of enemies) {
      if (this.pointToSegDistXZ(e.position, actorBody.position, beamEnd) <= 1.45 && Math.abs(actorBody.position.y - e.position.y) <= 3.0) {
        if (e.isInvulnerable && e.isInvulnerable()) { dodged++; this.handleDodge(e); }
        else { this.applyHit(actorBody, e, skill, step); hits++; }
      }
    }
    if (hits === 0 && ray.blocked && this.effects) this.effects.hitBurst(ray.hitPoint);
    this.game.lastLog = hits > 0 ? who + skill.name + '貫穿命中 ×' + hits : ray.blocked ? who + '雷射被石柱擋住！' : dodged > 0 ? '閃避成功！' : who + skill.name + '打空';
  }

  startMeleeActive(c) {
    const { actorBody, skill, aimDir, step } = c;
    const target = (c.target && !c.target.state.dead) ? c.target : null;
    const before = actorBody.position.clone();
    if (skill.lungeDist > 0) {
      const dist = target ? this.arena.distance(actorBody.position, target.position) : skill.lungeDist;
      const moveD = target ? Math.min(skill.lungeDist, Math.max(0, dist - 1.3)) : skill.lungeDist * 0.6;
      if (moveD > 0.1) actorBody.startLunge(aimDir, moveD, c.activeTimer);
    }
    if (skill.id === 'basic_combo') {
      sfx.swing(step);
      if (this.effects) this.effects.lightSlash(actorBody.position, actorBody.mesh ? actorBody.mesh.rotation.y : 0, actorBody.state.faction, step);
    } else if (skill.id === 'shadow_freeze') {
      sfx.freeze();
      if (this.effects) {
        this.effects.dashStreak(before, before.clone().addScaledVector(aimDir, Math.min(skill.lungeDist, 5)));
        this.effects.freezeMist(target ? target.position : before.clone().addScaledVector(aimDir, 4));
      }
    } else {
      sfx.swing(2);
      if (this.effects) this.effects.hamonPunch(target ? target.position.clone().lerp(actorBody.position, 0.25) : before.clone().addScaledVector(aimDir, 3));
    }
  }

  scanMeleeHits(c, bodies) {
    const { actorBody, skill, aimDir, step } = c;
    const who = actorBody.state.isPlayer ? '' : actorBody.state.label + '：';
    const reach = skill.id === 'basic_combo' ? 3.55 : 3.85;
    for (const e of bodies) {
      if (e.state.dead || e.state.team === actorBody.state.team || c.hitIds.has(e.state.id) || c.dodgedIds.has(e.state.id)) continue;
      if (Math.abs(actorBody.position.y - e.position.y) > 3.0) continue;
      const dx = e.position.x - actorBody.position.x;
      const dz = e.position.z - actorBody.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > reach) continue;
      const dot = dist > 0.01 ? (dx * aimDir.x + dz * aimDir.z) / dist : 1;
      if (dist > 2.2 && dot < 0.3) continue;
      if (e.isInvulnerable && e.isInvulnerable()) {
        c.dodgedIds.add(e.state.id);
        c.dodges++;
        this.handleDodge(e);
        this.game.lastLog = e.state.isPlayer ? '完美閃避！+0.5格' : e.state.label + ' 閃避了攻擊';
      } else {
        c.hitIds.add(e.state.id);
        c.hits++;
        actorBody.lungeTimer = Math.min(actorBody.lungeTimer, 0.035);
        const dmg = this.applyHit(actorBody, e, skill, step);
        this.game.lastLog = who + (skill.id === 'basic_combo' ? '輕擊' + step + '段' : skill.name) + (c.hits > 1 ? ' ×' + c.hits : '命中（-' + dmg + '）');
      }
    }
  }

  finishMeleeActive(c) {
    if (c.hits === 0 && c.dodges === 0) {
      const who = c.actorBody.state.isPlayer ? '' : c.actorBody.state.label + '：';
      if (c.actorBody.state.isPlayer && this.game.onHitImpact) this.game.onHitImpact(null, false, c.skill.id);
      this.game.lastLog = who + c.skill.name + '打空';
    }
  }
}
