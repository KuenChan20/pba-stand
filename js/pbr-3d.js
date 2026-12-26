// Ball Run 3D view (solo + online). The road is a picture of game kilometres.
// Nothing in this file ends the race: distance and clocks stay in app.js / pbr-online.js.
// Camera follows the road heading with camera.up fixed at (0, 1, 0). No Dutch tilt.

import * as THREE from "three";
import { cameraRig, poseOf, slopeAt } from "./race3d/frame.js?v=29";
import { TOTAL_LENGTH, stageTable, playHalfAt } from "./race3d/course.js?v=34";
import { createHorse, createGhostHorse } from "./race3d/horse.js?v=42";
import { createDust, createDebris, DUST_MAX } from "./race3d/particles.js?v=32";
import { buildWorld } from "./race3d/track.js?v=38";
import {
  consumeJump,
  createProgress,
  createRider,
  JUMP_METERS,
  kmToS,
  sampleProgress,
  pushProgress,
  stepGait,
  stepLane,
  stepSteer,
} from "./race3d/drive.js?v=35";

let canvas = document.getElementById("race-view");
let stage = document.getElementById("race-stage3d");
/* v7.3.0: one canvas, reparented into whichever screen is racing. The
   WebGLRenderer keeps the same canvas node, so no context rebuild is needed. */
const DEFAULT_HOST = {
  screenId: "screen-race",
  canvasId: "race-view",
  stageId: "race-stage3d",
  failId: "race-webgl-fail",
  stickId: "race-stick",
  knobId: "race-stick-knob",
  burstRowId: "race-burst-pips",
  speedId: "race-speed-num",
  sandWarnId: "race-sand-warn",
  /* v7.17.0: field can be 19–20, but rendering all of them on a short road
     is too expensive. Show the nearest six only. */
  maxOpponents: 6,
};
let host = Object.assign({}, DEFAULT_HOST);
/* 19 distinct lateral slots so a full solo/online field never stacks two
   opponents on the same offset when index wraps. Player stays near x=0. */
const LANES = (() => {
  const out = [];
  for (let i = 0; i < 19; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const rank = Math.floor(i / 2) + 1;
    out.push(side * rank * 2.85);
  }
  return out;
})();

const keys = { left: false, right: false };
const pad = { steer: 0 };
const keyCodes = new Set();
let latest = null;
let built = false;
let failed = false;
let running = false;
let last = 0;
let frames = 0;
let snapCam = true;
let camReady = false;
let fov = 56;
let fovKick = 0;
let shake = 0;
/* v7.17.0: per-horse in-place jitter while stand-hit / slowed (ms on performance clock). */
const hitShakeUntil = Object.create(null);
let flourish = 0;
let dash = 0;
let burstSpeed = 0;
let shownSpeed = 0;
let cruiseRate = 0;   // learned auto-run rate; a burst is ~1.8x this
let realBurst = false;
let playerProg = createProgress();
let player = createRider();
let opponents = [];
/* v7.16.0: rider look chosen in the Ball Run hub (local v1). */
function riderLook(){
  let n = 0;
  try { n = parseInt(localStorage.getItem('pba_race_look') || '0', 10); } catch (e) { n = 0; }
  return (Number.isFinite(n) && n >= 0 && n < 11) ? n : 0;
}
function hasRiderLook(){
  try { return localStorage.getItem('pba_race_look') !== null; } catch (e) { return false; }
}

let renderer = null;
let scene = null;
let camera = null;
let dust = null;
let contactShadows = [];
let speedFx = null;
let speedFxCtx = null;
let speedFxLevel = 0;
let debris = null;
let horses = [];
let ghostHorse = null;
let ghostProg = createProgress();
let ghostRider = createRider();
let ghostActive = false;
let windX = 0;
let windZ = 1;
let propHitPending = false;
let nearMissPending = false;
let boostPending = false;
let boostPendingIndex = -1;
let arcPending = false;
let arcPendingGroup = -1;
let standFx = null;
let standFxAt = 0;
let standTrail = null;
let standTrailAt = 0;
let standBeam = null;
let standBeamAt = 0;
let standBeamLen = 0;
let standArrow = null;
let standArrowAt = 0;
let pickupFxAt = 0;
let trailAt = 0;
/* v7.21.0: light WebAudio hoof click, synced to the gait, no new mp3.
   Round 1: share main app AudioContext when available to avoid iPad mute bugs. */
