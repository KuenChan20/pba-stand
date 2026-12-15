import * as THREE from 'three';
import { Game, PHASES, FACTIONS, HAMON_SKILLS, VAMPIRE_SKILLS } from './game.js';
import { Arena } from './arena.js';
import { FighterBody } from './fighters.js';
import { createFighter, animateFighter, clearCharacterCaches } from './characters.js';
import { HamonOnline, buildOnlineRoster } from './online.js';
import { Player } from './player.js';
import { AIManager } from './ai.js';
import { Skills } from './skills.js';
import { UI } from './ui.js';
import { Effects, createTargetReticle } from './effects.js';
import { sfx } from './audio.js';

const JOJO_WORDS = {
  hamon_punch: 'オラァ!',
  yellow_overdrive: 'ドォーン!!',
  shadow_freeze: 'ゴゴゴ...',
  eye_beam: 'ズギュゥン!'
};

function pseudoNoise(t, seed) {
  const x = Math.sin(t * 12.9898 + seed * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

export function mountHamon(rootEl, config = {}) {
  const host = rootEl || document.getElementById('screen-hamon') || document.body;
  const container = host.querySelector('#hamon-canvas') || document.getElementById('canvas-container');
  const scene = new THREE.Scene();
  const baseFov = 54;
  const camera = new THREE.PerspectiveCamera(baseFov, window.innerWidth / window.innerHeight, 0.1, 400);

  const isTouchDevice = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  const BASE_PIXEL_CAP = isTouchDevice ? 1.25 : 1.5;
  const MIN_PIXEL_CAP = isTouchDevice ? 0.9 : 1.15;
  let qualityCap = BASE_PIXEL_CAP;
  let qualitySlow = 0;
  let qualityFast = 0;
  let frameCount = 0;

  function applyPixelCap() {
    const w = (window.visualViewport && window.visualViewport.width) || window.innerWidth;
    const h = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qualityCap));
    renderer.setSize(w, h);
  }

  const renderer = new THREE.WebGLRenderer({ antialias: !isTouchDevice, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = isTouchDevice ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
  applyPixelCap();
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const cfg = config || window.__HAMON_CONFIG__ || {};
  const isQuiet = () => (typeof cfg.isQuietMode === 'function' ? cfg.isQuietMode() : document.body.classList.contains('quiet-mode'));
  const skinFor = (f) => (cfg.skins && (cfg.skins[f.id] || cfg.skins[f.faction])) || null;
  const ac = new AbortController();
  const sig = { signal: ac.signal };
  const game = new Game({ questionProvider: cfg.questionProvider, onMatchComplete: cfg.onMatchComplete });
  const arena = new Arena(scene, renderer, { teamSize: game.teamSize, lowPower: isTouchDevice });
  const effects = new Effects(scene);
  let bodies = game.fighters.map((f) => new FighterBody(scene, game, arena, f, effects, skinFor(f)));
  const player = new Player(game, arena, bodies[0]);
  const skills = new Skills(game, arena, effects);
  const aiManager = new AIManager(game, arena, bodies, skills);
  let lockedTargetId = null;
  let lockOnEnabled = true;
  let manualCamHold = 0;
  let spectateIdx = 0;
  const getPlayerBody = () => bodies.find((b) => b.state.isPlayer) || bodies[0];
  let previewMesh = null;
  function refreshPreview() {
    if (previewMesh) { scene.remove(previewMesh); previewMesh = null; }
  }
  let activeTopicKey = Array.isArray(cfg.topics) ? cfg.topics.join(',') : '';
  function syncRoomTopics(snap) {
    const rt = Array.isArray(snap?.room?.topics) ? snap.room.topics : [];
    const key = rt.join(',');
    if (!rt.length || key === activeTopicKey) return;
    if (typeof cfg.buildQuestionProvider !== 'function') return;
    const nextProv = cfg.buildQuestionProvider(rt);
    if (nextProv) {
      game.questionProvider = nextProv;
      game.questionIndex = 0;
      activeTopicKey = key;
    }
  }
  const online = new HamonOnline({
    onLobbyUpdate: (snap) => {
      syncRoomTopics(snap);
      if (game.phase !== PHASES.LOBBY) game.setPhase(PHASES.LOBBY);
      ui.renderLobby(snap);
    },
    onMatchStart: (snap) => { syncRoomTopics(snap); startOnlineFromSnap(snap); },
    onRemoteInput: (msg) => applyRemoteInput(msg),
    onRemoteEvent: (msg) => applyRemoteEvent(msg)
  });

function getAliveEnemies() {
  return bodies.filter((b) => !b.state.dead && b.state.team === 'enemy');
}

function getLockedTarget() {
  const pb = getPlayerBody();
  const enemies = getAliveEnemies();
  if (enemies.length === 0) { lockedTargetId = null; return null; }
  const current = enemies.find((e) => e.state.id === lockedTargetId);
  if (current) return current;
  const { target } = skills.getNearestEnemy(pb, bodies);
  lockedTargetId = target ? target.state.id : enemies[0].state.id;
  return target || enemies[0];
}

function switchLockTarget() {
  const enemies = getAliveEnemies();
  if (enemies.length === 0) { lockedTargetId = null; return null; }
  const idx = enemies.findIndex((e) => e.state.id === lockedTargetId);
  const next = enemies[(idx + 1) % enemies.length];
  lockedTargetId = next.state.id;
  manualCamHold = 0;
  sfx.lockSwitch();
  return next;
}

function cycleSpectateTarget() {
  const allies = bodies.filter((b) => !b.state.dead && b.state.team === 'ally');
  if (allies.length === 0) return null;
  spectateIdx = (spectateIdx + 1) % allies.length;
  sfx.lockSwitch();
  return allies[spectateIdx];
}

const lockControl = { getLockedTarget, switchLockTarget, cycleSpectateTarget, isLocked: () => lockOnEnabled };
const ui = new UI(game, player, bodies, skills, camera, lockControl, {
  root: host,
  online,
  topics: cfg.topics || [],
  onPreviewChange: () => refreshPreview(),
  onPhaseChange: cfg.onPhaseChange,
  onPickTopicsForSolo: cfg.onPickTopicsForSolo,
  onPickTopicsForHost: cfg.onPickTopicsForHost,
  onExit: cfg.onExit,
  onChangeTopics: cfg.onChangeTopics,
  isQuietMode: isQuiet
});
if (cfg.initialPhase === PHASES.FACTION_SELECT) {
  game.mode = 'solo';
  game.setPhase(PHASES.FACTION_SELECT);
} else {
  ui.showScreen(PHASES.MODE_SELECT);
  if (cfg.pendingCode) ui.applyPendingCode(cfg.pendingCode);
  if (cfg.autoCreateHost) ui.autoCreateOnlineRoom(cfg.autoCreateHost);
  else ui.checkLeftoverRoom();
}
const targetReticle = createTargetReticle(scene);

let camYaw = 0;
let camPitch = 0.28;
let camDist = 12.5;
let trauma = 0;
let shakeTime = 0;
let fovPunch = 0;
let fpsAvg = 60;
const keys = new Set();

function rebuildBodies() {
  if (previewMesh) { scene.remove(previewMesh); previewMesh = null; }
  skills.clear();
  bodies.forEach((b) => { if (b.mesh) scene.remove(b.mesh); });
  bodies = game.fighters.map((f) => new FighterBody(scene, game, arena, f, effects, skinFor(f)));
  player.body = getPlayerBody();
  aiManager.bodies = bodies;
  ui.bodies = bodies;
  lockedTargetId = null;
  manualCamHold = 0;
  camYaw = 0;
  camPitch = 0.28;
  snapCamera();
}

function startOnlineFromSnap(snap) {
  sfx.unlock();
  ui.setLoading(true, '正在進入對戰場地…');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (destroyed) return;
    try {
      const { defs, teamSize, myFaction } = buildOnlineRoster(snap, online.uid());
      arena.rebuildForSize(teamSize);
      game.startOnlineMatch(defs, teamSize, myFaction);
      aiManager.enabled = online.isHost();
      spectateIdx = 0;
      rebuildBodies();
      if (game.onPhaseChange) game.onPhaseChange(game.phase);
    } finally {
      ui.setLoading(false);
    }
  }));
}

