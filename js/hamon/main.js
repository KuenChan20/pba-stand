import * as THREE from 'three';
import { Game, PHASES, FACTIONS, HAMON_SKILLS, VAMPIRE_SKILLS } from './game.js';
import { Arena } from './arena.js';
import { FighterBody } from './fighters.js';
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

  const BASE_PIXEL_CAP = 1.5;
  const MIN_PIXEL_CAP = 1.25;
  let qualityCap = BASE_PIXEL_CAP;
  let qualitySlow = 0;
  let qualityFast = 0;
  let frameCount = 0;

  function applyPixelCap() {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, qualityCap));
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  applyPixelCap();
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const cfg = config || window.__HAMON_CONFIG__ || {};
  const isQuiet = () => (typeof cfg.isQuietMode === 'function' ? cfg.isQuietMode() : document.body.classList.contains('quiet-mode'));
  const skinFor = (f) => (cfg.skins && (cfg.skins[f.id] || cfg.skins[f.faction])) || null;
  const ac = new AbortController();
  const sig = { signal: ac.signal };
  const game = new Game({ questionProvider: cfg.questionProvider, onMatchComplete: cfg.onMatchComplete });
  const arena = new Arena(scene, renderer);
  const effects = new Effects(scene);
  let bodies = game.fighters.map((f) => new FighterBody(scene, game, arena, f, effects, skinFor(f)));
  const player = new Player(game, arena, bodies[0]);
  const skills = new Skills(game, arena, effects);
  const aiManager = new AIManager(game, arena, bodies, skills);
  let lockedTargetId = null;
  let lockOnEnabled = true;
  let manualCamHold = 0;

function getAliveEnemies() {
  return bodies.filter((b) => !b.state.dead && b.state.team === 'enemy');
}

function getLockedTarget() {
  const enemies = getAliveEnemies();
  if (enemies.length === 0) { lockedTargetId = null; return null; }
  const current = enemies.find((e) => e.state.id === lockedTargetId);
  if (current) return current;
  const { target } = skills.getNearestEnemy(bodies[0], bodies);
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

const lockControl = { getLockedTarget, switchLockTarget, isLocked: () => lockOnEnabled };
const ui = new UI(game, player, bodies, skills, camera, lockControl, {
  root: host,
  onExit: cfg.onExit,
  onChangeTopics: cfg.onChangeTopics,
  isQuietMode: isQuiet
});
ui.showScreen(PHASES.FACTION_SELECT);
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
  skills.clear();
  bodies.forEach((b) => { if (b.mesh) scene.remove(b.mesh); });
  bodies = game.fighters.map((f) => new FighterBody(scene, game, arena, f, effects, skinFor(f)));
  player.body = bodies[0];
  aiManager.bodies = bodies;
  ui.bodies = bodies;
  lockedTargetId = null;
  manualCamHold = 0;
  camYaw = 0;
  camPitch = 0.28;
  snapCamera();
}

const origSelect = game.selectFaction.bind(game);
game.selectFaction = (f) => { sfx.unlock(); origSelect(f); rebuildBodies(); if (game.onPhaseChange) game.onPhaseChange(game.phase); };
const origReset = game.reset.bind(game);
game.reset = () => { origReset(); ui.setXpText(''); rebuildBodies(); if (game.onPhaseChange) game.onPhaseChange(game.phase); };
const origHitstop = game.triggerHitstop.bind(game);
game.triggerHitstop = (ms, scale) => { if (!isQuiet()) origHitstop(ms, scale); };