let hoofAudio = null;
let hoofAt = 0;
let noiseBuf = null;
function raceAudioCtx() {
  if (typeof document !== "undefined" && document.body && document.body.classList.contains("quiet-mode")) return null;
  if (typeof window !== "undefined" && typeof window.PBA_GET_AUDIO_CTX === "function") {
    try {
      const shared = window.PBA_GET_AUDIO_CTX();
      if (shared) return shared;
    } catch (e) {}
  }
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!hoofAudio) hoofAudio = new Ctx();
  if (hoofAudio.state === "suspended") hoofAudio.resume();
  return hoofAudio;
}
function getNoiseBuffer(a) {
  if (noiseBuf && noiseBuf.sampleRate === a.sampleRate) return noiseBuf;
  const len = Math.floor(a.sampleRate * 0.22);
  noiseBuf = a.createBuffer(1, len, a.sampleRate);
  const data = noiseBuf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return noiseBuf;
}
function playHoof() {
  const now = performance.now();
  if (now - hoofAt < 110) return;
  hoofAt = now;
  try {
    const a = raceAudioCtx();
    if (!a) return;
    const t = a.currentTime;
    const osc = a.createOscillator(), g = a.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(180 + Math.random() * 40, t);
    osc.frequency.exponentialRampToValueAtTime(90, t + 0.07);
    g.gain.setValueAtTime(0.035, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    osc.connect(g).connect(a.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  } catch (e) {}
}
function playImpactSfx(kind) {
  try {
    const a = raceAudioCtx();
    if (!a) return;
    const t = a.currentTime;
    const osc = a.createOscillator(), g = a.createGain();
    const isStand = kind === "stand";
    const isCrate = kind === "crate";
    osc.type = isStand ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(isStand ? 360 : isCrate ? 170 : 135, t);
    osc.frequency.exponentialRampToValueAtTime(isStand ? 105 : 48, t + (isStand ? 0.17 : 0.15));
    g.gain.setValueAtTime(isStand ? 0.09 : 0.13, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (isStand ? 0.19 : 0.17));
    osc.connect(g).connect(a.destination);
    osc.start(t);
    osc.stop(t + 0.2);
    const src = a.createBufferSource();
    src.buffer = getNoiseBuffer(a);
    const flt = a.createBiquadFilter();
    flt.type = isStand ? "highpass" : "bandpass";
    flt.frequency.setValueAtTime(isStand ? 2100 : isCrate ? 1350 : 680, t);
    flt.Q.setValueAtTime(1.2, t);
    const ng = a.createGain();
    ng.gain.setValueAtTime(isStand ? 0.075 : isCrate ? 0.095 : 0.065, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + (isStand ? 0.13 : 0.11));
    src.connect(flt).connect(ng).connect(a.destination);
    src.start(t);
    src.stop(t + 0.14);
  } catch (e) {}
}
function playBumpSfx() {
  try {
    const a = raceAudioCtx();
    if (!a) return;
    const t = a.currentTime;
    const osc = a.createOscillator(), g = a.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(58, t + 0.09);
    g.gain.setValueAtTime(0.075, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    osc.connect(g).connect(a.destination);
    osc.start(t);
    osc.stop(t + 0.11);
  } catch (e) {}
}
function playPickupSfx() {
  try {
    const a = raceAudioCtx();
    if (!a) return;
    const t = a.currentTime;
    const notes = [587.3, 880];
    for (let i = 0; i < notes.length; i++) {
      const osc = a.createOscillator(), g = a.createGain();
      osc.type = "sine";
      const s = t + i * 0.06;
      osc.frequency.setValueAtTime(notes[i], s);
      g.gain.setValueAtTime(0.065, s);
      g.gain.exponentialRampToValueAtTime(0.0001, s + 0.16);
      osc.connect(g).connect(a.destination);
      osc.start(s);
      osc.stop(s + 0.17);
    }
  } catch (e) {}
}
let bumpUntil = 0;
let bumpAt = 0;
let bumpPending = false;
let tumbleFx = null;
let tumbleMesh = null;
let propStumbleUntil = 0;
let recoilUntil = 0;
let hitFlashUntil = 0;
let hitFlashColor = 0xffb866;
let hitVignetteUntil = 0;
let hitstopUntil = 0;
let goldenIgniteAt = 0;
let wasGoldenBoost = false;
let lightPool = [];
let lockReticle = null;
let telegraphRings = [];
let windStreaks = null;
let windStreakStates = [];
let vfxLayer = null;
let lastSkyKey = "";
let stickAbort = null;
const streakDummy = new THREE.Object3D();
/* Tracks burst camera so FOV kick fires once at start, then eases out. */
let wasBurstCam = false;
let introStart = 0;
const INTRO_MS = 1400;
let ringCooldown = 0;
let world = null;
let hemi = null;
let sunLight = null;
let rim = null;
let fill = null;
let sky = null;
let skyCanvas = null;
let skyTex = null;
let sunGlow = null;
const stages = stageTable();
/* v7.21.0: three distinct chapters — cool dawn, harsh noon, amber afternoon.
   The old three palettes were nearly identical cream, so the stages read as
   one long flat desert. Values are tuned in this one table. */
const SKY = [
  {
    top: new THREE.Color(0x2e78be),
    horizon: new THREE.Color(0xffc87a),
    bottom: new THREE.Color(0xe89b56),
    fog: new THREE.Color(0xf0cfa0),
    sun: new THREE.Color(0xfff0c4),
    hemi: new THREE.Color(0xfff0d4),
    ground: new THREE.Color(0xb07c50),
    near: 280,
    far: 1020,
    elev: 0.32,
    lightElev: 0.35,
  },
  {
    top: new THREE.Color(0x2674c8),
    horizon: new THREE.Color(0xffe4a8),
    bottom: new THREE.Color(0xe8b270),
    fog: new THREE.Color(0xf2d9ab),
    sun: new THREE.Color(0xfffbe6),
    hemi: new THREE.Color(0xfff5db),
    ground: new THREE.Color(0xb68658),
    near: 300,
    far: 1080,
    elev: 0.64,
    lightElev: 0.68,
  },
  {
    top: new THREE.Color(0x4b4c96),
    horizon: new THREE.Color(0xff964a),
    bottom: new THREE.Color(0xd96b44),
    fog: new THREE.Color(0xe8a878),
    sun: new THREE.Color(0xffcf82),
    hemi: new THREE.Color(0xffd8b8),
    ground: new THREE.Color(0x9a6242),
    near: 260,
    far: 920,
    elev: 0.26,
    lightElev: 0.28,
  },
];

const curTop = new THREE.Color();
const curHor = new THREE.Color();
const curBot = new THREE.Color();
const curFog = new THREE.Color();
const curSun = new THREE.Color();
const curHemi = new THREE.Color();
const curGround = new THREE.Color();
const visualDir = new THREE.Vector3();
const lightDir = new THREE.Vector3();
const camPos = new THREE.Vector3();
const look = new THREE.Vector3();
const desiredPos = new THREE.Vector3();
const desiredLook = new THREE.Vector3();
const camRight = new THREE.Vector3();
const camUp = new THREE.Vector3();
const projVec = new THREE.Vector3();
const flagDummy = new THREE.Object3D();
const tmpDummy = new THREE.Object3D();
const tmpFrom = new THREE.Vector3();
const tmpTo = new THREE.Vector3();
const tmpDir = new THREE.Vector3();
const tmpUnit = new THREE.Vector3();
const UP_VEC = new THREE.Vector3(0, 1, 0);
const frameRiders = [];
const framePlayer = { x: 0.5, y: 0.5, dist: 0, visible: true };
let reducedMotion = false;
if (typeof window !== "undefined" && window.matchMedia) {
  const rmMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  reducedMotion = !!rmMq.matches;
  const onRmChange = (e) => { reducedMotion = !!e.matches; };
  if (rmMq.addEventListener) rmMq.addEventListener("change", onRmChange);
  else if (rmMq.addListener) rmMq.addListener(onRmChange);
}
let cachedSpeedEl = null;
let cachedSpeedId = "";
let cachedSandEl = null;
let cachedSandId = "";
let lastSpeedStr = "";
let lastOnSand = null;
let lastHitVignette = null;
let lastBurstCls = null;
let lastGoldenCls = null;
let lastPickupCls = null;
let quizShieldActive = false;
let quizShieldUntil = 0;
function isQuizShielded(now) {
  return quizShieldActive || (now < quizShieldUntil);
}
function setQuizShield(active) {
  const on = !!active;
  if (quizShieldActive && !on) {
    quizShieldUntil = performance.now() + 800;
  }
  quizShieldActive = on;
  if (stage) stage.classList.toggle("quiz-shielded", on);
}

function showFail(text) {
  failed = true;
  running = false;
  const node = document.getElementById(host.failId);
  if (!node) return;
  node.hidden = false;
  const detail = node.querySelector("p");
  if (detail && text) detail.textContent = text;
}

function hideFail() {
  const node = document.getElementById(host.failId);
  if (node) node.hidden = true;
}

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function mixColor(out, a, b, c, t1, t2) {
  return out.copy(a).lerp(b, t1).lerp(c, t2);
}

function mixNum(a, b, c, t1, t2) {
  return (a + (b - a) * t1) * (1 - t2) + c * t2;
}

function paintSky(top, horizon, bottom) {
  const key = top.getHexString() + horizon.getHexString() + bottom.getHexString();
  if (key === lastSkyKey) return;
  lastSkyKey = key;
  const draw = skyCanvas.getContext("2d");
  const gradient = draw.createLinearGradient(0, 0, 0, skyCanvas.height);
  gradient.addColorStop(0, `#${top.getHexString()}`);
  gradient.addColorStop(0.33, `#${top.getHexString()}`);
  gradient.addColorStop(0.47, `#${horizon.getHexString()}`);
  gradient.addColorStop(0.56, `#${horizon.getHexString()}`);
  gradient.addColorStop(1, `#${bottom.getHexString()}`);
  draw.fillStyle = gradient;
  draw.fillRect(0, 0, skyCanvas.width, skyCanvas.height);
  skyTex.needsUpdate = true;
}

function glowTexture() {
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = 128;
  glowCanvas.height = 128;
  const draw = glowCanvas.getContext("2d");
  const gradient = draw.createRadialGradient(64, 64, 6, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255, 244, 214, 0.95)");
  gradient.addColorStop(0.28, "rgba(255, 186, 96, 0.55)");
  gradient.addColorStop(1, "rgba(255, 120, 48, 0)");
  draw.fillStyle = gradient;
  draw.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(glowCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function isQuietMode() {
  return typeof document !== "undefined" && document.body && document.body.classList.contains("quiet-mode");
}

function triggerHitstop(now, ms) {
  if (isQuietMode()) return;
  hitstopUntil = Math.max(hitstopUntil, now + ms);
}

function flashLight(x, y, z, color, intensity, duration) {
  if (!lightPool.length || isQuietMode()) return;
  let slot = lightPool[0];
  for (let i = 1; i < lightPool.length; i++) {
    if (lightPool[i].life < slot.life) slot = lightPool[i];
  }
  slot.light.position.set(x, y, z);
  slot.light.color.setHex(color);
  slot.light.intensity = intensity;
  slot.peak = intensity;
  slot.max = Math.max(0.08, duration);
  slot.life = slot.max;
}

function updateLightPool(dt) {
  for (let i = 0; i < lightPool.length; i++) {
    const slot = lightPool[i];
    if (slot.life <= 0) continue;
    slot.life = Math.max(0, slot.life - dt);
    slot.light.intensity = slot.peak * (slot.life / slot.max);
  }
}

function ensureVfxLayer() {
  if (!stage) return null;
  if (vfxLayer && vfxLayer.parentElement === stage) return vfxLayer;
  let el = stage.querySelector(".race-vfx-layer");
  if (!el) {
    el = document.createElement("div");
    el.className = "race-vfx-layer";
    el.setAttribute("aria-hidden", "true");
    stage.appendChild(el);
  }
  vfxLayer = el;
  return el;
}

function spawnWorldSfx(x, y, z, text, kind) {
  if (isQuietMode()) return;
  if (reducedMotion) return;
  if (!built || !camera) return;
  const layer = ensureVfxLayer();
  if (!layer) return;
  projVec.set(x, y, z).project(camera);
  if (projVec.z < -1 || projVec.z > 1) return;
  const sx = (projVec.x + 1) * 50;
  const sy = (1 - projVec.y) * 50;
  if (sx < 4 || sx > 96 || sy < 6 || sy > 90) return;
  const span = document.createElement("span");
  span.className = "race-world-sfx sfx-" + (kind || "gold");
  span.textContent = text;
  span.style.left = sx.toFixed(1) + "%";
  span.style.top = sy.toFixed(1) + "%";
  layer.appendChild(span);
  setTimeout(() => { if (span.parentNode) span.parentNode.removeChild(span); }, 760);
}

function buildVfxPools() {
  lastSkyKey = "";
  lightPool = [];
  for (let i = 0; i < 2; i++) {
    const light = new THREE.PointLight(0xffffff, 0, 16, 2);
    scene.add(light);
    lightPool.push({ light, life: 0, max: 0.25, peak: 0 });
  }
  lockReticle = new THREE.Group();
  const ringMatOuter = new THREE.MeshBasicMaterial({
    color: 0xc97bff, transparent: true, opacity: 0.85, depthWrite: false,
    side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
  });
  const ringMatInner = new THREE.MeshBasicMaterial({
    color: 0xffd966, transparent: true, opacity: 0.9, depthWrite: false,
    side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
  });
  const outer = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.45, 28), ringMatOuter);
  const inner = new THREE.Mesh(new THREE.RingGeometry(0.92, 1.05, 24), ringMatInner);
  outer.rotation.x = -Math.PI / 2;
  inner.rotation.x = -Math.PI / 2;
  lockReticle.add(outer, inner);
  lockReticle.visible = false;
  scene.add(lockReticle);

  telegraphRings = [];
  for (let i = 0; i < 4; i++) {
    const isObs = i < 2;
    const mat = new THREE.MeshBasicMaterial({
      color: isObs ? 0xff5e3a : 0xffe066, transparent: true, opacity: 0,
      depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
    });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.15, 24), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.visible = false;
    scene.add(mesh);
    telegraphRings.push({ mesh, isObs });
  }

  const streakGeo = new THREE.PlaneGeometry(0.055, 2.4);
  const streakMat = new THREE.MeshBasicMaterial({
    color: 0xfff3d1, transparent: true, opacity: 0.45, depthWrite: false,
    side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, toneMapped: false,
  });
  windStreaks = new THREE.InstancedMesh(streakGeo, streakMat, 18);
  windStreaks.frustumCulled = false;
  windStreaks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  windStreakStates = [];
  for (let i = 0; i < 18; i++) {
    windStreakStates.push({
      lane: (i % 2 === 0 ? -1 : 1) * (1.8 + (i % 5) * 0.8),
      y: 0.9 + (i % 4) * 0.75,
      offset: (i / 18) * 14,
      speed: 24 + (i % 3) * 8,
    });
  }
  windStreaks.visible = false;
  scene.add(windStreaks);
}

function updateLockReticle(now) {
  if (!lockReticle) return;
  if (!latest || latest.over || !Array.isArray(latest.racers)) {
    lockReticle.visible = false;
    return;
  }
  const myDist = Number(latest.dist) || 0;
  let aheadSlot = -1;
  let aheadGap = 25.001;
  let behindSlot = -1;
  let behindGap = 25.001;
  const maxOpp = Math.min(opponents.length, latest.racers.length);
  for (let i = 0; i < maxOpp; i++) {
    const horse = horses[i + 1];
    if (!horse || !horse.group.visible) continue;
    const entry = latest.racers[i];
    const rDist = typeof entry === "number" ? entry : (entry && entry.dist);
    if (!Number.isFinite(rDist)) continue;
    if (rDist > myDist) {
      const gap = rDist - myDist;
      if (gap < aheadGap) { aheadGap = gap; aheadSlot = i + 1; }
    } else {
      const gap = myDist - rDist;
      if (gap < behindGap) { behindGap = gap; behindSlot = i + 1; }
    }
  }
  const bestSlot = aheadSlot >= 0 ? aheadSlot : behindSlot;
  if (bestSlot < 0 || !horses[bestSlot]) {
    lockReticle.visible = false;
    return;
  }
  const pos = horses[bestSlot].group.position;
  lockReticle.position.set(pos.x, pos.y + 0.09, pos.z);
  lockReticle.scale.setScalar(1 + Math.sin(now * 0.008) * 0.08);
  lockReticle.children[0].rotation.z = now * 0.0024;
  lockReticle.children[1].rotation.z = -now * 0.0036;
  lockReticle.visible = true;
}

function updateTelegraphs(now, playerS) {
  if (!telegraphRings.length || isQuietMode()) {
    for (let i = 0; i < telegraphRings.length; i++) telegraphRings[i].mesh.visible = false;
    return;
  }
  const obs = [];
  const kitP = world && world.propKit;
  if (kitP) {
    for (const p of kitP.props) {
      if (p.hit) continue;
      const ds = p.s - playerS;
      if (ds > 6 && ds < 42) obs.push({ s: p.s, lat: p.lat, ds });
    }
    obs.sort((a, b) => a.ds - b.ds);
  }
  const pads = [];
  const kitB = world && world.boostKit;
  if (kitB) {
    for (const b of kitB.boosts) {
      if (b.hit) continue;
      const ds = b.s - playerS;
      if (ds > 6 && ds < 55) pads.push({ s: b.s, lat: b.lat, ds });
    }
    pads.sort((a, b) => a.ds - b.ds);
  }
  for (let i = 0; i < 4; i++) {
    const slot = telegraphRings[i];
    const list = slot.isObs ? obs : pads;
    const item = list[slot.isObs ? i : i - 2];
    if (!item) { slot.mesh.visible = false; continue; }
    const pose = poseOf(item.s, item.lat, 0);
    const maxD = slot.isObs ? 42 : 55;
    const prox = 1 - Math.min(1, item.ds / maxD);
    slot.mesh.position.set(pose.x, pose.y + 0.09, pose.z);
    slot.mesh.scale.setScalar(0.9 + Math.sin(now * 0.01 + item.s) * 0.12 + prox * 0.2);
    slot.mesh.material.opacity = 0.25 + prox * 0.55;
    slot.mesh.visible = true;
  }
}

function updateWindStreaks(dt, active, pose) {
  if (!windStreaks || !pose) return;
  if (!active || isQuietMode()) { windStreaks.visible = false; return; }
  windStreaks.visible = true;
  for (let i = 0; i < windStreakStates.length; i++) {
    const st = windStreakStates[i];
    st.offset = (st.offset + st.speed * dt) % 14;
    const ahead = 10 - st.offset;
    streakDummy.position.set(
      pose.x + pose.forward.x * ahead + pose.right.x * st.lane,
      pose.y + st.y,
      pose.z + pose.forward.z * ahead + pose.right.z * st.lane,
    );
    streakDummy.rotation.order = "YXZ";
    streakDummy.rotation.set(Math.PI / 2, pose.rotY, 0);
    streakDummy.scale.setScalar(1);
    streakDummy.updateMatrix();
    windStreaks.setMatrixAt(i, streakDummy.matrix);
  }
  windStreaks.instanceMatrix.needsUpdate = true;
}

const BASE_PIXEL_CAP = 1.5;
const MIN_PIXEL_CAP = 1.25;
let qualityCap = BASE_PIXEL_CAP;
let qualitySlow = 0;
let qualityFast = 0;
/* Tracks the WebGL context antialias flag. MSAA stays on for both phone
   and iPad without mid-race context destruction. */
let qualityAntialias = true;

function basePixelCap() {
  return BASE_PIXEL_CAP;
}

function pixelCap() {
  return Math.min(basePixelCap(), qualityCap);
}

/* qualityCap 1.5 → full DUST_MAX (520); floor 1.25 → 360 live quads. */
function particleBudgetForCap(cap) {
  const t = Math.max(0, Math.min(1, (cap - MIN_PIXEL_CAP) / (BASE_PIXEL_CAP - MIN_PIXEL_CAP)));
  return Math.round(360 + t * (DUST_MAX - 360));
}

function wantAntialiasForCap() {
  return true;
}

function resize() {
  if (!renderer || !camera || !stage) return;
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  if (width < 2 || height < 2) return;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelCap()));
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(1, height);
  camera.updateProjectionMatrix();
}

