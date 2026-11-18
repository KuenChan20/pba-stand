import { poseOf, pushRibbonIndices, roadEdges } from "./frame.js";
import { POST_LAT, ROAD_HALF, SHOULDER_HALF, TOTAL_LENGTH, scenerySpecs, stageTable } from "./course.js";
import { toonMat } from "./shade.js";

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
  texture.anisotropy = 4;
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
  const size = 512;
  const height = new Float32Array(size * size);
  const albedo = document.createElement("canvas");
  albedo.width = size;
  albedo.height = size;
  const draw = albedo.getContext("2d");
  const image = draw.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    const wave = Math.sin((y / size) * Math.PI * 2);
    const rutA = 0.34 + wave * 0.012;
    const rutB = 0.67 + wave * 0.01;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const i = y * size + x;
      let h = hash01(i + 4) * 0.22;
      const groove = (center) => Math.exp(-((u - center) * (u - center)) * 900);
      h -= groove(rutA) * 0.7;
      h -= groove(rutB) * 0.62;
      h += Math.exp(-(((u - 0.5) * 6.5) ** 2)) * 0.18;
      if (hash01(i * 3.7) > 0.94) h += 0.28;
      height[i] = h;
      const dust = 0.78 + h * 0.55;
      const pebble = hash01(i * 1.9) > 0.96 ? 0.75 : 1;
      image.data[i * 4] = Math.min(255, 156 * dust * pebble);
      image.data[i * 4 + 1] = Math.min(255, 96 * dust * pebble);
      image.data[i * 4 + 2] = Math.min(255, 54 * dust * pebble);
      image.data[i * 4 + 3] = 255;
    }
  }
  draw.putImageData(image, 0, 0);
  const map = new THREE.CanvasTexture(albedo);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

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
  normalMap.anisotropy = 8;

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
  roughnessMap.anisotropy = 8;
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
    positions.push(edge.left.x, y, edge.left.z, edge.right.x, y, edge.right.z);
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
  group.position.set(pose.x, 0, pose.z);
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
  const plains = new THREE.Color(0xa7a04a);
  const rock = new THREE.Color(0xc45a34);
  const dusk = new THREE.Color(0x8e3a38);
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
  const map = canvasTexture(THREE, 256, (data, size) => paintNoise(data, size, 226, 220, 196, 0.18), [18, 18]);
  const material = new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 1, metalness: 0 });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.receiveShadow = true;
  return mesh;
}

function instanceProps(THREE, scene, geometry, material, items, place) {
  if (!items.length) return;
  const mesh = new THREE.InstancedMesh(geometry, material, items.length);
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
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
          dummy.position.set(pose.x, mesa.lift - 0.2, pose.z);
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
    dummy.position.set(pose.x, 0.02, pose.z);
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
      dummy.position.set(pose.x, rock.scale * 0.22, pose.z);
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
    dummy.position.set(pose.x, 0, pose.z);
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
    dummy.position.set(pose.x, 0, pose.z);
    dummy.rotation.set(0, pose.rotY, 0);
    dummy.scale.setScalar(cactus.scale);
  });
}

function addMounds(THREE, scene, mounds) {
  const geometry = new THREE.SphereGeometry(1, 7, 5);
  const colors = [0xc6b078, 0xb15a3c, 0x8a4038];
  for (let hue = 0; hue < 3; hue++) {
    const items = mounds.filter((mound) => mound.hue === hue);
    instanceProps(THREE, scene, geometry, toonMat(THREE, colors[hue]), items, (dummy, mound) => {
      const pose = poseOf(mound.s, mound.lat, 0);
      dummy.position.set(pose.x, mound.r * 0.08, pose.z);
      dummy.rotation.set(0, pose.rotY, 0);
      dummy.scale.set(mound.r, mound.r * 0.32, mound.r * 0.85);
    });
  }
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
    dummy.position.set(pose.x, 0, pose.z);
    dummy.rotation.set((hash01(spot[0] + spot[1]) - 0.5) * 0.08, pose.rotY, (hash01(spot[0] * 2) - 0.5) * 0.14);
    dummy.scale.set(1, 0.85 + hash01(spot[0] + 4) * 0.35, 1);
  });
}

export function buildWorld(THREE, scene) {
  scene.add(stageTintedGround(THREE));

  const samples = ribbonSamples();
  const road = roadMaps(THREE);
  const stages = stageTable();
  const rockStart = stages[0].end - 80;
  const sunStart = stages[1].end - 80;
  const shoulderPlains = new THREE.Color(0xb5a64e);
  const shoulderRock = new THREE.Color(0xc4623a);
  const shoulderDusk = new THREE.Color(0x944240);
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
    normalScale: new THREE.Vector2(0.55, 0.55),
  });
  const centerMap = canvasTexture(THREE, 256, (data, size) => paintNoise(data, size, 186, 132, 78, 0.2));
  const center = new THREE.MeshStandardMaterial({
    map: centerMap,
    roughness: 1,
    metalness: 0,
  });
  scene.add(buildRibbon(THREE, SHOULDER_HALF, 0.02, shoulder, samples, tintShoulder));
  scene.add(buildRibbon(THREE, ROAD_HALF, 0.035, roadMat, samples));
  scene.add(buildRibbon(THREE, ROAD_HALF * 0.29, 0.05, center, samples));

  const specs = scenerySpecs();
  addMesas(THREE, scene, specs.mesas);
  addTufts(THREE, scene, specs.tufts);
  addRocks(THREE, scene, specs.rocks);
  addTrees(THREE, scene, specs.trees);
  addCacti(THREE, scene, specs.cacti);
  addMounds(THREE, scene, specs.mounds);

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

  return { sun, repaintBanners };
}
