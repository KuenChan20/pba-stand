import * as THREE from 'three';
import { FACTIONS, PHASES, HAMON_SKILLS, VAMPIRE_SKILLS, BASIC_ATTACK } from './game.js';
import { sfx } from './audio.js';

export class UI {
  constructor(game, player, bodies, skills, camera, lockControl = null, opts = {}) {
    this.game = game;
    this.player = player;
    this.bodies = bodies;
    this.skills = skills;
    this.camera = camera;
    this.lockControl = lockControl;
    this.root = opts.root || document;
    this.callbacks = opts;
    this.ac = new AbortController();
    this.nextQTimer = null;
    this.hintTimer = null;
    this.showDiag = false;
    this.fighterRefs = {};

    const q = (id) => (this.root !== document && this.root.querySelector ? this.root.querySelector('#' + id) : document.getElementById(id));
    this.q = q;
    this.screens = {
      faction: q('hamon-faction-screen'),
      battle: q('hamon-hud'),
      result: q('hamon-result-screen')
    };

    this.el = {
      allyBars: q('hamon-ally-bars'),
      enemyBars: q('hamon-enemy-bars'),
      spectateBadge: q('hamon-spectate-badge'),
      diagPill: q('hamon-diag-pill'),
      btnMute: q('hamon-btn-mute'),
      btnExit: q('hamon-btn-exit'),
      btnBackTopics: q('hamon-btn-back-topics'),
      questionCard: q('hamon-question-card'),
      btnPractice: q('hamon-btn-q-practice'),
      btnQToggle: q('hamon-btn-q-toggle'),
      questionCounter: q('hamon-question-counter'),
      streakBadge: q('hamon-streak-badge'),
      questionTimerFill: q('hamon-question-timer-fill'),
      questionText: q('hamon-question-text'),
      questionOptions: q('hamon-question-options'),
      questionFeedback: q('hamon-question-feedback'),
      controlHint: q('hamon-control-hint'),
      matchTimer: q('hamon-match-timer'),
      statusText: q('hamon-status-text'),
      actionCluster: q('hamon-action-cluster'),
      vfxOverlay: q('hamon-vfx-overlay'),
      threatContainer: q('hamon-threat-indicators'),
      skillPanel: q('hamon-skill-panel'),
      btnJump: q('hamon-btn-jump'),
      btnDodge: q('hamon-btn-dodge'),
      btnAttack: q('hamon-btn-attack'),
      btnLockSwitch: q('hamon-btn-lock-switch'),
      dodgeCdSpan: q('hamon-btn-dodge') ? q('hamon-btn-dodge').querySelector('[data-cd]') : null,
      lockTargetSpan: q('hamon-btn-lock-switch') ? q('hamon-btn-lock-switch').querySelector('[data-target]') : null,
      joystickZone: q('hamon-joystick-zone'),
      resultTitle: q('hamon-result-title'),
      resultScores: q('hamon-result-scores'),
      btnRestart: q('hamon-btn-restart'),
      btnChange: q('hamon-btn-change'),
      btnHome: q('hamon-btn-home')
    };

    this.joystick = {
      knob: q('hamon-joystick-knob'),
      active: false, touchId: null, centerX: 0, centerY: 0, radius: 68, dx: 0, dz: 0
    };

    this.threatArrows = {};
    this.setupEventListeners();
    this.setupJoystick();
    game.onPhaseChange = (phase) => this.onPhaseChange(phase);
    game.onStateChange = () => this.updateHUD();
    game.onQuestionTimeout = () => { if (this.game.phase === PHASES.BATTLE) this.renderQuestion(); };
  }

