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

function assertNumericCache(src, rel, label) {
  var re = new RegExp(String(rel).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\?v=(\\d+)');
  var m = String(src).match(re);
  assert.ok(m, (label || rel) + ' has numeric ?v=');
  return m[1];
}

assert.ok(course.indexOf('STAGE_PLAY_HALF = [32, 30, 28]') >= 0, 'stage corridor values');
assert.ok(course.indexOf('export function playHalfAt') >= 0, 'playHalfAt helper');
assert.ok(course.indexOf('group,') >= 0, 'boost pads carry an arc group');

assert.ok(drive.indexOf('stepSteer(rider, dt, steer, stumble, halfLimit)') >= 0, 'stepSteer half limit');
var courseV = assertNumericCache(drive, 'course.js', 'drive imports course');

assert.ok(pbr3d.indexOf('playHalfAt(playerS)') >= 0, '3D uses the stage corridor');
assert.ok(pbr3d.indexOf('crossWind') >= 0, 'crosswind drift');
assert.ok(pbr3d.indexOf('arcPending') >= 0, 'arc completion state');
assert.ok(pbr3d.indexOf('return 0.78;') >= 0, 'outer sand penalty');
assert.strictEqual(assertNumericCache(pbr3d, 'course.js', '3D imports course'), courseV, 'drive/3d course ?v= agree');
assertNumericCache(pbr3d, 'drive.js', '3D imports drive');
assertNumericCache(pbr3d, 'horse.js', '3D imports horse');
assertNumericCache(pbr3d, 'track.js', '3D imports track');
assert.ok(pbr3d.indexOf('goldenIgniteAt') >= 0, 'golden ignite VFX');
assert.ok(pbr3d.indexOf('draftFactor = draft') < 0, 'draft multiplier removed');
assert.ok(pbr3d.indexOf('horsePool') >= 0, 'smaller horse pool');

assert.ok(course.indexOf('while (s < TOTAL_LENGTH - 40)') >= 0, 'boost pads while-loop');
assert.ok(course.indexOf('s += 200 +') >= 0, 'boost pad spacing');
assert.ok(course.indexOf('s += 7 +') >= 0 || course.indexOf('s += 7') >= 0, 'dense-ish road props spacing');

assert.ok(app.indexOf('撞到 — 減速') >= 0, 'obstacle hit float');
assert.ok(app.indexOf('黃金迴旋 — 加速！') >= 0, 'golden verdict is accelerate');
assert.ok(app.indexOf('受擊減速！') >= 0, 'wrong verdict is slowdown');
assert.ok(app.indexOf('替身攻擊 — 對手減速！') >= 0, 'stand verdict slows rival');
assert.ok(app.indexOf('contactMult *= 0.55') >= 0, 'stronger obstacle slowdown');
assert.ok(app.indexOf('CLOSE +') < 0, 'near-miss +KM removed');
assert.ok(app.indexOf('* draft') < 0, 'draft no longer multiplies speed');
assert.ok(app.indexOf('ARC +1 KM') >= 0, 'arc bonus float');
assert.ok(app.indexOf('LAST_RUN_CUSTOM') >= 0, 'same-topic retry');
assert.ok(html.indexOf('id="btn-run-change"') >= 0, 'change-topic button');
assertNumericCache(html, 'js/app.js', 'app cache');
assertNumericCache(html, 'js/pbr-3d.js', '3d cache');
assertNumericCache(html, 'js/pbr-online.js', 'online cache');
assertNumericCache(html, 'js/pbr-logic.js', 'logic cache');
assert.ok(html.indexOf('id="pbr-wind"') >= 0, 'online wind HUD');
assert.ok(html.indexOf('A／D') >= 0 && html.indexOf('外側軟沙') >= 0, 'brief covers steer + surfaces');
const online = read('js/pbr-online.js');
assert.ok(online.indexOf('pba_pbr_drive_sync') >= 0, 'online drive sync RPC');
assert.ok(online.indexOf('flushDriveSync') >= 0, 'online flushDriveSync');
assert.ok(online.indexOf('maybeApplyOnlineFinish') >= 0, 'online achv hook');
assert.ok(app.indexOf('applyOnlineRunFinish') >= 0, 'online finish helper');
assert.ok(fs.existsSync(path.join(root, 'sql/pbr_results_achv.sql')), 'results achv SQL');
const logic = read('js/pbr-logic.js');
assert.ok(logic.indexOf('contactUntilMs') >= 0, 'logic contact window');
assert.ok(logic.indexOf('raceWindMult') >= 0, 'logic wind mult');
assert.ok(fs.existsSync(path.join(root, 'sql/pbr_drive_align.sql')), 'drive align SQL');

assert.ok(drive.indexOf('6.2 + speed * 0.55') >= 0, 'cadence scales with speed');
const horse = read('js/race3d/horse.js');
assert.ok(horse.indexOf('legOffset = [0, Math.PI, Math.PI, 0]') >= 0, 'diagonal trot offsets');
assert.ok(horse.indexOf('spinEmblemTexture') >= 0, 'designed golden emblem');
assert.ok(horse.indexOf('pulseRing') >= 0, 'single pulse ring');
const track = read('js/race3d/track.js');
assert.ok(track.indexOf('no wheel-rut grooves') >= 0, 'rut grooves removed');

console.log('gameplay tuning tests passed');
