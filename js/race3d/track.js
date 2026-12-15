// v7.33.0 Route A — Cel-shaded Monument Valley desert canyons, sunlit sand road,
// trail signposts, saguaro cacti, and upright 3D glowing golden horseshoes.

import { poseOf, pushRibbonIndices, roadEdges } from "./frame.js?v=29";
import { POST_LAT, ROAD_HALF, SHOULDER_HALF, TOTAL_LENGTH, scenerySpecs, stageTable } from "./course.js?v=34";
import { toonMat, celOutlineMat } from "./shade.js?v=30";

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
  const uvs = new Float32Array((length / 3) * 2);
  const hasUv = parts.every((geometry) => geometry.getAttribute("uv"));
  let cursor = 0;
  let uvCursor = 0;
  for (const geometry of parts) {
    const position = geometry.getAttribute("position").array;
    const normal = geometry.getAttribute("normal").array;
    positions.set(position, cursor);
    normals.set(normal, cursor);
    if (hasUv) {
      const uv = geometry.getAttribute("uv").array;
      uvs.set(uv, uvCursor);
      uvCursor += uv.length;
    }
    cursor += position.length;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  if (hasUv) geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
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

/* Stratified Monument Valley sandstone bands + subtle vertical cliff erosion streaks. */
function mesaTexture(THREE) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#e6d8cc";
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 6) {
    const h = 4 + Math.floor(hash01(y * 1.7) * 8);
    const tone = 195 + Math.floor(hash01(y * 3.1) * 58);
    const warm = Math.min(255, tone + 16);
    const cool = Math.max(150, tone - 26);
    ctx.fillStyle = `rgb(${warm},${tone},${cool})`;
    ctx.fillRect(0, y, size, h);
  }
  ctx.fillStyle = "rgba(40,18,12,0.10)";
  for (let x = 0; x < size; x += 14) {
    if (hash01(x * 2.3) > 0.45) {
      ctx.fillRect(x, 0, 2 + Math.floor(hash01(x) * 4), size);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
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
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      /* v7.25.2: no wheel-rut grooves — they read as a dark pit down the lane. */
      const ripple = Math.sin((y * 0.045) + (x * 0.014) + Math.sin(x * 0.025) * 1.6) * 0.055;
      let h = hash01(i + 4) * 0.14 + ripple;
      if (hash01(i * 3.7) > 0.94) h += 0.18;
      height[i] = h;
      const nx = Math.abs((x / size) - 0.5) * 2;
      const centerGlow = 1.06 - nx * 0.08;
      const dust = (0.97 + h * 0.22) * centerGlow;
      const pebble = hash01(i * 1.9) > 0.988 ? 1.07 : (hash01(i * 7.3) > 0.994 ? 0.68 : 1);
      image.data[i * 4] = Math.min(255, 224 * dust * pebble);
      image.data[i * 4 + 1] = Math.min(255, 184 * dust * pebble);
      image.data[i * 4 + 2] = Math.min(255, 128 * dust * pebble);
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
      const dx = (sample(x - 1, y) - sample(x + 1, y)) * 1.8;
      const dy = (sample(x, y - 1) - sample(x, y + 1)) * 1.8;
      const length = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      normalImage.data[i] = ((dx / length) * 0.5 + 0.5) * 255;
      normalImage.data[i + 1] = ((dy / length) * 0.5 + 0.5) * 255;
      normalImage.data[i + 2] = ((1 / length) * 0.5 + 0.5) * 255;
      normalImage.data[i + 3] = 255;
    }
  }
  normalDraw.putImageData(normalImage, 0, 0);
  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.anisotropy = 16;

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughDraw = roughCanvas.getContext("2d");
  const roughImage = roughDraw.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const value = Math.round(Math.max(0.68, Math.min(1, 0.88 - height[i] * 0.2)) * 255);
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

