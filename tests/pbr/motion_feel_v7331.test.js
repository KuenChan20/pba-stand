'use strict';
/* v7.33.1: Articulated 2-joint horse legs, steering bank, impact recoil,
   cel hit-flash, instanced 3D shatter debris, WebAudio crash/pickup SFX,
   impact vignette, and full doc sync (ARCHITECTURE + RACE3D + GAME_DESIGN). */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
var pbr3d = fs.readFileSync(path.join(root, 'js/pbr-3d.js'), 'utf8');
var horse = fs.readFileSync(path.join(root, 'js/race3d/horse.js'), 'utf8');
var particles = fs.readFileSync(path.join(root, 'js/race3d/particles.js'), 'utf8');
var arch = fs.readFileSync(path.join(root, 'docs/ARCHITECTURE.md'), 'utf8');
var raceDoc = fs.readFileSync(path.join(root, 'docs/RACE3D.md'), 'utf8');
var designDoc = fs.readFileSync(path.join(root, 'docs/GAME_DESIGN.txt'), 'utf8');

// 1. Cache pins
assert.ok(html.indexOf('css/style.css?v=125') >= 0, 'style.css?v=125');
assert.ok(html.indexOf('js/pbr-3d.js?v=55') >= 0, 'pbr-3d.js?v=55');

// 2. 2-joint horse legs, steering bank, recoil & isolated hit-flash
assert.ok(horse.indexOf('legUpper') >= 0 && horse.indexOf('legLower') >= 0, '2-joint leg geometries');
assert.ok(horse.indexOf('upperPivot') >= 0 && horse.indexOf('lowerPivot') >= 0, '2-joint leg pivots');
assert.ok(horse.indexOf('bankAngle') >= 0 && horse.indexOf('recoil') >= 0 && horse.indexOf('hitFlash') >= 0, 'bank, recoil & hit-flash');
assert.ok(horse.indexOf('coat.clone()') >= 0 && horse.indexOf('cloth.clone()') >= 0, 'player hit-flash clones materials');

// 3. Instanced shatter debris pool
assert.ok(particles.indexOf('export const DEBRIS_MAX = 96') >= 0, 'debris pool constant');
assert.ok(particles.indexOf('export function createDebris') >= 0 && particles.indexOf('burst') >= 0, 'createDebris factory');

// 4. Wiring in pbr-3d + CSS impact vignette
assert.ok(pbr3d.indexOf('createDebris(THREE, scene)') >= 0 && pbr3d.indexOf('debris.burst(') >= 0, 'pbr-3d fires shatter debris');
assert.ok(pbr3d.indexOf('playImpactSfx') >= 0 && pbr3d.indexOf('playPickupSfx') >= 0, 'WebAudio impact & pickup SFX');
assert.ok(pbr3d.indexOf("stage.classList.toggle(\"hit-flash\"") >= 0, 'toggles impact edge vignette');
assert.ok(pbr3d.indexOf('horse.setInk(true)') >= 0, 'visible horses keep cel outlines');
assert.ok(css.indexOf('.race-stage3d.hit-flash::before') >= 0, 'hit-flash CSS vignette');
assert.ok(css.indexOf('body.quiet-mode .race-stage3d::before') >= 0, 'quiet-mode disables hit-flash vignette');

// 5. Docs sync
assert.ok(arch.indexOf('| v7.33.1 |') >= 0, 'ARCHITECTURE.md includes v7.33.1');
assert.ok(raceDoc.indexOf('v7.33.1') >= 0, 'RACE3D.md updated to v7.33.1');
assert.ok(designDoc.indexOf('v7.33.1') >= 0, 'GAME_DESIGN.txt updated to v7.33.1');

console.log('motion feel v7331 tests passed');
