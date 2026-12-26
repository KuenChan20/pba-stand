// Visual motion for the solo 3D race.
// Distance along the road is only a picture of the 130 KM race.
// Steering changes lane (lateral x). It does not add kilometres.
//
// Frame (y-up, right-handed), same as frame.js:
//   forward (0, 0, -1) × up (0, 1, 0) = right (1, 0, 0)
//   right hold → yaw < 0 → lateralFromYaw > 0 → track-right (+X on a straight).
//   The chase camera sits behind that heading, so +X is screen-right.

import { PLAY_HALF, TOTAL_LENGTH } from "./course.js?v=34";
import { lateralFromYaw, yawFromLateral } from "./frame.js?v=29";

export const TRACK_METERS = TOTAL_LENGTH;

// A real teleport (answer jump / scene reset) is far larger than any single
// running tick. At 0.5 km/s a 250 ms tick is ~2.75 m; even a 1.8x Golden Spin
// burst tick is only ~4.95 m, so keep this threshold well above both.
export const JUMP_METERS = 12;

const MAX_YAW = 0.52;
const YAW_RATE = 12;
const GRIP = 7.5;
const STEER_SPEED = 24;

export function kmToS(km, goal) {
  const length = goal > 0 ? goal : 60;
  const t = Math.max(0, Math.min(1, km / length));
  return t * TRACK_METERS;
}

export function createProgress() {
  return { commanded: 0, rate: 0, at: 0, ready: false, jumped: 0, view: 0, viewAt: 0 };
}

/* v7.0.7/8: an answer gives +1 KM and Golden Spin +4 KM instantly. Glide into
   that gain at a capped speed so the horse surges forward instead of
   teleporting 88 m while the camera stays put. */
const CATCHUP_SPEED = 22;

export function pushProgress(prog, s, nowMs) {
  const clamped = Math.max(0, Math.min(TRACK_METERS, s));
  if (prog.ready) {
    const dt = (nowMs - prog.at) / 1000;
    const delta = clamped - prog.commanded;
    // Snapshots can arrive between race ticks with no new distance. Keep the
    // real tick anchor so the next tick's rate isn't computed over a shortened
    // dt (which would read as a speed spike and a visible lurch).
    if (Math.abs(delta) < 0.002 && dt < 0.8) return;
    prog.lastDelta = delta;
    prog.lastDt = dt;
    const normalTick = dt >= 0.05 && dt <= 0.8;
    if (normalTick) {
      // Continuous running is a rate change, never a jump. Every normal tick
      // feeds `rate` (including a 1.8x burst tick), so sampleProgress() can
      // interpolate at display frame rate instead of snapping every 250 ms.
      if (Math.abs(delta) >= JUMP_METERS) prog.jumped = delta;
      else if (Math.abs(delta) >= 0.002) prog.rate = delta / dt;
    }
    // A long gap (hidden tab / reload) just re-anchors: no fake rate, no kick.
  }
  prog.commanded = clamped;
  prog.at = nowMs;
  prog.ready = true;
}

/* v7.0.8 + Round 1 dead-reckoning: extrapolate forward using the learned
   velocity `prog.rate` between 250ms–1000ms network/logic ticks so the horse
   and camera glide smoothly at 60fps without periodic speed pulses. */
export function sampleProgress(prog, nowMs) {
  if (!prog.ready) return 0;
  if (!prog.viewAt) prog.viewAt = nowMs;
  const dt = Math.max(0, Math.min(0.4, (nowMs - prog.viewAt) / 1000));
  prog.viewAt = nowMs;
  const age = prog.at ? Math.max(0, Math.min(0.85, (nowMs - prog.at) / 1000)) : 0;
  const vel = Number.isFinite(prog.rate) ? Math.max(0, Math.min(48, prog.rate)) : 0;
  const predicted = Math.max(0, Math.min(TRACK_METERS, prog.commanded + vel * age));
  const diff = predicted - prog.view;
  const smooth = Math.abs(diff) * (1 - Math.exp(-9.5 * dt));
  const cap = Math.max(CATCHUP_SPEED, vel * 1.35 + 4);
  const step = Math.min(smooth, cap * dt);
  if (step > 0.00001) prog.view += Math.sign(diff) * step;
  return prog.view;
}

export function consumeJump(prog) {
  const jump = prog.jumped;
  prog.jumped = 0;
  return jump;
}

export function createRider() {
  return { x: 0, yaw: 0, latVel: 0, phase: 0.2, speed: 0, hoof: false };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function stepSteer(rider, dt, steer, stumble, halfLimit) {
  const input = clamp(Number(steer) || 0, -1, 1);
  const half = Number.isFinite(halfLimit) ? Math.max(4, halfLimit) : PLAY_HALF;
  const targetYaw = -input * MAX_YAW;
  rider.yaw += (targetYaw - rider.yaw) * Math.min(1, YAW_RATE * dt);
  rider.yaw = clamp(rider.yaw, -MAX_YAW, MAX_YAW);
  const wanted = lateralFromYaw(rider.yaw, STEER_SPEED);
  rider.latVel += (wanted - rider.latVel) * Math.min(1, GRIP * dt);
  if (stumble) rider.latVel += Math.sin(rider.phase * 6.5) * 8 * dt;
  rider.x += rider.latVel * dt;
  if (rider.x > half) {
    rider.x = half;
    rider.latVel = Math.min(0, rider.latVel);
  }
  if (rider.x < -half) {
    rider.x = -half;
    rider.latVel = Math.max(0, rider.latVel);
  }
}

export function stepLane(rider, dt, lane) {
  rider.latVel += ((lane - rider.x) * 1.7 - rider.latVel) * Math.min(1, 2.4 * dt);
  rider.x += rider.latVel * dt;
  rider.x = clamp(rider.x, -PLAY_HALF, PLAY_HALF);
  rider.yaw = clamp(yawFromLateral(rider.latVel, STEER_SPEED), -0.4, 0.4);
}

export function stepGait(rider, dt, speed) {
  rider.speed = speed;
  const before = rider.phase;
  /* v7.25.0: cadence scales more clearly with speed so a burst shortens
     the stride period instead of only amplifying body sway. */
  const cadence = Math.max(7.5, 6.2 + speed * 0.55);
  rider.phase += cadence * dt;
  rider.hoof = Math.floor(rider.phase / Math.PI) !== Math.floor(before / Math.PI);
}