function configureRenderer(r) {
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFSoftShadowMap;
}

function replaceCanvasNode() {
  if (renderer) {
    try { renderer.dispose(); } catch (err) { /* already gone */ }
    renderer = null;
  }
  built = false;
  failed = false;
  if (canvas && canvas.parentNode && typeof document !== "undefined") {
    const fresh = document.createElement("canvas");
    fresh.id = host.canvasId || canvas.id || "race-view";
    fresh.setAttribute("aria-label", canvas.getAttribute("aria-label") || "鋼鐵球競速 3D 賽道");
    canvas.parentNode.replaceChild(fresh, canvas);
    canvas = fresh;
  }
}

function applyQualityExtras() {
  if (dust && dust.setBudget) dust.setBudget(particleBudgetForCap(qualityCap));
}

function gradientEnvTexture(renderer) {
  /* v7.0: a tiny procedural sky baked into a PMREM cube so PBR materials get
     real image-based lighting without shipping an HDR file. */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const geo = new THREE.SphereGeometry(60, 32, 20);
  const pos = geo.getAttribute("position");
  const colors = new Float32Array(pos.count * 3);
  const top = new THREE.Color(0x2e3652);
  const mid = new THREE.Color(0xf0b56a);
  const bot = new THREE.Color(0x6a4a32);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 60;
    if (y > 0) c.copy(mid).lerp(top, Math.min(1, y * 1.25));
    else c.copy(mid).lerp(bot, Math.min(1, -y * 1.35));
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const skyMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true });
  envScene.add(new THREE.Mesh(geo, skyMat));
  const sunMat = new THREE.MeshBasicMaterial({ color: 0xfff0c0 });
  const sunGeo = new THREE.SphereGeometry(5, 16, 10);
  const sun = new THREE.Mesh(sunGeo, sunMat);
  sun.position.set(-18, 14, -34);
  envScene.add(sun);
  const rt = pmrem.fromScene(envScene, 0.03);
  scene.environment = rt.texture;
  scene.environmentIntensity = 0.85;
  geo.dispose();
  skyMat.dispose();
  sunGeo.dispose();
  sunMat.dispose();
  pmrem.dispose();
}

function build() {
  qualityAntialias = wantAntialiasForCap();
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: qualityAntialias,
      powerPreference: "high-performance",
    });
    if (!renderer.getContext()) throw new Error("WebGL");
  } catch (err) {
    qualityAntialias = false;
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
    });
  }
  if (!renderer.getContext()) throw new Error("WebGL");
  configureRenderer(renderer);

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe4d0a4);
  scene.fog = new THREE.Fog(0xe4d0a4, 280, 940);

  camera = new THREE.PerspectiveCamera(56, 1, 0.12, 900);
  camera.up.set(0, 1, 0);
  scene.add(camera);

  hemi = new THREE.HemisphereLight(0xffe6c4, 0x5c4630, 0.72);
  scene.add(hemi);

  sunLight = new THREE.DirectionalLight(0xfff0d0, 2.65);
  sunLight.castShadow = true;
  const coarsePointer = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  /* v7.25.1: 1024 shadows on all devices — 2048 + dense props stuttered with AI pack. */
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.045;
  sunLight.shadow.radius = 1.5;
  const sunCam = sunLight.shadow.camera;
  sunCam.left = -36;
  sunCam.right = 36;
  sunCam.top = 36;
  sunCam.bottom = -36;
  sunCam.near = 1;
  sunCam.far = 90;
  sunCam.updateProjectionMatrix();
  scene.add(sunLight);
  scene.add(sunLight.target);

  rim = new THREE.DirectionalLight(0xffb14a, 2.6);
  scene.add(rim);
  scene.add(rim.target);

  fill = new THREE.DirectionalLight(0xe7c8a4, 0.16);
  scene.add(fill);
  scene.add(fill.target);

  skyCanvas = document.createElement("canvas");
  skyCanvas.width = 8;
  skyCanvas.height = 512;
  skyTex = new THREE.CanvasTexture(skyCanvas);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  sky = new THREE.Mesh(
    new THREE.SphereGeometry(640, 28, 16),
    new THREE.MeshBasicMaterial({
      map: skyTex,
      side: THREE.BackSide,
      fog: false,
      depthWrite: true,
      toneMapped: false,
    }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  scene.add(sky);

  sunGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(96, 96),
    new THREE.MeshBasicMaterial({
      map: glowTexture(),
      transparent: true,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    }),
  );
  scene.add(sunGlow);

  world = buildWorld(THREE, scene);
  world.sun.material.toneMapped = false;
  world.sun.material.fog = false;

  horses = [];
  /* v7.25.1: only allocate the horses we can draw (1 player + maxOpponents).
     Old pool of 20 low-detail rigs still cost shadow/CPU even while hidden. */
  const horsePool = 1 + (host.maxOpponents || 6);
  for (let i = 0; i < horsePool; i++) {
    /* v7.16.0: index 0 is the player and uses the chosen rider look. */
    const horse = createHorse(THREE, i === 0 ? riderLook() : i, i !== 0);
    horse.group.visible = false;
    scene.add(horse.group);
    horses.push(horse);
  }
  /* Contact shadows: soft blob discs that ground each horse on the road,
     on top of the directional shadow map. Cheap, no extra shadow pass. */
  contactShadows = [];
  {
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0, "rgba(20,12,4,0.55)");
    grad.addColorStop(0.55, "rgba(20,12,4,0.32)");
    grad.addColorStop(1, "rgba(20,12,4,0)");
    g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    const geo = new THREE.PlaneGeometry(3.4, 2.0);
    for (let i = 0; i < horsePool; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        map: tex, transparent: true, depthWrite: false, fog: false,
      }));
      m.rotation.x = -Math.PI / 2;
      m.renderOrder = 1;
      m.visible = false;
      scene.add(m);
      contactShadows.push(m);
    }
  }
  ghostHorse = createGhostHorse(THREE);
  ghostHorse.group.visible = false;
  scene.add(ghostHorse.group);
  dust = createDust(THREE, scene);
  dust.setBudget(particleBudgetForCap(qualityCap));
  debris = createDebris(THREE, scene);

  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    showFail("WebGL 畫面中斷，正在自動恢復。賽事仍會繼續，按 黃金迴旋 答題即可短暫加速。");
  });
  canvas.addEventListener("webglcontextrestored", () => {
    try { gradientEnvTexture(renderer); } catch (err) { console.error(err); }
    failed = false;
    hideFail();
    wake();
  });
  /* v7.0.6: a stray tumbleweed that got knocked away is drawn separately. */
  tumbleMesh = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.55, 0),
    new THREE.MeshStandardMaterial({ color: 0xa88a5c, roughness: 1 }),
  );
  tumbleMesh.visible = false;
  scene.add(tumbleMesh);
  /* v7.6.0: purple stand-attack burst, reused for every target. */
  const standCanvas = document.createElement("canvas");
  standCanvas.width = standCanvas.height = 64;
  const ctx = standCanvas.getContext("2d");
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 31);
  grad.addColorStop(0, "rgba(240,210,255,0.95)");
  grad.addColorStop(0.35, "rgba(170,90,255,0.45)");
  grad.addColorStop(1, "rgba(140,60,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const standTex = new THREE.CanvasTexture(standCanvas);
  standTex.colorSpace = THREE.SRGBColorSpace;
  standFx = new THREE.Group();
  const standRing = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.2, 32),
    new THREE.MeshBasicMaterial({
      color: 0xc07cff, transparent: true, opacity: 0,
      depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    }),
  );
  standRing.rotation.x = -Math.PI / 2;
  const standGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: standTex, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  }));
  standGlow.scale.set(4, 4, 1);
  standFx.add(standRing);
  standFx.add(standGlow);
  standFx.visible = false;
  scene.add(standFx);
  /* v7.7.0: a purple hand travels from the player to the chosen rival,
     then the existing shock ring fires on arrival. */
  standTrail = new THREE.Sprite(new THREE.SpriteMaterial({
    map: standTex, transparent: true, opacity: 0.9,
    depthWrite: false, blending: THREE.AdditiveBlending,
    toneMapped: false, fog: false,
  }));
  standTrail.scale.setScalar(2.6);
  standTrail.visible = false;
  scene.add(standTrail);
  /* v7.9.0: the Stand Attack is a purple ray from the player to the target. */
  standBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.24, 1, 8, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xb46cff, transparent: true, opacity: 0,
      depthWrite: false, blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide, fog: false, toneMapped: false,
    }),
  );
  standBeam.visible = false;
  scene.add(standBeam);
  /* v7.12.0: purple arrowhead flies from the caster to the chosen rival. */
  standArrow = new THREE.Mesh(
    new THREE.ConeGeometry(0.3, 0.9, 8),
    new THREE.MeshBasicMaterial({
      color: 0xd9a2ff, transparent: true, opacity: 0.95,
      depthWrite: false, blending: THREE.AdditiveBlending,
      fog: false, toneMapped: false,
    }),
  );
  standArrow.visible = false;
  scene.add(standArrow);
  buildVfxPools();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (world) world.repaintBanners();
    });
  }
  gradientEnvTexture(renderer);
  resize();
}

function ensure() {
  if (built) {
    const gl = renderer && renderer.getContext && renderer.getContext();
    if (gl && !(gl.isContextLost && gl.isContextLost())) return true;
    replaceCanvasNode();
  }
  if (failed) replaceCanvasNode();
  if (!canvas || !stage) {
    showFail("找不到賽道畫面。");
    return false;
  }
  try {
    build();
    built = true;
    hideFail();
    return true;
  } catch (err) {
    console.error(err);
    showFail("此裝置無法開啟 WebGL。賽事仍會繼續：你會自動向前奔跑，按 黃金迴旋 答題即可短暫加速。");
    return false;
  }
}

function resetMotion() {
  playerProg = createProgress();
  player = createRider();
  opponents = [];
  ghostProg = createProgress();
  ghostRider = createRider();
  ghostActive = false;
  if (ghostHorse) ghostHorse.group.visible = false;
  snapCam = true;
  camReady = false;
  flourish = 0;
  dash = 0;
  burstSpeed = 0;
  shownSpeed = 0;
  cruiseRate = 0;
  realBurst = false;
  fovKick = 0;
  shake = 0;
  for (const k of Object.keys(hitShakeUntil)) delete hitShakeUntil[k];
  propHitPending = false;
  nearMissPending = false;
  propStumbleUntil = 0;
  recoilUntil = 0;
  hitFlashUntil = 0;
  hitVignetteUntil = 0;
  hitstopUntil = 0;
  for (let i = 0; i < lightPool.length; i++) {
    lightPool[i].life = 0;
    lightPool[i].light.intensity = 0;
  }
  if (lockReticle) lockReticle.visible = false;
  for (let i = 0; i < telegraphRings.length; i++) telegraphRings[i].mesh.visible = false;
  if (windStreaks) windStreaks.visible = false;
  if (vfxLayer) vfxLayer.textContent = "";
  if (stage) {
    stage.classList.remove("hit-flash", "bursting", "golden-burst", "pickup-burst", "sand-drag", "quiz-shielded");
  }
  quizShieldActive = false;
  quizShieldUntil = 0;
  lastSpeedStr = "";
  lastOnSand = null;
  lastHitVignette = null;
  lastBurstCls = null;
  lastGoldenCls = null;
  lastPickupCls = null;
  const sandEl = host.sandWarnId ? document.getElementById(host.sandWarnId) : null;
  if (sandEl) sandEl.hidden = true;
  if (debris) debris.clear();
  goldenIgniteAt = 0;
  wasGoldenBoost = false;
  wasBurstCam = false;
  bumpUntil = 0;
  bumpAt = 0;
  bumpPending = false;
  ringCooldown = 0;
  pickupFxAt = 0;
  if (standArrow){ standArrow.visible = false; standArrowAt = 0; }
  tumbleFx = null;
  if (tumbleMesh) tumbleMesh.visible = false;
  boostPending = false;
  boostPendingIndex = -1;
  arcPending = false;
  arcPendingGroup = -1;
  if (world && world.propKit) {
    for (const prop of world.propKit.props) {
      prop.hit = false;
      prop.nearMissed = false;
    }
    world.propKit.restore();
  }
  if (world && world.boostKit) {
    const kit = world.boostKit;
    kit.boosts.forEach((b, i) => {
      b.hit = false;
      const pose = poseOf(b.s, b.lat, 0);
      flagDummy.position.set(pose.x, pose.y + 1.35, pose.z);
      flagDummy.rotation.set(0, pose.rotY, 0);
      flagDummy.scale.setScalar(1);
      flagDummy.updateMatrix();
      kit.mesh.setMatrixAt(i, flagDummy.matrix);
    });
    kit.mesh.instanceMatrix.needsUpdate = true;
  }
}

