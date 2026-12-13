import { QUESTIONS } from './questions.js';
import { sfx } from './audio.js';
import { CHARACTER_ROSTER } from './characters.js';

export const BASIC_ATTACK = {
  id: 'basic_combo', name: '輕擊', cost: 0, range: 3.8, dmg: 5, kb: 0.7, heavy: false,
  windup: 0.09, recovery: 0.16, lungeDist: 1.5, aoe: false, telegraph: 'none', desc: '0格快速三連擊'
};

export const HAMON_SKILLS = [
  { id: 'hamon_punch', name: '波紋連擊拳', cost: 1, range: 5.5, dmg: 14, kb: 2.2, heavy: false, windup: 0.14, recovery: 0.22, lungeDist: 2.8, aoe: false, telegraph: 'none', desc: '前衝近戰波紋拳' },
  { id: 'yellow_overdrive', name: '黃之波紋', cost: 2, range: 8.5, dmg: 24, kb: 4.0, heavy: true, windup: 0.36, recovery: 0.34, lungeDist: 0, aoe: true, telegraph: 'ring', desc: '太陽金色爆發重擊' }
];

export const VAMPIRE_SKILLS = [
  { id: 'shadow_freeze', name: '暗夜突襲', cost: 1, range: 9.0, dmg: 12, kb: 1.8, heavy: false, windup: 0.18, recovery: 0.24, lungeDist: 6.0, aoe: false, telegraph: 'line', desc: '影閃冷凍，下次充能減半' },
  { id: 'eye_beam', name: '空裂眼刺驚', cost: 2, range: 18.0, dmg: 22, kb: 4.0, heavy: true, windup: 0.38, recovery: 0.30, lungeDist: 0, aoe: false, beam: true, telegraph: 'beam', desc: '遠程高壓雷射貫穿' }
];

export const FACTIONS = { HAMON: 'hamon', VAMPIRE: 'vampire' };
export const PHASES = {
  MODE_SELECT: 'mode-select',
  FACTION_SELECT: 'faction-select',
  LOBBY: 'lobby',
  BATTLE: 'battle',
  RESULT: 'result'
};

export class Game {
  constructor(opts = {}) {
    this.questionProvider = opts.questionProvider || null;
    this.onMatchComplete = opts.onMatchComplete || null;
    this.teamSize = Math.max(2, Math.min(5, opts.teamSize || 2));
    this.mode = 'solo';
    this.phase = PHASES.MODE_SELECT;
    this.selectedFaction = FACTIONS.HAMON;
    this.playerArchetype = { hamon: 'jonathan', vampire: 'dio' };
    this.playerFaction = null;
    this.enemyFaction = null;
    this.fighters = [];
    this.fighterMap = {};
    this.matchTime = 180;
    this.matchTimer = 180;
    this.respawnDuration = 5.0;
    this.respawnShieldDuration = 3.0;
    this.scores = { ally: 0, enemy: 0 };
    this.factionScores = { hamon: 0, vampire: 0 };
    this.questionIndex = 0;
    this.questionTimer = 10.0;
    this.questionMaxTime = 10.0;
    this.questionCooldown = 0;
    this.practiceMode = false;
    this.practiceTimer = 5.0;
    this.streak = 0;
    this.maxStreak = 0;
    this.streakBonusPct = 0;
    this.answeredCount = 0;
    this.correctCount = 0;
    this.damageDealt = 0;
    this.damageTaken = 0;
    this.isSpectating = false;
    this.winnerTeam = null;
    this.timeScale = 1.0;
    this.hitstopRemaining = 0;
    this.lastLog = '';
    this.onPhaseChange = null;
    this.onStateChange = null;
    this.onQuestionTimeout = null;
    this.onHitImpact = null;
    this.onFighterKO = null;
    this.onFighterRespawn = null;
    this.initFighters(FACTIONS.HAMON);
  }

