function puffTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const draw = canvas.getContext("2d");
  const gradient = draw.createRadialGradient(32, 32, 2, 32, 32, 30);
  gradient.addColorStop(0, "rgba(255,255,255,0.92)");
  gradient.addColorStop(0.42, "rgba(255,255,255,0.38)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  draw.fillStyle = gradient;
  draw.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createDust(THREE, scene) {
  const count = 520;
  const geometry = new THREE.PlaneGeometry(0.85, 0.85);
  const material = new THREE.MeshBasicMaterial({
    map: puffTexture(THREE),
    color: 0xffffff,
    transparent: true,
    depthWrite: false,
    opacity: 0.34,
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

  // InstancedMesh matrices start as identity, which would show all 520 quads
  // at the origin. Park every instance off-camera once, then only touch the
  // ones that are actually alive (see update below).
  dummy.position.set(0, -40, 0);
  dummy.scale.setScalar(0.001);
  dummy.rotation.set(0, 0, 0);
  dummy.updateMatrix();
  for (let i = 0; i < count; i++) mesh.setMatrixAt(i, dummy.matrix);
  mesh.instanceMatrix.needsUpdate = true;

  function emit(x, y, z, vx, vy, vz, life, gold) {
    const particle = parts[cursor];
    cursor = (cursor + 1) % count;
    particle.life = life;
    particle.max = life;
    particle.x = x;
    particle.y = y;
    particle.z = z;
    particle.vx = vx;
    particle.vy = vy;
    particle.vz = vz;
    particle.gold = gold ? (cursor % 2 === 0 ? 1 : 2) : 0;
    particle.base = gold ? 0.55 : 0.42;
    particle.hidden = false;
  }

  function update(dt, camera) {
    let dirty = false;
    for (let i = 0; i < count; i++) {
      const particle = parts[i];
      if (particle.life <= 0) {
        if (particle.hidden) continue; // already parked — skip matrix + colour work
        // It just died: park it once, then leave it alone until re-emitted.
        dummy.position.set(0, -40, 0);
        dummy.scale.setScalar(0.001);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        mesh.setColorAt(i, hoofColor);
        particle.hidden = true;
        dirty = true;
        continue;
      }
      particle.life -= dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.z += particle.vz * dt;
      particle.vy -= (particle.gold ? 1.15 : 3.4) * dt;
      const fade = Math.max(particle.life, 0) / particle.max;
      dummy.position.set(particle.x, particle.y, particle.z);
      const grow = particle.gold ? 1.05 : 0.7;
      dummy.scale.setScalar(particle.base + (1 - fade) * grow);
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

  return { emit, update };
}
