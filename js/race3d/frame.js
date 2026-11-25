// One spatial frame for the race.
//
// Parameter s grows along the road. On a straight, that direction is world -Z.
// Lateral x > 0 is track-right.
// Yaw is relative to the road tangent. Yaw > 0 steers left (toward -right).
// A horse Object3D faces local -Z, so rotation.y = atan2(-forward.x, -forward.z).
//
// Canonical basis check (y-up, right-handed):
//   forward (0, 0, -1) × up (0, 1, 0) = right (1, 0, 0)
//   which is right = (-forward.z, 0, forward.x).

const WAVE_A = 0.0115;
const WAVE_B = 0.0265;
const AMP_A = 26;
const AMP_B = 11;
const PHASE_B = 1.3;

/* Desert rises a rider can feel. s is still metres along the 2860 m picture
   of the 130 KM race (cruise 0.56 km/s is about 12.3 m/s on that picture).
   The main swell is about 150 m, so a climb or descent lasts a few seconds
   (about 3 s for a quarter of the main wave at cruise). A scan of the
   2860 m course peaks near 9.4° (atan of dy/ds), inside 8–12°. HILL_BASE
   keeps every sample above the flat y=0 ground. Official distance is unchanged. */
const HILL_A = 0.04189;
const HILL_B = 0.06981;
const HILL_C = 0.11424;
const HILL_AMP_A = 2.53;
const HILL_AMP_B = 0.76;
const HILL_AMP_C = 0.154;
const HILL_BASE = 4.15;

export function heightAt(s) {
  return HILL_BASE
    + Math.sin(s * HILL_A) * HILL_AMP_A
    + Math.sin(s * HILL_B + 1.15) * HILL_AMP_B
    + Math.sin(s * HILL_C + 0.5) * HILL_AMP_C;
}

export function slopeAt(s) {
  return Math.cos(s * HILL_A) * HILL_AMP_A * HILL_A
    + Math.cos(s * HILL_B + 1.15) * HILL_AMP_B * HILL_B
    + Math.cos(s * HILL_C + 0.5) * HILL_AMP_C * HILL_C;
}

export function sample(s) {
  const x = Math.sin(s * WAVE_A) * AMP_A + Math.sin(s * WAVE_B + PHASE_B) * AMP_B;
  const dx = Math.cos(s * WAVE_A) * AMP_A * WAVE_A + Math.cos(s * WAVE_B + PHASE_B) * AMP_B * WAVE_B;
  const dz = -1;
  const stretch = Math.hypot(dx, dz);
  const tx = dx / stretch;
  const tz = dz / stretch;
  // right = forward × up
  const rx = -tz;
  const rz = tx;
  return { x, y: heightAt(s), z: -s, tx, tz, rx, rz, stretch };
}

export function poseOf(s, lateral, yaw) {
  const frame = sample(s);
  const c = Math.cos(yaw);
  const sn = Math.sin(yaw);
  // Heading = tangent * cos(yaw) - right * sin(yaw). Positive yaw slides toward -right.
  const fx = frame.tx * c - frame.rx * sn;
  const fz = frame.tz * c - frame.rz * sn;
  const rotY = Math.atan2(-fx, -fz);
  return {
    x: frame.x + frame.rx * lateral,
    y: frame.y,
    z: frame.z + frame.rz * lateral,
    rotY,
    forward: { x: fx, y: 0, z: fz },
    right: { x: frame.rx, y: 0, z: frame.rz },
    tangent: { x: frame.tx, y: 0, z: frame.tz },
    stretch: frame.stretch,
  };
}

// Vertex order per sample is left, then right. Triangles are wound so the normal is +Y.
export function pushRibbonIndices(indices, segment) {
  const left0 = segment * 2;
  const right0 = left0 + 1;
  const left1 = left0 + 2;
  const right1 = left0 + 3;
  indices.push(left0, right0, left1, right0, right1, left1);
}

export function roadEdges(s, half) {
  const pose = poseOf(s, 0, 0);
  return {
    left: {
      x: pose.x - pose.right.x * half,
      y: pose.y,
      z: pose.z - pose.right.z * half,
    },
    right: {
      x: pose.x + pose.right.x * half,
      y: pose.y,
      z: pose.z + pose.right.z * half,
    },
  };
}

// Heading decomposition from poseOf: along-track is cos(yaw), across-track is -sin(yaw).
export function alongFromYaw(yaw, speed) {
  return Math.cos(yaw) * speed;
}

export function lateralFromYaw(yaw, speed) {
  return -Math.sin(yaw) * speed;
}

export function yawFromLateral(latVel, speed) {
  const ratio = Math.max(-1, Math.min(1, latVel / Math.max(speed, 1)));
  return -Math.asin(ratio);
}

export function cameraRig(pose, cam) {
  const forward = pose.forward;
  return {
    position: {
      x: pose.x - forward.x * cam.back,
      y: pose.y + cam.height,
      z: pose.z - forward.z * cam.back,
    },
    look: {
      x: pose.x + forward.x * cam.lookAhead,
      y: pose.y + cam.lookUp,
      z: pose.z + forward.z * cam.lookAhead,
    },
  };
}