  setTeamSize(size) {
    const n = Math.max(2, Math.min(5, Math.round(Number(size) || 2)));
    if (this.teamSize === n) return n;
    this.teamSize = n;
    this.initFighters(this.playerFaction || FACTIONS.HAMON, n);
    this.emit();
    return n;
  }

  setSelectedFaction(faction) {
    this.selectedFaction = faction === FACTIONS.VAMPIRE ? FACTIONS.VAMPIRE : FACTIONS.HAMON;
    this.emit();
  }

  setPlayerArchetype(faction, archId) {
    const f = faction === FACTIONS.VAMPIRE ? FACTIONS.VAMPIRE : FACTIONS.HAMON;
    const pool = CHARACTER_ROSTER[f] || [];
    if (pool.some((c) => c.id === archId)) this.playerArchetype[f] = archId;
    this.emit();
  }

  getPlayerFighter() {
    return this.fighters.find((f) => f.isPlayer) || this.fighterMap.player || this.fighters[0] || null;
  }

  initFighters(playerFaction, teamSize = this.teamSize, rosterOverride = null) {
    const pf = playerFaction || FACTIONS.HAMON;
    const ef = pf === FACTIONS.HAMON ? FACTIONS.VAMPIRE : FACTIONS.HAMON;
    const n = Math.max(2, Math.min(5, teamSize || 2));
    this.teamSize = n;
    let defs;
    if (Array.isArray(rosterOverride) && rosterOverride.length > 0) {
      defs = rosterOverride;
    } else {
      const spawnZ = n <= 2 ? 20 : n === 3 ? 25 : n === 4 ? 30 : 35;
      const spread = n <= 2 ? 9 : n === 3 ? 15 : n === 4 ? 20 : 25;
      const allyZh = ['一', '二', '三', '四'];
      const enemyZh = ['一', '二', '三', '四', '五'];
      const pPick = this.playerArchetype[pf] || CHARACTER_ROSTER[pf][0].id;
      const allyPool = [pPick, ...CHARACTER_ROSTER[pf].map((c) => c.id).filter((id) => id !== pPick)];
      const enemyPool = CHARACTER_ROSTER[ef].map((c) => c.id);
      defs = [];
      for (let i = 0; i < n; i++) {
        const t = n === 1 ? 0 : (i / (n - 1)) * 2 - 1;
        const x = +(t * spread).toFixed(2);
        const arcOffset = Math.abs(t) * (n >= 4 ? 2.4 : 1.0);
        defs.push({
          id: i === 0 ? 'player' : 'ally' + i,
          label: i === 0 ? '你' : '隊友' + allyZh[i - 1],
          isPlayer: i === 0, isRemote: false,
          team: 'ally', faction: pf, archetype: allyPool[i % allyPool.length], archetypeIndex: i,
          spawn: [x, +(spawnZ - arcOffset).toFixed(2)],
          speed: i === 0 ? 14 : 11.5, quotaTimer: i === 0 ? 0 : 6.5 + i * 1.1
        });
      }
      for (let i = 0; i < n; i++) {
        const t = n === 1 ? 0 : (i / (n - 1)) * 2 - 1;
        const x = +(t * spread).toFixed(2);
        const arcOffset = Math.abs(t) * (n >= 4 ? 2.4 : 1.0);
        defs.push({
          id: 'enemy' + (i + 1),
          label: '敵人' + enemyZh[i],
          isPlayer: false, isRemote: false,
          team: 'enemy', faction: ef, archetype: enemyPool[i % enemyPool.length], archetypeIndex: i,
          spawn: [x, +(-(spawnZ - arcOffset)).toFixed(2)],
          speed: 11.5, quotaTimer: 7.5 + i * 1.0
        });
      }
    }
    this.fighters = defs.map((d) => ({
      ...d, life: 100, maxLife: 100, quota: 1, maxQuota: 3, halfQuotaDebuff: false, shieldTimer: 0, dead: false, respawnTimer: 0, kills: 0, deaths: 0, hitStunTimer: 0
    }));
    this.fighterMap = Object.fromEntries(this.fighters.map((f) => [f.id, f]));
  }

