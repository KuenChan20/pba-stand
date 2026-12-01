'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..', '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const html = read('index.html');
const css = read('css/style.css');
const app = read('js/app.js');
const online = read('js/pbr-online.js');
const course = read('js/race3d/course.js');
const horse = read('js/race3d/horse.js');
const pbr3d = read('js/pbr-3d.js');

assert.ok(css.indexOf('.dash-mini-bg{opacity:.18}') >= 0, 'mini bg quieter');
assert.ok(css.indexOf('@media (pointer:coarse)') >= 0 && css.indexOf('width:156px') >= 0, 'coarse stick larger');
assert.ok(html.indexOf('id="race-lead1-name"') >= 0 && html.indexOf('id="pbr-lead2-name"') >= 0, 'leader chips');
assert.ok(app.indexOf('soloRaceLeaders') >= 0 && app.indexOf('paintRankRail(prefix, rank, field, leaders)') >= 0, 'solo leaders');
assert.ok(online.indexOf('onlineRaceLeaders') >= 0, 'online leaders');
assert.ok(course.indexOf('STAGE_PLAY_HALF = [32, 30, 28]') >= 0, 'wider corridor');
assert.ok(app.indexOf('wasStand ? 0') >= 0, 'stand no self KM');
assert.ok(app.indexOf('替身攻擊 — 附近沒有對手') >= 0, 'stand miss copy');
assert.ok(horse.indexOf('pulseRing') >= 0 && horse.indexOf('userData.orbs') < 0, 'golden single ring');
assert.ok(pbr3d.indexOf('emitRing(playerPose, spin') < 0, 'no golden particle orbs spam');
assert.ok(fs.existsSync(path.join(root, 'sql/pbr_stand_no_self_burst.sql')), 'stand SQL');
assert.ok(html.indexOf('style.css?v=114') >= 0, 'style cache');
assert.ok(html.indexOf('app.js?v=119') >= 0, 'app cache');
assert.ok(html.indexOf('pbr-online.js?v=38') >= 0, 'online cache');
assert.ok(html.indexOf('pbr-3d.js?v=47') >= 0, '3d cache');
assert.ok(html.indexOf('id="race-brief-step-drive"') >= 0, 'two-step brief');
assert.ok(app.indexOf('setRaceBriefStep') >= 0, 'brief step helper');
assert.ok(app.indexOf('_confirmReturnFocus') >= 0, 'confirm focus restore');
assert.ok(css.indexOf('#nick-input:focus-visible') >= 0, 'nick focus ring');
assert.ok(css.indexOf('.race-timer.danger,.race-gap.behind') >= 0, 'reduced-motion race urgency');

console.log('ui feel v728 tests passed');