const origSelect = game.selectFaction.bind(game);
game.selectFaction = (f) => {
  sfx.unlock();
  aiManager.enabled = true;
  arena.rebuildForSize(game.teamSize);
  origSelect(f);
  spectateIdx = 0;
  rebuildBodies();
  if (game.onPhaseChange) game.onPhaseChange(game.phase);
};
const origReset = game.reset.bind(game);
game.reset = () => {
  origReset(); ui.setXpText(''); aiManager.enabled = true; rebuildBodies(); refreshPreview();
  if (game.phase === PHASES.LOBBY && online.roomSnap) ui.renderLobby(online.roomSnap);
  if (game.onPhaseChange) game.onPhaseChange(game.phase);
};
const origHitstop = game.triggerHitstop.bind(game);
game.triggerHitstop = (ms, scale) => { if (!isQuiet()) origHitstop(ms, scale); };

game.onHitImpact = (targetId, heavy, skillId, info = null) => {
  if (targetId) {
    if (!isQuiet()) {
      trauma = Math.min(1, trauma + (heavy ? 0.65 : 0.35));
      fovPunch = Math.min(10, fovPunch + (heavy ? 7 : 3.5));
      if (heavy) ui.triggerImpactFlash((skillId === 'eye_beam' || skillId === 'shadow_freeze') ? 'vampire' : 'hamon');
    }
    ui.pulseLifeBar(targetId);
    if (info && info.pos) {
      const jitter = (Math.random() - 0.5) * 28;
      ui.spawnFloatText(info.pos, '-' + info.dmg + (heavy || info.boosted ? '!' : ''), heavy || info.boosted ? 'crit' : 'dmg', 2.5, jitter);
      if (JOJO_WORDS[skillId]) ui.spawnFloatText(info.pos, JOJO_WORDS[skillId], 'jojo', 3.4, -jitter);
    }
  } else if (skillId === 'shadow_freeze' && !isQuiet()) {
    fovPunch = Math.min(10, fovPunch + 4);
  }
};
game.onDodgePopup = (pos, perfect) => ui.spawnFloatText(pos, perfect ? 'PERFECT DODGE! +0.5格' : 'DODGE!', 'dodge', 2.6);