  emit() { if (this.onStateChange) this.onStateChange(); }

  setPhase(phase) {
    this.phase = phase;
    if (this.onPhaseChange) this.onPhaseChange(phase);
    this.emit();
  }

  getFighter(id) { return this.fighterMap[id] || null; }

  togglePracticeMode() {
    this.practiceMode = !this.practiceMode;
    this.practiceTimer = 5.0;
    this.lastLog = this.practiceMode ? '已開啟自由回能（每 5 秒 +1 格）' : '已切回純答題回能';
    this.emit();
    return this.practiceMode;
  }

  selectFaction(faction) {
    this.mode = 'solo';
    this.playerFaction = faction;
    this.enemyFaction = faction === FACTIONS.HAMON ? FACTIONS.VAMPIRE : FACTIONS.HAMON;
    this.startMatch();
  }

  startMatch(rosterOverride = null) {
    this.initFighters(this.playerFaction, this.teamSize, rosterOverride);
    this.matchTimer = this.matchTime;
    this.scores = { ally: 0, enemy: 0 };
    this.factionScores = { hamon: 0, vampire: 0 };
    this.questionIndex = 0;
    this.questionTimer = this.questionMaxTime;
    this.questionCooldown = 0;
    this.practiceTimer = 5.0;
    this.streak = 0;
    this.maxStreak = 0;
    this.streakBonusPct = 0;
    this.answeredCount = 0;
    this.correctCount = 0;
    this.damageDealt = 0;
    this.damageTaken = 0;
    this.isSpectating = false;
    this.winnerTeam = null;
    this.timeScale = 1.0;
    this.hitstopRemaining = 0;
    this.lastLog = this.mode === 'online' ? '聯機對決開始！' : '羅馬鬥獸場夜戰開始！';
    this.setPhase(PHASES.BATTLE);
  }

  startOnlineMatch(roster, teamSize, playerFaction) {
    this.mode = 'online';
    this.teamSize = Math.max(2, Math.min(5, teamSize || 2));
    this.playerFaction = playerFaction || FACTIONS.HAMON;
    this.enemyFaction = this.playerFaction === FACTIONS.HAMON ? FACTIONS.VAMPIRE : FACTIONS.HAMON;
    this.startMatch(roster);
  }

  totalQuestions() {
    if (this.questionProvider && typeof this.questionProvider.count === 'function') {
      return Math.max(1, this.questionProvider.count());
    }
    return QUESTIONS.length;
  }

  currentQuestion() {
    if (this.questionProvider && typeof this.questionProvider.getQuestion === 'function') {
      return this.questionProvider.getQuestion(this.questionIndex) || QUESTIONS[0];
    }
    return QUESTIONS[this.questionIndex % QUESTIONS.length];
  }

  answerQuestion(selectedIndex) {
    if (this.phase !== PHASES.BATTLE || this.questionCooldown > 0) return false;
    const q = this.currentQuestion();
    const player = this.getPlayerFighter();
    const correct = selectedIndex === q.answer;
    this.answeredCount += 1;
    if (correct) this.correctCount += 1;
    if (this.questionProvider && typeof this.questionProvider.onAnswer === 'function') {
      this.questionProvider.onAnswer(q, correct, selectedIndex);
    }
    sfx.answer(correct);
    if (correct) {
      const gain = player.halfQuotaDebuff ? 0.5 : 1;
      player.halfQuotaDebuff = false;
      player.quota = Math.min(player.maxQuota, player.quota + gain);
      player.shieldTimer = 1.2;
      this.streak += 1;
      this.maxStreak = Math.max(this.maxStreak, this.streak);
      this.streakBonusPct = Math.min(0.30, this.streak * 0.10);
      this.lastLog = gain < 1 ? '答啱！冷凍影響只儲半格' : '答啱！技能格 +1 · 護盾 1.2s';
    } else {
      this.streak = 0;
      this.streakBonusPct = 0;
      this.lastLog = '答錯！連勝中斷（不扣生命）';
    }
    this.questionIndex += 1;
    this.questionCooldown = 1.0;
    this.questionTimer = this.questionMaxTime;
    this.emit();
    return correct;
  }

