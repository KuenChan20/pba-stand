import { poseOf, pushRibbonIndices, roadEdges } from "./frame.js?v=29";
import { POST_LAT, ROAD_HALF, SHOULDER_HALF, TOTAL_LENGTH, scenerySpecs, stageTable } from "./course.js?v=30";
import { toonMat } from "./shade.js?v=27";

function hash01(n) {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function mergeGeos(THREE, geos) {
  const parts = geos.map((geometry) => (geometry.index ? geometry.toNonIndexed() : geometry));
  let length = 0;
  for (const geometry of parts) length += geometry.getAttribute("position").array.length;
  const positions = new Float32Array(length);
  const normals = new Float32Array(length);
  let cursor = 0;
  for (const geometry of parts) {
    const position = geometry.getAttribute("position").array;
    const normal = geometry.getAttribute("normal").array;
    positions.set(position, cursor);
    normals.set(normal, cursor);
    cursor += position.length;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  return geometry;
}

function canvasTexture(THREE, size, paint, repeat) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const draw = canvas.getContext("2d");
  const image = draw.createImageData(size, size);
  paint(image.data, size);
  draw.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  if (repeat) texture.repeat.set(repeat[0], repeat[1]);
  texture.anisotropy = 8;
  return texture;
}

function paintNoise(data, size, red, green, blue, amount) {
  for (let i = 0; i < size * size; i++) {
    const shade = 1 + (hash01(i + red) - 0.5) * amount;
    data[i * 4] = Math.min(255, red * shade);
    data[i * 4 + 1] = Math.min(255, green * shade);
    data[i * 4 + 2] = Math.min(255, blue * shade);
    data[i * 4 + 3] = 255;
  }
}

function roadMaps(THREE) {
  const size = 1024;
  const height = new Float32Array(size * size);
  const albedo = document.createElement("canvas");
  albedo.width = size;
  albedo.height = size;
  const draw = albedo.getContext("2d");
  const image = draw.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    const wave = Math.sin((y / size) * Math.PI * 2);
    const rutA = 0.38 + wave * 0.02;
    const rutB = 0.62 + wave * 0.018;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const i = y * size + x;
      let h = hash01(i + 4) * 0.22;
      const groove = (center) => Math.exp(-((u - center) * (u - center)) * 280);
      h -= groove(rutA) * 0.16;
      h -= groove(rutB) * 0.14;
      h += Math.exp(-(((u - 0.5) * 4.2) ** 2)) * 0.1;
      if (hash01(i * 3.7) > 0.94) h += 0.28;
      height[i] = h;
      /* v7.7.0: compacted dirt reads darker than the loose sand shoulder,
         so the racing line and its edges stay legible inside the chase camera. */
      const dust = 0.94 + h * 0.3;
      const pebble = hash01(i * 1.9) > 0.985 ? 1.08 : (hash01(i * 7.3) > 0.992 ? 0.6 : 1);
      image.data[i * 4] = Math.min(255, 178 * dust * pebble);
      image.data[i * 4 + 1] = Math.min(255, 141 * dust * pebble);
      image.data[i * 4 + 2] = Math.min(255, 98 * dust * pebble);
      image.data[i * 4 + 3] = 255;
    }
  }
  draw.putImageData(image, 0, 0);
  const map = new THREE.CanvasTexture(albedo);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 16;

  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = size;
  normalCanvas.height = size;
  const normalDraw = normalCanvas.getContext("2d");
  const normalImage = normalDraw.createImageData(size, size);
  const sample = (x, y) => height[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (sample(x - 1, y) - sample(x + 1, y)) * 2.1;
      const dy = (sample(x, y - 1) - sample(x, y + 1)) * 2.1;
      const length = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      normalImage.data[i] = (dx / length * 0.5 + 0.5) * 255;
      normalImage.data[i + 1] = (dy / length * 0.5 + 0.5) * 255;
      normalImage.data[i + 2] = (1 / length * 0.5 + 0.5) * 255;
      normalImage.data[i + 3] = 255;
    }
  }
  normalDraw.putImageData(normalImage, 0, 0);
  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.anisotropy = 16;

  /* v7.0.1 roughness map: grooves are smoother, dust/pebbles are rougher. */
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughDraw = roughCanvas.getContext("2d");
  const roughImage = roughDraw.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const value = Math.round(Math.max(0.62, Math.min(1, 0.86 - height[i] * 0.22)) * 255);
    roughImage.data[i * 4] = value;
    roughImage.data[i * 4 + 1] = value;
    roughImage.data[i * 4 + 2] = value;
    roughImage.data[i * 4 + 3] = 255;
  }
  roughDraw.putImageData(roughImage, 0, 0);
  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = 16;
  return { map, normalMap, roughnessMap };
}