function pickRespawnPoint(f) {
  const baseX = (f.spawn && f.spawn[0]) || 0;
  const baseZ = (f.spawn && f.spawn[1]) || (f.faction === FACTIONS.HAMON ? 20 : -20);
  const maxR = Math.max(8, arena.playRadius - 2.5);
  const enemies = bodies.filter((b) => !b.state.dead && b.state.team !== f.team);
  let best = [baseX, baseZ], bestMin = -1;
  for (const off of [0, -10, 10, -20, 20]) {
    let x = baseX + off, z = baseZ;
    const len = Math.hypot(x, z);
    if (len > maxR) { x = (x / len) * maxR; z = (z / len) * maxR; }
    let minD = 1e9;
    for (const e of enemies) minD = Math.min(minD, Math.hypot(x - e.position.x, z - e.position.z));
    if (minD >= 14) return [x, z];
    if (minD > bestMin) { bestMin = minD; best = [x, z]; }
  }
  return best;
}

game.onFighterKO = (f) => {
  const b = bodies.find((x) => x.state.id === f.id);
  if (b) ui.spawnFloatText(b.position, 'KO! +1', 'crit', 3.0);
  if (!isQuiet()) ui.triggerImpactFlash('ko');
};
game.onFighterRespawn = (f) => {
  const b = bodies.find((x) => x.state.id === f.id);
  if (!b) return;
  const [rx, rz] = pickRespawnPoint(f);
  b.respawnAt(rx, rz);
  effects.shieldFlash(b.position);
  if (f.isPlayer) { snapCamera(); if (ui.resetJoystick) ui.resetJoystick(); }
};

let mouseOrbit = false, lastMX = 0, lastMY = 0, orbitTouchId = null, lastTX = 0, lastTY = 0;
const dom = renderer.domElement;
dom.addEventListener('contextmenu', (e) => e.preventDefault(), sig);
dom.addEventListener('mousedown', (e) => {
  sfx.unlock();
  if (e.button === 0 || e.button === 2) { mouseOrbit = true; lastMX = e.clientX; lastMY = e.clientY; }
}, sig);
window.addEventListener('mousemove', (e) => {
  if (!mouseOrbit) return;
  manualCamHold = 0.85;
  camYaw -= (e.clientX - lastMX) * 0.0065;
  camPitch = Math.max(-0.14, Math.min(0.92, camPitch + (e.clientY - lastMY) * 0.0055));
  lastMX = e.clientX; lastMY = e.clientY;
}, sig);
window.addEventListener('mouseup', () => { mouseOrbit = false; }, sig);
dom.addEventListener('wheel', (e) => { camDist = Math.max(7.5, Math.min(20, camDist + e.deltaY * 0.01)); }, { passive: true, signal: ac.signal });

