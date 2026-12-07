function puffTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 96;
  const draw = canvas.getContext("2d");
  draw.clearRect(0, 0, 96, 96);
  /* Stylized anime cel-shaded dust cloud lobes (crisp cream top + warm shadow underside). */
  const lobes = [
    [48, 52, 22],
    [32, 56, 15],
    [64, 56, 15],
    [40, 38, 16],
    [57, 40, 14],
  ];
  draw.fillStyle = "rgba(180, 134, 88, 0.36)";
  for (const [cx, cy, r] of lobes) {
    draw.beginPath();
    draw.arc(cx, cy + 4, r + 2.5, 0, Math.PI * 2);
    draw.fill();
  }
  draw.fillStyle = "rgba(255, 245, 224, 0.94)";
  for (const [cx, cy, r] of lobes) {
    draw.beginPath();
    draw.arc(cx, cy, r, 0, Math.PI * 2);
    draw.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Max instanced dust quads. qualityCap scales the live budget down from this. */
export const DUST_MAX = 520;

export function createDust(THREE, scene) {
  const count = DUST_MAX;
  const geometry = new THREE.PlaneGeometry(0.9, 0.9);
  const material = new THREE.MeshBasicMaterial({
    map: puffTexture(THREE),
    color: 0xffffff,
    transparent: true,
    depthWrite: false,
    opacity: 0.38,
  });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.renderOrder = 2;
  scene.add(mesh);

  const hoofColor = new THREE.Color(0xe8d3ae);
  const goldColor = new THREE.Color(0xffd979);
  const creamColor = new THREE.Color(0xfff2d0);
  const parts = [];
  for (let i = 0; i < count; i++) {
    parts.push({
      life: 0,
      hidden: true,
      max: 1,
      x: 0,
      y: -40,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      gold: 0,
      base: 0.4,
    });
  }
  const dummy = new THREE.Object3D();
  let cursor = 0;
  /* Live emit/update window. qualityCap shrinks this so low-end iPads
     skip matrix work on parked instances above the budget. */
  let budget = count;

  // InstancedMesh matrices start as identity, which would show all 520 quads
  // at the origin. Park every instance off-camera once, then only touch the
  // ones that are actually alive (see update below).
  dummy.position.set(0, -40, 0);
  dummy.scale.setScalar(0.001);
  dummy.rotation.set(0, 0, 0);
  dummy.updateMatrix();
  for (let i = 0; i < count; i++) mesh.setMatrixAt(i, dummy.matrix);
  mesh.instanceMatrix.needsUpdate = true;

  function parkAt(i) {
    const particle = parts[i];
    if (particle.hidden && particle.life <= 0) return false;
    dummy.position.set(0, -40, 0);
    dummy.scale.setScalar(0.001);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, hoofColor);
    particle.life = 0;
    particle.hidden = true;
    return true;
  }

  function setBudget(n) {
    const next = Math.max(0, Math.min(count, n | 0));
    if (next === budget) return budget;
    let dirty = false;
    if (next < budget) {
      for (let i = next; i < budget; i++) {
        if (parkAt(i)) dirty = true;
      }
    }
    budget = next;
    if (cursor >= budget) cursor = 0;
    if (dirty) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
    return budget;
  }

  function emit(x, y, z, vx, vy, vz, life, gold) {
    if (budget <= 0) return;
    const particle = parts[cursor];
    cursor = (cursor + 1) % budget;
    particle.life = life;
    particle.max = life;
    particle.x = x;
    particle.y = y;
    particle.z = z;
    particle.vx = vx;
    particle.vy = vy;
    particle.vz = vz;
    particle.gold = gold ? (cursor % 2 === 0 ? 1 : 2) : 0;
    /* Hoof dust a bit bigger so speed reads; gold stays brighter. */
    particle.base = gold ? 0.58 : 0.48;
    particle.hidden = false;
  }

  function update(dt, camera) {
    let dirty = false;
    for (let i = 0; i < budget; i++) {
      const particle = parts[i];
      if (particle.life <= 0) {
        if (particle.hidden) continue; // already parked — skip matrix + colour work
        // It just died: park it once, then leave it alone until re-emitted.
        if (parkAt(i)) dirty = true;
        continue;
      }
      particle.life -= dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.z += particle.vz * dt;
      particle.vy -= (particle.gold ? 1.05 : 3.1) * dt;
      const fade = Math.max(particle.life, 0) / particle.max;
      const age = 1 - fade;
      dummy.position.set(particle.x, particle.y, particle.z);
      /* Grow + slight sideways stretch as it ages so the puff reads as
         motion, not a static ball. Gold drifts longer / softer. */
      const grow = particle.gold ? 1.15 : 0.85;
      const size = particle.base + age * grow;
      const stretch = 1 + age * (particle.gold ? 0.35 : 0.55);
      dummy.scale.set(size * stretch, size * (2 - stretch) * 0.92, 1);
      dummy.lookAt(camera.position);
      const tint = particle.gold === 1 ? goldColor : particle.gold === 2 ? creamColor : hoofColor;
      mesh.setColorAt(i, tint);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      dirty = true;
    }
    if (dirty) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }

  return {
    emit,
    update,
    setBudget,
    getBudget() { return budget; },
    maxCount: count,
  };
}
