'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const sql = read('sql/pbr_results_achv.sql');
const html = read('index.html');
const app = read('js/app.js');
const online = read('js/pbr-online.js');
function assertNumericCache(src, rel, label) {
  var re = new RegExp(String(rel).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\?v=(\\d+)');
  var m = String(src).match(re);
  assert.ok(m, (label || rel) + ' has numeric ?v=');
  return m[1];
}

assert.ok(sql.indexOf('pba.allow_run_export') >= 0, 'identity bypass GUC');
assert.ok(sql.indexOf('export_public_run_results') >= 0, 'export helper');
assert.ok(sql.indexOf("scientist_id") >= 0 && sql.indexOf("'RUN'") >= 0, 'RUN rows');
assert.ok(/export_public_run_results[\s\S]*from pba_pbr\.runners r/.test(sql), 'export reads runners');
assert.ok(!/insert into public\.results[\s\S]{0,800}pba_pbr\.bots/.test(sql), 'bots not exported');
assert.ok(sql.indexOf('pba_pbr.race_wind_mult') >= 0, 'drive-aware finalize');
assert.ok(sql.indexOf('surface_mult') >= 0, 'finalize uses surface');
assertNumericCache(html, 'js/app.js', 'app cache');
assertNumericCache(html, 'js/pbr-online.js', 'online cache');
assert.ok(app.indexOf('window.applyOnlineRunFinish') >= 0, 'window helper');
assert.ok(app.indexOf('does not insert a second RUN row') >= 0, 'no double insert');
assert.ok(online.indexOf('maybeApplyOnlineFinish') >= 0, 'client achv');
assert.ok(online.indexOf('仍會按當下距離計入名次') >= 0 || online.indexOf('仍以當下距離列入名次') >= 0, 'quit keeps rank copy');
assert.ok(html.indexOf('登入後入累計榜與成就') >= 0, 'results subcopy');

console.log('results achv tests passed');