function paintPips(snap) {
  const row = document.getElementById(host.burstRowId);
  if (!row || !snap) return;
  // Golden Spin is repeatable with a post-burst cooldown: no charge pips at all.
  // A host that still renders the old row gets a simple burst/CD/ready indicator.
  while (row.firstChild) row.removeChild(row.firstChild);
  row.classList.toggle("armed", !!snap.goldenBursting || !!snap.goldenActive);
  row.classList.toggle("cooling", (snap.goldenCdLeft || 0) > 0 && !snap.goldenBursting);
  row.classList.toggle("ready", !!snap.goldenReady);
}

/* v7.17.0: in-place horse jitter for the stand-hit / slow window (~2.5s).
   slot 0 = local player. Prefer this over freezing display distance. */
function hitShake(slotOrMs, maybeMs) {
  let slot = 0;
  let ms = 2500;
  if (maybeMs != null) {
    slot = Number(slotOrMs) || 0;
    ms = Number(maybeMs) || 2500;
  } else if (Number.isFinite(slotOrMs)) {
    ms = Number(slotOrMs);
  }
  const until = performance.now() + Math.max(0, ms);
  hitShakeUntil[slot] = Math.max(hitShakeUntil[slot] || 0, until);
  /* Batch 2: stand-hit camera punch a bit clearer (still short). */
  if (slot === 0) shake = Math.max(shake, 0.12);
}

function sync(snap) {
  if (!snap) return;
  latest = snap;
  paintPips(snap);
  /* v7.0.8: with 22 m/s glide the progress rate no longer spikes during a
     burst, so the old realBurst detector went quiet and the Golden Spin lost
     its whole visual flourish. Drive it from the authoritative snapshot. */
  const punch = latest && latest.goldenBoost ? 0.85
    : latest && (latest.goldenBursting || latest.pickup) ? 0.5 : 0;
  if (punch) dash = Math.max(dash, punch);
  /* Keep player hit-jitter alive across online sync ticks. */
  if (latest && latest.hitUntil) {
    const rem = Number(latest.hitUntil) - Date.now();
    if (rem > 40) hitShake(0, rem);
  }
  if (!built) return;
  const now = performance.now();
  pushProgress(playerProg, kmToS(snap.dist || 0, snap.goal), now);
  // Learn the constant auto-run rate once, then flag only a genuine speed-up
  // (the 1.8x Golden Spin burst). Normal ticks and jumps never set this.
  const rate = playerProg.rate;
  if (!cruiseRate && rate > 0.5) cruiseRate = rate;
  realBurst = cruiseRate > 0 && rate > cruiseRate * 1.35;
  const list = Array.isArray(snap.racers) ? snap.racers : [];
  const waRaw = Number(snap.windAngle);
  const wa = Number.isFinite(waRaw) ? waRaw : (performance.now() * 0.00008) % (Math.PI * 2);
  windX = Math.sin(wa);
  windZ = Math.cos(wa);
  while (opponents.length < list.length && opponents.length < host.maxOpponents) {
    opponents.push({
      prog: createProgress(), rider: createRider(),
      wander: opponents.length * 1.4, boost: false, ringCd: 0,
      flourish: 0, gait: 8,
    });
  }
  if (opponents.length > list.length) opponents.length = list.length;
  for (let i = 0; i < opponents.length; i++) {
    const entry = list[i];
    const km = typeof entry === "number" ? entry : (entry && entry.dist) || 0;
    opponents[i].boost = !!(entry && typeof entry === "object" && entry.boost);
    pushProgress(opponents[i].prog, kmToS(km, snap.goal), now);
  }
  if (typeof snap.ghostDist === "number" && Number.isFinite(snap.ghostDist) && snap.ghostDist >= 0) {
    ghostActive = true;
    pushProgress(ghostProg, kmToS(snap.ghostDist, snap.goal), now);
  } else {
    ghostActive = false;
  }
  const jump = consumeJump(playerProg);
  /* v7.0.6: answer jumps (22-88 m) must NOT snap or shake the camera.
     Only a scene reset / route switch is a genuine teleport. */
  if (Math.abs(jump) >= 150) {
    burstSpeed = Math.max(burstSpeed, Math.min(36, 14 + Math.abs(jump) * 0.12));
    snapCam = true;
  }
}

function laneAt(index, time) {
  const base = LANES[index % LANES.length];
  return base + Math.sin(time * (0.23 + index * 0.04) + index * 1.3) * 1.5;
}

function emitRing(pose, angle, radius, speedBack, lift, life) {
  const c = Math.cos(angle);
  const sn = Math.sin(angle);
  const ox = pose.right.x * c + pose.forward.x * sn;
  const oz = pose.right.z * c + pose.forward.z * sn;
  dust.emit(
    pose.x + ox * radius,
    pose.y + lift,
    pose.z + oz * radius,
    -pose.forward.x * speedBack + ox * 2.6,
    0.7 + Math.random() * 1.1,
    -pose.forward.z * speedBack + oz * 2.6,
    life,
    true,
  );
}

function updateCamera(pose, dt, cam) {
  const rig = cameraRig(pose, cam);
  desiredPos.set(rig.position.x, rig.position.y, rig.position.z);
  desiredLook.set(rig.look.x, rig.look.y, rig.look.z);
  const bursting = flourish > 0.4;
  const reduce = reducedMotion;
  const lag = reduce ? 6 : bursting ? 8.5 : 2.35;
  const lookLag = reduce ? 8 : bursting ? 8 : 5.2;
  if (!camReady || snapCam) {
    camPos.copy(desiredPos);
    look.copy(desiredLook);
    fov = cam.fov;
    camReady = true;
    snapCam = false;
    fovKick = 0;
    shake = 0;
  } else {
    camPos.lerp(desiredPos, 1 - Math.exp(-lag * dt));
    look.lerp(desiredLook, 1 - Math.exp(-lookLag * dt));
    /* Batch 2: kick snaps in fast, then eases out so burst start/end read clearly. */
    const targetFov = cam.fov + fovKick * 9.5;
    const rising = targetFov > fov + 0.05;
    const fovLag = rising ? 11 : 4.2;
    fov += (targetFov - fov) * (1 - Math.exp(-fovLag * dt));
  }
  /* Soft exponential settle (~0.3s) instead of a hard linear drop. */
  if (fovKick > 0.001) fovKick *= Math.exp(-dt / 0.3);
  else fovKick = 0;
  camera.position.copy(camPos);
  camera.up.set(0, 1, 0);
  camera.lookAt(look);
  camera.updateMatrixWorld(true);
  if (!reduce) {
    camRight.setFromMatrixColumn(camera.matrixWorld, 0);
    camUp.setFromMatrixColumn(camera.matrixWorld, 1);
    /* Trauma²: peak hits hard, small leftover barely moves the lens. */
    const trauma = Math.min(1, shake);
    const mag = trauma * trauma * 0.16 + (latest && latest.stumble ? 0.02 : 0);
    const time = performance.now() * 0.001;
    if (mag > 0.001) {
      camera.position.addScaledVector(camRight, Math.sin(time * 36) * mag);
      camera.position.addScaledVector(camUp, Math.cos(time * 28) * mag * 0.65);
    }
  }
  shake = Math.max(0, shake - dt * 1.9);
  if (Math.abs(camera.fov - fov) > 0.02) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
}

function updateAtmosphere(pose, s) {
  const intoRock = clamp01((s - (stages[0].end - 80)) / 160);
  const intoSun = clamp01((s - (stages[1].end - 80)) / 180);
  mixColor(curTop, SKY[0].top, SKY[1].top, SKY[2].top, intoRock, intoSun);
  mixColor(curHor, SKY[0].horizon, SKY[1].horizon, SKY[2].horizon, intoRock, intoSun);
  mixColor(curBot, SKY[0].bottom, SKY[1].bottom, SKY[2].bottom, intoRock, intoSun);
  mixColor(curFog, SKY[0].fog, SKY[1].fog, SKY[2].fog, intoRock, intoSun);
  mixColor(curSun, SKY[0].sun, SKY[1].sun, SKY[2].sun, intoRock, intoSun);
  mixColor(curHemi, SKY[0].hemi, SKY[1].hemi, SKY[2].hemi, intoRock, intoSun);
  mixColor(curGround, SKY[0].ground, SKY[1].ground, SKY[2].ground, intoRock, intoSun);
  const elev = mixNum(SKY[0].elev, SKY[1].elev, SKY[2].elev, intoRock, intoSun);
  const lightElev = mixNum(SKY[0].lightElev, SKY[1].lightElev, SKY[2].lightElev, intoRock, intoSun);
  const near = mixNum(SKY[0].near, SKY[1].near, SKY[2].near, intoRock, intoSun);
  const far = mixNum(SKY[0].far, SKY[1].far, SKY[2].far, intoRock, intoSun);

  scene.fog.color.copy(curFog);
  /* v7.21.0: pull the fog in slightly during a burst for a speed rush. */
  scene.fog.near = Math.max(120, near - dash * 24);
  scene.fog.far = far;
  scene.background.copy(curFog);
  if (world && world.ridge) world.ridge.material.color.copy(curHor).multiplyScalar(0.8);
  if (world && world.clouds) world.clouds.material.color.copy(curSun);
  paintSky(curTop, curHor, curBot);
  sky.position.copy(camera.position);

  const anchor = pose || { x: 0, y: 0, z: 0, forward: { x: 0, y: 0, z: -1 }, right: { x: 1, y: 0, z: 0 } };
  const ahead = anchor.forward;
  const side = anchor.right;
  visualDir.set(ahead.x * 0.9 + side.x * 0.32, elev, ahead.z * 0.9 + side.z * 0.32).normalize();
  lightDir.set(ahead.x * 0.35 - side.x * 0.72, lightElev, ahead.z * 0.35 - side.z * 0.72).normalize();
  world.sun.position.copy(camera.position).addScaledVector(visualDir, 260);
  world.sun.material.color.copy(curSun);
  sunGlow.position.copy(world.sun.position);
  const glowScale = Math.min(78, Math.max(18, (world.sun.position.y - 6) * 1.15)) / 96;
  sunGlow.scale.setScalar(glowScale);
  sunGlow.lookAt(camera.position);

  sunLight.color.copy(curSun);
  sunLight.intensity = 2.7 - intoSun * 0.35;
  sunLight.position.set(anchor.x, 0, anchor.z).addScaledVector(lightDir, 28);
  sunLight.target.position.set(anchor.x, 0.6, anchor.z);
  rim.intensity = 2.2 + flourish * 1.1;
  rim.position.set(anchor.x + anchor.forward.x * 16, 3.2, anchor.z + anchor.forward.z * 16);
  rim.target.position.set(anchor.x, 1.4, anchor.z);
  fill.position.set(anchor.x - lightDir.x * 14, 7, anchor.z - lightDir.z * 14);
  fill.target.position.set(anchor.x, 1, anchor.z);
  hemi.color.copy(curHemi);
  hemi.groundColor.copy(curGround);
  if (stage) {
    const bCls = dash > 0.35;
    const gCls = !!(latest && latest.goldenBoost);
    const pCls = !!(latest && latest.pickup && !gCls);
    if (bCls !== lastBurstCls) { lastBurstCls = bCls; stage.classList.toggle("bursting", bCls); }
    if (gCls !== lastGoldenCls) { lastGoldenCls = gCls; stage.classList.toggle("golden-burst", gCls); }
    if (pCls !== lastPickupCls) { lastPickupCls = pCls; stage.classList.toggle("pickup-burst", pCls); }
  }
}

