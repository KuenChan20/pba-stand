'use strict';
/* v7.33.0 Route A: Stylized cel-shaded 3D horses, Monument Valley canyons,
   trail signposts, upright golden horseshoes, and cel-shaded dust puffs. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var pbr3d = fs.readFileSync(path.join(root, 'js/pbr-3d.js'), 'utf8');
var shade = fs.readFileSync(path.join(root, 'js/race3d/shade.js'), 'utf8');
var horse = fs.readFileSync(path.join(root, 'js/race3d/horse.js'), 'utf8');
var track = fs.readFileSync(path.join(root, 'js/race3d/track.js'), 'utf8');
var particles = fs.readFileSync(path.join(root, 'js/race3d/particles.js'), 'utf8');

// 1. Cache pins
assert.ok(html.indexOf('js/pbr-3d.js?v=54') >= 0, 'pbr-3d.js?v=54');
assert.ok(pbr3d.indexOf('./race3d/horse.js?v=38') >= 0, 'horse.js?v=38');
assert.ok(pbr3d.indexOf('./race3d/particles.js?v=30') >= 0, 'particles.js?v=30');
assert.ok(pbr3d.indexOf('./race3d/track.js?v=37') >= 0, 'track.js?v=37');
assert.ok(horse.indexOf('./shade.js?v=28') >= 0, 'horse imports shade.js?v=28');
assert.ok(track.indexOf('./shade.js?v=28') >= 0, 'track imports shade.js?v=28');

// 2. Toon shaders & cel outlines
assert.ok(shade.indexOf('THREE.MeshToonMaterial') >= 0, 'uses MeshToonMaterial');
assert.ok(shade.indexOf('THREE.DataTexture') >= 0 && shade.indexOf('THREE.NearestFilter') >= 0, 'nearest-filtered toon gradient');
assert.ok(shade.indexOf('export function celOutlineMat') >= 0, 'shared sepia ink outline material');

// 3. Sculpted horses & riders
assert.ok(horse.indexOf('horseBarrelGeo') >= 0 && horse.indexOf('LatheGeometry') >= 0, 'LatheGeometry equine barrel');
assert.ok(horse.indexOf('taperedTube') >= 0 && horse.indexOf('CatmullRomCurve3') >= 0, 'tapered spline neck & tail');
assert.ok(horse.indexOf('haloRings') >= 0 && horse.indexOf('userData.orbs') < 0, '3D golden halo rings without orbs');
assert.ok(horse.indexOf('hairPivot') >= 0 && horse.indexOf('basePos') >= 0, 'anime hair & live cape billow');

// 4. Monument Valley canyons, signposts, horseshoes & dust
assert.ok(track.indexOf('mesaTexture') >= 0 && track.indexOf('addMesas(THREE, scene, specs.mesas') >= 0, 'stratified canyons rendered');
assert.ok(track.indexOf('addSignposts(THREE, scene)') >= 0, 'trail signposts rendered');
assert.ok(track.indexOf('Math.PI * 0.825') >= 0 && track.indexOf('pose.y + 1.35') >= 0, 'upright 3D golden horseshoes');
assert.ok(track.indexOf('no wheel-rut grooves') >= 0, 'no wheel-rut grooves invariant kept');
assert.ok(particles.indexOf('lobes') >= 0 && particles.indexOf('DUST_MAX = 520') >= 0, 'stylized cel dust cloud puffs');

// 5. English-primary topic names across app & online lobby
var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');
var cardFn = app.slice(app.indexOf('function runTopicCardHTML'), app.indexOf('function renderRunTopicPick'));
assert.ok(cardFn.indexOf('topic-name-en') >= 0 && cardFn.indexOf('topic-name-zh') < 0, 'topic picker card uses English title only');
assert.ok(app.indexOf('item.topic.en || item.topic.zh || tid') >= 0, 'solo race HUD leads with English topic names');
assert.ok(online.indexOf('topic.en || topic.zh || tid') >= 0, 'online lobby pills lead with English topic names');

console.log('route A cel3d tests passed');
