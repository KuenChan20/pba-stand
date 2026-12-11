'use strict';
/* v7.35.0: 3D Ball Run x Hamon alignment regression checks. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
var pbr3d = fs.readFileSync(path.join(root, 'js/pbr-3d.js'), 'utf8');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');

assert.ok(html.indexOf('css/style.css?v=129') >= 0, 'style.css?v=129');
assert.ok(html.indexOf('js/app.js?v=131') >= 0, 'app.js?v=131');
assert.ok(html.indexOf('js/pbr-online.js?v=50') >= 0, 'pbr-online.js?v=50');
assert.ok(html.indexOf('js/pbr-3d.js?v=57') >= 0, 'pbr-3d.js?v=57');
['race-speed-chip', 'race-sand-warn', 'pbr-speed-chip', 'pbr-sand-warn'].forEach(function (id) {
  assert.ok(html.indexOf('id="' + id + '"') >= 0, 'DOM id ' + id);
});

[
  'triggerHitstop', 'flashLight', 'lockReticle', 'telegraphRings',
  'windStreaks', 'spawnWorldSfx', 'lastSkyKey', 'stickAbort', 'playBumpSfx',
  'sandWarnId',
].forEach(function (sym) {
  assert.ok(pbr3d.indexOf(sym) >= 0, 'pbr-3d symbol ' + sym);
});
var hoofFn = pbr3d.slice(pbr3d.indexOf('function playHoof()'), pbr3d.indexOf('function playImpactSfx'));
assert.ok(hoofFn.indexOf('raceAudioCtx()') >= 0, 'playHoof respects quiet-mode via raceAudioCtx');

['--cd-pct', 'is-ready', 'is-cooling'].forEach(function (tok) {
  assert.ok(app.indexOf(tok) >= 0, 'app.js cooldown token ' + tok);
  assert.ok(online.indexOf(tok) >= 0, 'pbr-online.js cooldown token ' + tok);
});
assert.ok(online.indexOf("speedId: 'pbr-speed-num'") >= 0, 'ONLINE_HOST speedId');
assert.ok(online.indexOf("sandWarnId: 'pbr-sand-warn'") >= 0, 'ONLINE_HOST sandWarnId');

[
  '.race-vfx-layer', '.race-world-sfx', '@keyframes raceSpeedPulse',
  '.race-speed-chip', '.race-sand-warn', '#screen-pbr-race .quiz-option',
].forEach(function (sel) {
  assert.ok(css.indexOf(sel) >= 0, 'style.css selector ' + sel);
});

console.log('hamon_align_v735 tests passed');