function placeRider(index, s, rider, speed, stumble, ribbon, dt, playerS) {
  const horse = horses[index];
  if (!horse) return null;
  const pose = poseOf(s, rider.x, rider.yaw);
  horse.group.visible = true;
  horse.group.position.set(pose.x, pose.y, pose.z);
  const blob = contactShadows[index];
  if (blob) {
    blob.visible = true;
    blob.position.set(pose.x, pose.y + 0.03, pose.z);
    blob.rotation.z = -pose.rotY;
  }
  horse.group.rotation.x = -Math.atan(slopeAt(s));
  horse.group.rotation.y = pose.rotY;
  horse.group.rotation.z = 0;
  /* v7.17.0: stand-hit / slow window — vibrate in place (no distance rewind). */
  const shakeEnd = hitShakeUntil[index] || 0;
  if (performance.now() < shakeEnd) {
    const t = performance.now() * 0.001;
    /* Stronger in the first ~0.25s so a hit reads, then soft settle. */
    const remain = Math.max(0, (shakeEnd - performance.now()) / 1000);
    const amp = 0.04 + Math.min(0.05, remain * 0.12);
    horse.group.position.x += Math.sin(t * 48 + index * 1.3) * amp;
    horse.group.position.y += Math.cos(t * 56 + index) * amp * 0.55;
    horse.group.position.z += Math.sin(t * 42 + index * 1.7) * amp * 0.7;
  }

  /* v7.12.0: the gold ring only shines after the answer actually fires —
     Golden Spin burst or a horseshoe pickup. No pre-activation glow. */
  const now = performance.now();
  const ringLevel = index === 0
    ? (latest && latest.goldenBoost ? 1 : latest && latest.pickup ? 0.7 : 0)
    : ribbon;
  horse.group.userData.isPlayer = index === 0;
  const recoil = index === 0 ? clamp01((recoilUntil - now) / 460) : 0;
  const hitFlash = index === 0 ? clamp01((hitFlashUntil - now) / 380) : 0;
  horse.animate(rider.phase, speed, stumble, ribbon, dt, ringLevel, {
    steer: rider.yaw,
    recoil,
    hitFlash,
    hitFlashColor,
  });
  horse.setInk(true);
  /* v7.0.6: the burst reads as a forward surge, not a screen-wide flash. */
  const goldDust = index === 0 ? !!(latest && (latest.goldenBoost || latest.pickup)) : ribbon > 0.4;
  if (ribbon > 0.15) {
    for (let k = 0; k < 3; k++) {
      const side = (k - 1) * 0.5;
      dust.emit(
        pose.x - pose.forward.x * 1.3 + pose.right.x * side,
        pose.y + 0.35,
        pose.z - pose.forward.z * 1.3 + pose.right.z * side,
        -pose.forward.x * 3.8,
        0.75 + Math.random() * 0.55,
        -pose.forward.z * 3.8,
        0.55,
        goldDust,
      );
    }
  }
  if (rider.hoof && Math.abs(s - playerS) < 34 && speed > 3) {
    if (index === 0) playHoof();
    const puffs = index === 0 && dash > 0.5 ? 5 : 3;
    const kick = index === 0 && dash > 0.5 ? 2.6 : 2.1;
    for (let k = 0; k < puffs; k++) {
      const side = (k - (puffs - 1) / 2) * 0.34;
      dust.emit(
        pose.x - pose.forward.x * 1.05 + pose.right.x * side,
        pose.y + 0.2,
        pose.z - pose.forward.z * 1.05 + pose.right.z * side,
        -pose.forward.x * kick + pose.right.x * side * 2.2 + windX * 3.4,
        0.95 + Math.random() * 0.75,
        -pose.forward.z * kick + pose.right.z * side * 2.2 + windZ * 3.4,
        0.78,
        false,
      );
    }
  }
  return pose;
}

/* v7.0.2: packing: centre is firm, the outer sand slows the horse. */
const GRIP_HALF = 12;
const SAND_HALF = 19;

function hidePropInstance(prop) {
  const kit = world && world.propKit;
  const mesh = kit && kit.meshes[prop.kind];
  if (!mesh || prop.index == null) return;
  tmpDummy.position.set(0, -50, 0);
  tmpDummy.rotation.set(0, 0, 0);
  tmpDummy.scale.setScalar(1);
  tmpDummy.updateMatrix();
  mesh.setMatrixAt(prop.index, tmpDummy.matrix);
  mesh.instanceMatrix.needsUpdate = true;
}

function updateTumbleRoll(dt) {
  if (!tumbleFx || !tumbleMesh) return;
  tumbleFx.t += dt;
  const k = tumbleFx.t / 1.1;
  if (k >= 1) {
    tumbleFx = null;
    tumbleMesh.visible = false;
    return;
  }
  tumbleMesh.position.set(
    tumbleFx.x + tumbleFx.sx * tumbleFx.dir * k * 6,
    (tumbleFx.y || 0) + 0.45 + Math.sin(k * Math.PI) * 0.45,
    tumbleFx.z + tumbleFx.sz * tumbleFx.dir * k * 6,
  );
  tumbleMesh.rotation.set(k * 9, tumbleFx.yaw, 0);
  tumbleMesh.scale.setScalar(tumbleFx.scale);
}

function checkObstacleHits(now, playerS) {
  if (isQuizShielded(now)) return;
  const kit = world && world.propKit;
  if (!kit) return;
  for (const prop of kit.props) {
    if (prop.hit) continue;
    const ds = Math.abs(prop.s - playerS);
    const dl = Math.abs(prop.lat - player.x);
    const hitR = prop.kind === "crate" ? 1.05 : prop.kind === "tumble" ? 0.85 : 0.95;
    if (ds >= 1.9 || dl >= hitR) {
      /* v7.25.0: graze is tracked only for optional whoosh; no +KM reward. */
      if (!prop.nearMissed && ds < 2.0 && dl < 2.0 && dl >= hitR) {
        prop.nearMissed = true;
        nearMissPending = true;
      }
      continue;
    }
    prop.hit = true;
    prop.nearMissed = true;
    propHitPending = true;
    /* Heavier, longer stumble so a real hit never reads as a boost. */
    propStumbleUntil = now + 850;
    recoilUntil = now + 460;
    hitFlashUntil = now + 380;
    hitFlashColor = 0xffb866;
    hitVignetteUntil = now + 220;
    playImpactSfx(prop.kind);
    const dir = player.x >= prop.lat ? 1 : -1;
    /* Impulse, not a teleport: stepSteer() eases latVel back over ~0.5 s. */
    player.latVel += dir * (prop.kind === "crate" ? 6.5 : 5.5);
    /* Batch 2: sharper hit punch + short horse jitter (same「撞到 — 減速」cue). */
    shake = Math.max(shake, prop.kind === "crate" ? 0.28 : 0.22);
    hitShake(0, 420);
    const pose = poseOf(prop.s, prop.lat, 0);
    hidePropInstance(prop);
    triggerHitstop(now, 45);
    flashLight(pose.x, pose.y + 1.2, pose.z, 0xff8c38, 3.8, 0.22);
    spawnWorldSfx(pose.x, pose.y + 1.85, pose.z, "ドゴォ!", "hit");
    if (debris) debris.burst(pose.x, pose.y + 0.75, pose.z, 14, prop.kind);
    for (let k = 0; k < 7; k++) {
      dust.emit(
        pose.x + (Math.random() - 0.5) * 1.3,
        pose.y + 0.2 + Math.random() * 0.55,
        pose.z + (Math.random() - 0.5) * 1.3,
        (Math.random() - 0.5) * 3.4,
        1.1 + Math.random() * 1.5,
        (Math.random() - 0.5) * 3.4,
        0.6,
        false,
      );
    }
    if (prop.kind === "tumble") {
      tumbleFx = {
        x: pose.x, y: pose.y, z: pose.z, yaw: pose.rotY,
        sx: pose.right.x, sz: pose.right.z,
        dir, t: 0, scale: prop.scale,
      };
      tumbleMesh.visible = true;
    }
  }
}

/* v7.12.0: both ends are explicit horse indices (0 = local player).
   Online passes the caster and the target resolved from the broadcast, so a
   third client never draws the beam starting from its own rider. */
function standBurst(fromIndex, toIndex) {
  if (!standFx || !built) return;
  const fromSlot = Number.isFinite(fromIndex) ? fromIndex : 0;
  const toSlot = Number.isFinite(toIndex) ? toIndex : fromSlot + 1;
  const fromHorse = horses[fromSlot] || horses[0];
  const toHorse = horses[toSlot] || horses[fromSlot] || horses[0];
  if (!fromHorse || !toHorse || fromHorse === toHorse) return;
  const now = performance.now();
  standFx.position.copy(toHorse.group.position);
  standFx.position.y += 1.1;
  standFxAt = now;
  tmpFrom.copy(fromHorse.group.position);
  tmpFrom.y += 1.3;
  tmpTo.copy(toHorse.group.position);
  tmpTo.y += 1.2;
  tmpDir.copy(tmpTo).sub(tmpFrom);
  tmpUnit.copy(tmpDir).normalize();
  standBeamLen = Math.max(0.1, tmpDir.length());
  if (standBeam) {
    standBeam.position.copy(tmpFrom).add(tmpTo).multiplyScalar(0.5);
    standBeam.quaternion.setFromUnitVectors(UP_VEC, tmpUnit);
    standBeam.scale.set(1, standBeamLen, 1);
    standBeam.visible = true;
    standBeamAt = now;
  }
  if (standTrail) {
    if (!standTrail.userData.from) standTrail.userData.from = new THREE.Vector3();
    if (!standTrail.userData.to) standTrail.userData.to = new THREE.Vector3();
    standTrail.userData.from.copy(tmpFrom);
    standTrail.userData.to.copy(tmpTo);
    standTrail.position.copy(tmpFrom);
    standTrail.visible = true;
    standTrailAt = now;
  }
  if (standArrow) {
    if (!standArrow.userData.from) standArrow.userData.from = new THREE.Vector3();
    if (!standArrow.userData.to) standArrow.userData.to = new THREE.Vector3();
    standArrow.userData.from.copy(tmpFrom);
    standArrow.userData.to.copy(tmpTo);
    standArrow.position.copy(tmpFrom);
    standArrow.quaternion.setFromUnitVectors(UP_VEC, tmpUnit);
    standArrow.material.opacity = 0.95;
    standArrow.visible = true;
    standArrowAt = now;
  }
  if (!standTrail && !standArrow) standFx.visible = true;
  if (debris) debris.burst(toHorse.group.position.x, toHorse.group.position.y + 1.2, toHorse.group.position.z, 16, "stand");
  flashLight(toHorse.group.position.x, toHorse.group.position.y + 1.4, toHorse.group.position.z, 0xc97bff, 4.8, 0.34);
  spawnWorldSfx(toHorse.group.position.x, toHorse.group.position.y + 2.2, toHorse.group.position.z, toSlot === 0 ? "無駄ァ!" : "オラッ!", "stand");
  if (fromSlot === 0 || toSlot === 0) {
    triggerHitstop(now, 65);
    shake = Math.max(shake, toSlot === 0 ? 0.16 : 0.09);
  }
  if (toSlot === 0) {
    recoilUntil = now + 420;
    hitFlashUntil = now + 480;
    hitFlashColor = 0xc97bff;
    hitVignetteUntil = now + 220;
    playImpactSfx("stand");
  }
  /* Target horse vibrates for the 2.5s slow window. */
  hitShake(toSlot, 2500);
}

