'use strict';
/* v7.17.0: human cap 20, solo 18 computers, bot-fill still to 6. */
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
assert.ok(html.indexOf('2–20 人同場競速') >= 0, 'mode card says 2–20');
assert.ok(html.indexOf('真人 1 / 20') >= 0, 'lobby placeholder is / 20');
assertNumericCache(html, 'css/style.css', 'style cache');
assertNumericCache(html, 'js/app.js', 'app cache');
assertNumericCache(html, 'js/pbr-online.js', 'online cache');
assertNumericCache(html, 'js/pbr-3d.js', '3d cache');

const app = read('js/app.js');
assert.ok(/zoneRivals\.slice\(\s*0\s*,\s*18\s*\)/.test(app), 'solo takes 18 computers');
assert.ok(!/zoneRivals\.slice\(\s*0\s*,\s*10\s*\)/.test(app), 'old 10-rival slice removed');
assert.ok(app.indexOf('slice(0, 6)') >= 0 && app.indexOf('nearest 6') >= 0, '3D snapshot keeps nearest 6');

const online = read('js/pbr-online.js');
assert.ok(/maxOpponents:\s*6/.test(online), 'online draw cap stays 6');
assert.ok(online.indexOf('others.slice(0, ONLINE_HOST.maxOpponents)') >= 0, 'online picks nearest N');
assert.ok(online.indexOf('place <= 20') >= 0, 'results stamp allows 1–20');

const three = read('js/pbr-3d.js');
assert.ok(/maxOpponents:\s*6/.test(three), '3d maxOpponents stays 6');
assert.ok(three.indexOf('horsePool = 1 + (host.maxOpponents || 6)') >= 0, 'horse pool sized from maxOpponents');
assert.ok(/for \(let i = 0; i < horsePool; i\+\+\)/.test(three), 'horse pool loop uses horsePool');
assert.ok(/for \(let i = 0; i < 19; i\+\+\)/.test(three), 'LANES builds 19 slots');

const css = read('css/style.css');
assert.ok(css.indexOf('#pbr-seats{display:grid') >= 0, 'lobby seats are a grid');
assert.ok(css.indexOf('.rr-stamp.r20') >= 0, 'stamp styles cover place 20');

const sql = read('sql/pbr_cap20.sql');
assert.ok(sql.indexOf('generate_series(1, 20)') >= 0, 'join allocates seats 1–20');
assert.ok(/check \(cap = 20\)/.test(sql), 'rooms.cap check is 20');
assert.ok(sql.indexOf('seat_no between 1 and 20') >= 0, 'seat_no 1–20');
assert.ok(sql.indexOf('v_humans >= 6') >= 0, 'lock_bots fill threshold stays 6');
assert.ok(sql.indexOf('v_need := 6 - v_humans') >= 0, 'lock_bots need stays 6 - humans');
assert.ok(sql.indexOf('v_humans < 6') >= 0 && sql.indexOf('6 - v_humans') >= 0, 'lobby preview fill stays to 6');
assert.ok(sql.indexOf("'cap', coalesce(v_room.cap, 20)") >= 0 || sql.indexOf("'cap', 20") >= 0, 'state_json cap is 20');
assert.ok(sql.indexOf("'seat_no', 6 + b.bot_no") >= 0, 'bot virtual seats stay 6+bot_no');

console.log('cap20.test.js: ok');
