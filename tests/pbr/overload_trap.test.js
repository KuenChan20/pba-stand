'use strict';
/* drive_align added defaulted overloads without dropping skill_align's
   shorter functions. A 9-arg accrue_cruise call is 42725 while both exist.
   The drop file is the record of the manual DROPs; do not re-run it. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var skill = fs.readFileSync(path.join(root, 'sql/pbr_skill_align.sql'), 'utf8');
var drive = fs.readFileSync(path.join(root, 'sql/pbr_drive_align.sql'), 'utf8');
var drop = fs.readFileSync(path.join(root, 'sql/pbr_drop_short_overloads.sql'), 'utf8');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');

function signature(sql, name) {
  var at = sql.indexOf('create or replace function pba_pbr.' + name + '(');
  assert.ok(at >= 0, name);
  var end = sql.indexOf(') returns', at);
  assert.ok(end > at, name + ' signature');
  return sql.slice(at, end);
}

var shortAccrue = signature(skill, 'accrue_cruise');
var longAccrue = signature(drive, 'accrue_cruise');
assert.ok(shortAccrue.indexOf('p_surface_mult') < 0, 'skill_align accrue_cruise stays 9-arg');
assert.ok(longAccrue.indexOf('p_surface_mult') >= 0, 'drive_align accrue_cruise has surface');
assert.ok(longAccrue.indexOf('p_wind_mult') >= 0, 'drive_align accrue_cruise has wind');
assert.ok(signature(skill, 'cruise_rate').indexOf('p_surface_mult') < 0);
assert.ok(signature(drive, 'cruise_rate').indexOf('p_wind_mult') >= 0);
assert.ok(signature(skill, 'finish_cross_at').indexOf('p_surface_mult') < 0);
assert.ok(signature(drive, 'finish_cross_at').indexOf('p_wind_mult') >= 0);
assert.ok(signature(skill, 'human_official_km').indexOf('p_surface_mult') < 0);
assert.ok(signature(drive, 'human_official_km').indexOf('p_wind_mult') >= 0);

var submitAt = drive.indexOf('create or replace function pba_pbr.submit_answer(');
var nextFn = drive.indexOf('create or replace function', submitAt + 40);
var submit = drive.slice(submitAt, nextFn < 0 ? drive.length : nextFn);
var correctAt = submit.indexOf('if v_correct then');
var wrongAt = submit.indexOf('v_run.wrong_n');
assert.ok(correctAt >= 0 && wrongAt > correctAt, 'correct / wrong branches');
var correctBody = submit.slice(correctAt, wrongAt);
var wrongBody = submit.slice(wrongAt, wrongAt + 500);
assert.ok(correctBody.indexOf('pba_pbr.accrue_cruise(') >= 0, 'correct path accrues');
assert.ok(wrongBody.indexOf('pba_pbr.accrue_cruise(') < 0, 'wrong path does not accrue');
assert.ok(drive.indexOf('drop function if exists pba_pbr.accrue_cruise') < 0, 'drive_align does not drop the short overload');

['accrue_cruise', 'cruise_rate', 'finish_cross_at', 'human_official_km'].forEach(function (name) {
  assert.ok(drop.indexOf('pba_pbr.' + name + '(') >= 0, 'drop file names ' + name);
});
assert.ok(drop.indexOf('to_regprocedure(v_long) is null') >= 0, 'drop refuses when the long function is missing');
assert.ok(drop.indexOf('Do NOT run this file again') >= 0);
assert.ok(drop.indexOf('42725') >= 0);

assert.ok(online.indexOf("err.code === '42725'") >= 0);
assert.ok(online.indexOf('ambiguous:') >= 0);
/* Player-facing copy must stay game-like; keep the internal errCode map. */
assert.ok(online.indexOf('伺服器函數重疊') < 0, 'no player-facing overload wording');
assert.ok(online.indexOf('今次未能作答，請再選一次') >= 0, 'neutral answer fail copy');
assert.ok(online.indexOf('今次未能完成，請再試一次') >= 0, 'neutral action fail copy');

console.log('pbr overload trap tests passed');