function updateStandFx(now) {
  if (standBeam && standBeam.visible) {
    const k = (now - standBeamAt) / 650;
    if (k >= 1) standBeam.visible = false;
    else {
      standBeam.material.opacity = 0.9 * (1 - k);
      standBeam.scale.set(1 + k * 1.8, standBeamLen, 1 + k * 1.8);
    }
  }
  if (standArrow && standArrow.visible) {
    const t = Math.min(1, (now - standArrowAt) / 420);
    const from = standArrow.userData.from;
    const to = standArrow.userData.to;
    if (from && to) {
      standArrow.position.lerpVectors(from, to, t);
      standArrow.position.y += Math.sin(t * Math.PI) * 1.3;
    }
    standArrow.material.opacity = 0.95 * (1 - t * 0.25);
    if (t >= 1) {
      standArrow.visible = false;
      if (!standTrail || !standTrail.visible) { standFx.visible = true; standFxAt = now; }
    }
  }
  if (standTrail && standTrail.visible) {
    const t = Math.min(1, (now - standTrailAt) / 420);
    const from = standTrail.userData.from;
    const to = standTrail.userData.to;
    if (from && to) {
      standTrail.position.lerpVectors(from, to, t);
      standTrail.position.y += 1.3 + Math.sin(t * Math.PI) * 2.4;
    }
    standTrail.scale.setScalar(2.6 + t * 1.5);
    standTrail.material.opacity = 0.9;
    if (t >= 1) {
      standTrail.visible = false;
      standFx.visible = true;
      standFxAt = now;
    }
    return;
  }
  if (!standFx || !standFx.visible) return;
  const k = (now - standFxAt) / 650;
  if (k >= 1) { standFx.visible = false; return; }
  standFx.scale.setScalar(1 + k * 2.1);
  for (const part of standFx.children) part.material.opacity = 0.85 * (1 - k);
}

function horseScreenPos() {
  if (!built || !camera || !horses[0]) return { x: 0.5, y: 0.5 };
  projVec.copy(horses[0].group.position);
  projVec.y += 1.9;
  projVec.project(camera);
  return { x: (projVec.x + 1) / 2, y: (1 - projVec.y) / 2 };
}

/* v7.25.0: draft removed; keep stub so old callers get 1. */
function draftBonus() {
  return 1;
}

function checkBoostPickups(now, playerS) {
  const kit = world && world.boostKit;
  if (!kit) return;
  for (const b of kit.boosts) {
    if (b.hit || Math.abs(b.s - playerS) >= 2.2 || Math.abs(b.lat - player.x) >= 1.3) continue;
    b.hit = true;
    boostPending = true;
    boostPendingIndex = b.index;
    pickupFxAt = now;
    /* v7.25.1: arcs are 2 pads; clearing the pair still grants +1 KM solo. */
    let arcDone = false;
    if (b.group != null) {
      const mates = kit.boosts.filter((x) => x.group === b.group);
      if (mates.length >= 2 && mates.every((x) => x.hit)) {
        arcPending = true;
        arcPendingGroup = b.group;
        arcDone = true;
      }
    }
    const pose = poseOf(b.s, b.lat, 0);
    flashLight(pose.x, pose.y + 1.4, pose.z, 0xffe480, 3.6, 0.24);
    spawnWorldSfx(pose.x, pose.y + 1.85, pose.z, arcDone ? "バァーン!" : "シュッ!", "gold");
    if (debris) debris.burst(pose.x, pose.y + 1.35, pose.z, 14, "gold");
    playPickupSfx();
    for (let k = 0; k < 8; k++) {
      dust.emit(
        pose.x + (Math.random() - 0.5),
        pose.y + 0.3 + Math.random() * 0.6,
        pose.z + (Math.random() - 0.5),
        (Math.random() - 0.5) * 2,
        1.2 + Math.random(),
        (Math.random() - 0.5) * 2,
        0.6,
        true,
      );
    }
    flagDummy.position.set(0, -50, 0);
    flagDummy.scale.setScalar(0);
    flagDummy.updateMatrix();
    kit.mesh.setMatrixAt(b.index, flagDummy.matrix);
    kit.beam.setMatrixAt(b.index, flagDummy.matrix);
    kit.mesh.instanceMatrix.needsUpdate = true;
    kit.beam.instanceMatrix.needsUpdate = true;
  }
}

function consumeBoost() {
  if (!boostPending) return null;
  const hit = { index: boostPendingIndex, group: arcPendingGroup, arc: arcPending };
  boostPending = false;
  boostPendingIndex = -1;
  arcPending = false;
  arcPendingGroup = -1;
  return hit;
}

/* Restore a rejected online claim so the pad can be retried. */
function unhitBoost(index) {
  const kit = world && world.boostKit;
  if (!kit || index == null || index < 0) return;
  const b = kit.boosts[index];
  if (!b) return;
  b.hit = false;
}

function consumePropHit() {
  const hit = propHitPending;
  propHitPending = false;
  return hit;
}

function consumeNearMiss() {
  const hit = nearMissPending;
  nearMissPending = false;
  return hit;
}

function bumpActive() {
  return performance.now() < bumpUntil;
}

function consumeBumpHit() {
  const hit = bumpPending;
  bumpPending = false;
  return hit;
}

/* v7.0.5: wind gives up to +/-10% along the track. `bearing` is measured
   against the rider's heading (0 = tailwind, 180 = headwind) so the HUD arrow
   can explain the mechanic instead of showing a meaningless compass point. */
function windInfo(angle) {
  if (!built) return { factor: 1, bearing: 0 };
  const s = sampleProgress(playerProg, performance.now());
  const pose = poseOf(s, player.x, player.yaw);
  const wx = Math.sin(angle);
  const wz = Math.cos(angle);
  const dot = pose.forward.x * wx + pose.forward.z * wz;
  const cross = pose.forward.x * wz - pose.forward.z * wx;
  return { factor: 1 + dot * 0.1, bearing: Math.atan2(cross, dot) * 180 / Math.PI };
}

function windFactor(angle) {
  return windInfo(angle).factor;
}

function surfaceFactor() {
  if (isQuizShielded(performance.now())) return 1;
  const x = Math.abs(player.x);
  if (x <= GRIP_HALF) return 1;
  if (x <= SAND_HALF) return 1 - ((x - GRIP_HALF) / (SAND_HALF - GRIP_HALF)) * 0.09;
  return 0.78;
}

function heldNow() {
  const live = onRaceScreen() && latest && !latest.over;
  if (!live) return { steer: 0 };
  const keyboard = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
  return { steer: keyboard !== 0 ? keyboard : pad.steer };
}

function frame(now) {
  if (!running) return;
  let dt = (now - last) / 1000;
  last = now;
  if (document.hidden) dt = 0;
  if (dt < 0) dt = 0;
  if (dt > 0.05) dt = 0.05;
  try {
    stepFrame(now, dt);
  } catch (err) {
    console.error(err);
    showFail("3D 賽道繪製中斷。賽事仍會繼續，按 黃金迴旋 答題即可短暫加速。");
    return;
  }
  if (running) requestAnimationFrame(frame);
}

