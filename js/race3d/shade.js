// Shared cel ramp. Values stay linear so the bands stay hard under ACES.

let gradient = null;
const cache = new Map();

export function toonGradient(THREE) {
  if (gradient) return gradient;
  const data = new Uint8Array([
    118, 118, 118, 255,
    176, 176, 176, 255,
    222, 222, 222, 255,
    255, 255, 255, 255,
  ]);
  gradient = new THREE.DataTexture(data, 4, 1);
  gradient.magFilter = THREE.NearestFilter;
  gradient.minFilter = THREE.NearestFilter;
  gradient.wrapS = THREE.ClampToEdgeWrapping;
  gradient.wrapT = THREE.ClampToEdgeWrapping;
  gradient.generateMipmaps = false;
  gradient.colorSpace = THREE.LinearSRGBColorSpace;
  gradient.needsUpdate = true;
  return gradient;
}

export function toonMat(THREE, color) {
  if (!cache.has(color)) {
    cache.set(color, new THREE.MeshToonMaterial({
      color,
      gradientMap: toonGradient(THREE),
    }));
  }
  return cache.get(color);
}