  setupEventListeners() {
    const sig = { signal: this.ac.signal };
    const hamonBtn = this.q('hamon-btn-hamon');
    const vampBtn = this.q('hamon-btn-vampire');
    if (hamonBtn) hamonBtn.addEventListener('click', () => this.game.selectFaction(FACTIONS.HAMON), sig);
    if (vampBtn) vampBtn.addEventListener('click', () => this.game.selectFaction(FACTIONS.VAMPIRE), sig);
    if (this.el.btnRestart) this.el.btnRestart.addEventListener('click', () => this.game.reset(), sig);
    if (this.el.btnExit) this.el.btnExit.addEventListener('click', () => { if (this.callbacks.onExit) this.callbacks.onExit(); }, sig);
    if (this.el.btnBackTopics) this.el.btnBackTopics.addEventListener('click', () => { if (this.callbacks.onChangeTopics) this.callbacks.onChangeTopics(); }, sig);
    if (this.el.btnChange) this.el.btnChange.addEventListener('click', () => { if (this.callbacks.onChangeTopics) this.callbacks.onChangeTopics(); }, sig);
    if (this.el.btnHome) this.el.btnHome.addEventListener('click', () => { if (this.callbacks.onExit) this.callbacks.onExit(); }, sig);
    if (this.el.btnMute) {
      this.el.btnMute.addEventListener('click', () => {
        this.el.btnMute.textContent = sfx.toggleMute() ? '🔇' : '🔊';
      }, sig);
    }
    if (this.el.btnPractice) {
      this.el.btnPractice.addEventListener('click', () => {
        const on = this.game.togglePracticeMode();
        this.el.btnPractice.classList.toggle('active', on);
        this.el.btnPractice.textContent = on ? '自由回能✓' : '自由回能';
      }, sig);
    }
    if (this.el.btnQToggle) {
      this.el.btnQToggle.addEventListener('click', () => {
        const collapsed = this.el.questionCard.classList.toggle('collapsed');
        this.el.btnQToggle.textContent = collapsed ? '展開 SHOW' : '收合 HIDE';
      }, sig);
    }
    if (this.el.btnJump) {
      this.el.btnJump.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation(); sfx.unlock(); this.player.requestJump();
      }, sig);
    }
    if (this.el.btnDodge) {
      this.el.btnDodge.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation(); sfx.unlock();
        const fwd = new THREE.Vector3();
        if (this.camera) this.camera.getWorldDirection(fwd);
        fwd.y = 0;
        if (fwd.lengthSq() > 1e-6) fwd.normalize(); else fwd.set(0, 0, -1);
        this.player.requestDodge(fwd);
        this.updateHUD();
      }, sig);
    }
    if (this.el.btnLockSwitch) {
      this.el.btnLockSwitch.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation(); sfx.unlock();
        if (this.lockControl) this.lockControl.switchLockTarget();
        this.updateHUD();
      }, sig);
    }
    if (this.el.questionCard) {
      this.el.questionCard.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true, signal: this.ac.signal });
    }
    if (this.el.btnAttack) {
      this.el.btnAttack.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation(); sfx.unlock();
        this.triggerBasicAttack();
      }, sig);
    }
  }

  setupJoystick() {
    const zone = this.el.joystickZone;
    const j = this.joystick;
    const start = (x, y) => {
      if (this.game.isSpectating) return;
      j.active = true;
      const rect = zone.getBoundingClientRect();
      j.centerX = rect.left + rect.width / 2;
      j.centerY = rect.top + rect.height / 2;
      this.moveKnob(x, y);
    };
    const end = () => {
      j.active = false;
      j.touchId = null;
      j.knob.style.transform = 'translate(0px, 0px)';
      j.dx = 0;
      j.dz = 0;
      this.player.setMoveInput(0, 0);
    };
    const sig = { signal: this.ac.signal };
    zone.addEventListener('mousedown', (e) => { e.preventDefault(); start(e.clientX, e.clientY); }, sig);
    window.addEventListener('mousemove', (e) => { if (j.active && j.touchId === null) this.moveKnob(e.clientX, e.clientY); }, sig);
    window.addEventListener('mouseup', () => { if (j.active && j.touchId === null) end(); }, sig);
    zone.addEventListener('touchstart', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (j.touchId === null && e.changedTouches.length > 0) {
        const t = e.changedTouches[0];
        j.touchId = t.identifier;
        start(t.clientX, t.clientY);
      }
    }, { passive: false, signal: this.ac.signal });
    window.addEventListener('touchmove', (e) => {
      if (!j.active || j.touchId === null) return;
      for (const t of e.changedTouches) {
        if (t.identifier === j.touchId) { e.preventDefault(); this.moveKnob(t.clientX, t.clientY); break; }
      }
    }, { passive: false, signal: this.ac.signal });
    const onTouchEnd = (e) => {
      if (j.touchId === null) return;
      for (const t of e.changedTouches) {
        if (t.identifier === j.touchId) { end(); break; }
      }
    };
    window.addEventListener('touchend', onTouchEnd, sig);
    window.addEventListener('touchcancel', onTouchEnd, sig);
  }

  moveKnob(x, y) {
    const j = this.joystick;
    let dx = x - j.centerX;
    let dy = y - j.centerY;
    const dist = Math.hypot(dx, dy);
    if (dist > j.radius) {
      dx = (dx / dist) * j.radius;
      dy = (dy / dist) * j.radius;
    }
    j.knob.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
    j.dx = dx / j.radius;
    j.dz = dy / j.radius;
    this.refreshJoystickMove();
  }

  refreshJoystickMove() {
    const j = this.joystick;
    if (!j.active || this.game.isSpectating) return;
    const forward = new THREE.Vector3();
    if (this.camera) this.camera.getWorldDirection(forward);
    else forward.set(0, 0, -1);
    forward.y = 0;
    if (forward.lengthSq() < 1e-6) forward.set(0, 0, -1);
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
    this.player.setMoveInput(right.x * j.dx + forward.x * (-j.dz), right.z * j.dx + forward.z * (-j.dz));
  }

  buildFighterBars() {
    this.fighterRefs = {};
    this.el.allyBars.innerHTML = '';
    this.el.enemyBars.innerHTML = '';
    for (const f of this.game.fighters) {
      const row = document.createElement('div');
      row.className = 'fighter-row';
      row.innerHTML =
        '<div class="fighter-head"><span>' + f.label + '</span><span data-hp>' + Math.ceil(f.life) + '</span></div>' +
        '<div class="life-bar ' + (f.team === 'ally' ? 'ally' : '') + '"><div data-fill></div></div>' +
        '<div class="quota-pips"><div class="quota-pip"><span></span></div><div class="quota-pip"><span></span></div><div class="quota-pip"><span></span></div></div>';
      const parent = f.team === 'ally' ? this.el.allyBars : this.el.enemyBars;
      parent.appendChild(row);
      this.fighterRefs[f.id] = {
        row,
        hpText: row.querySelector('[data-hp]'),
        lifeBar: row.querySelector('.life-bar'),
        fill: row.querySelector('[data-fill]'),
        pips: Array.from(row.querySelectorAll('.quota-pip > span'))
      };
    }
  }

  onPhaseChange(phase) {
    if (this.nextQTimer) { clearTimeout(this.nextQTimer); this.nextQTimer = null; }
    if (this.hintTimer) { clearTimeout(this.hintTimer); this.hintTimer = null; }
    this.showScreen(phase);
    if (phase === PHASES.BATTLE) {
      this.buildFighterBars();
      this.renderQuestion();
      this.renderSkillButtons();
      this.el.controlHint.classList.remove('hidden');
      this.hintTimer = setTimeout(() => this.el.controlHint.classList.add('hidden'), 4500);
    } else if (phase === PHASES.RESULT) {
      this.el.controlHint.classList.add('hidden');
      this.renderResult();
    }
    this.updateHUD();
  }

  showScreen(phase) {
    this.screens.faction.classList.toggle('hidden', phase !== PHASES.FACTION_SELECT);
    this.screens.battle.classList.toggle('hidden', phase !== PHASES.BATTLE);
    this.screens.result.classList.toggle('hidden', phase !== PHASES.RESULT);
    this.el.joystickZone.classList.toggle('hidden', phase !== PHASES.BATTLE || this.game.isSpectating);
  }

  renderQuestion() {
    if (this.nextQTimer) { clearTimeout(this.nextQTimer); this.nextQTimer = null; }
    const q = this.game.currentQuestion();
    const totalQ = this.game.totalQuestions ? this.game.totalQuestions() : 8;
    this.el.questionCounter.textContent = '題目 Q' + ((this.game.questionIndex % totalQ) + 1) + ' / ' + totalQ;
    this.el.questionText.textContent = q.text;
    this.el.questionFeedback.textContent = '';
    this.el.questionOptions.innerHTML = '';
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.textContent = opt;
      btn.addEventListener('click', () => this.handleAnswer(idx, btn));
      this.el.questionOptions.appendChild(btn);
    });
    if (typeof window.renderMathInElement === 'function') {
      const rOpts = {
        delimiters: [
          { left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false
      };
      try {
        window.renderMathInElement(this.el.questionText, rOpts);
        window.renderMathInElement(this.el.questionOptions, rOpts);
      } catch (err) {}
    }
  }

  handleAnswer(idx, btn) {
    if (this.game.phase !== PHASES.BATTLE || this.game.questionCooldown > 0) return;
    const q = this.game.currentQuestion();
    const buttons = this.el.questionOptions.querySelectorAll('button');
    buttons.forEach((b) => { b.disabled = true; });
    const correct = this.game.answerQuestion(idx);
    const exp = q.explanation ? ' ' + q.explanation : '';
    if (correct) {
      btn.classList.add('correct');
      this.el.questionFeedback.textContent = '答對 Correct！' + (exp || '+1 技能能量');
      if (this.bodies[0]) this.spawnFloatText(this.bodies[0].position, '+能量!', 'charge', 3.1);
    } else {
      btn.classList.add('wrong');
      if (buttons[q.answer]) buttons[q.answer].classList.add('correct');
      this.el.questionFeedback.textContent = '答錯 Wrong' + (exp || ' — 繼續戰鬥');
    }
    this.nextQTimer = setTimeout(() => {
      this.nextQTimer = null;
      if (this.game.phase === PHASES.BATTLE) this.renderQuestion();
    }, 1000);
  }

  renderSkillButtons() {
    const list = this.game.playerFaction === FACTIONS.HAMON ? HAMON_SKILLS : VAMPIRE_SKILLS;
    this.el.skillPanel.innerHTML = '';
    list.forEach((skill, idx) => {
      const btn = document.createElement('button');
      btn.textContent = '[' + (idx + 1) + '] ' + skill.name + ' · ' + skill.cost + '格';
      btn.title = skill.desc;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation(); sfx.unlock(); this.triggerSkillIndex(idx);
      });
      this.el.skillPanel.appendChild(btn);
    });
  }

  triggerBasicAttack() {
    if (this.game.phase !== PHASES.BATTLE) return;
    const actorBody = this.bodies[0];
    if (!actorBody || actorBody.state.dead) return;
    const target = this.lockControl ? this.lockControl.getLockedTarget() : null;
    this.skills.cast(actorBody, BASIC_ATTACK, this.bodies, target);
    this.updateHUD();
  }

  triggerSkillIndex(idx) {
    if (this.game.phase !== PHASES.BATTLE) return;
    const list = this.game.playerFaction === FACTIONS.HAMON ? HAMON_SKILLS : VAMPIRE_SKILLS;
    const skill = list[idx];
    const actorBody = this.bodies[0];
    if (!skill || !actorBody) return;
    if (!this.game.canCast(actorBody.state, skill)) {
      sfx.denied();
      this.game.lastLog = actorBody.state.dead ? '你已倒下' : '能量不足';
      this.el.statusText.textContent = this.game.lastLog;
      return;
    }
    const target = this.lockControl ? this.lockControl.getLockedTarget() : null;
    this.skills.cast(actorBody, skill, this.bodies, target);
    this.updateHUD();
  }

  spawnFloatText(worldPos, text, variant = 'dmg', offsetY = 2.6, offsetX = 0) {
    const overlay = this.el.vfxOverlay;
    if (!overlay || !this.camera || !worldPos) return;
    const v = new THREE.Vector3(worldPos.x, worldPos.y + offsetY, worldPos.z).project(this.camera);
    if (v.z > 1) return;
    const x = (v.x * 0.5 + 0.5) * window.innerWidth + offsetX;
    const y = (-v.y * 0.5 + 0.5) * window.innerHeight;
    if (overlay.children.length >= 18) overlay.firstChild.remove();
    const el = document.createElement('span');
    el.className = 'float-pop float-pop--' + variant;
    el.textContent = text;
    el.style.left = Math.round(x) + 'px';
    el.style.top = Math.round(y) + 'px';
    overlay.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }

  updateThreatIndicators(bodies) {
    const container = this.el.threatContainer;
    if (!container || !this.camera) return;
    const active = this.game.phase === PHASES.BATTLE && !this.game.isSpectating;
    const w = window.innerWidth, h = window.innerHeight, pad = 34;
    for (const b of bodies) {
      if (b.state.team !== 'enemy') continue;
      let arrow = this.threatArrows[b.state.id];
      if (!arrow) {
        arrow = document.createElement('div');
        arrow.className = 'threat-arrow hidden';
        container.appendChild(arrow);
        this.threatArrows[b.state.id] = arrow;
      }
      if (!active || b.state.dead) { arrow.classList.add('hidden'); continue; }
      const v = new THREE.Vector3(b.position.x, b.position.y + 1.5, b.position.z).project(this.camera);
      const off = v.z > 1 || Math.abs(v.x) > 0.92 || Math.abs(v.y) > 0.92;
      if (!off) { arrow.classList.add('hidden'); continue; }
      let dx = v.z > 1 ? -v.x : v.x;
      let dy = v.z > 1 ? v.y : -v.y;
      const len = Math.hypot(dx, dy) || 1;
      dx /= len; dy /= len;
      const maxX = w * 0.5 - pad, maxY = h * 0.5 - pad;
      const scale = Math.min(Math.abs(dx) > 1e-4 ? maxX / Math.abs(dx) : 1e6, Math.abs(dy) > 1e-4 ? maxY / Math.abs(dy) : 1e6);
      arrow.style.left = Math.round(w * 0.5 + dx * scale) + 'px';
      arrow.style.top = Math.round(h * 0.5 + dy * scale) + 'px';
      arrow.style.transform = 'rotate(' + Math.atan2(dy, dx).toFixed(3) + 'rad)';
      arrow.classList.toggle('urgent', b.castPhase === 'windup');
      arrow.classList.remove('hidden');
    }
  }

  toggleDiag() {
    this.showDiag = !this.showDiag;
    this.el.diagPill.classList.toggle('hidden', !this.showDiag);
  }

  destroy() {
    this.ac.abort();
    if (this.nextQTimer) { clearTimeout(this.nextQTimer); this.nextQTimer = null; }
    if (this.hintTimer) { clearTimeout(this.hintTimer); this.hintTimer = null; }
    if (this.el.allyBars) this.el.allyBars.innerHTML = '';
    if (this.el.enemyBars) this.el.enemyBars.innerHTML = '';
    if (this.el.skillPanel) this.el.skillPanel.innerHTML = '';
    if (this.el.vfxOverlay) this.el.vfxOverlay.innerHTML = '';
    if (this.el.threatContainer) this.el.threatContainer.innerHTML = '';
    if (this.joystick.knob) this.joystick.knob.style.transform = 'translate(0px, 0px)';
    this.threatArrows = {};
  }

  updateDiag(d) {
    if (!this.showDiag || !d) return;
    this.el.diagPill.textContent = 'FPS:' + d.fps + ' DC:' + d.calls + ' Tris:' + Math.round(d.triangles / 1000) + 'k';
  }

  pulseLifeBar(targetId) {
    const ref = this.fighterRefs[targetId];
    if (!ref) return;
    ref.lifeBar.classList.remove('hp-hit');
    void ref.lifeBar.offsetWidth;
    ref.lifeBar.classList.add('hp-hit');
  }

  updateHUD() {
    const g = this.game;
    const mins = Math.floor(Math.floor(g.matchTimer) / 60).toString().padStart(2, '0');
    const secs = (Math.floor(g.matchTimer) % 60).toString().padStart(2, '0');
    this.el.matchTimer.textContent = mins + ':' + secs;

    for (const f of g.fighters) {
      const ref = this.fighterRefs[f.id];
      if (!ref) continue;
      ref.row.classList.toggle('dead', f.dead);
      ref.hpText.textContent = f.dead ? '陣亡' : Math.ceil(f.life);
      ref.fill.style.width = (f.life / f.maxLife * 100) + '%';
      ref.pips.forEach((pip, i) => {
        const fill = Math.max(0, Math.min(1, f.quota - i));
        pip.style.width = (fill * 100) + '%';
      });
    }

    if (g.phase !== PHASES.BATTLE) return;
    this.el.questionTimerFill.style.width = Math.max(0, (g.questionTimer / g.questionMaxTime) * 100) + '%';
    const showBonus = g.streakBonusPct > 0;
    this.el.streakBadge.classList.toggle('hidden', !showBonus);
    if (showBonus) this.el.streakBadge.textContent = '連啱×' + g.streak + ' 下招+' + Math.round(g.streakBonusPct * 100) + '%';

    this.el.spectateBadge.classList.toggle('hidden', !g.isSpectating);
    this.el.joystickZone.classList.toggle('hidden', g.isSpectating);
    this.el.actionCluster.classList.toggle('hidden', g.isSpectating);

    const list = g.playerFaction === FACTIONS.HAMON ? HAMON_SKILLS : VAMPIRE_SKILLS;
    const playerState = g.getFighter('player');
    this.el.skillPanel.querySelectorAll('button').forEach((btn, i) => {
      btn.classList.toggle('is-disabled', !g.canCast(playerState, list[i]));
    });
    const pb = this.bodies[0];
    if (pb && this.el.btnDodge && this.el.dodgeCdSpan) {
      const cd = pb.dodgeCooldown || 0;
      this.el.btnDodge.classList.toggle('on-cd', cd > 0);
      this.el.dodgeCdSpan.textContent = cd > 0 ? cd.toFixed(1) + 's' : 'SHIFT';
    }
    if (this.el.lockTargetSpan && this.lockControl) {
      const lt = this.lockControl.getLockedTarget();
      this.el.lockTargetSpan.textContent = lt ? lt.state.label.replace('敵人', '敵') : '無';
    }
    this.el.statusText.textContent = g.lastLog || '';
  }

  setXpText(text) {
    this.xpNotice = text || '';
    if (this.game.phase === PHASES.RESULT && this.el.resultScores) this.renderResult();
  }

  renderResult() {
    const w = this.game.winnerTeam || this.game.getWinner();
    this.el.resultTitle.textContent = w === 'ally' ? '我方勝利！VICTORY' : w === 'enemy' ? '敵方勝利 DEFEAT' : '平手和局 DRAW';
    const lines = this.game.fighters.map((f) => f.label + '：' + Math.ceil(f.life) + ' HP');
    lines.push('最高連對 Best Streak：' + this.game.maxStreak + ' · 答對 Correct：' + this.game.correctCount + ' / ' + this.game.answeredCount);
    if (this.xpNotice) lines.push(this.xpNotice);
    this.el.resultScores.textContent = lines.join('\n');
  }
}