function stepFrame(now, dt) {
  if (frames < 3) resize();
  const simDt = now < hitstopUntil ? dt * 0.14 : dt;
  const held = heldNow();
  const stumble = !!(latest && ((latest.stumble && !latest.over) || now < propStumbleUntil));
  const playerS = sampleProgress(playerProg, now);
  /* v7.22.0: the corridor narrows by stage; crosswind nudges the rider, so
     the wind arrow becomes something the player can steer against. */
  const stageHalf = playHalfAt(playerS);
  stepSteer(player, simDt, held.steer, stumble, stageHalf);
  const windPose = poseOf(playerS, player.x, player.yaw);
  /* Component of the wind along track-right: zero for pure head/tailwind,
     even on a curve. Positive pushes the rider to screen-right. */
  const crossWind = windX * windPose.right.x + windZ * windPose.right.z;
  if (Math.abs(crossWind) > 0.01) {
    const drift = crossWind * 1.15 * simDt;
    player.x = Math.max(-stageHalf, Math.min(stageHalf, player.x + drift));
  }
  const cruise = Math.abs(playerProg.rate);
  const targetSpeed = Math.max(cruise, burstSpeed);
  if (realBurst) {
    dash = Math.max(dash, 0.95);
  }
  if (dt > 0) {
    shownSpeed += (targetSpeed - shownSpeed) * (1 - Math.exp(-4 * dt));
    const armed = latest && latest.goldenActive ? 0.75 : 0;
    const speedFlour = Math.min(1, Math.max(0, shownSpeed - 14) / 18);
    const targetFlour = Math.max(armed, dash, speedFlour);
    flourish += (targetFlour - flourish) * (1 - Math.exp(-6 * dt));
  }
  burstSpeed = Math.max(0, burstSpeed - dt * 18);
  dash = Math.max(0, dash - dt * 0.55);
  stepGait(player, simDt, shownSpeed);

  const time = now * 0.001;
  for (let i = 0; i < opponents.length; i++) {
    const opp = opponents[i];
    consumeJump(opp.prog);
    stepLane(opp.rider, dt, laneAt(i, time + opp.wander));
    /* v7.1.0: smooth the NPC gait and flourish so boosts no longer make the
       legs and gold ring jump between discrete speeds every 250 ms. */
    opp.flourish += ((opp.boost ? 1 : 0) - opp.flourish) * (1 - Math.exp(-6 * dt));
    const targetGait = Math.min(16, Math.max(6, Math.abs(opp.prog.rate), opp.boost ? 12 : 0));
    opp.gait += (targetGait - opp.gait) * (1 - Math.exp(-8 * dt));
    stepGait(opp.rider, dt, opp.gait);
  }

  const playerPose = placeRider(0, playerS, player, shownSpeed, stumble, flourish, simDt, playerS);
  /* v7.7.0: a low continuous dust wake makes speed readable even between
     footfalls; hoof puffs stay on top of it for the stride rhythm. */
  const trailGap = dash > 0.4 ? 45 : 75;
  if (playerPose && shownSpeed > 5 && now - trailAt > trailGap) {
    trailAt = now;
    const back = dash > 0.4 ? 2.8 : 2.2;
    dust.emit(
      playerPose.x - playerPose.forward.x * 1.5, playerPose.y + 0.16,
      playerPose.z - playerPose.forward.z * 1.5,
      -playerPose.forward.x * back + windX * 2.4,
      0.5 + Math.random() * 0.45,
      -playerPose.forward.z * back + windZ * 2.4,
      0.78,
      false,
    );
  }
  /* Golden Spin: one clean ignite circle on the horse mesh; light dust wake only. */
  const goldenNow = !!(latest && latest.goldenBoost);
  if (goldenNow && !wasGoldenBoost) {
    goldenIgniteAt = now;
    triggerHitstop(now, 55);
    if (playerPose) {
      flashLight(playerPose.x, playerPose.y + 1.6, playerPose.z, 0xffd452, 4.2, 0.28);
      spawnWorldSfx(playerPose.x, playerPose.y + 2.25, playerPose.z, "ゴゴゴ!", "gold");
      if (debris) debris.burst(playerPose.x, playerPose.y + 1.4, playerPose.z, 16, "gold");
      for (let k = 0; k < 6; k++) {
        dust.emit(
          playerPose.x + (Math.random() - 0.5) * 0.8,
          playerPose.y + 0.35 + Math.random() * 0.6,
          playerPose.z + (Math.random() - 0.5) * 0.8,
          -playerPose.forward.x * (2.4 + Math.random() * 2.2),
          0.75 + Math.random(),
          -playerPose.forward.z * (2.4 + Math.random() * 2.2),
          0.5,
          true,
        );
      }
    }
  }
  wasGoldenBoost = goldenNow;
  /* Batch 2: FOV kick once when 黃金迴旋 / correct-answer burst / pickup starts. */
  const burstCam = dash > 0.35 || goldenNow;
  if (burstCam && !wasBurstCam) {
    const kick = goldenNow ? 0.92
      : (latest && latest.pickup ? 0.55 : 0.65);
    fovKick = Math.max(fovKick, kick);
    if (goldenNow) shake = Math.max(shake, 0.05);
  }
  wasBurstCam = burstCam;
  if (playerPose && goldenNow) {
    ringCooldown -= dt;
    if (ringCooldown <= 0) {
      ringCooldown = 0.18;
      dust.emit(
        playerPose.x - playerPose.forward.x * 1.1,
        playerPose.y + 0.12,
        playerPose.z - playerPose.forward.z * 1.1,
        -playerPose.forward.x * 5.0 + playerPose.right.x * (Math.random() - 0.5) * 1.2,
        0.32,
        -playerPose.forward.z * 5.0 + playerPose.right.z * (Math.random() - 0.5) * 1.2,
        0.45,
        true,
      );
    }
  } else {
    ringCooldown = 0;
  }
  checkObstacleHits(now, playerS);
  checkBoostPickups(now, playerS);
  updateTumbleRoll(simDt);
  updateStandFx(now);
  /* v7.2.0: animate the flags nearest the player so the wind has a visual tell. */
  if (world && world.windFlags) {
    const wf = world.windFlags;
    let dirty = false;
    for (let i = 0; i < wf.flags.length; i++) {
      const flag = wf.flags[i];
      if (Math.abs(flag.s - playerS) > 220) continue;
      const pose = poseOf(flag.s, flag.lat, 0);
      flagDummy.position.set(pose.x, pose.y, pose.z);
      flagDummy.rotation.set(0, pose.rotY + windX * 0.7 + Math.sin(now * 0.004 + flag.s * 0.06) * 0.28, 0);
      flagDummy.scale.setScalar(1);
      flagDummy.updateMatrix();
      wf.cloth.setMatrixAt(i, flagDummy.matrix);
      dirty = true;
    }
    if (dirty) wf.cloth.instanceMatrix.needsUpdate = true;
  }
  if (world && world.boostKit) {
    const kit = world.boostKit;
    let dirty = false;
    for (let i = 0; i < kit.boosts.length; i++) {
      const b = kit.boosts[i];
      if (b.hit || Math.abs(b.s - playerS) > 200) continue;
      const pose = poseOf(b.s, b.lat, 0);
      flagDummy.position.set(pose.x, pose.y + 1.35 + Math.sin(now * 0.004 + b.s) * 0.18, pose.z);
      flagDummy.rotation.set(0, pose.rotY + now * 0.002, 0);
      flagDummy.scale.setScalar(1 + Math.sin(now * 0.005 + b.s) * 0.06);
      flagDummy.updateMatrix();
      kit.mesh.setMatrixAt(i, flagDummy.matrix);
      flagDummy.position.y = pose.y + 2.2 + Math.sin(now * 0.003 + b.s) * 0.25;
      flagDummy.rotation.set(0, pose.rotY, 0);
      flagDummy.scale.setScalar(1);
      flagDummy.updateMatrix();
      kit.beam.setMatrixAt(i, flagDummy.matrix);
      dirty = true;
    }
    if (dirty) {
      kit.mesh.instanceMatrix.needsUpdate = true;
      kit.beam.instanceMatrix.needsUpdate = true;
    }
  }
  for (let i = 0; i < opponents.length; i++) {
    const opp = opponents[i];
    const oppS = sampleProgress(opp.prog, now);
    /* v7.0.7: during the countdown the grid gallops in from behind instead
       of all eleven horses popping into existence at once. */
    const introK = Math.max(0, Math.min(1, (now - introStart - i * 90) / INTRO_MS));
    const introS = oppS - (1 - introK) * (10 + i * 1.5);
    const oppPose = placeRider(i + 1, introS, opp.rider, opp.rider.speed, false, opp.flourish, dt, playerS);
    /* v7.0.6: soft rider-to-rider contact: veer apart, brief drag. */
    if (oppPose && now - bumpAt > 800
        && Math.abs(oppS - playerS) < 2.6 && Math.abs(opp.rider.x - player.x) < 1.5) {
      const dir = player.x >= opp.rider.x ? 1 : -1;
      player.latVel += dir * 5.5;
      opp.rider.latVel -= dir * 4.5;
      bumpUntil = now + 300;
      bumpAt = now;
      bumpPending = true;
      shake = Math.max(shake, 0.14);
      playBumpSfx();
    }
    if (opp.boost && oppPose) {
      opp.ringCd -= dt;
      if (opp.ringCd <= 0) {
        opp.ringCd = 0.34;
        emitRing(oppPose, opp.rider.phase * 3.1, 0.9, 5.6, 0.3, 0.55);
      }
    }
  }
  for (let i = opponents.length + 1; i < horses.length; i++) { horses[i].group.visible = false; if (contactShadows[i]) contactShadows[i].visible = false; }
  if (ghostHorse) {
    if (ghostActive) {
      const ghostS = sampleProgress(ghostProg, now);
      consumeJump(ghostProg);
      stepLane(ghostRider, dt, 2.7);
      const gSpeed = Math.min(20, Math.max(7, Math.abs(ghostProg.rate)));
      stepGait(ghostRider, dt, gSpeed);
      const gPose = poseOf(ghostS, ghostRider.x, ghostRider.yaw);
      ghostHorse.group.position.set(gPose.x, gPose.y, gPose.z);
      ghostHorse.group.rotation.x = -Math.atan(slopeAt(ghostS));
      ghostHorse.group.rotation.y = gPose.rotY;
      ghostHorse.group.rotation.z = 0;
      ghostHorse.animate(ghostRider.phase, gSpeed, false, 0.25, dt, 0);
      ghostHorse.group.visible = Math.abs(ghostS - playerS) < 220;
    } else {
      ghostHorse.group.visible = false;
    }
  }

  const camPose = poseOf(playerS, player.x, 0);
  const speedNorm = Math.max(0, Math.min(1.6, shownSpeed / 16));
  // The solo track is a wide letterbox. Three.js fov is vertical, so a 56°
  // lens on a short canvas makes the horse a speck. Tighten it as the
  // canvas gets wider than a normal chase view.
  const aspect = camera ? camera.aspect : 1.6;
  const wide = Math.max(0, Math.min(1, (aspect - 1.7) / 2.2));
  const fovScale = 1 - wide * 0.5;
  updateCamera(camPose, dt, {
    /* v7.12.1: a burst now dips the camera and looks further down the road
       instead of lifting it away. Together with the rider's forward lean this
       reads as acceleration rather than the horse rocking in place. */
    /* Batch 2: sustain FOV a touch stronger so the kick into cruise stays clear. */
    fov: (54 + speedNorm * 10 + flourish * 5.5 + dash * 3.8) * fovScale,
    back: 6.6 + speedNorm * 0.3 + flourish * 0.5,
    /* Wrong answers dip the camera briefly instead of shaking the screen. */
    height: 2.8 - speedNorm * 0.08 + flourish * 0.04 - (stumble ? 0.08 : 0),
    lookAhead: 8.0 + speedNorm * 2.0 + flourish * 0.85,
    lookUp: 1.35,
  });
  updateAtmosphere(camPose, playerS);
  updateLightPool(dt);
  updateLockReticle(now);
  updateTelegraphs(now, playerS);
  updateWindStreaks(simDt, !!(dash > 0.35 || flourish > 0.65 || (latest && latest.goldenBoost)), camPose);
  dust.update(simDt, camera);
  if (debris) debris.update(simDt);
  const hitVig = now < hitVignetteUntil;
  if (stage && hitVig !== lastHitVignette) {
    lastHitVignette = hitVig;
    stage.classList.toggle("hit-flash", hitVig);
  }
  const onSand = !isQuizShielded(now) && surfaceFactor() < 0.85 && !!(latest && !latest.over);
  if (onSand !== lastOnSand) {
    lastOnSand = onSand;
    if (stage) stage.classList.toggle("sand-drag", onSand);
    if (host.sandWarnId !== cachedSandId) {
      cachedSandId = host.sandWarnId || "";
      cachedSandEl = cachedSandId ? document.getElementById(cachedSandId) : null;
    }
    if (cachedSandEl) cachedSandEl.hidden = !onSand;
  }

  const speedStr = String(Math.round(shownSpeed * 3.6));
  if (speedStr !== lastSpeedStr) {
    lastSpeedStr = speedStr;
    if (host.speedId !== cachedSpeedId) {
      cachedSpeedId = host.speedId || "";
      cachedSpeedEl = cachedSpeedId ? document.getElementById(cachedSpeedId) : null;
    }
    if (cachedSpeedEl) cachedSpeedEl.textContent = speedStr;
  }

  drawSpeedFx();
  renderer.render(scene, camera);
  frames += 1;

  /* v7.3.1: per-frame screen-space positions for the online nameplates. */
  if (host.onFrame) {
    while (frameRiders.length < opponents.length) frameRiders.push({ x: 0.5, y: 0.5, dist: 0, visible: false });
    frameRiders.length = opponents.length;
    for (let i = 0; i < opponents.length; i++) {
      const horse = horses[i + 1];
      const info = frameRiders[i];
      if (!horse || !horse.group.visible) { info.visible = false; continue; }
      projVec.copy(horse.group.position);
      projVec.y += 2.7;
      projVec.project(camera);
      info.x = (projVec.x + 1) / 2;
      info.y = (1 - projVec.y) / 2;
      info.dist = Math.abs(sampleProgress(opponents[i].prog, now) - playerS);
      info.visible = projVec.z > -1 && projVec.z < 1;
    }
    if (horses[0]) {
      projVec.copy(horses[0].group.position);
      projVec.y += 2.7;
      projVec.project(camera);
      framePlayer.x = (projVec.x + 1) / 2;
      framePlayer.y = (1 - projVec.y) / 2;
      framePlayer.visible = projVec.z > -1 && projVec.z < 1;
    }
    host.onFrame({ riders: frameRiders, player: framePlayer });
  }

  /* v7.0 adaptive quality: keep phone & iPad crisp (1.5 → 1.25 floor)
     without destroying the WebGL context. */
  if (frames > 150 && dt > 0) {
    if (dt > 0.024) { qualitySlow += dt; qualityFast = 0; }
    else if (dt < 0.0185) { qualityFast += dt; qualitySlow = Math.max(0, qualitySlow - dt * 0.5); }
    if (qualitySlow > 2 && qualityCap > MIN_PIXEL_CAP) {
      qualityCap = Math.max(MIN_PIXEL_CAP, qualityCap - 0.1);
      qualitySlow = 0;
      applyQualityExtras();
      resize();
    } else if (qualityFast > 4 && qualityCap < basePixelCap()) {
      qualityCap = Math.min(basePixelCap(), qualityCap + 0.06);
      qualityFast = 0;
      applyQualityExtras();
      resize();
    }
  }
}

function onRaceScreen() {
  const screen = document.getElementById(host.screenId);
  return !!(screen && screen.classList.contains("active"));
}

function wake() {
  if (!built || running || !onRaceScreen()) return;
  running = true;
  last = performance.now();
  resize();
  requestAnimationFrame(frame);
}

/* Speed lines + edge blur vignette: cheap 2D overlay that scales with dash
   and FOV kick, instead of a full-screen post-processing pass. */
function drawSpeedFx() {
  if (!stage) return;
  if (!speedFx) {
    speedFx = document.createElement("canvas");
    speedFx.className = "race-speed-fx";
    speedFx.setAttribute("aria-hidden", "true");
    stage.appendChild(speedFx);
    speedFxCtx = speedFx.getContext("2d");
  }
  const target = reducedMotion ? 0 : Math.min(1, dash * 0.85 + fovKick * 0.7);
  speedFxLevel += (target - speedFxLevel) * 0.12;
  const w = stage.clientWidth || 0;
  const h = stage.clientHeight || 0;
  if (!w || !h) return;
  if (speedFx.width !== w || speedFx.height !== h) { speedFx.width = w; speedFx.height = h; }
  const ctx = speedFxCtx;
  ctx.clearRect(0, 0, w, h);
  if (speedFxLevel < 0.03) return;
  const cx = w / 2, cy = h / 2;
  const maxR = Math.hypot(cx, cy);
  const inner = maxR * (0.52 - speedFxLevel * 0.1);
  ctx.lineCap = "round";
  const lines = 42;
  const t = performance.now() * 0.001;
  for (let i = 0; i < lines; i++) {
    const a = (i / lines) * Math.PI * 2 + Math.sin(i * 12.9898) * 0.06;
    const jitter = ((Math.sin(i * 78.233 + Math.floor(t * 14) * 3.7) * 43758.5453) % 1 + 1) % 1;
    const r0 = inner + jitter * maxR * 0.18;
    const r1 = r0 + maxR * (0.1 + speedFxLevel * 0.22) * (0.6 + jitter * 0.7);
    ctx.strokeStyle = "rgba(255,246,220," + (0.05 + speedFxLevel * 0.2 * jitter).toFixed(3) + ")";
    ctx.lineWidth = 1 + speedFxLevel * 2.2 * jitter;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * 0.72);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 * 0.72);
    ctx.stroke();
  }
  const vg = ctx.createRadialGradient(cx, cy, inner * 0.8, cx, cy, maxR);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(10,6,20," + (speedFxLevel * 0.28).toFixed(3) + ")");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);
}

function sleep() {
  running = false;
  keyCodes.clear();
  keys.left = false;
  keys.right = false;
  resetStick();
}

