'use strict';
/* v7.17.0: right-edge rank rail + stand-attack hit feel (no backward jump). */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const html = read('index.html');
function assertNumericCache(src, rel, label) {
  var re = new RegExp(String(rel).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\?v=(\\d+)');
  var m = String(src).match(re);
  assert.ok(m, (label || rel) + ' has numeric ?v=');
  return m[1];
}
assert.ok(html.indexOf('id="race-rank-rail"') >= 0, 'solo rank rail markup');
assert.ok(html.indexOf('id="pbr-rank-rail"') >= 0, 'online rank rail markup');
assert.ok(html.indexOf('rank-rail-label') >= 0, '你 label class present');
assertNumericCache(html, 'css/style.css', 'style cache');
assertNumericCache(html, 'js/app.js', 'app cache');
assertNumericCache(html, 'js/pbr-online.js', 'online cache');
assertNumericCache(html, 'js/pbr-3d.js', '3d cache');

const css = read('css/style.css');
assert.ok(css.indexOf('.race-rank-rail{') >= 0, 'rank rail css');
assert.ok(css.indexOf('pointer-events:none') >= 0 && css.indexOf('.race-rank-rail') >= 0, 'rail is non-interactive');
assert.ok(css.indexOf('.rank-rail-you') >= 0, 'you marker css');
assert.ok(css.indexOf("font-family:'Cinzel'") >= 0 && css.indexOf('.rank-rail-pos') >= 0, 'Cinzel on place number');
assert.ok(css.indexOf("font-family:'Noto Serif TC'") >= 0 && css.indexOf('.rank-rail-label') >= 0, 'Noto Serif TC on 你');
assert.ok(css.indexOf('runnerHitShake') >= 0, '2D hit-shake keyframes');

const app = read('js/app.js');
assert.ok(app.indexOf('function paintRankRail(') >= 0, 'shared paintRankRail');
assert.ok(app.indexOf("paintRankRail('race'") >= 0, 'solo paints rail');
assert.ok(app.indexOf('PBR3D.hitShake') >= 0, 'solo reuses hitShake hook');

const online = read('js/pbr-online.js');
assert.ok(!/standSlowUntil\) return Number\(r\.scored_km\)/.test(online), 'scored_km freeze while slowed removed');
assert.ok(online.indexOf('keep cruise-inclusive display distance while stand-slowed') >= 0
  || online.indexOf('never freeze to scored_km') >= 0
  || online.indexOf('Freezing to scored_km caused a backward jump') >= 0, 'hit-feel comment present');
assert.ok(online.indexOf("paintRankRail('pbr'") >= 0, 'online paints rail');
assert.ok(online.indexOf('PBR3D.hitShake') >= 0, 'online calls hitShake on stand hit');
assert.ok(online.indexOf('hitUntil: standSlowUntil') >= 0, 'snapshot carries hitUntil');
assert.ok(online.indexOf('toIdx >= 0') >= 0, 'beam allowed when local rider is target');
assert.ok(/maxOpponents:\s*6/.test(online), 'draw cap stays 6');

const three = read('js/pbr-3d.js');
assert.ok(three.indexOf('function hitShake(') >= 0, 'hitShake API');
assert.ok(three.indexOf('hitShake,') >= 0 || three.indexOf('hitShake\n') >= 0, 'hitShake exported');
assert.ok(three.indexOf('hitShake(toSlot, 2500)') >= 0, 'standBurst triggers target shake');
assert.ok(three.indexOf('latest.hitUntil') >= 0, 'sync refreshes hitUntil');
assert.ok(/maxOpponents:\s*6/.test(three), '3d maxOpponents stays 6');

console.log('rank_rail_hitfeel.test.js: ok');
