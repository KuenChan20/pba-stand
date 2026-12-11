import { QUESTIONS } from './questions.js';
import { sfx } from './audio.js';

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
export const PHASES = { FACTION_SELECT: 'faction-select', BATTLE: 'battle', RESULT: 'result' };

export class Game {
  constructor(opts = {}) {
    this.questionProvider = opts.questionProvider || null;
    this.onMatchComplete = opts.onMatchComplete || null;
    this.phase = PHASES.FACTION_SELECT;
    this.playerFaction = null;
    this.enemyFaction = null;
    this.fighters = [];
    this.fighterMap = {};
    this.matchTime = 180;
    this.matchTimer = 180;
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
    this.initFighters(FACTIONS.HAMON);
  }

  initFighters(playerFaction) {
    const pf = playerFaction || FACTIONS.HAMON;
    const ef = pf === FACTIONS.HAMON ? FACTIONS.VAMPIRE : FACTIONS.HAMON;
    const defs = [
      { id: 'player', label: '你', isPlayer: true, team: 'ally', faction: pf, spawn: [-5, 11], speed: 14, quotaTimer: 0 },
      { id: 'ally', label: '隊友', isPlayer: false, team: 'ally', faction: pf, spawn: [5, 11], speed: 11.5, quotaTimer: 7.0 },
      { id: 'enemy1', label: '敵人一', isPlayer: false, team: 'enemy', faction: ef, spawn: [-6, -10], speed: 11.5, quotaTimer: 10.0 },
      { id: 'enemy2', label: '敵人二', isPlayer: false, team: 'enemy', faction: ef, spawn: [6, -10], speed: 11.5, quotaTimer: 8.5 }
    ];
    this.fighters = defs.map((d) => ({
      ...d, life: 100, maxLife: 100, quota: 1, maxQuota: 3, halfQuotaDebuff: false, dead: false, hitStunTimer: 0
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
    this.playerFaction = faction;
    this.enemyFaction = faction === FACTIONS.HAMON ? FACTIONS.VAMPIRE : FACTIONS.HAMON;
    this.startMatch();
  }

  startMatch() {
    this.initFighters(this.playerFaction);
    this.matchTimer = this.matchTime;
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
    this.lastLog = '羅馬鬥獸場夜戰開始！';
    this.setPhase(PHASES.BATTLE);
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
    const player = this.getFighter('player');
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
      this.streak += 1;
      this.maxStreak = Math.max(this.maxStreak, this.streak);
      this.streakBonusPct = Math.min(0.30, this.streak * 0.10);
      this.lastLog = gain < 1 ? '答啱！冷凍影響只儲半格' : '答啱！技能格 +1';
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

  dealDamage(targetId, amount, attackerIsPlayer = false) {
    const f = this.getFighter(targetId);
    if (!f || f.dead || this.phase !== PHASES.BATTLE) return;
    if (attackerIsPlayer) this.damageDealt += amount;
    if (f.isPlayer) this.damageTaken += amount;
    f.life = Math.max(0, f.life - amount);
    if (f.life <= 0) {
      f.life = 0; f.dead = true;
      this.isSpectating = this.isSpectating || f.isPlayer;
      this.lastLog = f.isPlayer ? '你已倒下！進入觀戰模式' : f.label + ' 倒下！';
      this.checkTeamElimination();
    }
    this.emit();
  }

  applyHalfQuotaDebuff(targetId) {
    const f = this.getFighter(targetId);
    if (f && !f.dead) f.halfQuotaDebuff = true;
  }

  checkTeamElimination() {
    if (this.phase !== PHASES.BATTLE) return;
    if (!this.fighters.some((f) => f.team === 'ally' && !f.dead)) this.endMatch('enemy');
    else if (!this.fighters.some((f) => f.team === 'enemy' && !f.dead)) this.endMatch('ally');
  }

  update(dt) {
    if (this.phase !== PHASES.BATTLE) return;
    this.matchTimer = Math.max(0, this.matchTimer - dt);
    if (this.matchTimer <= 0) { this.endMatch(this.getWinner()); return; }
    if (this.questionCooldown > 0) this.questionCooldown = Math.max(0, this.questionCooldown - dt);
    else if ((this.questionTimer -= dt) <= 0) {
      this.questionTimer = this.questionMaxTime; this.questionIndex += 1;
      if (this.onQuestionTimeout) this.onQuestionTimeout();
    }
    if (this.practiceMode) {
      const p = this.getFighter('player');
      if (p && !p.dead && (this.practiceTimer -= dt) <= 0) {
        this.practiceTimer = 5.0;
        const gain = p.halfQuotaDebuff ? 0.5 : 1.0;
        p.halfQuotaDebuff = false;
        p.quota = Math.min(p.maxQuota, p.quota + gain);
      }
    }
    for (const f of this.fighters) {
      if (f.dead || f.isPlayer || (f.quotaTimer -= dt) > 0) continue;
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
    const allyHp = this.fighters.filter((f) => f.team === 'ally').reduce((s, f) => s + f.life, 0);
    const enemyHp = this.fighters.filter((f) => f.team === 'enemy').reduce((s, f) => s + f.life, 0);
    return allyHp > enemyHp ? 'ally' : enemyHp > allyHp ? 'enemy' : 'draw';
  }

  reset() {
    this.playerFaction = null; this.enemyFaction = null; this.initFighters(FACTIONS.HAMON);
    this.matchTimer = this.matchTime; this.streak = 0; this.maxStreak = 0; this.streakBonusPct = 0;
    this.answeredCount = 0; this.correctCount = 0; this.damageDealt = 0; this.damageTaken = 0;
    this.isSpectating = false; this.winnerTeam = null; this.timeScale = 1.0; this.hitstopRemaining = 0;
    this.lastLog = ''; this.setPhase(PHASES.FACTION_SELECT);
  }
}