dom.addEventListener('touchstart', (e) => {
  if (e.target !== dom) return;
  if (game.phase === PHASES.BATTLE && e.cancelable) e.preventDefault();
  sfx.unlock();
  for (const t of e.changedTouches) {
    if (orbitTouchId === null && t.clientX > window.innerWidth * 0.42) {
      orbitTouchId = t.identifier; lastTX = t.clientX; lastTY = t.clientY;
    }
  }
}, { passive: false, signal: ac.signal });
window.addEventListener('touchmove', (e) => {
  if (orbitTouchId === null) return;
  if (e.cancelable) e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === orbitTouchId) {
      manualCamHold = 0.85;
      camYaw -= (t.clientX - lastTX) * 0.007;
      camPitch = Math.max(-0.14, Math.min(0.92, camPitch + (t.clientY - lastTY) * 0.0055));
      lastTX = t.clientX; lastTY = t.clientY;
    }
  }
}, { passive: false, signal: ac.signal });
const endOrbitTouch = (e) => {
  for (const t of e.changedTouches) if (t.identifier === orbitTouchId) orbitTouchId = null;
};
window.addEventListener('touchend', endOrbitTouch, sig);
window.addEventListener('touchcancel', endOrbitTouch, sig);

function getCameraTarget() {
  const pb = getPlayerBody();
  if (pb && !pb.state.dead) return pb;
  const allies = bodies.filter((b) => !b.state.dead && b.state.team === 'ally');
  if (allies.length > 0) return allies[spectateIdx % allies.length];
  return bodies.find((b) => !b.state.dead) || pb;
}

function computeIdealCamera(targetPos) {
  const horiz = Math.cos(camPitch) * camDist;
  const vert = Math.sin(camPitch) * camDist;
  const pivot = new THREE.Vector3(targetPos.x, targetPos.y + 2.2, targetPos.z);
  const ideal = new THREE.Vector3(pivot.x + Math.sin(camYaw) * horiz, pivot.y + vert, pivot.z + Math.cos(camYaw) * horiz);
  return { pos: arena.clipCameraSegment(pivot, ideal, 3.8), look: pivot };
}

function snapCamera() {
  const { pos, look } = computeIdealCamera(getCameraTarget().position);
  camera.position.copy(pos);
  camera.lookAt(look);
}

function updateCamera(dt) {
  manualCamHold = Math.max(0, manualCamHold - dt);
  if (keys.has('KeyQ')) { camYaw += 2.2 * dt; manualCamHold = 0.85; }
  if (keys.has('KeyE')) { camYaw -= 2.2 * dt; manualCamHold = 0.85; }
  const pb = getPlayerBody();
  if (game.phase === PHASES.BATTLE && lockOnEnabled && pb && !pb.state.dead && !mouseOrbit && orbitTouchId === null && manualCamHold <= 0) {
    const lt = getLockedTarget();
    if (lt) {
      const dx = pb.position.x - lt.position.x;
      const dz = pb.position.z - lt.position.z;
      if (dx * dx + dz * dz > 2.25) {
        const desiredYaw = Math.atan2(dx, dz);
        const diff = Math.atan2(Math.sin(desiredYaw - camYaw), Math.cos(desiredYaw - camYaw));
        camYaw += diff * (1 - Math.exp(-5.5 * dt));
      }
    }
  }
  const { pos, look } = computeIdealCamera(getCameraTarget().position);
  camera.position.lerp(pos, 1 - Math.exp(-12 * dt));
  camera.lookAt(look);

  shakeTime += dt;
  trauma = Math.max(0, trauma - 1.5 * dt);
  if (trauma > 0) {
    const sh = trauma * trauma;
    camera.position.x += 0.55 * sh * pseudoNoise(shakeTime * 32, 1);
    camera.position.y += 0.55 * sh * pseudoNoise(shakeTime * 32, 2);
    camera.rotation.z += 0.08 * sh * pseudoNoise(shakeTime * 32, 3);
  }
  if (fovPunch > 0.01) {
    fovPunch *= Math.exp(-dt / 0.2);
    camera.fov = baseFov + fovPunch;
    camera.updateProjectionMatrix();
  } else if (fovPunch !== 0) { fovPunch = 0; camera.fov = baseFov; camera.updateProjectionMatrix(); }
}