function ribbonSamples() {
  const samples = [];
  for (let s = -48; s <= TOTAL_LENGTH + 70; s += 4) samples.push(s);
  return samples;
}

function buildRibbon(THREE, half, y, material, samples, tint) {
  const positions = [];
  const uvs = [];
  const colors = [];
  const indices = [];
  const color = new THREE.Color();
  for (let i = 0; i < samples.length; i++) {
    const edge = roadEdges(samples[i], half);
    positions.push(edge.left.x, edge.left.y + y, edge.left.z, edge.right.x, edge.right.y + y, edge.right.z);
    const v = samples[i] / 22;
    uvs.push(0, v, 1, v);
    if (tint) {
      tint(samples[i], color);
      colors.push(color.r, color.g, color.b, color.r, color.g, color.b);
    }
  }
  for (let i = 0; i < samples.length - 1; i++) pushRibbonIndices(indices, i);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  if (tint) geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  return mesh;
}

const bannerItems = [];

function paintLabel(canvas, text) {
  const draw = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  draw.clearRect(0, 0, width, height);
  draw.fillStyle = "#f4efe4";
  draw.fillRect(0, 0, width, height);
  draw.fillStyle = "#14110e";
  draw.fillRect(0, 0, width, 16);
  draw.fillRect(0, height - 16, width, 16);
  draw.fillRect(0, 0, 16, height);
  draw.fillRect(width - 16, 0, 16, height);
  draw.fillStyle = "#9a3d22";
  draw.fillRect(28, 26, width - 56, 7);
  draw.fillRect(28, height - 33, width - 56, 7);
  draw.fillStyle = "#14110e";
  draw.font = '900 76px "Noto Serif TC", "Songti TC", serif';
  draw.textAlign = "center";
  draw.textBaseline = "middle";
  draw.fillText(text, width / 2, height / 2 + 6);
}

function labelTexture(THREE, text) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 180;
  paintLabel(canvas, text);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  bannerItems.push({ canvas, text, texture });
  return texture;
}

function addBanner(THREE, scene, s, text) {
  const pose = poseOf(s, 0, 0);
  const group = new THREE.Group();
  group.position.set(pose.x, pose.y, pose.z);
  // Same yaw as a horse facing along the road, so local -Z is forward
  // and a default plane (facing local +Z) looks back toward the riders.
  group.rotation.y = pose.rotY;

  const wood = toonMat(THREE, 0x3a2a22);
  const postGeo = new THREE.BoxGeometry(0.38, 4.8, 0.38);
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(postGeo, wood);
    post.position.set(side * 13.2, 2.4, 0);
    post.castShadow = true;
    group.add(post);
  }
  const bar = new THREE.Mesh(new THREE.BoxGeometry(27, 0.22, 0.22), wood);
  bar.position.y = 4.7;
  bar.castShadow = true;
  group.add(bar);
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(24.6, 1.9, 0.08),
    toonMat(THREE, 0x14110e),
  );
  board.position.set(0, 3.45, 0);
  group.add(board);
  const cloth = new THREE.Mesh(
    new THREE.PlaneGeometry(24.2, 1.7),
    new THREE.MeshBasicMaterial({ map: labelTexture(THREE, text), side: THREE.FrontSide }),
  );
  cloth.position.set(0, 3.45, 0.06);
  group.add(cloth);
  scene.add(group);
}

function stageTintedGround(THREE) {
  const geometry = new THREE.PlaneGeometry(7000, 7000, 48, 48);
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const plains = new THREE.Color(0xcdb07a);
  const rock = new THREE.Color(0xd6b07c);
  const dusk = new THREE.Color(0xcaa670);
  const tint = new THREE.Color();
  const stages = stageTable();
  const rockStart = stages[0].end - 80;
  const sunStart = stages[1].end - 80;
  for (let i = 0; i < position.count; i++) {
    const s = position.getY(i);
    const intoRock = Math.max(0, Math.min(1, (s - rockStart) / 160));
    const intoSun = Math.max(0, Math.min(1, (s - sunStart) / 180));
    tint.copy(plains).lerp(rock, intoRock).lerp(dusk, intoSun);
    const n = 0.9 + hash01(i * 1.7) * 0.18;
    colors[i * 3] = tint.r * n;
    colors[i * 3 + 1] = tint.g * n;
    colors[i * 3 + 2] = tint.b * n;
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const map = canvasTexture(THREE, 256, (data, size) => paintNoise(data, size, 228, 222, 200, 0.09), [22, 22]);
  const material = new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 1, metalness: 0 });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.receiveShadow = true;
  return mesh;
}