  canCast(actor, skill) {
    if (!actor || this.phase !== PHASES.BATTLE) return false;
    return !actor.dead && actor.hitStunTimer <= 0 && actor.quota >= skill.cost;
  }

  spendQuota(actor, skill) {
    if (!this.canCast(actor, skill)) return false;
    actor.quota = Math.max(0, actor.quota - skill.cost);
    this.emit();
    return true;
  }

  consumePlayerBonus(baseDamage) {
    if (baseDamage <= 0 || this.streakBonusPct <= 0) return baseDamage;
    const boosted = Math.round(baseDamage * (1 + this.streakBonusPct));
    this.streakBonusPct = 0;
    this.emit();
    return boosted;
  }

  triggerHitstop(durationMs = 70, scale = 0.05) {
    this.hitstopRemaining = Math.max(this.hitstopRemaining, durationMs / 1000);
    this.timeScale = scale;
  }

  updateTimeScale(rawDt) {
    if (this.hitstopRemaining > 0) {
      this.hitstopRemaining = Math.max(0, this.hitstopRemaining - rawDt);
      if (this.hitstopRemaining <= 0) this.timeScale = 1.0;
    }
    return rawDt * this.timeScale;
  }

  dealDamage(targetId, amount, attackerIsPlayer = false, attackerId = null) {
    const f = this.getFighter(targetId);
    if (!f || f.dead || this.phase !== PHASES.BATTLE) return 0;
    const finalAmt = f.shieldTimer > 0 ? Math.max(1, Math.round(amount * 0.5)) : amount;
    if (attackerIsPlayer) this.damageDealt += finalAmt;
    if (f.isPlayer) this.damageTaken += finalAmt;
    f.life = Math.max(0, f.life - finalAmt);
    if (f.life <= 0) {
      f.life = 0; f.dead = true;
      f.respawnTimer = this.respawnDuration;
      f.deaths = (f.deaths || 0) + 1;
      const atk = attackerId ? this.getFighter(attackerId) : null;
      if (atk) atk.kills = (atk.kills || 0) + 1;
      this.scores[f.team === 'ally' ? 'enemy' : 'ally'] += 1;
      const winFac = f.faction === FACTIONS.HAMON ? FACTIONS.VAMPIRE : FACTIONS.HAMON;
      this.factionScores[winFac] = (this.factionScores[winFac] || 0) + 1;
      this.isSpectating = this.isSpectating || f.isPlayer;
      this.lastLog = f.isPlayer ? '你已倒下！5 秒後復活…' : f.label + ' 被擊倒！（+1 分）';
      if (this.onFighterKO) this.onFighterKO(f, atk);
    }
    this.emit();
    return finalAmt;
  }

  grantPerfectDodge(fighterId) {
    const f = this.getFighter(fighterId);
    if (!f || f.dead || this.phase !== PHASES.BATTLE) return;
    f.quota = Math.min(f.maxQuota, f.quota + 0.5);
    this.emit();
  }

  applyHalfQuotaDebuff(targetId) {
    const f = this.getFighter(targetId);
    if (f && !f.dead) f.halfQuotaDebuff = true;
  }