function updateKeyboardMove() {
  player.setSprint(false);
  if (ui.joystick.active) return;
  let ix = 0, iz = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) iz -= 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) iz += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
  if (ix === 0 && iz === 0) { player.setMoveInput(0, 0); return; }
  const f = new THREE.Vector3(-Math.sin(camYaw), 0, -Math.cos(camYaw));
  const r = new THREE.Vector3(Math.cos(camYaw), 0, -Math.sin(camYaw));
  player.setMoveInput(r.x * ix + f.x * (-iz), r.z * ix + f.z * (-iz));
}

function updateTargetReticle(dt) {
  const pb = getPlayerBody();
  if (game.phase !== PHASES.BATTLE || !pb || pb.state.dead) { targetReticle.visible = false; return; }
  const target = getLockedTarget();
  if (!target) { targetReticle.visible = false; return; }
  const dist = arena.distance(pb.position, target.position);
  const list = game.playerFaction === FACTIONS.VAMPIRE ? VAMPIRE_SKILLS : HAMON_SKILLS;
  const inRange = dist <= list[1].range;
  targetReticle.visible = true;
  targetReticle.position.set(target.position.x, target.position.y + 0.06, target.position.z);
  targetReticle.userData.setColor(dist <= list[0].range ? 0xf0d060 : inRange ? 0xff8844 : 0x6b7c96);
  targetReticle.rotation.y += dt * 1.8;
  const pulse = 1 + Math.sin(performance.now() * 0.008) * 0.06;
  targetReticle.scale.setScalar(pulse);
}

window.addEventListener('keydown', (e) => {
  sfx.unlock(); keys.add(e.code);
  if (e.code === 'Space') { e.preventDefault(); player.requestJump(); }
  else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyL') {
    const f = new THREE.Vector3(-Math.sin(camYaw), 0, -Math.cos(camYaw));
    if (!player.requestDodge(f)) player.bufferAction({ type: 'dodge', dir: f });
  }
  else if (e.code === 'Tab') {
    e.preventDefault();
    if (game.isSpectating) cycleSpectateTarget();
    else { switchLockTarget(); ui.updateHUD(); }
  }
  else if (e.code === 'KeyF') ui.triggerBasicAttack();
  else if (e.code === 'Digit1' || e.code === 'KeyJ') ui.triggerSkillIndex(0);
  else if (e.code === 'Digit2' || e.code === 'KeyK') ui.triggerSkillIndex(1);
  else if (e.code === 'KeyZ' || e.code === 'KeyX' || e.code === 'KeyC' || e.code === 'KeyV') {
    if (game.phase === PHASES.BATTLE) {
      const idx = ['KeyZ', 'KeyX', 'KeyC', 'KeyV'].indexOf(e.code);
      if (ui.triggerQuestionOption) ui.triggerQuestionOption(idx);
    }
  }
  else if (e.code === 'F3') { e.preventDefault(); ui.toggleDiag(); }
}, sig);
window.addEventListener('keyup', (e) => keys.delete(e.code), sig);
window.addEventListener('resize', applyPixelCap, sig);
if (window.visualViewport) window.visualViewport.addEventListener('resize', applyPixelCap, sig);

window.__pbaDiag = () => ({
  calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
  geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures,
  fps: Math.round(fpsAvg), playerPos: getPlayerBody().position.toArray().map((n) => +n.toFixed(2)),
  camYaw: +camYaw.toFixed(2), camPitch: +camPitch.toFixed(2)
});

function applyRemoteInput(msg) {
  if (!msg || !msg.id || game.phase !== PHASES.BATTLE) return;
  const b = bodies.find((x) => x.state.id === msg.id);
  if (!b || b.state.isPlayer) return;
  if (msg.k === 'move') {
    b.position.set(msg.x, msg.y, msg.z);
    if (b.mesh) b.mesh.rotation.y = msg.yaw;
    b.moving = !!msg.mv;
  } else if (msg.k === 'cast') {
    const list = b.state.faction === FACTIONS.VAMPIRE ? VAMPIRE_SKILLS : HAMON_SKILLS;
    const sk = msg.s === -1 ? { id: 'basic_combo', name: '輕擊', cost: 0, range: 3.8, dmg: 5, kb: 0.7, heavy: false, windup: 0.09, recovery: 0.16, lungeDist: 1.5, aoe: false, telegraph: 'none' } : list[msg.s];
    const t = bodies.find((x) => x.state.id === msg.tid) || null;
    if (sk) skills.cast(b, sk, bodies, t);
  } else if (msg.k === 'dodge') {
    b.requestDodge(msg.dx || 0, msg.dz || 0);
  } else if (msg.k === 'shield') {
    b.state.shieldTimer = 1.2;
    b.state.quota = Math.min(b.state.maxQuota, b.state.quota + 1);
    effects.shieldFlash(b.position);
  }
}

