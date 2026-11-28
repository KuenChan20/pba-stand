'use strict';
/* v7.22.0: stage corridor, crosswind drift, arc bonus and same-topic retry. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const course = read('js/race3d/course.js');
const drive = read('js/race3d/drive.js');
const pbr3d = read('js/pbr-3d.js');
const app = read('js/app.js');
const html = read('index.html');

assert.ok(course.indexOf('STAGE_PLAY_HALF = [26, 22, 19]') >= 0, 'stage corridor values');
assert.ok(course.indexOf('export function playHalfAt') >= 0, 'playHalfAt helper');
assert.ok(course.indexOf('group,') >= 0, 'boost pads carry an arc group');

assert.ok(drive.indexOf('stepSteer(rider, dt, steer, stumble, halfLimit)') >= 0, 'stepSteer half limit');
assert.ok(drive.indexOf('course.js?v=30') >= 0, 'drive imports course v30');

assert.ok(pbr3d.indexOf('playHalfAt(playerS)') >= 0, '3D uses the stage corridor');
assert.ok(pbr3d.indexOf('crossWind') >= 0, 'crosswind drift');
assert.ok(pbr3d.indexOf('arcPending') >= 0, 'arc completion state');
assert.ok(pbr3d.indexOf('return 0.78;') >= 0, 'outer sand penalty');
assert.ok(pbr3d.indexOf('course.js?v=30') >= 0, '3D imports course v30');
assert.ok(pbr3d.indexOf('drive.js?v=31') >= 0, '3D imports drive v31');
assert.ok(pbr3d.indexOf('track.js?v=32') >= 0, '3D imports track v32');

assert.ok(app.indexOf('nearStreak') >= 0, 'near-miss streak state');
assert.ok(app.indexOf('ARC +1 KM') >= 0, 'arc bonus float');
assert.ok(app.indexOf('LAST_RUN_CUSTOM') >= 0, 'same-topic retry');
assert.ok(html.indexOf('id="btn-run-change"') >= 0, 'change-topic button');
assert.ok(html.indexOf('js/app.js?v=109') >= 0, 'app cache');
assert.ok(html.indexOf('js/pbr-3d.js?v=42') >= 0, '3d cache');

console.log('gameplay tuning tests passed');