function instanceProps(THREE, scene, geometry, material, items, place, shadow = false) {
  if (!items.length) return;
  const mesh = new THREE.InstancedMesh(geometry, material, items.length);
  mesh.frustumCulled = false;
  mesh.castShadow = !!shadow;
  mesh.receiveShadow = !!shadow;
  const dummy = new THREE.Object3D();
  for (let i = 0; i < items.length; i++) {
    place(dummy, items[i]);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  scene.add(mesh);
  return mesh;
}

function addMesas(THREE, scene, mesas) {
  const geometry = new THREE.CylinderGeometry(0.46, 0.5, 1, 6);
  geometry.translate(0, 0.5, 0);
  const near = [0xc6ae72, 0xc24b34, 0x8c3c52];
  const far = [0xb09662, 0x8e3a2c, 0x5e2844];
  for (const distant of [false, true]) {
    for (let hue = 0; hue < 3; hue++) {
      const items = mesas.filter((mesa) => mesa.far === distant && mesa.hue === hue);
      instanceProps(
        THREE,
        scene,
        geometry,
        toonMat(THREE, distant ? far[hue] : near[hue]),
        items,
        (dummy, mesa) => {
          const pose = poseOf(mesa.s, mesa.lat, 0);
          dummy.position.set(pose.x, pose.y + mesa.lift - 0.2, pose.z);
          dummy.rotation.set(0, pose.rotY, 0);
          dummy.scale.set(mesa.w, mesa.h, mesa.d);
        },
      );
    }
  }
}

function addTufts(THREE, scene, tufts) {
  const a = new THREE.PlaneGeometry(0.72, 0.58);
  const b = new THREE.PlaneGeometry(0.72, 0.58);
  a.translate(0, 0.29, 0);
  b.rotateY(Math.PI / 2);
  b.translate(0, 0.29, 0);
  const geometry = mergeGeos(THREE, [a, b]);
  const green = tufts.filter((tuft) => !tuft.dry);
  const dry = tufts.filter((tuft) => tuft.dry);
  const place = (dummy, tuft) => {
    const pose = poseOf(tuft.s, tuft.lat, 0);
    dummy.position.set(pose.x, pose.y + 0.02, pose.z);
    dummy.rotation.set(0, pose.rotY + tuft.s * 0.17, 0);
    dummy.scale.setScalar(tuft.scale);
  };
  const greenMat = toonMat(THREE, 0x7d8a40);
  const dryMat = toonMat(THREE, 0xc2ae68);
  greenMat.side = THREE.DoubleSide;
  dryMat.side = THREE.DoubleSide;
  instanceProps(THREE, scene, geometry, greenMat, green, place);
  instanceProps(THREE, scene, geometry, dryMat, dry, place);
}

function addRocks(THREE, scene, rocks) {
  const geometry = new THREE.DodecahedronGeometry(0.55, 0);
  const colors = [0x9a8b72, 0x8a4032, 0x6a463c];
  for (let hue = 0; hue < 3; hue++) {
    const items = rocks.filter((rock) => rock.hue === hue);
    instanceProps(THREE, scene, geometry, toonMat(THREE, colors[hue]), items, (dummy, rock) => {
      const pose = poseOf(rock.s, rock.lat, 0);
      dummy.position.set(pose.x, pose.y + rock.scale * 0.22, pose.z);
      dummy.rotation.set(hash01(rock.s) * 0.4, pose.rotY, hash01(rock.s + 2) * 0.5);
      dummy.scale.set(rock.scale * 1.3, rock.scale * 0.45, rock.scale);
    });
  }
}

function addTrees(THREE, scene, trees) {
  const trunk = new THREE.BoxGeometry(0.22, 2.7, 0.22);
  trunk.translate(0, 1.35, 0);
  const branchA = new THREE.BoxGeometry(1.25, 0.1, 0.1);
  branchA.translate(0.62, 0, 0);
  branchA.rotateZ(0.55);
  branchA.translate(0, 2.15, 0);
  const branchB = new THREE.BoxGeometry(0.95, 0.09, 0.09);
  branchB.translate(-0.48, 0, 0);
  branchB.rotateZ(-0.7);
  branchB.translate(0, 1.75, 0.04);
  const branchC = new THREE.BoxGeometry(0.55, 0.08, 0.08);
  branchC.translate(0.2, 0, 0);
  branchC.rotateZ(0.3);
  branchC.translate(0.05, 2.45, 0);
  const geometry = mergeGeos(THREE, [trunk, branchA, branchB, branchC]);
  const pale = trees.filter((tree) => !tree.dusk);
  const dusk = trees.filter((tree) => tree.dusk);
  const place = (dummy, tree) => {
    const pose = poseOf(tree.s, tree.lat, 0);
    dummy.position.set(pose.x, pose.y, pose.z);
    dummy.rotation.set(0, pose.rotY + tree.yaw, 0);
    dummy.scale.setScalar(tree.scale);
  };
  instanceProps(THREE, scene, geometry, toonMat(THREE, 0xd7cdb8), pale, place);
  instanceProps(THREE, scene, geometry, toonMat(THREE, 0x4e3428), dusk, place);
}

function addCacti(THREE, scene, cacti) {
  const trunk = new THREE.CylinderGeometry(0.22, 0.28, 1.8, 6);
  trunk.translate(0, 0.9, 0);
  const left = new THREE.CylinderGeometry(0.12, 0.14, 0.7, 5);
  left.translate(0, 0.35, 0);
  left.rotateZ(1.05);
  left.translate(-0.08, 1.15, 0);
  const right = new THREE.CylinderGeometry(0.12, 0.14, 0.62, 5);
  right.translate(0, 0.31, 0);
  right.rotateZ(-0.9);
  right.translate(0.1, 1.22, 0);
  const geometry = mergeGeos(THREE, [trunk, left, right]);
  instanceProps(THREE, scene, geometry, toonMat(THREE, 0x5d7044), cacti, (dummy, cactus) => {
    const pose = poseOf(cactus.s, cactus.lat, 0);
    dummy.position.set(pose.x, pose.y, pose.z);
    dummy.rotation.set(0, pose.rotY, 0);
    dummy.scale.setScalar(cactus.scale);
  });
}

function addMounds(THREE, scene, mounds) {
  const geometry = new THREE.SphereGeometry(1, 7, 5);
  const colors = [0xd8bb86, 0xcfae78, 0xc4a06c];
  for (let hue = 0; hue < 3; hue++) {
    const items = mounds.filter((mound) => mound.hue === hue);
    instanceProps(THREE, scene, geometry, toonMat(THREE, colors[hue]), items, (dummy, mound) => {
      const pose = poseOf(mound.s, mound.lat, 0);
      dummy.position.set(pose.x, pose.y + mound.r * 0.08, pose.z);
      dummy.rotation.set(0, pose.rotY, 0);
      dummy.scale.set(mound.r, mound.r * 0.32, mound.r * 0.85);
    });
  }
}

/* v7.0.6: four low-poly desert obstacles placed on the playable road. */
function addRoadProps(THREE, scene, props) {
  /* v7.0.7: more detail per prop (spines, corner bands, twigs, knots).
     The four InstancedMesh draw calls stay the same. */
  const saguaroParts = [
    new THREE.CapsuleGeometry(0.26, 1.35, 6, 12).translate(0, 1.0, 0),
    new THREE.CapsuleGeometry(0.16, 0.5, 5, 10).rotateZ(-Math.PI / 2.6).translate(-0.42, 1.28, 0),
    new THREE.CapsuleGeometry(0.15, 0.42, 5, 10).rotateZ(Math.PI / 2.5).translate(0.42, 1.12, 0),
  ];
  for (let i = 0; i < 10; i++) {
    const a = i * 2.399;
    saguaroParts.push(new THREE.ConeGeometry(0.035, 0.14, 4)
      .rotateZ(Math.cos(a) * 1.1)
      .rotateX(Math.sin(a) * 1.1)
      .translate(Math.cos(a) * 0.26, 0.55 + (i % 5) * 0.28, Math.sin(a) * 0.26));
  }
  saguaroParts.push(new THREE.SphereGeometry(0.1, 8, 6).translate(0, 1.83, 0));
  const crateParts = [
    new THREE.BoxGeometry(1, 0.86, 1).translate(0, 0.43, 0),
    new THREE.BoxGeometry(1.06, 0.1, 1.06).translate(0, 0.82, 0),
    new THREE.BoxGeometry(1.06, 0.08, 1.06).translate(0, 0.1, 0),
    new THREE.BoxGeometry(1.02, 0.06, 0.06).translate(0, 0.43, 0.51),
    new THREE.BoxGeometry(0.06, 0.06, 1.02).translate(0.51, 0.43, 0),
  ];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      crateParts.push(new THREE.BoxGeometry(0.055, 0.9, 0.055).translate(sx * 0.49, 0.43, sz * 0.49));
    }
  }
  const tumbleParts = [new THREE.DodecahedronGeometry(0.48, 1)];
  for (let i = 0; i < 8; i++) {
    tumbleParts.push(new THREE.BoxGeometry(0.045, 0.95, 0.045).rotateZ(i * 0.58).rotateY(i * 0.83));
  }
  const geos = {
    saguaro: mergeGeos(THREE, saguaroParts),
    crate: mergeGeos(THREE, crateParts),
    tumble: mergeGeos(THREE, tumbleParts),
    driftwood: mergeGeos(THREE, [
      new THREE.CylinderGeometry(0.16, 0.2, 1.5, 8).rotateZ(Math.PI / 2).translate(0, 0.22, 0),
      new THREE.CylinderGeometry(0.1, 0.14, 0.9, 7).rotateZ(Math.PI / 2 - 0.5).translate(0.2, 0.4, 0.08),
      new THREE.CylinderGeometry(0.05, 0.08, 0.7, 6).rotateZ(Math.PI / 2 + 0.7).translate(-0.35, 0.42, -0.12),
      new THREE.CylinderGeometry(0.05, 0.07, 0.6, 6).rotateZ(Math.PI / 2 - 0.8).translate(0.5, 0.34, 0.14),
    ]),
  };
  const colors = { saguaro: 0x527a45, crate: 0x8a6238, tumble: 0xa88a5c, driftwood: 0x92806a };
  const place = (dummy, prop) => {
    const pose = poseOf(prop.s, prop.lat, 0);
    dummy.position.set(pose.x, pose.y, pose.z);
    dummy.rotation.set(0, pose.rotY + prop.yaw, 0);
    dummy.scale.setScalar(prop.scale);
  };
  const kits = {};
  const groups = {};
  for (const kind of Object.keys(geos)) {
    groups[kind] = props.filter((prop) => prop.kind === kind);
    groups[kind].forEach((prop, i) => { prop.index = i; });
    kits[kind] = instanceProps(THREE, scene, geos[kind], toonMat(THREE, colors[kind]), groups[kind], place, true);
  }
  function restore() {
    const dummy = new THREE.Object3D();
    for (const kind of Object.keys(kits)) {
      const mesh = kits[kind];
      if (!mesh) continue;
      groups[kind].forEach((prop, i) => {
        place(dummy, prop);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  }
  return { props, meshes: kits, restore };
}

/* v7.2.0: poles stay fixed; the cloth instance matrices are animated by pbr-3d. */
/* v7.5.0: gold horseshoe pickups; pbr-3d spins them and hides consumed ones. */
function addBoostPads(THREE, scene, boosts) {
  if (!boosts.length) return null;
  const geo = mergeGeos(THREE, [
    new THREE.TorusGeometry(0.95, 0.1, 6, 20, Math.PI * 1.5).rotateX(Math.PI / 2),
    new THREE.SphereGeometry(0.19, 8, 6).translate(0, 0.16, 0),
  ]);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffd86a, transparent: true, opacity: 0.9,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, boosts.length);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const dummy = new THREE.Object3D();
  boosts.forEach((b, i) => {
    b.index = i;
    const pose = poseOf(b.s, b.lat, 0);
    dummy.position.set(pose.x, pose.y + 0.35, pose.z);
    dummy.rotation.set(0, pose.rotY, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  scene.add(mesh);

  /* v7.7.0: a soft vertical beam makes the pickup readable at race speed. */
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 128;
  const draw = canvas.getContext("2d");
  const grad = draw.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, "rgba(255,220,120,0)");
  grad.addColorStop(0.5, "rgba(255,226,140,0.75)");
  grad.addColorStop(1, "rgba(255,214,96,0)");
  draw.fillStyle = grad;
  draw.fillRect(0, 0, 32, 128);
  const beamTex = new THREE.CanvasTexture(canvas);
  beamTex.colorSpace = THREE.SRGBColorSpace;
  const beam = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1.7, 7),
    new THREE.MeshBasicMaterial({
      map: beamTex, transparent: true, opacity: 0.75,
      depthWrite: false, blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide, fog: false, toneMapped: false,
    }),
    boosts.length,
  );
  beam.frustumCulled = false;
  beam.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  boosts.forEach((b, i) => {
    const pose = poseOf(b.s, b.lat, 0);
    dummy.position.set(pose.x, pose.y + 3.5, pose.z);
    dummy.rotation.set(0, pose.rotY, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    beam.setMatrixAt(i, dummy.matrix);
  });
  beam.instanceMatrix.needsUpdate = true;
  scene.add(beam);
  return { boosts, mesh, beam };
}

function addWindFlags(THREE, scene, flags) {
  if (!flags.length) return null;
  const poleGeo = new THREE.CylinderGeometry(0.05, 0.07, 3.4, 6).translate(0, 1.7, 0);
  const clothGeo = new THREE.PlaneGeometry(1.5, 0.85).translate(0.75, 2.7, 0);
  const place = (dummy, flag) => {
    const pose = poseOf(flag.s, flag.lat, 0);
    dummy.position.set(pose.x, pose.y, pose.z);
    dummy.rotation.set(0, pose.rotY, 0);
    dummy.scale.setScalar(1);
  };
  instanceProps(THREE, scene, poleGeo, toonMat(THREE, 0x6c5a44), flags, place, true);
  const cloth = new THREE.InstancedMesh(
    clothGeo,
    new THREE.MeshBasicMaterial({ color: 0xe8d6a8, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }),
    flags.length,
  );
  cloth.frustumCulled = false;
  cloth.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const dummy = new THREE.Object3D();
  flags.forEach((flag, i) => { place(dummy, flag); dummy.updateMatrix(); cloth.setMatrixAt(i, dummy.matrix); });
  cloth.instanceMatrix.needsUpdate = true;
  scene.add(cloth);
  return { flags, cloth };
}

function addFences(THREE, scene) {
  const post = new THREE.BoxGeometry(0.16, 1.55, 0.16);
  post.translate(0, 0.72, 0);
  const cap = new THREE.BoxGeometry(0.48, 0.08, 0.12);
  cap.translate(0, 1.48, 0);
  const geometry = mergeGeos(THREE, [post, cap]);
  const stages = stageTable();
  const gates = stages.map((stage) => stage.end);
  const spots = [];
  for (let s = 12; s <= TOTAL_LENGTH; s += 14) {
    if (gates.some((gate) => Math.abs(gate - s) < 10)) continue;
    const stage = s < stages[0].end ? 0 : s < stages[1].end ? 1 : 2;
    if (stage === 1 && hash01(s) > 0.28) continue;
    if (hash01(s * 1.7) > 0.8) continue;
    spots.push([s, POST_LAT], [s, -POST_LAT]);
  }
  instanceProps(THREE, scene, geometry, toonMat(THREE, 0xe4d8c4), spots, (dummy, spot) => {
    const pose = poseOf(spot[0], spot[1], 0);
    dummy.position.set(pose.x, pose.y, pose.z);
    dummy.rotation.set((hash01(spot[0] + spot[1]) - 0.5) * 0.08, pose.rotY, (hash01(spot[0] * 2) - 0.5) * 0.14);
    dummy.scale.set(1, 0.85 + hash01(spot[0] + 4) * 0.35, 1);
  });
}

/* v7.7.0 authored track kit: visible edges, rhythm posts, gates, landmarks,
   a distant ridge and cloud bands. Everything repeated is instanced or merged
   so the whole kit costs ~18 draw calls, not hundreds. */

function buildEdgeStrip(THREE, lat, width, y, material, samples) {
  const positions = [];
  const indices = [];
  for (let i = 0; i < samples.length; i++) {
    const left = poseOf(samples[i], lat - width * 0.5, 0);
    const right = poseOf(samples[i], lat + width * 0.5, 0);
    positions.push(left.x, left.y + y, left.z, right.x, right.y + y, right.z);
  }
  for (let i = 0; i < samples.length - 1; i++) pushRibbonIndices(indices, i);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  return mesh;
}

function addTrackEdges(THREE, scene, samples) {
  /* Open desert: no rope fence, posts, or dark curbs. A wide, low sand lip
     is the only hint of a packed racing line. */
  const lip = new THREE.MeshStandardMaterial({ color: 0xc9a56a, roughness: 1, metalness: 0 });
  scene.add(buildEdgeStrip(THREE, -(ROAD_HALF + 1.6), 3.2, 0.04, lip, samples));
  scene.add(buildEdgeStrip(THREE, ROAD_HALF + 1.6, 3.2, 0.04, lip, samples));
}

/* v7.21.0: two faint wheel ruts plus a dashed centre line make the racing
   line readable without adding a dark "road" look to the desert. */
function addRoadMarkings(THREE, scene, samples) {
  const rutMat = new THREE.MeshBasicMaterial({ color: 0x8d6c46, transparent: true, opacity: 0.5, depthWrite: false });
  for (const lat of [-3.2, 3.2]) {
    const positions = [], indices = [];
    samples.forEach((s, i) => {
      const a = poseOf(s, lat - 0.45, 0), b = poseOf(s, lat + 0.45, 0);
      positions.push(a.x, a.y + 0.042, a.z, b.x, b.y + 0.042, b.z);
      if (i < samples.length - 1) {
        const k = i * 2;
        indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    scene.add(new THREE.Mesh(geo, rutMat));
  }
  const dummy = new THREE.Object3D();
  const dashGeo = new THREE.BoxGeometry(0.16, 0.02, 3.2);
  const dashMat = new THREE.MeshBasicMaterial({ color: 0xe8d6ae, transparent: true, opacity: 0.45, depthWrite: false });
  const spots = [];
  for (let s = 24; s < TOTAL_LENGTH - 20; s += 12) spots.push(s);
  const dashes = new THREE.InstancedMesh(dashGeo, dashMat, spots.length);
  spots.forEach((s, i) => {
    const p = poseOf(s, 0, 0);
    dummy.position.set(p.x, p.y + 0.046, p.z);
    dummy.rotation.set(0, p.rotY, 0);
    dummy.updateMatrix();
    dashes.setMatrixAt(i, dummy.matrix);
  });
  dashes.instanceMatrix.needsUpdate = true;
  scene.add(dashes);
}

/* v7.21.0: gold pennants lining the final 180 m give the finish a moment. */
function addFinishFlags(THREE, scene) {
  const geo = new THREE.BoxGeometry(0.1, 2.6, 0.1);
  const mat = new THREE.MeshStandardMaterial({ color: 0xc9a84c, roughness: 0.7, metalness: 0.1 });
  const spots = [];
  for (let s = TOTAL_LENGTH - 180; s < TOTAL_LENGTH - 10; s += 6) {
    spots.push([s, ROAD_HALF + 6], [s, -(ROAD_HALF + 6)]);
  }
  const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
  const dummy = new THREE.Object3D();
  spots.forEach(([s, lat], i) => {
    const p = poseOf(s, lat, 0);
    dummy.position.set(p.x, p.y + 1.3, p.z);
    dummy.rotation.set(0, p.rotY, 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = false;
  scene.add(mesh);
}

function addGates(THREE, scene) {
  /* Start and mid-stage text banners (STEEL BALL RUN / 第二段 / 第三段)
     were removed because the lettering read poorly. The finish arch stays. */
  const gates = [
    { s: TOTAL_LENGTH - 12, label: "終點" },
  ];
  const wood = toonMat(THREE, 0x4a3324);
  for (const gate of gates) {
    const pose = poseOf(gate.s, 0, 0);
    const group = new THREE.Group();
    group.position.set(pose.x, pose.y, pose.z);
    group.rotation.y = pose.rotY;
    const span = ROAD_HALF + 4;
    const frame = mergeGeos(THREE, [
      new THREE.BoxGeometry(0.5, 5.2, 0.5).translate(-span, 2.6, 0),
      new THREE.BoxGeometry(0.5, 5.2, 0.5).translate(span, 2.6, 0),
      new THREE.BoxGeometry(span * 2 + 0.6, 0.5, 0.5).translate(0, 5.0, 0),
    ]);
    group.add(new THREE.Mesh(frame, wood));
    const cloth = new THREE.Mesh(
      new THREE.PlaneGeometry(span * 1.25, 1.2),
      new THREE.MeshBasicMaterial({ map: labelTexture(THREE, gate.label), side: THREE.FrontSide }),
    );
    cloth.position.set(0, 4.05, 0.32);
    group.add(cloth);
    scene.add(group);
  }
}

function addLandmarks(THREE, scene) {
  const windmill = mergeGeos(THREE, [
    new THREE.CylinderGeometry(0.5, 1.3, 7, 7).translate(0, 3.5, 0),
    new THREE.BoxGeometry(8.5, 0.24, 0.24).translate(0, 7.3, 0),
    new THREE.BoxGeometry(0.24, 8.5, 0.24).translate(0, 7.3, 0),
    new THREE.BoxGeometry(6, 0.2, 0.2).rotateZ(0.78).translate(0, 7.3, 0),
    new THREE.BoxGeometry(6, 0.2, 0.2).rotateZ(-0.78).translate(0, 7.3, 0),
  ]);
  const arch = mergeGeos(THREE, [
    new THREE.BoxGeometry(2.4, 9, 3).translate(-4.5, 4.5, 0),
    new THREE.BoxGeometry(2.4, 9, 3).translate(4.5, 4.5, 0),
    new THREE.BoxGeometry(12, 2.3, 3.4).translate(0, 9.6, 0),
  ]);
  const town = mergeGeos(THREE, [
    new THREE.BoxGeometry(5, 4.4, 4).translate(-4, 2.2, 0),
    new THREE.BoxGeometry(3.6, 3.2, 3.4).translate(1.6, 1.6, 1.2),
    new THREE.BoxGeometry(3, 5.2, 3).translate(5.6, 2.6, -1),
    new THREE.BoxGeometry(8, 0.35, 0.35).rotateZ(0.12).translate(-3.8, 4.5, 2.1),
  ]);
  /* v7.21.0: bring the landmarks inside the fog envelope and scale them up —
     at 60–84 m with fog.far ~900 they were barely visible in a chase view. */
  const sets = [
    { geo: windmill, color: 0x6b5b47, spots: [[260, -52], [640, 58]] },
    { geo: arch, color: 0x9a6f4b, spots: [[1040, 48], [1410, -56]] },
    { geo: town, color: 0x5e5042, spots: [[1950, -50], [2280, 56], [2660, -60]] },
  ];
  const dummy = new THREE.Object3D();
  for (const set of sets) {
    const mesh = new THREE.InstancedMesh(set.geo, toonMat(THREE, set.color), set.spots.length);
    set.spots.forEach(([s, lat], i) => {
      const pose = poseOf(s, lat, 0);
      dummy.position.set(pose.x, pose.y, pose.z);
      dummy.rotation.set(0, pose.rotY + (i % 2 ? 0.5 : -0.4), 0);
      dummy.scale.setScalar(2.0 + (i % 3) * 0.25);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    scene.add(mesh);
  }
}

function addRidge(THREE, scene) {
  const positions = [];
  const segments = 64;
  const base = 560;
  for (let i = 0; i < segments; i++) {
    const a0 = (i / segments) * Math.PI * 2;
    const a1 = ((i + 1) / segments) * Math.PI * 2;
    const h0 = 14 + (hash01(i * 3.1) * 46);
    const h1 = 14 + (hash01((i + 1) * 3.1) * 46);
    const x0 = Math.cos(a0) * base;
    const z0 = Math.sin(a0) * base;
    const x1 = Math.cos(a1) * base;
    const z1 = Math.sin(a1) * base;
    positions.push(x0, -6, z0, x0, h0, z0, x1, -6, z1);
    positions.push(x0, h0, z0, x1, h1, z1, x1, -6, z1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  const material = new THREE.MeshBasicMaterial({
    color: 0xb59a78, side: THREE.DoubleSide, fog: false, depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -0.5;
  scene.add(mesh);
  return mesh;
}

function addClouds(THREE, scene) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const draw = canvas.getContext("2d");
  /* Elliptical falloff in normalised UV: the old radial gradient left the
     top and bottom canvas edges opaque, which showed as a hard rectangle. */
  const img = draw.createImageData(256, 64);
  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 256; x++) {
      const dx = (x - 128) / 128;
      const dy = (y - 32) / 32;
      const r = Math.sqrt(dx * dx + dy * dy);
      const a = Math.max(0, 1 - r) ** 1.6;
      const i = (y * 256 + x) * 4;
      img.data[i] = 255;
      img.data[i + 1] = 250;
      img.data[i + 2] = 236;
      img.data[i + 3] = Math.round(215 * a);
    }
  }
  draw.putImageData(img, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      map: texture, transparent: true, opacity: 0.26, depthWrite: false,
      fog: false, toneMapped: false, side: THREE.DoubleSide,
    }),
    6,
  );
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 6; i++) {
    const a = i * 1.13 + 0.4;
    dummy.position.set(Math.cos(a) * 430, 95 + (i % 3) * 28, Math.sin(a) * 430);
    dummy.lookAt(0, dummy.position.y, 0);
    dummy.scale.set(120 + (i % 3) * 40, 22 + (i % 2) * 10, 1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.renderOrder = -0.4;
  scene.add(mesh);
  return mesh;
}

export function buildWorld(THREE, scene) {
  scene.add(stageTintedGround(THREE));

  const samples = ribbonSamples();
  const road = roadMaps(THREE);
  const stages = stageTable();
  const rockStart = stages[0].end - 80;
  const sunStart = stages[1].end - 80;
  const shoulderPlains = new THREE.Color(0xd2b47a);
  const shoulderRock = new THREE.Color(0xdcb884);
  const shoulderDusk = new THREE.Color(0xd0aa78);
  const shoulder = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 });
  const tintShoulder = (s, color) => {
    const intoRock = Math.max(0, Math.min(1, (s - rockStart) / 160));
    const intoSun = Math.max(0, Math.min(1, (s - sunStart) / 180));
    color.copy(shoulderPlains).lerp(shoulderRock, intoRock).lerp(shoulderDusk, intoSun);
  };
  const roadMat = new THREE.MeshStandardMaterial({
    map: road.map,
    normalMap: road.normalMap,
    roughnessMap: road.roughnessMap,
    roughness: 0.92,
    metalness: 0,
    normalScale: new THREE.Vector2(0.34, 0.34),
  });
  scene.add(buildRibbon(THREE, SHOULDER_HALF, 0.02, shoulder, samples, tintShoulder));
  scene.add(buildRibbon(THREE, ROAD_HALF, 0.035, roadMat, samples));

  const specs = scenerySpecs();
  addMounds(THREE, scene, specs.mounds);
  addCacti(THREE, scene, specs.cacti);
  addTufts(THREE, scene, specs.tufts);
  const propKit = addRoadProps(THREE, scene, specs.roadProps || []);
  const windFlags = addWindFlags(THREE, scene, specs.flags || []);
  const boostKit = addBoostPads(THREE, scene, specs.boosts || []);
  addTrackEdges(THREE, scene, samples);
  addRoadMarkings(THREE, scene, samples);
  addFinishFlags(THREE, scene);
  addGates(THREE, scene);
  addLandmarks(THREE, scene);
  const ridge = addRidge(THREE, scene);
  const clouds = addClouds(THREE, scene);

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(18, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xffe2b0, fog: false }),
  );
  scene.add(sun);

  function repaintBanners() {
    for (const item of bannerItems) {
      paintLabel(item.canvas, item.text);
      item.texture.needsUpdate = true;
    }
  }

  return { sun, repaintBanners, propKit, windFlags, boostKit, ridge, clouds };
}
