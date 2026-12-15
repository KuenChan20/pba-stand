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
  const rimCol = o.rimColor !== undefined ? o.rimColor : 0xffe4a8;
  const rimStr = o.rimStrength !== undefined ? o.rimStrength : 0.34;
  const rimPow = o.rimPower !== undefined ? o.rimPower : 2.6;
  const shTint = o.shadowTint !== undefined ? o.shadowTint : 0x281e44;
  const shStr = o.shadowStrength !== undefined ? o.shadowStrength : 0.22;
  const nMap = o.normalMap || null;
  const nScale = o.normalScale || (nMap ? new THREE.Vector2(1, 1) : null);
  const key = `toon|${color}|${bands}|${side}|${em}|${emi}|${vc}|${rimCol}|${rimStr}|${rimPow}|${shTint}|${shStr}|${o.map ? o.map.uuid : ''}|${nMap ? nMap.uuid : ''}`;
  if (!cache.has(key)) {
    const matOpts = {
      color,
      gradientMap: toonGradient(THREE, bands),
      map: o.map || null,
      emissive: em,
      emissiveIntensity: emi,
      side,
      vertexColors: vc,
    };
    if (nMap) {
      matOpts.normalMap = nMap;
      matOpts.normalScale = nScale;
    }
    const mat = new THREE.MeshToonMaterial(matOpts);
    mat.customProgramCacheKey = () => 'pba-toon-rim-v1';
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uPbaRimColor = { value: new THREE.Color(rimCol) };
      shader.uniforms.uPbaRimStrength = { value: rimStr };
      shader.uniforms.uPbaRimPower = { value: rimPow };
      shader.uniforms.uPbaShadowTint = { value: new THREE.Color(shTint) };
      shader.uniforms.uPbaShadowStrength = { value: shStr };
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          '#include <common>\nuniform vec3 uPbaRimColor;\nuniform float uPbaRimStrength;\nuniform float uPbaRimPower;\nuniform vec3 uPbaShadowTint;\nuniform float uPbaShadowStrength;'
        )
        .replace(
          '#include <opaque_fragment>',
          'float pbaLum = dot(outgoingLight, vec3(0.299, 0.587, 0.114));\nfloat pbaSh = 1.0 - smoothstep(0.06, 0.38, pbaLum);\noutgoingLight = mix(outgoingLight, outgoingLight * 0.78 + uPbaShadowTint * 0.35, pbaSh * uPbaShadowStrength);\nfloat pbaRim = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), uPbaRimPower) * uPbaRimStrength;\noutgoingLight += uPbaRimColor * pbaRim;\n#include <opaque_fragment>'
        );
    };
    cache.set(key, mat);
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
    mat.customProgramCacheKey = () => 'pba-ink-outline-v1';
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\ntransformed += normalize(normal) * 0.008;'
      );
    };
    cache.set(key, mat);
    if (!color) outlineCache = mat;
  }
  return cache.get(key);
}

let glowTexCache = null;
export function glowTexture(THREE) {
  if (glowTexCache) return glowTexCache;
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.24, 'rgba(255,255,255,0.72)');
  g.addColorStop(0.58, 'rgba(255,255,255,0.22)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  glowTexCache = tex;
  return tex;
}

export function makeGlowSprite(THREE, color = 0xffd760, scale = 2.5, opacity = 0.8, opts = {}) {
  const mat = new THREE.SpriteMaterial({
    map: glowTexture(THREE),
    color,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    fog: opts.fog !== undefined ? opts.fog : true,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.setScalar(scale);
  sprite.userData.baseScale = scale;
  sprite.userData.baseOpacity = opacity;
  return sprite;
}