  update(dt) {
    if (this.phase !== PHASES.BATTLE) return;
    this.matchTimer = Math.max(0, this.matchTimer - dt);
    if (this.matchTimer <= 0) { this.endMatch(this.getWinner()); return; }
    for (const f of this.fighters) {
      if (!f.dead) continue;
      f.respawnTimer = Math.max(0, (f.respawnTimer || 0) - dt);
      if (f.respawnTimer <= 0) {
        f.dead = false;
        f.life = f.maxLife;
        f.hitStunTimer = 0;
        f.halfQuotaDebuff = false;
        f.shieldTimer = this.respawnShieldDuration;
        if (f.isPlayer) this.isSpectating = false;
        this.lastLog = f.isPlayer ? '已復活！（3 秒保護護盾）' : f.label + ' 已復活！';
        if (this.onFighterRespawn) this.onFighterRespawn(f);
      }
    }
    if (this.questionCooldown > 0) this.questionCooldown = Math.max(0, this.questionCooldown - dt);
    else if ((this.questionTimer -= dt) <= 0) {
      this.questionTimer = this.questionMaxTime; this.questionIndex += 1;
      if (this.onQuestionTimeout) this.onQuestionTimeout();
    }
    if (this.practiceMode) {
      const p = this.getPlayerFighter();
      if (p && !p.dead && (this.practiceTimer -= dt) <= 0) {
        this.practiceTimer = 5.0;
        const gain = p.halfQuotaDebuff ? 0.5 : 1.0;
        p.halfQuotaDebuff = false;
        p.quota = Math.min(p.maxQuota, p.quota + gain);
      }
    }
    for (const f of this.fighters) {
      if (f.dead || f.isPlayer || f.isRemote || (f.quotaTimer -= dt) > 0) continue;
      f.quotaTimer = 10.0;
      const gain = f.halfQuotaDebuff ? 0.5 : 1.0;
      f.halfQuotaDebuff = false;
      f.quota = Math.min(f.maxQuota, f.quota + gain);
    }
    this.emit();
  }

  endMatch(winner) {
    if (this.phase === PHASES.RESULT) return;
    this.winnerTeam = winner || this.getWinner();
    if (this.onMatchComplete) {
      const acc = this.answeredCount > 0 ? Math.round((this.correctCount / this.answeredCount) * 100) : 0;
      this.onMatchComplete({
        winner: this.winnerTeam, faction: this.playerFaction,
        answeredCount: this.answeredCount, correctCount: this.correctCount, accuracy: acc,
        maxStreak: this.maxStreak, damageDealt: Math.round(this.damageDealt),
        damageTaken: Math.round(this.damageTaken), durationSec: Math.round(this.matchTime - this.matchTimer)
      });
    }
    this.setPhase(PHASES.RESULT);
  }

  getWinner() {
    if (this.scores.ally !== this.scores.enemy) {
      return this.scores.ally > this.scores.enemy ? 'ally' : 'enemy';
    }
    const allyHp = this.fighters.filter((f) => f.team === 'ally').reduce((s, f) => s + f.life, 0);
    const enemyHp = this.fighters.filter((f) => f.team === 'enemy').reduce((s, f) => s + f.life, 0);
    return allyHp > enemyHp ? 'ally' : enemyHp > allyHp ? 'enemy' : 'draw';
  }

  reset() {
    this.playerFaction = null; this.enemyFaction = null; this.initFighters(FACTIONS.HAMON, this.teamSize);
    this.matchTimer = this.matchTime; this.scores = { ally: 0, enemy: 0 }; this.factionScores = { hamon: 0, vampire: 0 };
    this.streak = 0; this.maxStreak = 0; this.streakBonusPct = 0;
    this.answeredCount = 0; this.correctCount = 0; this.damageDealt = 0; this.damageTaken = 0;
    this.isSpectating = false; this.winnerTeam = null; this.timeScale = 1.0; this.hitstopRemaining = 0;
    this.lastLog = ''; this.setPhase(this.mode === 'online' ? PHASES.LOBBY : PHASES.FACTION_SELECT);
  }
}
