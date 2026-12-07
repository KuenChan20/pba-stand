// v7.33.0 Route A — Anime cel-shading (MeshToonMaterial + DataTexture bands + sepia ink outline).
// Metallic trims (gold buckles/spurs) stay MeshStandardMaterial for specular gleam.

const cache = new Map();
const gradients = new Map();
let outlineCache = null;

function toonGradient(THREE, bands) {
  const count = bands === 3 ? 3 : 4;
  if (gradients.has(count)) return gradients.get(count);
  const bytes = count === 3
    ? new Uint8Array([105, 195, 255])
    : new Uint8Array([92, 162, 224, 255]);
  const tex = new THREE.DataTexture(bytes, bytes.length, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  gradients.set(count, tex);
  return tex;
}

export function toonMat(THREE, color, opts) {
  const o = opts || {};
  const bands = o.bands === 3 ? 3 : 4;
  const side = o.side || THREE.FrontSide;
  const em = o.emissive !== undefined ? o.emissive : 0x000000;
  const emi = o.emissiveIntensity !== undefined ? o.emissiveIntensity : 0;
  const vc = !!o.vertexColors;
  const key = `toon|${color}|${bands}|${side}|${em}|${emi}|${vc}|${o.map ? o.map.uuid : ''}`;
  if (!cache.has(key)) {
    cache.set(key, new THREE.MeshToonMaterial({
      color,
      gradientMap: toonGradient(THREE, bands),
      map: o.map || null,
      emissive: em,
      emissiveIntensity: emi,
      side,
      vertexColors: vc,
    }));
  }
  return cache.get(key);
}

export function pbrMat(THREE, color, opts) {
  const o = opts || {};
  const metalness = o.metalness === undefined ? 0.04 : o.metalness;
  if (metalness >= 0.5) {
    const roughness = o.roughness === undefined ? 0.28 : o.roughness;
    const em = o.emissive !== undefined ? o.emissive : 0x3a2604;
    const emi = o.emissiveIntensity !== undefined ? o.emissiveIntensity : 0.28;
    const key = `metal|${color}|${roughness}|${metalness}|${em}|${emi}|${o.map ? o.map.uuid : ''}`;
    if (!cache.has(key)) {
      cache.set(key, new THREE.MeshStandardMaterial({
        color,
        map: o.map || null,
        roughness,
        metalness,
        envMapIntensity: 1.0,
        emissive: em,
        emissiveIntensity: emi,
      }));
    }
    return cache.get(key);
  }
  return toonMat(THREE, color, o);
}

export function celOutlineMat(THREE, color) {
  if (!color && outlineCache) return outlineCache;
  const hex = color || 0x1a110b;
  const key = `ink|${hex}`;
  if (!cache.has(key)) {
    const mat = new THREE.MeshBasicMaterial({
      color: hex,
      side: THREE.BackSide,
    });
    cache.set(key, mat);
    if (!color) outlineCache = mat;
  }
  return cache.get(key);
}