function applyRemoteEvent(msg) {
  if (!msg || game.phase !== PHASES.BATTLE) return;
  if (msg.k === 'hit') {
    const t = bodies.find((x) => x.state.id === msg.tid);
    if (t) { effects.hitBurst(t.position, !!msg.hv, msg.c || 0xffd760); ui.pulseLifeBar(t.state.id); }
  } else if (msg.k === 'end') {
    const pf = game.playerFaction;
    const w = msg.wf === 'draw' ? 'draw' : (msg.wf === pf ? 'ally' : 'enemy');
    game.endMatch(w);
  }
}

let netSyncTimer = 0;
function syncOnlineBattle(rawDt) {
  if (game.mode !== 'online' || !online.isInRoom() || game.phase !== PHASES.BATTLE) return;
  netSyncTimer += rawDt;
  if (online.isHost()) {
    if (netSyncTimer < 0.055) return;
    netSyncTimer = 0;
    online.broadcast('snap', {
      t: +game.matchTimer.toFixed(2),
      sc: [game.factionScores.hamon || 0, game.factionScores.vampire || 0],
      f: bodies.map((b) => [b.state.id, +b.position.x.toFixed(2), +b.position.y.toFixed(2), +b.position.z.toFixed(2), +(b.mesh ? b.mesh.rotation.y : 0).toFixed(2), Math.ceil(b.state.life), +b.state.quota.toFixed(1), b.state.dead ? 1 : 0, b.state.shieldTimer > 0 ? 1 : 0, b.moving ? 1 : 0, +(b.state.respawnTimer || 0).toFixed(1)])
    });
  } else {
    const snap = online.lastRemoteSnap;
    if (snap && Array.isArray(snap.f)) {
      game.matchTimer = Math.max(0, snap.t || game.matchTimer);
      if (Array.isArray(snap.sc)) {
        game.factionScores.hamon = snap.sc[0] || 0;
        game.factionScores.vampire = snap.sc[1] || 0;
        const myH = game.playerFaction === FACTIONS.HAMON;
        game.scores.ally = myH ? game.factionScores.hamon : game.factionScores.vampire;
        game.scores.enemy = myH ? game.factionScores.vampire : game.factionScores.hamon;
      }
      for (const row of snap.f) {
        const b = bodies.find((x) => x.state.id === row[0]);
        if (!b) continue;
        const wasDead = b.state.dead;
        const nowDead = !!row[7];
        if (wasDead && !nowDead) {
          b.respawnAt(row[1], row[3]);
          effects.shieldFlash(b.position);
          if (b.state.isPlayer) snapCamera();
        } else if (!b.state.isPlayer) {
          b.position.x += (row[1] - b.position.x) * Math.min(1, rawDt * 14);
          b.position.y += (row[2] - b.position.y) * Math.min(1, rawDt * 14);
          b.position.z += (row[3] - b.position.z) * Math.min(1, rawDt * 14);
          if (b.mesh) b.mesh.rotation.y = row[4];
          b.moving = !!row[9];
          b.updateMeshPosition();
        }
        b.state.life = row[5];
        if (!b.state.isPlayer) b.state.quota = row[6];
        b.state.dead = nowDead;
        b.state.respawnTimer = row[10] || 0;
        b.state.shieldTimer = row[8] ? 0.5 : 0;
      }
      game.isSpectating = getPlayerBody().state.dead;
      ui.updateHUD();
    }
    if (netSyncTimer >= 0.055) {
      netSyncTimer = 0;
      const pb = getPlayerBody();
      online.broadcast('inp', { k: 'move', id: pb.state.id, x: +pb.position.x.toFixed(2), y: +pb.position.y.toFixed(2), z: +pb.position.z.toFixed(2), yaw: +(pb.mesh ? pb.mesh.rotation.y : 0).toFixed(2), mv: pb.moving ? 1 : 0 });
    }
  }
}

