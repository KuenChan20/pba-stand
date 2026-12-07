'use strict';
/* v7.31.0: Phase 2 Visuals & 3D Ball Run Polish — dual-stage golden spin ripple,
   pure-CSS burst speed vignette, overtake/rank callout, solo PB ghost rider,
   and Ball Run achievements (run_overtake5, run_nowrong, run_sub90). */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');
var theme = fs.readFileSync(path.join(root, 'js/theme.js'), 'utf8');
var pbr3d = fs.readFileSync(path.join(root, 'js/pbr-3d.js'), 'utf8');
var horse = fs.readFileSync(path.join(root, 'js/race3d/horse.js'), 'utf8');

// 1. Cache pins
assert.ok(/css\/style\.css\?v=\d+/.test(html), 'style.css numeric ?v=');
assert.ok(/js\/theme\.js\?v=\d+/.test(html), 'theme.js numeric ?v=');
assert.ok(/js\/app\.js\?v=\d+/.test(html), 'app.js numeric ?v=');
assert.ok(/js\/pbr-online\.js\?v=\d+/.test(html), 'pbr-online.js numeric ?v=');
assert.ok(/js\/pbr-3d\.js\?v=\d+/.test(html), 'pbr-3d.js numeric ?v=');

// 2. 3D golden spin ripple & ghost horse
assert.ok(horse.indexOf('rippleRing') >= 0 && horse.indexOf('pulseRing') >= 0, 'two-stage ripple rings');
assert.ok(horse.indexOf('export function createGhostHorse') >= 0, 'ghost horse factory');
assert.ok(horse.indexOf('userData.orbs') < 0, 'no forbidden userData.orbs');

assert.ok(pbr3d.indexOf('./race3d/horse.js?v=37') >= 0, 'pbr-3d imports horse.js?v=37');
assert.ok(pbr3d.indexOf('golden-burst') >= 0, 'pbr-3d toggles golden-burst');
assert.ok(pbr3d.indexOf('ghostHorse') >= 0 && pbr3d.indexOf('snap.ghostDist') >= 0, 'pbr-3d wires ghost rider');
assert.ok(pbr3d.indexOf('emitRing(playerPose, spin') < 0, 'no forbidden spin particle orbs');

// 3. CSS speed vignette, callout, PB chip
assert.ok(css.indexOf('.race-stage3d.golden-burst::after') >= 0, 'golden-burst vignette CSS');
assert.ok(css.indexOf('body.quiet-mode .race-stage3d::after') >= 0, 'quiet mode disables vignette');
assert.ok(css.indexOf('.race-rank-callout') >= 0, 'rank callout CSS');
assert.ok(css.indexOf('.race-pb-chip') >= 0, 'PB chip CSS');
assert.ok(html.indexOf('id="race-pb-chip"') >= 0, 'PB chip DOM');

// 4. Callouts, PB ghost & new achievements
assert.ok(app.indexOf('function showRaceRankCallout') >= 0, 'showRaceRankCallout');
assert.ok(app.indexOf('function playOvertakeTone') >= 0, 'playOvertakeTone');
assert.ok(app.indexOf('pba_run_ghost_v1') >= 0 && app.indexOf('function sampleGhostDist') >= 0, 'solo PB ghost storage & sampling');
assert.ok(online.indexOf('showRaceRankCallout') >= 0 && online.indexOf('onlineOvertakes') >= 0, 'online rank callout & overtakes');

['run_overtake5', 'run_nowrong', 'run_sub90'].forEach(function (id) {
  assert.ok(theme.indexOf('"' + id + '"') >= 0, 'theme achievement ' + id);
  assert.ok(app.indexOf("unlockAchv('" + id + "')") >= 0, 'app unlocks ' + id);
});

console.log('phase2 visuals 3d tests passed');