game.onHitImpact = (targetId, heavy, skillId, info = null) => {
  if (targetId) {
    if (!isQuiet()) {
      trauma = Math.min(1, trauma + (heavy ? 0.65 : 0.35));
      fovPunch = Math.min(10, fovPunch + (heavy ? 7 : 3.5));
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
game.onDodgePopup = (pos) => ui.spawnFloatText(pos, 'DODGE!', 'dodge', 2.5);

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
  sfx.unlock();
  for (const t of e.changedTouches) {
    if (orbitTouchId === null && t.clientX > window.innerWidth * 0.42) {
      orbitTouchId = t.identifier; lastTX = t.clientX; lastTY = t.clientY;
    }
  }
}, { passive: true, signal: ac.signal });
window.addEventListener('touchmove', (e) => {
  if (orbitTouchId === null) return;
  for (const t of e.changedTouches) {
    if (t.identifier === orbitTouchId) {
      manualCamHold = 0.85;
      camYaw -= (t.clientX - lastTX) * 0.007;
      camPitch = Math.max(-0.14, Math.min(0.92, camPitch + (t.clientY - lastTY) * 0.0055));
      lastTX = t.clientX; lastTY = t.clientY;
    }
  }
}, { passive: true, signal: ac.signal });
window.addEventListener('touchend', (e) => {
  for (const t of e.changedTouches) if (t.identifier === orbitTouchId) orbitTouchId = null;
}, sig);

function getCameraTarget() {
  if (!bodies[0].state.dead) return bodies[0];
  if (!bodies[1].state.dead) return bodies[1];
  return bodies.find((b) => !b.state.dead) || bodies[0];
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
  if (game.phase === PHASES.BATTLE && lockOnEnabled && !bodies[0].state.dead && !mouseOrbit && orbitTouchId === null && manualCamHold <= 0) {
    const lt = getLockedTarget();
    if (lt) {
      const dx = bodies[0].position.x - lt.position.x;
      const dz = bodies[0].position.z - lt.position.z;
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
  if (game.phase !== PHASES.BATTLE || bodies[0].state.dead) { targetReticle.visible = false; return; }
  const target = getLockedTarget();
  if (!target) { targetReticle.visible = false; return; }
  const dist = arena.distance(bodies[0].position, target.position);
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
    player.requestDodge(f);
  }
  else if (e.code === 'Tab') { e.preventDefault(); switchLockTarget(); ui.updateHUD(); }
  else if (e.code === 'KeyF') ui.triggerBasicAttack();
  else if (e.code === 'Digit1' || e.code === 'KeyJ') ui.triggerSkillIndex(0);
  else if (e.code === 'Digit2' || e.code === 'KeyK') ui.triggerSkillIndex(1);
  else if (e.code === 'F3') { e.preventDefault(); ui.toggleDiag(); }
}, sig);
window.addEventListener('keyup', (e) => keys.delete(e.code), sig);
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  applyPixelCap();
}, sig);

window.__pbaDiag = () => ({
  calls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
  geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures,
  fps: Math.round(fpsAvg), playerPos: bodies[0].position.toArray().map((n) => +n.toFixed(2)),
  camYaw: +camYaw.toFixed(2), camPitch: +camPitch.toFixed(2)
});

const clock = new THREE.Clock();
let rafId = 0;
let destroyed = false;
snapCamera();
function animate() {
  if (destroyed) return;
  rafId = requestAnimationFrame(animate);
  const rawDt = Math.min(clock.getDelta(), 0.1);
  if (rawDt > 0) fpsAvg = fpsAvg * 0.92 + (1 / rawDt) * 0.08;
  const dt = game.updateTimeScale(rawDt);

  if (ui.joystick.active) ui.refreshJoystickMove(); else updateKeyboardMove();
  game.update(dt);
  skills.update(dt, bodies);
  player.update(dt, rawDt);
  aiManager.update(dt, rawDt);
  if (game.phase === PHASES.BATTLE) arena.resolveFighterSeparation(bodies);
  arena.update(dt);
  effects.update(dt);
  updateTargetReticle(rawDt);
  updateCamera(rawDt);
  ui.updateThreatIndicators(bodies);
  ui.updateDiag(window.__pbaDiag());
  renderer.render(scene, camera);
  frameCount += 1;
  if (frameCount > 150 && rawDt > 0) {
    if (rawDt > 0.024) { qualitySlow += rawDt; qualityFast = 0; }
    else if (rawDt < 0.0185) { qualityFast += rawDt; qualitySlow = Math.max(0, qualitySlow - rawDt * 0.5); }
    if (qualitySlow > 2 && qualityCap > MIN_PIXEL_CAP) {
      qualityCap = Math.max(MIN_PIXEL_CAP, qualityCap - 0.1);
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
    if (ui.destroy) ui.destroy();
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
    });
    try { renderer.dispose(); } catch (err) {}
    if (dom.parentNode) dom.parentNode.removeChild(dom);
    if (window.__pbaDiag) delete window.__pbaDiag;
  }

  return {
    destroy,
    reset: () => game.reset(),
    setXpText: (txt) => ui.setXpText(txt)
  };
}