function stageTintedGround(THREE) {
  const geometry = new THREE.PlaneGeometry(7000, 7000, 48, 48);
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const plains = new THREE.Color(0xddb57a);
  const rock = new THREE.Color(0xdc9a68);
  const dusk = new THREE.Color(0xd28a58);
  const tint = new THREE.Color();
  const stages = stageTable();
  const rockStart = stages[0].end - 80;
  const sunStart = stages[1].end - 80;
  for (let i = 0; i < position.count; i++) {
    const s = position.getY(i);
    const intoRock = Math.max(0, Math.min(1, (s - rockStart) / 160));
    const intoSun = Math.max(0, Math.min(1, (s - sunStart) / 180));
    tint.copy(plains).lerp(rock, intoRock).lerp(dusk, intoSun);
    const n = 0.92 + hash01(i * 1.7) * 0.14;
    colors[i * 3] = tint.r * n;
    colors[i * 3 + 1] = tint.g * n;
    colors[i * 3 + 2] = tint.b * n;
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const map = canvasTexture(THREE, 256, (data, size) => paintNoise(data, size, 238, 224, 198, 0.08), [22, 22]);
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

/* Sculpted stratified Monument Valley canyon mesas + cel outline pass on near cliffs. */
function addMesas(THREE, scene, mesas) {
  if (!mesas.length) return;
  const talus = new THREE.CylinderGeometry(0.46, 0.68, 0.34, 9);
  talus.translate(0, 0.17, 0);
  const cliff = new THREE.CylinderGeometry(0.36, 0.45, 0.56, 8);
  cliff.rotateY(0.28);
  cliff.translate(0, 0.58, 0);
  const caprock = new THREE.CylinderGeometry(0.32, 0.38, 0.16, 7);
  caprock.translate(0, 0.92, 0);
  const spire = new THREE.CylinderGeometry(0.18, 0.30, 0.42, 6);
  spire.translate(0.28, 0.28, 0.14);
  const geometry = mergeGeos(THREE, [talus, cliff, caprock, spire]);

  const strataTex = mesaTexture(THREE);
  const ink = celOutlineMat(THREE);
  const near = [0xd46a42, 0xc84c30, 0x9e3a46];
  const far = [0xb8684c, 0x9b4538, 0x6f3246];

  for (const distant of [false, true]) {
    for (let hue = 0; hue < 3; hue++) {
      const items = mesas.filter((mesa) => mesa.far === distant && mesa.hue === hue);
      if (!items.length) continue;
      const mat = toonMat(THREE, distant ? far[hue] : near[hue], { map: distant ? null : strataTex });
      instanceProps(
        THREE,
        scene,
        geometry,
        mat,
        items,
        (dummy, mesa) => {
          const pose = poseOf(mesa.s, mesa.lat, 0);
          dummy.position.set(pose.x, pose.y + mesa.lift - 0.3, pose.z);
          dummy.rotation.set(0, pose.rotY + mesa.s * 0.11, 0);
          dummy.scale.set(mesa.w, mesa.h, mesa.d);
        },
      );
      if (!distant) {
        instanceProps(
          THREE,
          scene,
          geometry,
          ink,
          items,
          (dummy, mesa) => {
            const pose = poseOf(mesa.s, mesa.lat, 0);
            dummy.position.set(pose.x, pose.y + mesa.lift - 0.3, pose.z);
            dummy.rotation.set(0, pose.rotY + mesa.s * 0.11, 0);
            dummy.scale.set(mesa.w * 1.03, mesa.h * 1.025, mesa.d * 1.03);
          },
        );
      }
    }
  }
}

function addTufts(THREE, scene, tufts) {
  const a = new THREE.PlaneGeometry(0.84, 0.66);
  const b = new THREE.PlaneGeometry(0.84, 0.66);
  a.translate(0, 0.33, 0);
  b.rotateY(Math.PI / 2);
  b.translate(0, 0.33, 0);
  const geometry = mergeGeos(THREE, [a, b]);
  const green = tufts.filter((tuft) => !tuft.dry);
  const dry = tufts.filter((tuft) => tuft.dry);
  const place = (dummy, tuft) => {
    const pose = poseOf(tuft.s, tuft.lat, 0);
    dummy.position.set(pose.x, pose.y + 0.02, pose.z);
    dummy.rotation.set(0, pose.rotY + tuft.s * 0.17, 0);
    dummy.scale.setScalar(tuft.scale);
  };
  const greenMat = toonMat(THREE, 0x6f9442, { bands: 3, side: THREE.DoubleSide });
  const dryMat = toonMat(THREE, 0xc8ae62, { bands: 3, side: THREE.DoubleSide });
  instanceProps(THREE, scene, geometry, greenMat, green, place);
  instanceProps(THREE, scene, geometry, dryMat, dry, place);
}

function addRocks(THREE, scene, rocks) {
  if (!rocks.length) return;
  const geometry = new THREE.DodecahedronGeometry(0.65, 0);
  const colors = [0xb2704a, 0xa84e34, 0x86423c];
  for (let hue = 0; hue < 3; hue++) {
    const items = rocks.filter((rock) => rock.hue === hue);
    instanceProps(THREE, scene, geometry, toonMat(THREE, colors[hue]), items, (dummy, rock) => {
      const pose = poseOf(rock.s, rock.lat, 0);
      dummy.position.set(pose.x, pose.y + rock.scale * 0.25, pose.z);
      dummy.rotation.set(hash01(rock.s) * 0.4, pose.rotY, hash01(rock.s + 2) * 0.5);
      dummy.scale.set(rock.scale * 1.5, rock.scale * 0.65, rock.scale * 1.15);
    });
  }
}

function addTrees(THREE, scene, trees) {
  if (!trees.length) return;
  const trunk = new THREE.CylinderGeometry(0.10, 0.16, 2.6, 7).translate(0, 1.3, 0);
  const branchA = new THREE.CylinderGeometry(0.05, 0.09, 1.25, 6).rotateZ(-0.95).translate(0.48, 2.0, 0);
  const branchB = new THREE.CylinderGeometry(0.05, 0.08, 1.0, 6).rotateZ(0.88).translate(-0.42, 1.75, 0.04);
  const geometry = mergeGeos(THREE, [trunk, branchA, branchB]);
  const pale = trees.filter((tree) => !tree.dusk);
  const dusk = trees.filter((tree) => tree.dusk);
  const place = (dummy, tree) => {
    const pose = poseOf(tree.s, tree.lat, 0);
    dummy.position.set(pose.x, pose.y, pose.z);
    dummy.rotation.set(0, pose.rotY + tree.yaw, 0);
    dummy.scale.setScalar(tree.scale);
  };
  instanceProps(THREE, scene, geometry, toonMat(THREE, 0xcab998), pale, place);
  instanceProps(THREE, scene, geometry, toonMat(THREE, 0x5c3b2c), dusk, place);
}

/* Sculpted rounded cel-shaded saguaro cacti along the verge. */
function addCacti(THREE, scene, cacti) {
  const trunk = new THREE.CapsuleGeometry(0.24, 1.6, 6, 10).translate(0, 1.0, 0);
  const left = new THREE.CapsuleGeometry(0.15, 0.56, 5, 8).rotateZ(0.55).translate(-0.36, 1.24, 0);
  const right = new THREE.CapsuleGeometry(0.14, 0.48, 5, 8).rotateZ(-0.52).translate(0.35, 1.14, 0);
  const geometry = mergeGeos(THREE, [trunk, left, right]);
  instanceProps(THREE, scene, geometry, toonMat(THREE, 0x4d8a48, { bands: 3 }), cacti, (dummy, cactus) => {
    const pose = poseOf(cactus.s, cactus.lat, 0);
    dummy.position.set(pose.x, pose.y, pose.z);
    dummy.rotation.set(0, pose.rotY, 0);
    dummy.scale.setScalar(cactus.scale);
  });
}

/* Classic western dual-plank wooden trail signposts along the sand verge (1 InstancedMesh). */
function addSignposts(THREE, scene) {
  const post = new THREE.BoxGeometry(0.20, 3.2, 0.20).translate(0, 1.6, 0);
  const plankA = new THREE.BoxGeometry(1.75, 0.34, 0.10).rotateY(0.12).translate(0.24, 2.75, 0);
  const plankB = new THREE.BoxGeometry(1.55, 0.30, 0.10).rotateY(-0.18).translate(-0.22, 2.28, 0.04);
  const cap = new THREE.BoxGeometry(0.28, 0.10, 0.28).translate(0, 3.22, 0);
  const geometry = mergeGeos(THREE, [post, plankA, plankB, cap]);
  const spots = [];
  for (let s = 64; s < TOTAL_LENGTH - 50; s += 120) {
    const side = Math.floor(s / 120) % 2 === 0 ? -1 : 1;
    spots.push({ s, lat: side * (ROAD_HALF + 3.8), yaw: side > 0 ? -0.35 : 0.35 });
  }
  instanceProps(THREE, scene, geometry, toonMat(THREE, 0x6b452a, { bands: 3 }), spots, (dummy, spot) => {
    const pose = poseOf(spot.s, spot.lat, 0);
    dummy.position.set(pose.x, pose.y, pose.z);
    dummy.rotation.set(0, pose.rotY + spot.yaw, 0);
    dummy.scale.setScalar(1.0);
  });
}

function addMounds(THREE, scene, mounds) {
  const geometry = new THREE.SphereGeometry(1, 9, 6);
  const colors = [0xdfb87e, 0xd8a86a, 0xcc965e];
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

function addRoadProps(THREE, scene, props) {
  const saguaroParts = [
    new THREE.CapsuleGeometry(0.26, 1.35, 6, 12).translate(0, 1.0, 0),
    new THREE.CapsuleGeometry(0.16, 0.5, 5, 10).rotateZ(-Math.PI / 2.6).translate(-0.42, 1.28, 0),
    new THREE.CapsuleGeometry(0.15, 0.42, 5, 10).rotateZ(Math.PI / 2.5).translate(0.42, 1.12, 0),
  ];
  for (let i = 0; i < 10; i++) {
    const a = i * 2.399;
    saguaroParts.push(
      new THREE.ConeGeometry(0.035, 0.14, 4)
        .rotateZ(Math.cos(a) * 1.1)
        .rotateX(Math.sin(a) * 1.1)
        .translate(Math.cos(a) * 0.26, 0.55 + (i % 5) * 0.28, Math.sin(a) * 0.26),
    );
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
  const colors = { saguaro: 0x4d8a48, crate: 0x9b6836, tumble: 0xb68d58, driftwood: 0x8c7054 };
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

/* Chunky upright 3D glowing lucky horseshoes + soft sunbeam aura. */
function addBoostPads(THREE, scene, boosts) {
  if (!boosts.length) return null;
  const arc = new THREE.TorusGeometry(0.72, 0.145, 10, 24, Math.PI * 1.35).rotateZ(Math.PI * 0.825);
  const heelL = new THREE.BoxGeometry(0.24, 0.24, 0.30).translate(-0.61, 0.38, 0);
  const heelR = new THREE.BoxGeometry(0.24, 0.24, 0.30).translate(0.61, 0.38, 0);
  const geo = mergeGeos(THREE, [arc, heelL, heelR]);

  const mat = toonMat(THREE, 0xffdf59, {
    bands: 3,
    emissive: 0xc27b10,
    emissiveIntensity: 0.72,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, boosts.length);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const dummy = new THREE.Object3D();
  boosts.forEach((b, i) => {
    b.index = i;
    const pose = poseOf(b.s, b.lat, 0);
    dummy.position.set(pose.x, pose.y + 1.35, pose.z);
    dummy.rotation.set(0, pose.rotY, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  scene.add(mesh);

  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 128;
  const draw = canvas.getContext("2d");
  const grad = draw.createRadialGradient(32, 64, 4, 32, 64, 42);
  grad.addColorStop(0, "rgba(255,244,178,0.85)");
  grad.addColorStop(0.45, "rgba(255,212,92,0.42)");
  grad.addColorStop(1, "rgba(255,190,48,0)");
  draw.fillStyle = grad;
  draw.fillRect(0, 0, 64, 128);
  const beamTex = new THREE.CanvasTexture(canvas);
  beamTex.colorSpace = THREE.SRGBColorSpace;
  const beam = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(2.6, 5.2),
    new THREE.MeshBasicMaterial({
      map: beamTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false,
    }),
    boosts.length,
  );
  beam.frustumCulled = false;
  beam.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  boosts.forEach((b, i) => {
    const pose = poseOf(b.s, b.lat, 0);
    dummy.position.set(pose.x, pose.y + 2.2, pose.z);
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
  instanceProps(THREE, scene, poleGeo, toonMat(THREE, 0x6b452a), flags, place, true);
  const cloth = new THREE.InstancedMesh(
    clothGeo,
    new THREE.MeshBasicMaterial({ color: 0xf4dca4, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }),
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
  const lip = new THREE.MeshStandardMaterial({ color: 0xd4a468, roughness: 1, metalness: 0 });
  scene.add(buildEdgeStrip(THREE, -(ROAD_HALF + 1.6), 3.2, 0.04, lip, samples));
  scene.add(buildEdgeStrip(THREE, ROAD_HALF + 1.6, 3.2, 0.04, lip, samples));
}

/* v7.25.2: dark wheel-rut strips removed (read as a pit). Only a light
   dashed centre guide remains for heading. */
function addRoadMarkings(THREE, scene, samples) {
  const dummy = new THREE.Object3D();
  const dashGeo = new THREE.BoxGeometry(0.16, 0.02, 2.8);
  const dashMat = new THREE.MeshBasicMaterial({ color: 0xf4e4be, transparent: true, opacity: 0.34, depthWrite: false });
  const spots = [];
  for (let s = 24; s < TOTAL_LENGTH - 20; s += 16) spots.push(s);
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

function addFinishFlags(THREE, scene) {
  const geo = new THREE.BoxGeometry(0.1, 2.6, 0.1);
  const mat = new THREE.MeshStandardMaterial({ color: 0xf0c954, roughness: 0.6, metalness: 0.25 });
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
  const gates = [{ s: TOTAL_LENGTH - 12, label: "終點" }];
  const wood = toonMat(THREE, 0x5c3a24);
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
  const sets = [
    { geo: windmill, color: 0x7b5c42, spots: [[260, -52], [640, 58]] },
    { geo: arch, color: 0xb86240, spots: [[1040, 48], [1410, -56]] },
    { geo: town, color: 0x6c5340, spots: [[1950, -50], [2280, 56], [2660, -60]] },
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
    const h0 = 18 + hash01(i * 3.1) * 52;
    const h1 = 18 + hash01((i + 1) * 3.1) * 52;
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
    color: 0xb67452,
    side: THREE.DoubleSide,
    fog: false,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -0.5;

  const farPos = [];
  const farBase = 640;
  for (let i = 0; i < segments; i++) {
    const a0 = (i / segments) * Math.PI * 2;
    const a1 = ((i + 1) / segments) * Math.PI * 2;
    const h0 = 30 + hash01(i * 5.7 + 9.1) * 68;
    const h1 = 30 + hash01((i + 1) * 5.7 + 9.1) * 68;
    const x0 = Math.cos(a0) * farBase;
    const z0 = Math.sin(a0) * farBase;
    const x1 = Math.cos(a1) * farBase;
    const z1 = Math.sin(a1) * farBase;
    farPos.push(x0, -8, z0, x0, h0, z0, x1, -8, z1);
    farPos.push(x0, h0, z0, x1, h1, z1, x1, -8, z1);
  }
  const farGeo = new THREE.BufferGeometry();
  farGeo.setAttribute("position", new THREE.Float32BufferAttribute(farPos, 3));
  farGeo.computeVertexNormals();
  const farMesh = new THREE.Mesh(
    farGeo,
    new THREE.MeshBasicMaterial({
      color: 0x8a647a,
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
      fog: false,
      depthWrite: false,
    })
  );
  farMesh.frustumCulled = false;
  farMesh.renderOrder = -0.6;
  mesh.add(farMesh);

  scene.add(mesh);
  return mesh;
}

/* Layered painterly western anime cloud banks. */
function addClouds(THREE, scene) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 256, 96);
  const puffs = [
    [68, 56, 44, 24],
    [116, 42, 54, 32],
    [164, 52, 46, 26],
    [198, 62, 32, 18],
  ];
  for (const [cx, cy, rx, ry] of puffs) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy + 5, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 206, 148, 0.72)";
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.94, ry * 0.9, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 248, 232, 0.92)";
    ctx.fill();
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      fog: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    }),
    8,
  );
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 8; i++) {
    const a = i * 0.78 + 0.35;
    dummy.position.set(Math.cos(a) * 430, 88 + (i % 3) * 24, Math.sin(a) * 430);
    dummy.lookAt(0, dummy.position.y, 0);
    dummy.scale.set(130 + (i % 3) * 38, 36 + (i % 2) * 12, 1);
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
  const shoulderPlains = new THREE.Color(0xe0b678);
  const shoulderRock = new THREE.Color(0xde9e6a);
  const shoulderDusk = new THREE.Color(0xd68c5a);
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
    roughness: 0.94,
    metalness: 0,
    normalScale: new THREE.Vector2(0.28, 0.28),
  });
  scene.add(buildRibbon(THREE, SHOULDER_HALF, 0.02, shoulder, samples, tintShoulder));
  scene.add(buildRibbon(THREE, ROAD_HALF, 0.035, roadMat, samples));

  const specs = scenerySpecs();
  addMesas(THREE, scene, specs.mesas || []);
  addMounds(THREE, scene, specs.mounds || []);
  addRocks(THREE, scene, specs.rocks || []);
  addTrees(THREE, scene, specs.trees || []);
  addCacti(THREE, scene, specs.cacti || []);
  addTufts(THREE, scene, specs.tufts || []);
  addSignposts(THREE, scene);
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
    new THREE.SphereGeometry(20, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xffe6a8, fog: false }),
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