function shuffleHorses() {
  /* v7.16.0: if the hub picked a rider look, keep it in slot 0 and shuffle
     only rivals; otherwise keep the old "a different rider leads each race". */
  const keep = hasRiderLook() ? 1 : 0;
  for (let i = horses.length - 1; i > keep; i--) {
    const j = keep + Math.floor(Math.random() * (i - keep + 1));
    const swap = horses[i];
    horses[i] = horses[j];
    horses[j] = swap;
  }
}

function start(snap, opts) {
  const o = opts || {};
  host = (o && Object.keys(o).length) ? Object.assign({}, DEFAULT_HOST, o) : Object.assign({}, DEFAULT_HOST);
  canvas = document.getElementById(host.canvasId) || canvas;
  stage = document.getElementById(host.stageId) || stage;
  hideFail();
  if (!onRaceScreen()) return false;
  if (stage && canvas && canvas.parentElement !== stage) stage.appendChild(canvas);
  if (stage && stageObserver) {
    try { stageObserver.observe(stage); } catch (err) { /* ignore */ }
  }
  bindStick();
  if (!ensure()) return false;
  /* v7.16.0: a hub-chosen rider look stays on the player; without a choice,
     a different rider leads each race. Opponents get the remaining looks. */
  shuffleHorses();
  introStart = performance.now();
  resetMotion();
  sync(snap || { dist: 0, goal: 60, racers: [] });
  snapCam = true;
  wake();
  return true;
}

function debug() {
  const up = camera ? camera.up : new THREE.Vector3(0, 1, 0);
  const horsePos = horses[0] ? horses[0].group.position : null;
  let blocked = null;
  if (camera && horsePos && scene) {
    const origin = camera.position.clone();
    const target = horsePos.clone();
    target.y += 1.35;
    const dir = target.clone().sub(origin);
    const reach = dir.length();
    if (reach > 0.5) {
      dir.multiplyScalar(1 / reach);
      const ray = new THREE.Raycaster(origin, dir, 0.35, Math.max(0.4, reach - 0.55));
      ray.camera = camera; /* Sprite.raycast() reads raycaster.camera in r170 */
      const hits = ray.intersectObjects(scene.children, true);
      for (let i = 0; i < hits.length; i++) {
        let obj = hits[i].object;
        let skip = false;
        while (obj) {
          if (obj === horses[0].group || obj === sky || obj === sunGlow) {
            skip = true;
            break;
          }
          if (obj.isPoints || obj.isSprite) {
            skip = true;
            break;
          }
          obj = obj.parent;
        }
        if (skip) continue;
        blocked = {
          distance: Math.round(hits[i].distance * 10) / 10,
          type: hits[i].object.type,
        };
        break;
      }
    }
  }
  const cam = camera ? camera.position : null;
  let behind = null;
  if (cam && horsePos) {
    const pose = poseOf(sampleProgress(playerProg, performance.now()), player.x, 0);
    const dx = cam.x - horsePos.x;
    const dz = cam.z - horsePos.z;
    behind = -(dx * pose.forward.x + dz * pose.forward.z);
  }
  return {
    failed,
    built,
    frames,
    cameraUp: [up.x, up.y, up.z],
    playerS: sampleProgress(playerProg, performance.now()),
    playerPalette: horses[0] ? horses[0].group.userData.paletteIndex : null,
    ringsVisible: horses.filter((h) => h.group.userData.ringVisible).length,
    auraVisible: !!(horses[0] && horses[0].group.children.some((c) => c.isSprite && c.visible)),
    pulseRings: horses[0] ? horses[0].group.children.filter((c) => c.isMesh && c.geometry && c.geometry.type === "RingGeometry" && c.visible).length : 0,
    playerX: player.x,
    shake: +shake.toFixed(3),
    fov: camera ? +camera.fov.toFixed(1) : 0,
    fogNear: scene && scene.fog ? Math.round(scene.fog.near) : 0,
    fogFar: scene && scene.fog ? Math.round(scene.fog.far) : 0,
    hemi: hemi ? hemi.intensity : 0,
    drawCalls: renderer ? renderer.info.render.calls : 0,
    triangles: renderer ? renderer.info.render.triangles : 0,
    qualityCap: +qualityCap.toFixed(2),
    qualityAntialias,
    dustBudget: dust && dust.getBudget ? dust.getBudget() : 0,
    bumpActive: performance.now() < bumpUntil,
    draft: 1,
    goldenIgnite: goldenIgniteAt > 0 && (performance.now() - goldenIgniteAt) < 600,
    standFx: !!(standFx && standFx.visible),
    standBeam: !!(standBeam && standBeam.visible),
    standArrow: !!(standArrow && standArrow.visible),
    intro: Math.max(0, Math.min(1, (performance.now() - introStart - 900) / INTRO_MS)),
    renderer,
    opponents: opponents.map((o) => ({ x: o.rider.x, s: sampleProgress(o.prog, performance.now()) })),
    opponentsLive: opponents,
    flags: world && world.windFlags ? world.windFlags.flags.length : 0,
    boosts: world && world.boostKit ? {
      total: world.boostKit.boosts.length,
      hits: world.boostKit.boosts.filter((b) => b.hit).length,
      list: world.boostKit.boosts,
    } : null,
    props: world && world.propKit ? {
      total: world.propKit.props.length,
      hits: world.propKit.props.filter((prop) => prop.hit).length,
      list: world.propKit.props,
    } : null,
    playerYaw: player.yaw,
    trackMeters: TOTAL_LENGTH,
    shownSpeed,
    cruiseRate,
    lastDelta: playerProg.lastDelta,
    lastDt: playerProg.lastDt,
    flourish,
    bodyRoll: horses[0] ? Number(horses[0].group.userData.bodyRoll || 0) : 0,
    riderLean: horses[0] ? Number(horses[0].group.userData.riderLean || 0) : 0,
    dash,
    horse: horsePos ? horsePos.toArray() : null,
    camera: cam ? cam.toArray() : null,
    horseVisible: !!(horses[0] && horses[0].group.visible),
    behind,
    blocked,
  };
}

function bindStick() {
  const el = document.getElementById(host.stickId);
  const knob = document.getElementById(host.knobId);
  if (stickEl === el && stickKnob === knob) return;
  if (stickAbort) stickAbort.abort();
  stickAbort = typeof AbortController === "function" ? new AbortController() : null;
  const sig = stickAbort ? { signal: stickAbort.signal } : undefined;
  const touchOpts = stickAbort ? { passive: false, signal: stickAbort.signal } : { passive: false };
  stickEl = el;
  stickKnob = knob;
  if (!stickEl || !stickKnob) return;
  const blockTouch = (event) => { if (event.cancelable) event.preventDefault(); };
  stickEl.addEventListener("touchstart", blockTouch, touchOpts);
  stickEl.addEventListener("touchmove", blockTouch, touchOpts);
  stickEl.addEventListener("pointerdown", (event) => {
    if (event.button != null && event.button !== 0) return;
    event.preventDefault();
    stickPointer = event.pointerId;
    stickEl.classList.add("active");
    try { stickEl.setPointerCapture(event.pointerId); } catch (err) { /* gone */ }
    setStick(event);
  }, sig);
  stickEl.addEventListener("pointermove", (event) => {
    if (event.pointerId !== stickPointer) return;
    event.preventDefault();
    setStick(event);
  }, sig);
  stickEl.addEventListener("pointerup", endStick, sig);
  stickEl.addEventListener("pointercancel", endStick, sig);
  stickEl.addEventListener("lostpointercapture", endStick, sig);
  stickEl.addEventListener("contextmenu", (event) => event.preventDefault(), sig);
  window.addEventListener("pointerup", endStick, sig);
}

let stickEl = null;
let stickKnob = null;
let stickPointer = null;

function setStick(event) {
  if (!stickEl || !stickKnob) return;
  const rect = stickEl.getBoundingClientRect();
  const max = rect.width * 0.42;
  let dx = event.clientX - (rect.left + rect.width / 2);
  let dy = event.clientY - (rect.top + rect.height / 2);
  const len = Math.hypot(dx, dy) || 1;
  if (len > max) { dx = dx / len * max; dy = dy / len * max; }
  stickKnob.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
  const dead = Math.min(max * 0.06, 5);
  const fullSteer = Math.min(max * 0.72, 42);
  const absDx = Math.abs(dx);
  if (absDx <= dead) {
    pad.steer = 0;
  } else {
    const eff = Math.min(1, (absDx - dead) / Math.max(1, fullSteer - dead));
    pad.steer = Math.sign(dx) * Math.pow(eff, 0.72);
  }
}

function endStick(event) {
  if (event && stickPointer !== null && event.pointerId !== stickPointer) return;
  resetStick();
}

function resetStick() {
  pad.steer = 0;
  stickPointer = null;
  if (stickKnob) stickKnob.style.transform = "";
  if (stickEl) stickEl.classList.remove("active");
}

function setKey(code, down) {
  if (code !== "ArrowLeft" && code !== "KeyA" && code !== "ArrowRight" && code !== "KeyD") return;
  if (down) keyCodes.add(code);
  else keyCodes.delete(code);
  keys.left = keyCodes.has("ArrowLeft") || keyCodes.has("KeyA");
  keys.right = keyCodes.has("ArrowRight") || keyCodes.has("KeyD");
}

window.addEventListener("keydown", (event) => {
  if (!onRaceScreen()) return;
  if (event.code !== "ArrowLeft" && event.code !== "ArrowRight" && event.code !== "KeyA" && event.code !== "KeyD") return;
  const active = document.activeElement;
  if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) return;
  if (event.code === "ArrowLeft" || event.code === "ArrowRight") event.preventDefault();
  if (event.repeat) return;
  setKey(event.code, true);
});
window.addEventListener("keyup", (event) => {
  setKey(event.code, false);
});
window.addEventListener("blur", () => {
  keyCodes.clear();
  keys.left = false;
  keys.right = false;
  resetStick();
});
window.addEventListener("touchmove", (event) => {
  if (!onRaceScreen() || !event.cancelable) return;
  const t = event.target;
  if (t && typeof t.closest === "function" && t.closest(".race-console")) return;
  event.preventDefault();
}, { passive: false });
window.addEventListener("resize", resize);
bindStick();
const stageObserver = (typeof ResizeObserver === "function") ? new ResizeObserver(() => resize()) : null;
if (stage && stageObserver) stageObserver.observe(stage);

window.PBR3D = {
  start,
  sync,
  sleep,
  wake,
  resize,
  debug,
  /* Test hook: render one frame synchronously (used by local smoke checks). */
  renderOnce() {
    if (!ensure()) return false;
    stepFrame(performance.now(), 0.016);
    return true;
  },
  surfaceFactor,
  windFactor,
  windInfo,
  setQuizShield,
  prewarm() {
    if (built || failed) return built;
    if (!canvas || !stage) {
      canvas = document.getElementById(host.canvasId || "race-view") || canvas;
      stage = document.getElementById(host.stageId || "race-stage3d") || stage;
    }
    if (!canvas || !stage) return false;
    return ensure();
  },
  /* v7.26.0: lateral position for online drive_sync (soft-sand surface). */
  playerLat() {
    return player && Number.isFinite(player.x) ? player.x : 0;
  },
  horseScreenPos,
  draftFactor: draftBonus,
  standBurst,
  hitShake,
  consumeBoost,
  unhitBoost,
  consumePropHit,
  consumeNearMiss,
  bumpActive,
  consumeBumpHit,
  /* v7.16.0: apply a hub rider-look change without reloading the page. */
  setRiderLook(index) {
    if (!scene || !horses.length) return false;
    const i = ((Number(index) % 11) + 11) % 11;
    const prev = horses[0];
    const next = createHorse(THREE, i, false);
    next.group.visible = prev.group.visible;
    next.group.position.copy(prev.group.position);
    next.group.rotation.copy(prev.group.rotation);
    scene.remove(prev.group);
    scene.add(next.group);
    horses[0] = next;
    return true;
  },
  setSteer(value) {
    pad.steer = Math.max(-1, Math.min(1, Number(value) || 0));
  },
  setHold(which, down) {
    if (which === "left") pad.steer = down ? -1 : 0;
    else if (which === "right") pad.steer = down ? 1 : 0;
  },
};

export { kmToS, TOTAL_LENGTH };
