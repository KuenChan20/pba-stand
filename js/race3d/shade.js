// v7.0 stylized PBR materials.
// The old toonMat() name is kept so existing meshes upgrade in place without
// touching every call site. Roughness/metalness are tuned per surface family.

const cache = new Map();

export function pbrMat(THREE, color, opts) {
  const o = opts || {};
  const roughness = o.roughness === undefined ? 0.72 : o.roughness;
  const metalness = o.metalness === undefined ? 0.04 : o.metalness;
  const key = color + "|" + roughness + "|" + metalness + (o.map ? "|map" : "");
  if (!cache.has(key)) {
    const material = new THREE.MeshStandardMaterial({
      color,
      map: o.map || null,
      roughness,
      metalness,
      envMapIntensity: 0.85,
    });
    cache.set(key, material);
  }
  return cache.get(key);
}

// Backwards-compatible alias used by horse.js and track.js.
export function toonMat(THREE, color) {
  return pbrMat(THREE, color);
}