const clock = new THREE.Clock();
let rafId = 0;
let destroyed = false;
snapCamera();
const origEndMatch = game.endMatch.bind(game);
game.endMatch = (winner) => {
  const wasBattle = game.phase === PHASES.BATTLE;
  origEndMatch(winner);
  if (wasBattle && game.mode === 'online' && online.isHost()) {
    const wf = game.winnerTeam === 'draw' ? 'draw' : (game.winnerTeam === 'ally' ? game.playerFaction : game.enemyFaction);
    online.broadcast('evt', { k: 'end', wf });
    online.finishMatch(wf);
  }
};

function animate() {
  if (destroyed) return;
  rafId = requestAnimationFrame(animate);
  const rawDt = Math.min(clock.getDelta(), 0.1);
  if (game.phase !== PHASES.BATTLE && game.phase !== PHASES.RESULT) return;
  if (rawDt > 0) fpsAvg = fpsAvg * 0.92 + (1 / rawDt) * 0.08;
  const dt = game.updateTimeScale(rawDt);
  if (ui.joystick.active) ui.refreshJoystickMove(); else updateKeyboardMove();
  const isClientOnline = game.mode === 'online' && online.isInRoom() && !online.isHost();
  if (!isClientOnline) {
    game.update(dt);
    skills.update(dt, bodies);
  }
  player.update(dt, rawDt);
  player.tickBuffer(rawDt);
  if (player.buffered && game.phase === PHASES.BATTLE) {
    const b = player.buffered;
    let ok = false;
    if (b.type === 'dodge') ok = player.requestDodge(b.dir);
    else if (b.type === 'attack') ok = ui.tryBufferedBasicAttack ? ui.tryBufferedBasicAttack() : false;
    else if (b.type === 'skill') ok = ui.tryBufferedSkill ? ui.tryBufferedSkill(b.idx) : false;
    if (ok) player.consumeBuffer();
  }
  if (isClientOnline) {
    for (const b of bodies) {
      if (b.state.isPlayer) continue;
      if (b.state.dead) b.deathAge += rawDt;
      if (b.mesh) animateFighter(b.mesh, rawDt, { moving: b.moving, quota: b.state.quota, shielded: b.state.shieldTimer > 0, dead: b.state.dead, deathAge: b.deathAge });
    }
  } else {
    aiManager.update(dt, rawDt);
  }
  if (game.phase === PHASES.BATTLE) arena.resolveFighterSeparation(bodies);
  syncOnlineBattle(rawDt);
  arena.update(dt);
  effects.update(dt);
  updateTargetReticle(rawDt);
  updateCamera(rawDt);
  ui.updateThreatIndicators(bodies);
  ui.updateNameplates(bodies, lockControl.getLockedTarget());
  ui.updateMinimap(bodies, arena, camYaw, lockControl.getLockedTarget());
  ui.updateDiag(window.__pbaDiag());
  renderer.render(scene, camera);
  frameCount += 1;
  if (frameCount > 60 && rawDt > 0) {
    if (rawDt > 0.024) { qualitySlow += rawDt; qualityFast = 0; }
    else if (rawDt < 0.0185) { qualityFast += rawDt; qualitySlow = Math.max(0, qualitySlow - rawDt * 0.5); }
    if (qualitySlow > 1.5 && qualityCap > MIN_PIXEL_CAP) {
      qualityCap = Math.max(MIN_PIXEL_CAP, qualityCap - 0.12);
      qualitySlow = 0;
      applyPixelCap();
    } else if (qualityFast > 4 && qualityCap < BASE_PIXEL_CAP) {
      qualityCap = Math.min(BASE_PIXEL_CAP, qualityCap + 0.06);
      qualityFast = 0;
      applyPixelCap();
    }
  }
}
animate();

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    cancelAnimationFrame(rafId);
    ac.abort();
    skills.clear();
    if (online.isInRoom()) online.leaveRoom();
    if (ui.destroy) ui.destroy();
    arena.dispose();
    scene.traverse((obj) => {
      if (obj.geometry && !obj.geometry.userData?._hamonCached) obj.geometry.dispose();
    });
    clearCharacterCaches();
    try { renderer.dispose(); } catch (err) {}
    if (dom.parentNode) dom.parentNode.removeChild(dom);
    if (window.__pbaDiag) delete window.__pbaDiag;
  }

  return {
    destroy,
    reset: () => game.reset(),
    setXpText: (txt) => ui.setXpText(txt),
    renderLobbyPreview: (snap) => { game.setPhase(PHASES.LOBBY); ui.renderLobby(snap); }
  };
}
