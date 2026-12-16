import * as THREE from 'three';
import { FACTIONS, PHASES, HAMON_SKILLS, VAMPIRE_SKILLS } from './game.js';
import { CHARACTER_ROSTER } from './characters.js';
import { sfx } from './audio.js';

const SVG_SOUND_ON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
const SVG_SOUND_OFF = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
const SVG_BOT = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3"/><line x1="12" y1="4" x2="12" y2="8"/><circle cx="12" cy="3" r="1"/><circle cx="9.5" cy="13.5" r="1"/><circle cx="14.5" cy="13.5" r="1"/><line x1="9" y1="17" x2="15" y2="17"/></svg>';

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
    this.online = opts.online || null;
    this.onlineTeamSize = 5;
    this.ac = new AbortController();
    this.nextQTimer = null;
    this.hintTimer = null;
    this.impactTimer = null;
    this.shakeTimer = null;
    this.fxTimers = new Set();
    this.fxNodes = new Set();
    this.showDiag = false;
    this.fighterRefs = {};
    this.getPlayerBody = () => this.player.body || this.bodies.find((b) => b.state.isPlayer) || this.bodies[0];

    const q = (id) => (this.root !== document && this.root.querySelector ? this.root.querySelector('#' + id) : document.getElementById(id));
    this.q = q;
    this.screens = {
      mode: q('hamon-mode-screen'),
      faction: q('hamon-faction-screen'),
      lobby: q('hamon-lobby-screen'),
      battle: q('hamon-hud'),
      result: q('hamon-result-screen')
    };

    this.el = {
      hud: q('hamon-hud'),
      sizeRow: q('hamon-size-row'),
      onlineSizeRow: q('hamon-online-size-row'),
      setupSummary: q('hamon-setup-summary'),
      charRow: q('hamon-char-row'),
      modeNote: q('hamon-mode-note'),
      leftoverBox: q('hamon-leftover'),
      leftoverText: q('hamon-leftover-text'),
      leftoverReturn: q('hamon-leftover-return'),
      leftoverLeave: q('hamon-leftover-leave'),
      joinForm: q('hamon-join-form'),
      joinCode: q('hamon-join-code'),
      lobbyCode: q('hamon-room-code'),
      lobbySize: q('hamon-lobby-size'),
      lobbyBotWrap: q('hamon-lobby-bot-wrap'),
      lobbyBotFill: q('hamon-lobby-bot-fill'),
      loadingOverlay: q('hamon-loading-overlay'),
      loadingText: q('hamon-loading-text'),
      lobbyTopics: q('hamon-lobby-topics'),
      lobbyCounts: q('hamon-lobby-counts'),
      copyCode: q('hamon-copy-code'),
      copyLink: q('hamon-copy-link'),
      showQr: q('hamon-show-qr'),
      lobbyHCount: q('hamon-lobby-hcount'),
      lobbyVCount: q('hamon-lobby-vcount'),
      lobbyHamon: q('hamon-lobby-hamon'),
      lobbyVampire: q('hamon-lobby-vampire'),
      lobbyChars: q('hamon-lobby-chars'),
      lobbyNote: q('hamon-lobby-note'),
      btnStartRoom: q('hamon-btn-start-room'),
      btnReady: q('hamon-btn-ready'),
      btnModeHome: q('hamon-btn-mode-home'),
      modeSub: q('hamon-mode-sub'),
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
      qTimerArc: q('hamon-q-timer-arc'),
      qClockHand: q('hamon-q-clock-hand'),
      qTimerText: q('hamon-q-timer-text'),
      selfBar: q('hamon-self-bar'),
      selfHpTrack: q('hamon-self-hp-track'),
      selfHpFill: q('hamon-self-hp-fill'),
      selfHpText: q('hamon-self-hp-text'),
      selfPips: q('hamon-self-pips') ? Array.from(q('hamon-self-pips').querySelectorAll('.self-pip > span')) : [],
      questionText: q('hamon-question-text'),
      questionOptions: q('hamon-question-options'),
      questionFeedback: q('hamon-question-feedback'),
      controlHint: q('hamon-control-hint'),
      matchTimer: q('hamon-match-timer'),
      scoreAlly: q('hamon-score-ally'),
      scoreEnemy: q('hamon-score-enemy'),
      statusText: q('hamon-status-text'),
      actionCluster: q('hamon-action-cluster'),
      vfxOverlay: q('hamon-vfx-overlay'),
      threatContainer: q('hamon-threat-indicators'),
      nameplatesContainer: q('hamon-nameplates'),
      minimapCanvas: q('hamon-minimap'),
      skillPanel: q('hamon-skill-panel'),
      btnJump: q('hamon-btn-jump'),
      btnDodge: q('hamon-btn-dodge'),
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
      base: q('hamon-joystick-base'),
      knob: q('hamon-joystick-knob'),
      active: false, pointerId: null, centerX: 0, centerY: 0,
      maxTravel: 42, fullSpeedDist: 36, deadzone: 5, dx: 0, dz: 0
    };

    this.threatArrows = {};
    this.nameplates = {};
    this.minimapLast = 0;
    this.leftoverSnap = null;
    this.qrActive = false;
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
    const pickFac = (f) => {
      this.game.setSelectedFaction(f);
      if (hamonBtn) hamonBtn.classList.toggle('active', f === FACTIONS.HAMON);
      if (vampBtn) vampBtn.classList.toggle('active', f === FACTIONS.VAMPIRE);
      this.renderCharRow();
      if (this.callbacks.onPreviewChange) this.callbacks.onPreviewChange();
    };
    if (hamonBtn) hamonBtn.addEventListener('click', () => pickFac(FACTIONS.HAMON), sig);
    if (vampBtn) vampBtn.addEventListener('click', () => pickFac(FACTIONS.VAMPIRE), sig);
    const soloBtn = this.q('hamon-btn-mode-solo');
    const backModeBtn = this.q('hamon-btn-back-mode');
    const startSoloBtn = this.q('hamon-btn-start-solo');
    if (this.el.btnModeHome) this.el.btnModeHome.addEventListener('click', () => { if (this.callbacks.onExit) this.callbacks.onExit(); }, sig);
    if (soloBtn) soloBtn.addEventListener('click', () => {
      if (this.callbacks.onPickTopicsForSolo) { this.callbacks.onPickTopicsForSolo(); return; }
      this.game.mode = 'solo'; this.game.setPhase(PHASES.FACTION_SELECT);
    }, sig);
    if (backModeBtn) backModeBtn.addEventListener('click', () => this.game.setPhase(PHASES.MODE_SELECT), sig);
    if (startSoloBtn) startSoloBtn.addEventListener('click', () => this.game.selectFaction(this.game.selectedFaction), sig);
    if (this.el.onlineSizeRow) {
      this.el.onlineSizeRow.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-osize]');
        if (!btn) return;
        const n = Math.max(2, Math.min(5, Number(btn.dataset.osize) || 5));
        this.onlineTeamSize = n;
        this.game.setTeamSize(n);
        this.el.onlineSizeRow.querySelectorAll('[data-osize]').forEach((b) => b.classList.toggle('on', Number(b.dataset.osize) === n));
        if (this.el.setupSummary) this.el.setupSummary.textContent = n + 'v' + n;
        if (this.el.sizeRow) this.el.sizeRow.querySelectorAll('[data-size]').forEach((b) => b.classList.toggle('active', Number(b.dataset.size) === n));
        if (this.el.modeSub) this.el.modeSub.textContent = '羅馬鬥獸場 · 月夜 ' + n + 'v' + n + ' 即時物理混戰';
      }, sig);
    }
    this.setupOnlineListeners(sig);
    if (this.el.sizeRow) {
      this.el.sizeRow.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-size]');
        if (!btn) return;
        const n = this.game.setTeamSize(Number(btn.dataset.size));
        this.el.sizeRow.querySelectorAll('[data-size]').forEach((b) => b.classList.toggle('active', Number(b.dataset.size) === n));
        if (this.el.modeSub) this.el.modeSub.textContent = '羅馬鬥獸場 · 月夜 ' + n + 'v' + n + ' 即時物理混戰';
      }, sig);
    }
    if (this.el.spectateBadge) {
      this.el.spectateBadge.addEventListener('click', () => {
        if (this.lockControl && this.lockControl.cycleSpectateTarget) this.lockControl.cycleSpectateTarget();
      }, sig);
    }
    if (this.el.btnRestart) this.el.btnRestart.addEventListener('click', () => this.game.reset(), sig);
    if (this.el.btnExit) this.el.btnExit.addEventListener('click', () => { if (this.callbacks.onExit) this.callbacks.onExit(); }, sig);
    if (this.el.btnBackTopics) this.el.btnBackTopics.addEventListener('click', () => { if (this.callbacks.onChangeTopics) this.callbacks.onChangeTopics(); }, sig);
    if (this.el.btnChange) this.el.btnChange.addEventListener('click', () => { if (this.callbacks.onChangeTopics) this.callbacks.onChangeTopics(); }, sig);
    if (this.el.btnHome) this.el.btnHome.addEventListener('click', async () => {
      if (this.online && this.online.isInRoom()) await this.online.leaveRoom();
      if (this.callbacks.onExit) this.callbacks.onExit();
    }, sig);
    if (this.el.btnMute) {
      const syncMuteBtn = (muted) => {
        this.el.btnMute.innerHTML = muted ? SVG_SOUND_OFF : SVG_SOUND_ON;
        this.el.btnMute.classList.toggle('is-muted', !!muted);
        this.el.btnMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
        this.el.btnMute.setAttribute('aria-label', muted ? '開啟音效' : '靜音音效');
      };
      syncMuteBtn(sfx.muted);
      this.el.btnMute.addEventListener('click', () => {
        syncMuteBtn(sfx.toggleMute());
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
        if (!this.player.requestDodge(fwd)) this.player.bufferAction({ type: 'dodge', dir: fwd });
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
  }

  setLoading(on, text = '載入中…') {
    if (this.el.loadingText) this.el.loadingText.textContent = text;
    if (this.el.loadingOverlay) this.el.loadingOverlay.classList.toggle('hidden', !on);
  }

  resetJoystick() {
    const j = this.joystick;
    const zone = this.el.joystickZone;
    j.active = false;
    j.pointerId = null;
    if (zone) zone.classList.remove('is-active');
    if (j.base) { j.base.style.left = ''; j.base.style.top = ''; j.base.style.bottom = ''; }
    if (j.knob) j.knob.style.transform = 'translate(0px, 0px)';
    j.dx = 0;
    j.dz = 0;
    this.player.setMoveInput(0, 0);
  }

  setupJoystick() {
    const zone = this.el.joystickZone;
    const j = this.joystick;
    if (!zone) return;
    const sig = { signal: this.ac.signal };
    const blockTouch = (e) => { if (e.cancelable) e.preventDefault(); };
    zone.addEventListener('touchstart', blockTouch, { passive: false, signal: this.ac.signal });
    zone.addEventListener('touchmove', blockTouch, { passive: false, signal: this.ac.signal });
    zone.addEventListener('pointerdown', (e) => {
      if (this.game.isSpectating || j.pointerId !== null) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault(); e.stopPropagation(); sfx.unlock();
      j.pointerId = e.pointerId;
      j.active = true;
      zone.classList.add('is-active');
      if (zone.setPointerCapture) { try { zone.setPointerCapture(e.pointerId); } catch (err) {} }
      const zr = zone.getBoundingClientRect();
      const half = (j.base && j.base.offsetWidth ? j.base.offsetWidth : 132) / 2;
      j.centerX = Math.max(zr.left + half, Math.min(zr.right - half, e.clientX));
      j.centerY = Math.max(zr.top + half, Math.min(zr.bottom - half, e.clientY));
      if (j.base) {
        j.base.style.left = Math.round(j.centerX - zr.left - half) + 'px';
        j.base.style.top = Math.round(j.centerY - zr.top - half) + 'px';
        j.base.style.bottom = 'auto';
      }
      this.moveKnob(e.clientX, e.clientY);
    }, sig);
    zone.addEventListener('pointermove', (e) => {
      if (!j.active || e.pointerId !== j.pointerId) return;
      e.preventDefault();
      this.moveKnob(e.clientX, e.clientY);
    }, sig);
    const onEnd = (e) => { if (j.pointerId === e.pointerId) this.resetJoystick(); };
    zone.addEventListener('pointerup', onEnd, sig);
    zone.addEventListener('pointercancel', onEnd, sig);
    zone.addEventListener('lostpointercapture', onEnd, sig);
  }

  moveKnob(x, y) {
    const j = this.joystick;
    const dx = x - j.centerX;
    const dy = y - j.centerY;
    const dist = Math.hypot(dx, dy);
    const vis = Math.min(dist, j.maxTravel);
    const vx = dist > 1e-4 ? (dx / dist) * vis : 0;
    const vy = dist > 1e-4 ? (dy / dist) * vis : 0;
    if (j.knob) j.knob.style.transform = 'translate(' + vx.toFixed(1) + 'px, ' + vy.toFixed(1) + 'px)';
    if (dist <= j.deadzone) {
      j.dx = 0; j.dz = 0;
    } else {
      const eff = Math.min(1, (dist - j.deadzone) / (j.fullSpeedDist - j.deadzone));
      const mag = Math.pow(eff, 0.72);
      j.dx = (dx / dist) * mag;
      j.dz = (dy / dist) * mag;
    }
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
    const compact = this.game.teamSize >= 4;
    this.el.allyBars.classList.toggle('is-compact', compact);
    this.el.enemyBars.classList.toggle('is-compact', compact);
    if (this.el.hud) this.el.hud.classList.toggle('is-large-match', compact);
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

  setupOnlineListeners(sig) {
    const setNote = (msg, el = this.el.modeNote) => { if (el) el.textContent = msg || ''; };
    const createBtn = this.q('hamon-btn-create-room');
    const leaveBtn = this.q('hamon-btn-leave-room');
    const switchBtn = this.q('hamon-btn-switch-team');
    if (createBtn) {
      createBtn.addEventListener('click', () => {
        if (!this.online || !this.online.isAvailable()) { setNote('請先登入學校帳號，方可開設聯機房間。'); return; }
        if (this.callbacks.onPickTopicsForHost) { this.callbacks.onPickTopicsForHost(this.onlineTeamSize); return; }
        this.autoCreateOnlineRoom({ teamSize: this.onlineTeamSize, topics: this.callbacks.topics || [] });
      }, sig);
    }
    if (this.el.joinForm) this.el.joinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!this.online || !this.online.isAvailable()) { setNote('請先登入學校帳號，方可加入房間。'); return; }
      setNote('加入房間中…');
      this.setLoading(true, '正在加入房間…');
      try { await this.online.joinRoom(this.el.joinCode ? this.el.joinCode.value : ''); setNote(''); }
      catch (err) { setNote(err.message); }
      finally { this.setLoading(false); }
    }, sig);
    if (this.el.joinCode) this.el.joinCode.addEventListener('input', () => setNote(''), sig);
    if (this.el.leftoverReturn) this.el.leftoverReturn.addEventListener('click', async () => {
      if (!this.online || !this.leftoverSnap) return;
      setNote('返回房間中…');
      this.setLoading(true, '正在返回房間…');
      try { await this.online.resumeRoom(this.leftoverSnap); setNote(''); }
      catch (err) { setNote(err.message); }
      finally { this.setLoading(false); }
    }, sig);
    if (this.el.leftoverLeave) this.el.leftoverLeave.addEventListener('click', async () => {
      if (!this.online || !this.leftoverSnap) return;
      await this.online.leaveRoomById(this.leftoverSnap.room.id);
      this.leftoverSnap = null;
      if (this.el.leftoverBox) this.el.leftoverBox.classList.add('hidden');
      setNote('已離開舊房間');
    }, sig);
    if (leaveBtn) leaveBtn.addEventListener('click', async () => {
      this.closeQrModal();
      if (this.online) await this.online.leaveRoom();
      this.game.mode = 'solo';
      this.game.setPhase(PHASES.MODE_SELECT);
    }, sig);
    if (switchBtn) switchBtn.addEventListener('click', async () => {
      if (!this.online || !this.online.roomSnap) return;
      const me = this.online.roomSnap.seats.find((s) => s.user_id === this.online.uid());
      const nextFac = me && me.faction === 'hamon' ? 'vampire' : 'hamon';
      const nextArch = (CHARACTER_ROSTER[nextFac] || [])[0].id;
      try { await this.online.updateSeat({ faction: nextFac, archetype: nextArch }); setNote('', this.el.lobbyNote); }
      catch (err) { setNote(err.message, this.el.lobbyNote); }
    }, sig);
    if (this.el.btnReady) this.el.btnReady.addEventListener('click', async () => {
      if (!this.online || !this.online.roomSnap) return;
      const me = this.online.roomSnap.seats.find((s) => s.user_id === this.online.uid());
      try { await this.online.updateSeat({ ready: !(me && me.ready) }); } catch (err) { setNote(err.message, this.el.lobbyNote); }
    }, sig);
    if (this.el.lobbyBotFill) this.el.lobbyBotFill.addEventListener('change', async () => {
      if (!this.online || !this.online.isHost()) return;
      try { await this.online.setBotFill(this.el.lobbyBotFill.checked); } catch (err) { setNote(err.message, this.el.lobbyNote); }
    }, sig);
    if (this.el.btnStartRoom) this.el.btnStartRoom.addEventListener('click', async () => {
      if (!this.online || !this.online.isHost()) return;
      this.el.btnStartRoom.disabled = true;
      this.setLoading(true, '正在進入對戰場地…');
      try { await this.online.startMatch(); }
      catch (err) {
        this.setLoading(false);
        this.el.btnStartRoom.disabled = false;
        setNote(err.message, this.el.lobbyNote);
      }
    }, sig);
    this.setupShareListeners(sig, setNote);
  }

  setupShareListeners(sig, setNote) {
    const copyText = (text, okMsg, fallback) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => setNote(okMsg, this.el.lobbyNote))
          .catch(() => setNote(fallback || text, this.el.lobbyNote));
      } else setNote(fallback || text, this.el.lobbyNote);
    };
    if (this.el.copyCode) this.el.copyCode.addEventListener('click', () => {
      const code = this.online?.roomSnap?.room?.code || '';
      if (!/^\d{4}$/.test(code)) return;
      copyText(code, '已複製房號 ' + code, '房號：' + code);
    }, sig);
    const codeTrigger = this.q('hamon-code-copy-trigger');
    if (codeTrigger && this.el.copyCode) codeTrigger.addEventListener('click', () => this.el.copyCode.click(), sig);
    if (this.el.copyLink) this.el.copyLink.addEventListener('click', () => {
      const url = this.currentInviteUrl();
      if (url) copyText(url, '已複製邀請連結，學生點開登入即可加入');
    }, sig);
    if (this.el.showQr) this.el.showQr.addEventListener('click', () => this.openQrModal(), sig);
    const qrCopy = document.getElementById('btn-pbr-qr-copy');
    const qrClose = document.getElementById('btn-pbr-qr-close');
    const qrOk = document.getElementById('btn-pbr-qr-ok');
    const qrModal = document.getElementById('modal-pbr-qr');
    if (qrCopy) qrCopy.addEventListener('click', () => {
      if (!this.qrActive) return;
      const url = this.currentInviteUrl();
      if (url) copyText(url, '已複製邀請連結，學生點開登入即可加入');
    }, sig);
    const onClose = () => { if (this.qrActive) this.qrActive = false; };
    if (qrClose) qrClose.addEventListener('click', onClose, sig);
    if (qrOk) qrOk.addEventListener('click', onClose, sig);
    if (qrModal) qrModal.addEventListener('click', (e) => { if (e.target === qrModal) onClose(); }, sig);
  }

  currentInviteUrl() {
    const code = this.online?.roomSnap?.room?.code || '';
    if (!/^\d{4}$/.test(code)) return '';
    return location.origin + location.pathname + '?hamon=' + code;
  }

  openQrModal() {
    const modal = document.getElementById('modal-pbr-qr');
    const code = this.online?.roomSnap?.room?.code || '';
    const url = this.currentInviteUrl();
    if (!modal || !url) return;
    this.qrActive = true;
    const codeEl = document.getElementById('pbr-qr-code-text');
    const urlEl = document.getElementById('pbr-qr-url');
    const box = document.getElementById('pbr-qr-box');
    const titleEl = document.getElementById('pbr-qr-title');
    if (titleEl) titleEl.innerHTML = '波紋對決 · 掃碼加入房間<span>SCAN TO JOIN</span>';
    if (codeEl) codeEl.textContent = code;
    if (urlEl) urlEl.textContent = url;
    if (box && window.PBRLogic?.qrSvg) box.innerHTML = window.PBRLogic.qrSvg(url, { size: 260, label: '波紋對決房號 ' + code + ' QR Code' });
    modal.style.display = 'flex';
    if (window.ModalFocus?.open) window.ModalFocus.open(modal, document.getElementById('btn-pbr-qr-ok'));
  }

  closeQrModal() {
    this.qrActive = false;
    const modal = document.getElementById('modal-pbr-qr');
    if (!modal || modal.style.display === 'none') return;
    modal.style.display = 'none';
    if (window.ModalFocus?.close) window.ModalFocus.close(modal);
  }

  applyPendingCode(code) {
    if (this.el.joinCode) this.el.joinCode.value = code || '';
    if (this.el.modeNote && code) this.el.modeNote.textContent = '已帶入邀請房號 ' + code + '，按「加入房間 JOIN」即可進入。';
  }

  async autoCreateOnlineRoom(opts = {}) {
    if (!this.online || !this.online.isAvailable()) {
      if (this.el.modeNote) this.el.modeNote.textContent = '請先登入學校帳號，方可開設聯機房間。';
      return;
    }
    if (this.el.modeNote) this.el.modeNote.textContent = '建立房間中…';
    this.setLoading(true, '正在建立房間…');
    try {
      await this.online.createRoom(opts.teamSize || this.onlineTeamSize, true, opts.topics || this.callbacks.topics || []);
      if (this.el.modeNote) this.el.modeNote.textContent = '';
    } catch (err) {
      if (this.el.modeNote) this.el.modeNote.textContent = err.message;
    } finally {
      this.setLoading(false);
    }
  }

  async checkLeftoverRoom() {
    if (!this.online || !this.el.leftoverBox) return;
    const snap = await this.online.currentRoom();
    this.leftoverSnap = snap;
    if (!snap || !snap.room) { this.el.leftoverBox.classList.add('hidden'); return; }
    const r = snap.room;
    const st = r.status === 'playing' ? '進行中' : '候賽中';
    if (this.el.leftoverText) this.el.leftoverText.textContent = '你有未結束的房間 #' + r.code + '（' + r.team_size + 'v' + r.team_size + ' · ' + st + '）';
    this.el.leftoverBox.classList.remove('hidden');
  }

  renderCharRow(container = this.el.charRow, faction = this.game.selectedFaction, pickedId = null, onPick = null) {
    if (!container) return;
    const f = faction === FACTIONS.VAMPIRE ? FACTIONS.VAMPIRE : FACTIONS.HAMON;
    const list = CHARACTER_ROSTER[f] || [];
    const activeId = pickedId || this.game.playerArchetype[f] || list[0]?.id;
    container.innerHTML = '';
    for (const c of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'char-card' + (c.id === activeId ? ' active' : '');
      btn.style.setProperty('--cc', c.color);
      btn.innerHTML = '<span class="char-swatch"></span><span class="char-name">' + c.name + '</span><span class="char-tag">' + c.tag + '</span>';
      btn.addEventListener('click', () => {
        if (onPick) { onPick(c.id); return; }
        this.game.setPlayerArchetype(f, c.id);
        this.renderCharRow(container, f, c.id);
        if (this.callbacks.onPreviewChange) this.callbacks.onPreviewChange();
      });
      container.appendChild(btn);
    }
  }

  renderLobby(snap) {
    if (!snap || !snap.room) return;
    const r = snap.room;
    const seats = snap.seats || [];
    const myUid = this.online ? this.online.uid() : null;
    const me = seats.find((s) => s.user_id === myUid);
    const isHost = r.host_uid === myUid;
    if (this.el.lobbyCode) this.el.lobbyCode.textContent = r.code || '0000';
    if (this.el.lobbySize) this.el.lobbySize.textContent = r.team_size + 'v' + r.team_size;
    if (this.el.lobbyBotWrap) this.el.lobbyBotWrap.classList.toggle('hidden', !isHost);
    if (this.el.lobbyBotFill) { this.el.lobbyBotFill.checked = !!r.bot_fill; this.el.lobbyBotFill.disabled = !isHost; }
    if (this.el.btnStartRoom) { this.el.btnStartRoom.style.display = isHost ? '' : 'none'; this.el.btnStartRoom.disabled = false; }
    if (this.el.btnReady) {
      this.el.btnReady.classList.toggle('hidden', isHost);
      this.el.btnReady.textContent = (me && me.ready) ? '取消 CANCEL' : '就緒 READY';
    }
    if (this.el.lobbyTopics) {
      const rt = Array.isArray(r.topics) ? r.topics : [];
      const tMap = window.PBARunBridge?.getTopicMap ? window.PBARunBridge.getTopicMap() : {};
      this.el.lobbyTopics.innerHTML = '';
      this.el.lobbyTopics.classList.toggle('hidden', rt.length === 0);
      for (const tid of rt) {
        const li = document.createElement('li');
        const info = tMap[tid];
        li.textContent = info?.topic ? (info.topic.en || info.topic.zh || tid) : tid;
        this.el.lobbyTopics.appendChild(li);
      }
    }
    const readyCnt = seats.filter((s) => s.ready).length;
    if (this.el.lobbyCounts) {
      this.el.lobbyCounts.textContent = '真人 ' + seats.length + ' / ' + (r.team_size * 2) + ' · 已就緒 ' + readyCnt + (r.bot_fill ? '（空席電腦補位）' : '');
    }
    if (this.el.lobbyNote) {
      const canStart = r.bot_fill || seats.length >= 2;
      this.el.lobbyNote.textContent = isHost
        ? (canStart ? '萬事俱備！按「開戰 START」揭開對決序幕。' : '至少需要 2 位玩家或開啟電腦補位才可開戰。')
        : 'ゴゴゴ… 等候房主下令開戰，可先換邊或挑選戰士造型。';
    }
    const renderSide = (el, countEl, fac) => {
      const list = seats.filter((s) => s.faction === fac);
      const roster = CHARACTER_ROSTER[fac] || [];
      if (countEl) countEl.textContent = list.length + '/' + r.team_size;
      if (!el) return;
      el.innerHTML = '';
      for (let i = 0; i < r.team_size; i++) {
        const s = list[i];
        const row = document.createElement('div');
        if (s) {
          const ch = roster.find((c) => c.id === s.archetype);
          row.className = 'lobby-seat' + (s.user_id === myUid ? ' is-me' : '');
          row.textContent = (s.user_id === r.host_uid ? '★ ' : '') + s.nickname + ' · ' + (ch ? ch.name : s.archetype) + (s.ready ? ' ✓' : '');
        } else {
          row.className = 'lobby-seat is-empty' + (r.bot_fill ? ' is-bot' : '');
          if (r.bot_fill) {
            const icon = document.createElement('span');
            icon.className = 'seat-icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.innerHTML = SVG_BOT;
            const label = document.createElement('span');
            label.textContent = '電腦補位';
            row.appendChild(icon);
            row.appendChild(label);
          } else {
            row.textContent = '— 空席 —';
          }
        }
        el.appendChild(row);
      }
    };
    renderSide(this.el.lobbyHamon, this.el.lobbyHCount, 'hamon');
    renderSide(this.el.lobbyVampire, this.el.lobbyVCount, 'vampire');
    if (me) {
      this.renderCharRow(this.el.lobbyChars, me.faction, me.archetype, async (archId) => {
        if (!this.online) return;
        try { await this.online.updateSeat({ archetype: archId }); } catch (err) {}
      });
    }
  }

  onPhaseChange(phase) {
    if (this.nextQTimer) { clearTimeout(this.nextQTimer); this.nextQTimer = null; }
    if (this.hintTimer) { clearTimeout(this.hintTimer); this.hintTimer = null; }
    if (phase !== PHASES.BATTLE) this.clearAnswerFX();
    if (phase !== PHASES.BATTLE && this.joystick.active) this.resetJoystick();
    if (phase !== PHASES.LOBBY) this.closeQrModal();
    this.showScreen(phase);
    if (phase === PHASES.MODE_SELECT) {
      this.checkLeftoverRoom();
    } else if (phase === PHASES.FACTION_SELECT) {
      if (this.el.sizeRow) this.el.sizeRow.querySelectorAll('[data-size]').forEach((b) => b.classList.toggle('active', Number(b.dataset.size) === this.game.teamSize));
      if (this.el.modeSub) this.el.modeSub.textContent = '羅馬鬥獸場 · 月夜 ' + this.game.teamSize + 'v' + this.game.teamSize + ' 即時物理混戰';
      this.renderCharRow();
      if (this.callbacks.onPreviewChange) this.callbacks.onPreviewChange();
    } else if (phase === PHASES.LOBBY && this.online && this.online.roomSnap) {
      this.renderLobby(this.online.roomSnap);
    } else if (phase === PHASES.BATTLE) {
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
    if (this.root && this.root.classList) {
      this.root.classList.toggle('is-menu-bg', phase !== PHASES.BATTLE);
    }
    if (this.callbacks.onPhaseChange) this.callbacks.onPhaseChange(phase);
    if (this.screens.mode) this.screens.mode.classList.toggle('hidden', phase !== PHASES.MODE_SELECT);
    if (this.screens.faction) this.screens.faction.classList.toggle('hidden', phase !== PHASES.FACTION_SELECT);
    if (this.screens.lobby) this.screens.lobby.classList.toggle('hidden', phase !== PHASES.LOBBY);
    if (this.screens.battle) this.screens.battle.classList.toggle('hidden', phase !== PHASES.BATTLE);
    if (this.screens.result) this.screens.result.classList.toggle('hidden', phase !== PHASES.RESULT);
    this.el.joystickZone.classList.toggle('hidden', phase !== PHASES.BATTLE || this.game.isSpectating);
  }

  renderQuestion() {
    if (this.nextQTimer) { clearTimeout(this.nextQTimer); this.nextQTimer = null; }
    if (this.el.questionCard) this.el.questionCard.classList.remove('q-shake');
    this.syncQuestionClock(this.game.questionMaxTime || 30, this.game.questionMaxTime || 30);
    const q = this.game.currentQuestion();
    const totalQ = this.game.totalQuestions ? this.game.totalQuestions() : 8;
    this.el.questionCounter.textContent = '題目 Q' + ((this.game.questionIndex % totalQ) + 1) + ' / ' + totalQ;
    this.el.questionText.textContent = q.text;
    this.el.questionFeedback.textContent = '';
    this.el.questionOptions.innerHTML = '';
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      const k = document.createElement('span');
      k.className = 'q-key';
      k.textContent = ['Z', 'X', 'C', 'V'][idx] || '';
      const t = document.createElement('span');
      t.textContent = opt;
      btn.appendChild(k);
      btn.appendChild(t);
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

  triggerQuestionOption(idx) {
    if (this.game.phase !== PHASES.BATTLE || this.game.questionCooldown > 0) return;
    const buttons = this.el.questionOptions ? this.el.questionOptions.querySelectorAll('button') : null;
    if (!buttons || !buttons[idx] || buttons[idx].disabled) return;
    this.handleAnswer(idx, buttons[idx]);
  }

  handleAnswer(idx, btn) {
    if (this.game.phase !== PHASES.BATTLE || this.game.questionCooldown > 0) return;
    const q = this.game.currentQuestion();
    const buttons = this.el.questionOptions.querySelectorAll('button');
    buttons.forEach((b) => { b.disabled = true; });
    const prevStreak = this.game.streak || 0;
    const correct = this.game.answerQuestion(idx);
    const exp = q.explanation ? ' ' + q.explanation : '';
    this.spawnAnswerTextFX(correct, prevStreak);
    if (correct) {
      btn.classList.add('correct');
      this.el.questionFeedback.textContent = '答對 Correct！' + (exp || '+1 技能能量 · 護盾');
      sfx.shieldUp();
      const pb = this.getPlayerBody();
      if (pb) {
        if (pb.effects) pb.effects.shieldFlash(pb.position);
        this.spawnFloatText(pb.position, '+能量 · 護盾!', 'charge', 3.1);
        if (this.game.mode === 'online' && this.online && !this.online.isHost()) {
          this.online.broadcast('inp', { k: 'shield', id: pb.state.id });
        }
      }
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

  triggerSkillIndex(idx) {
    if (this.game.phase !== PHASES.BATTLE) return;
    const list = this.game.playerFaction === FACTIONS.HAMON ? HAMON_SKILLS : VAMPIRE_SKILLS;
    const skill = list[idx];
    const actorBody = this.getPlayerBody();
    if (!skill || !actorBody) return;
    if (!this.game.canCast(actorBody.state, skill)) {
      sfx.denied();
      this.game.lastLog = actorBody.state.dead ? '你已倒下' : '能量不足（需 ' + skill.cost + ' 格，請先答題儲能）';
      this.el.statusText.textContent = this.game.lastLog;
      return;
    }
    const target = this.lockControl ? this.lockControl.getLockedTarget() : null;
    if (!this.skills.cast(actorBody, skill, this.bodies, target)) {
      this.player.bufferAction({ type: 'skill', idx });
    } else if (this.game.mode === 'online' && this.online && !this.online.isHost()) {
      this.online.broadcast('inp', { k: 'cast', id: actorBody.state.id, s: idx, tid: target ? target.state.id : null });
    }
    this.updateHUD();
  }

  tryBufferedSkill(idx) {
    const list = this.game.playerFaction === FACTIONS.HAMON ? HAMON_SKILLS : VAMPIRE_SKILLS;
    const skill = list[idx];
    const actorBody = this.getPlayerBody();
    if (!skill || !actorBody || !this.game.canCast(actorBody.state, skill)) return false;
    const target = this.lockControl ? this.lockControl.getLockedTarget() : null;
    const ok = this.skills.cast(actorBody, skill, this.bodies, target);
    if (ok) {
      if (this.game.mode === 'online' && this.online && !this.online.isHost()) {
        this.online.broadcast('inp', { k: 'cast', id: actorBody.state.id, s: idx, tid: target ? target.state.id : null });
      }
      this.updateHUD();
    }
    return ok;
  }

  triggerImpactFlash(variant = 'hamon') {
    const overlay = this.el.vfxOverlay;
    if (!overlay) return;
    if (this.callbacks.isQuietMode && this.callbacks.isQuietMode()) return;
    overlay.classList.remove('impact-hamon', 'impact-vampire', 'impact-ko');
    void overlay.offsetWidth;
    const cls = variant === 'ko' ? 'impact-ko' : variant === 'vampire' ? 'impact-vampire' : 'impact-hamon';
    overlay.classList.add(cls);
    if (this.impactTimer) clearTimeout(this.impactTimer);
    this.impactTimer = setTimeout(() => {
      overlay.classList.remove('impact-hamon', 'impact-vampire', 'impact-ko');
      this.impactTimer = null;
    }, 260);
  }

  clearAnswerFX() {
    if (this.shakeTimer) { clearTimeout(this.shakeTimer); this.shakeTimer = null; }
    if (this.el.questionCard) this.el.questionCard.classList.remove('q-shake');
    for (const id of this.fxTimers) clearTimeout(id);
    this.fxTimers.clear();
    for (const el of this.fxNodes) { if (el.parentNode) el.remove(); }
    this.fxNodes.clear();
  }

  spawnAnswerTextFX(correct, prevStreak = 0) {
    const quiet = (this.callbacks.isQuietMode && this.callbacks.isQuietMode())
      || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.triggerImpactFlash(correct ? 'hamon' : 'vampire');
    if (quiet) return;
    const layer = document.getElementById('fx-layer') || this.el.vfxOverlay;
    if (!layer) return;
    const box = this.el.questionCard ? this.el.questionCard.getBoundingClientRect() : null;
    const anchorX = box && box.width > 40 ? Math.max(80, box.left - 24) : window.innerWidth * 0.56;
    const anchorY = box && box.height > 40 ? box.top + box.height * 0.34 : window.innerHeight * 0.32;
    const addBurst = (text, cls, x, y, sizeRem, rotDeg, delay, dur) => {
      const t1 = setTimeout(() => {
        this.fxTimers.delete(t1);
        if (this.game.phase !== PHASES.BATTLE) return;
        const el = document.createElement('div');
        el.className = cls;
        el.textContent = text;
        el.style.left = Math.round(x) + 'px';
        el.style.top = Math.round(y) + 'px';
        el.style.fontSize = sizeRem.toFixed(2) + 'rem';
        if (rotDeg != null) el.style.setProperty('--rot', rotDeg.toFixed(1) + 'deg');
        layer.appendChild(el);
        this.fxNodes.add(el);
        const t2 = setTimeout(() => {
          this.fxTimers.delete(t2); this.fxNodes.delete(el); el.remove();
        }, dur);
        this.fxTimers.add(t2);
      }, delay);
      this.fxTimers.add(t1);
    };
    if (correct) {
      const words = this.game.streak >= 3 ? ['オラ!', '波紋疾走!', 'オラオラ!'] : ['オラ!', 'オラオラ!', 'オラッ!'];
      for (let k = 0; k < 3; k++) {
        addBurst(words[k], 'ora-burst', anchorX + (Math.random() - 0.5) * 120, anchorY + (Math.random() - 0.5) * 90, 1.55 + Math.random() * 0.9, Math.random() * 26 - 13, k * 85, 1900);
      }
      const label = this.game.streak >= 2 ? ('+1 能量 · 連對×' + this.game.streak) : '+1 能量!';
      addBurst(label, 'dmg-num', anchorX - 20, anchorY + 28, 1.45, null, 40, 2100);
    } else {
      addBurst(prevStreak >= 3 ? '無駄無駄!' : '無駄ッ!', 'ora-burst muda', anchorX - 10 + (Math.random() - 0.5) * 80, anchorY + (Math.random() - 0.5) * 50, 1.7 + Math.random() * 0.7, Math.random() * 20 - 10, 0, 1900);
      if (this.el.questionCard) {
        this.el.questionCard.classList.remove('q-shake');
        void this.el.questionCard.offsetWidth;
        this.el.questionCard.classList.add('q-shake');
        if (this.shakeTimer) clearTimeout(this.shakeTimer);
        this.shakeTimer = setTimeout(() => {
          if (this.el.questionCard) this.el.questionCard.classList.remove('q-shake');
          this.shakeTimer = null;
        }, 380);
      }
    }
  }

  syncQuestionClock(remaining, maxTime) {
    const maxT = maxTime || 30;
    const rem = Math.max(0, Math.min(maxT, remaining));
    const frac = rem / maxT;
    const CIRC = 238.76;
    const state = rem <= 10 ? 'danger' : (rem <= 15 ? 'warn' : '');
    if (this.el.questionTimerFill) {
      this.el.questionTimerFill.style.width = (frac * 100) + '%';
      this.el.questionTimerFill.classList.toggle('warn', state === 'warn');
      this.el.questionTimerFill.classList.toggle('danger', state === 'danger');
    }
    if (this.el.qTimerArc) {
      this.el.qTimerArc.style.strokeDashoffset = CIRC * (1 - frac);
      this.el.qTimerArc.setAttribute('class', 'hamon-q-arc' + (state ? ' ' + state : ''));
    }
    if (this.el.qClockHand) {
      const elapsed = maxT - rem;
      const stepOnly = (this.callbacks.isQuietMode && this.callbacks.isQuietMode())
        || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      const deg = stepOnly ? Math.floor(elapsed) * (360 / maxT) : (elapsed / maxT) * 360;
      this.el.qClockHand.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ' 50 50)');
    }
    if (this.el.qTimerText) {
      this.el.qTimerText.textContent = String(Math.ceil(rem));
      this.el.qTimerText.classList.toggle('warn', state === 'warn');
      this.el.qTimerText.classList.toggle('danger', state === 'danger');
    }
  }

  spawnFloatText(worldPos, text, variant = 'dmg', offsetY = 1.9, offsetX = 0) {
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

  updateNameplates(bodies, lockedTarget) {
    const container = this.el.nameplatesContainer;
    if (!container || !this.camera) return;
    const active = this.game.phase === PHASES.BATTLE;
    const lockedId = lockedTarget ? lockedTarget.state.id : null;
    const seen = new Set();
    for (const b of bodies) {
      if (b.state.isPlayer) continue;
      const id = b.state.id;
      seen.add(id);
      let np = this.nameplates[id];
      if (!np) {
        const el = document.createElement('div');
        el.className = 'hamon-nameplate ' + (b.state.team === 'ally' ? 'ally' : 'enemy');
        el.innerHTML = '<span class="np-label"></span><div class="np-bar"><div class="np-fill"></div></div>';
        container.appendChild(el);
        np = { el, label: el.querySelector('.np-label'), fill: el.querySelector('.np-fill') };
        np.label.textContent = b.state.label;
        this.nameplates[id] = np;
      }
      if (!active || b.state.dead) { np.el.classList.add('hidden'); continue; }
      const v = new THREE.Vector3(b.position.x, b.position.y + 2.55, b.position.z).project(this.camera);
      if (v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05) { np.el.classList.add('hidden'); continue; }
      np.el.classList.remove('hidden');
      np.el.classList.toggle('is-locked', id === lockedId);
      np.el.style.left = Math.round((v.x * 0.5 + 0.5) * window.innerWidth) + 'px';
      np.el.style.top = Math.round((-v.y * 0.5 + 0.5) * window.innerHeight) + 'px';
      np.fill.style.width = Math.max(0, (b.state.life / b.state.maxLife) * 100) + '%';
    }
    for (const id of Object.keys(this.nameplates)) {
      if (!seen.has(id)) { this.nameplates[id].el.remove(); delete this.nameplates[id]; }
    }
  }

  updateMinimap(bodies, arena, camYaw, lockedTarget) {
    const cv = this.el.minimapCanvas;
    if (!cv || !arena || this.game.phase !== PHASES.BATTLE) return;
    const now = performance.now();
    if (now - this.minimapLast < 45) return;
    this.minimapLast = now;
    const ctx = cv.getContext('2d');
    const w = cv.width, h = cv.height, cx = w * 0.5, cy = h * 0.5, rMap = cx - 7;
    const scale = rMap / arena.playRadius;
    const cosY = Math.cos(camYaw), sinY = Math.sin(camYaw);
    const toMap = (wx, wz) => {
      const rx = wx * cosY - wz * sinY;
      const rz = wx * sinY + wz * cosY;
      return [cx + rx * scale, cy + rz * scale];
    };
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(14, 13, 22, 0.72)';
    ctx.beginPath(); ctx.arc(cx, cy, rMap + 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(201, 168, 76, 0.5)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, rMap, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(165, 150, 125, 0.55)';
    for (const p of arena.cameraPillars) {
      const [px, py] = toMap(p.x, p.z);
      ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2); ctx.fill();
    }
    const lockedId = lockedTarget ? lockedTarget.state.id : null;
    for (const b of bodies) {
      if (b.state.dead) continue;
      const [bx, by] = toMap(b.position.x, b.position.z);
      if (b.state.isPlayer) {
        const yaw = (b.mesh ? b.mesh.rotation.y : 0) - camYaw;
        ctx.save(); ctx.translate(bx, by); ctx.rotate(-yaw);
        ctx.fillStyle = '#ffe066';
        ctx.beginPath(); ctx.moveTo(0, -5.2); ctx.lineTo(3.8, 4.2); ctx.lineTo(-3.8, 4.2); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = b.state.team === 'ally' ? '#4cc9f0' : '#ff4d60';
        ctx.beginPath(); ctx.arc(bx, by, 3.2, 0, Math.PI * 2); ctx.fill();
        if (b.state.id === lockedId) {
          ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(bx, by, 5.4, 0, Math.PI * 2); ctx.stroke();
        }
      }
    }
  }

  toggleDiag() {
    this.showDiag = !this.showDiag;
    this.el.diagPill.classList.toggle('hidden', !this.showDiag);
  }

  destroy() {
    this.closeQrModal();
    this.clearAnswerFX();
    this.ac.abort();
    if (this.nextQTimer) { clearTimeout(this.nextQTimer); this.nextQTimer = null; }
    if (this.hintTimer) { clearTimeout(this.hintTimer); this.hintTimer = null; }
    if (this.impactTimer) { clearTimeout(this.impactTimer); this.impactTimer = null; }
    if (this.el.allyBars) this.el.allyBars.innerHTML = '';
    if (this.el.enemyBars) this.el.enemyBars.innerHTML = '';
    if (this.el.skillPanel) this.el.skillPanel.innerHTML = '';
    if (this.el.vfxOverlay) {
      this.el.vfxOverlay.classList.remove('impact-hamon', 'impact-vampire', 'impact-ko');
      this.el.vfxOverlay.innerHTML = '';
    }
    if (this.el.threatContainer) this.el.threatContainer.innerHTML = '';
    if (this.el.nameplatesContainer) this.el.nameplatesContainer.innerHTML = '';
    if (this.joystick.knob) this.joystick.knob.style.transform = 'translate(0px, 0px)';
    this.threatArrows = {};
    this.nameplates = {};
  }

  updateDiag(d) {
    if (!this.showDiag || !d) return;
    this.el.diagPill.textContent = 'FPS:' + d.fps + ' DC:' + d.calls + ' Tris:' + Math.round(d.triangles / 1000) + 'k';
  }

  pulseLifeBar(targetId) {
    const ref = this.fighterRefs[targetId];
    if (ref) {
      ref.lifeBar.classList.remove('hp-hit');
      void ref.lifeBar.offsetWidth;
      ref.lifeBar.classList.add('hp-hit');
    }
    const pf = this.game.getPlayerFighter ? this.game.getPlayerFighter() : null;
    if (pf && pf.id === targetId && this.el.selfHpTrack) {
      this.el.selfHpTrack.classList.remove('hp-hit');
      void this.el.selfHpTrack.offsetWidth;
      this.el.selfHpTrack.classList.add('hp-hit');
    }
  }

  updateHUD() {
    const g = this.game;
    const mins = Math.floor(Math.floor(g.matchTimer) / 60).toString().padStart(2, '0');
    const secs = (Math.floor(g.matchTimer) % 60).toString().padStart(2, '0');
    this.el.matchTimer.textContent = mins + ':' + secs;
    if (this.el.scoreAlly) this.el.scoreAlly.textContent = String((g.scores && g.scores.ally) || 0);
    if (this.el.scoreEnemy) this.el.scoreEnemy.textContent = String((g.scores && g.scores.enemy) || 0);

    for (const f of g.fighters) {
      const ref = this.fighterRefs[f.id];
      if (!ref) continue;
      ref.row.classList.toggle('dead', f.dead);
      ref.hpText.textContent = f.dead ? ('復活 ' + Math.max(1, Math.ceil(f.respawnTimer || 0)) + 's') : Math.ceil(f.life);
      ref.fill.style.width = (f.life / f.maxLife * 100) + '%';
      ref.pips.forEach((pip, i) => {
        const fill = Math.max(0, Math.min(1, f.quota - i));
        pip.style.width = (fill * 100) + '%';
      });
    }

    if (g.phase !== PHASES.BATTLE) return;
    const playerState = g.getPlayerFighter();
    if (playerState && this.el.selfBar) {
      this.el.selfBar.classList.toggle('is-dead', !!playerState.dead);
      if (this.el.selfHpFill) this.el.selfHpFill.style.width = Math.max(0, (playerState.life / playerState.maxLife) * 100) + '%';
      if (this.el.selfHpText) this.el.selfHpText.textContent = playerState.dead
        ? ('復活 ' + Math.max(1, Math.ceil(playerState.respawnTimer || 0)) + 's')
        : String(Math.ceil(playerState.life));
      if (this.el.selfPips) {
        this.el.selfPips.forEach((pip, i) => {
          pip.style.width = (Math.max(0, Math.min(1, playerState.quota - i)) * 100) + '%';
        });
      }
    }
    if (g.questionCooldown <= 0) this.syncQuestionClock(g.questionTimer, g.questionMaxTime);
    const showBonus = g.streakBonusPct > 0;
    this.el.streakBadge.classList.toggle('hidden', !showBonus);
    if (showBonus) this.el.streakBadge.textContent = '連對×' + g.streak + ' 下招+' + Math.round(g.streakBonusPct * 100) + '%';

    this.el.spectateBadge.classList.toggle('hidden', !g.isSpectating);
    if (g.isSpectating) {
      const ps = g.getPlayerFighter();
      const rt = Math.max(1, Math.ceil((ps && ps.respawnTimer) || 0));
      this.el.spectateBadge.textContent = '復活倒數 ' + rt + 's · 觀戰隊友';
    }
    if (g.isSpectating && this.joystick.active) this.resetJoystick();
    this.el.joystickZone.classList.toggle('hidden', g.isSpectating);
    this.el.actionCluster.classList.toggle('hidden', g.isSpectating);

    const list = g.playerFaction === FACTIONS.HAMON ? HAMON_SKILLS : VAMPIRE_SKILLS;
    this.el.skillPanel.querySelectorAll('button').forEach((btn, i) => {
      btn.classList.toggle('is-disabled', !g.canCast(playerState, list[i]));
    });
    const pb = this.getPlayerBody();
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
    const sc = this.game.scores || { ally: 0, enemy: 0 };
    const pf = this.game.getPlayerFighter();
    const lines = ['最終擊倒比分：我方 ' + sc.ally + ' — ' + sc.enemy + ' 敵方'];
    if (pf) lines.push('個人戰績：擊倒 ' + (pf.kills || 0) + ' · 倒下 ' + (pf.deaths || 0));
    lines.push('最高連對 Best Streak：' + this.game.maxStreak + ' · 答對 Correct：' + this.game.correctCount + ' / ' + this.game.answeredCount);
    if (this.xpNotice) lines.push(this.xpNotice);
    this.el.resultScores.textContent = lines.join('\n');
    const isOnline = this.game.mode === 'online';
    if (this.el.btnRestart) this.el.btnRestart.textContent = isOnline ? '返回大廳 REMATCH' : '再戰 REMATCH';
    if (this.el.btnChange) this.el.btnChange.classList.toggle('hidden', isOnline);
    if (this.el.btnHome) this.el.btnHome.textContent = isOnline ? '離開房間 LEAVE' : '回首頁 HOME';
  }
}
