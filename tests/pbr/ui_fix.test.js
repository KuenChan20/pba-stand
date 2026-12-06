'use strict';
var assert = require('assert');
var fs = require('fs');
var path = require('path');
var L = require('../../js/pbr-logic.js');

var root = path.join(__dirname, '../..');
var css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');
var solo = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
function assertNumericCache(src, rel, label) {
  var re = new RegExp(String(rel).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\?v=(\\d+)');
  var m = String(src).match(re);
  assert.ok(m, (label || rel) + ' has numeric ?v=');
  return m[1];
}

assert.ok(css.indexOf('.pbr-count{position:absolute;inset:0;display:flex;') >= 0);
assert.ok(css.indexOf('.pbr-count[hidden]{display:none !important}') > css.indexOf('.pbr-count{'));
assert.ok(online.indexOf('PBARunBridge.topicCardHTML(item') >= 0);
assert.ok(solo.indexOf('zn-img') >= 0);
assert.ok(online.indexOf('armStartTick') >= 0);
assert.ok(online.indexOf("rpc('pba_pbr_state')") >= 0);
assert.ok(online.indexOf('c.scientist_id') >= 0);
assert.ok(online.indexOf('r.bot ? r.scientist_id') >= 0);
assert.ok(solo.indexOf('function runFaceHTML') >= 0);
assert.ok(solo.indexOf('run-face-ai') >= 0);
assertNumericCache(html, 'css/style.css', 'style cache');
assertNumericCache(html, 'js/app.js', 'app cache');
assertNumericCache(html, 'js/pbr-online.js', 'online cache');
assertNumericCache(html, 'js/pbr-logic.js', 'logic cache');
assert.ok(html.indexOf('ADVENTURE LEADERBOARD') >= 0);
assert.ok(online.indexOf('function botLabel') >= 0);
assert.ok(online.indexOf("verdict.textContent = '踉蹌 STUMBLE…'") < 0);
assert.ok(solo.indexOf("textContent = '踉蹌 STUMBLE…'") < 0);
assert.ok(solo.indexOf('leaderboard(20)') >= 0);
assert.ok(solo.indexOf('leaderboardRun(20)') >= 0);
assert.ok(css.indexOf('-webkit-appearance:none;appearance:none') >= 0);
assert.ok(css.indexOf('#screen-pbr-race{position:relative;padding:0}') >= 0);
assert.ok(html.indexOf('id="pbr-tusk"') >= 0);
var goldenStart = html.indexOf('id="pbr-golden"');
var golden = html.slice(goldenStart, goldenStart + 600);
assert.ok(golden.indexOf('img/skills/skill_golden%20spin.webp') >= 0, golden);
assert.ok(golden.indexOf('黃金迴旋') >= 0);
assert.ok(online.indexOf('holdQuestion') >= 0);
assert.ok(online.indexOf('if (holdQuestion)') >= 0);
assert.ok(online.indexOf('skillArmed(you)') >= 0);
assert.ok(online.indexOf("!btn.classList.contains('correct') && !btn.classList.contains('wrong')") >= 0);
assert.ok(online.indexOf("playSfx('ball_run_start', 0.42)") >= 0);
assert.ok(online.indexOf('playBallRunBGM()') >= 0);
assert.ok(online.indexOf('遠路才是最近的秘徑') >= 0);
assert.ok(solo.indexOf("currentScreen === 'pbr-race' && name !== 'pbr-race'") >= 0, 'leave online race restores BGM gate');
assert.ok(solo.indexOf('restoreNormalBGM()') >= 0, 'restoreNormalBGM helper used');
['舊的英文字房號', '開賽時由伺服器鎖定', '聯機後端未安裝'].forEach(function (phrase) {
  assert.ok(html.indexOf(phrase) < 0, phrase);
  assert.ok(online.indexOf(phrase) < 0, phrase);
});
assert.strictEqual(L.safeAvatar('img/scientists/1A_celsius.webp'), '');

var theme = fs.readFileSync(path.join(root, 'js/theme.js'), 'utf8');
['1A', '2D', '5C', 'E4C'].forEach(function (id) {
  var re = new RegExp('"id": "' + id + '"[\\s\\S]{0,240}"file": "([^"]+)"');
  var found = theme.match(re);
  assert.ok(found, id);
  assert.ok(fs.existsSync(path.join(root, found[1])), found[1]);
  var thumb = found[1].replace('scientists/', 'scientists/thumb/');
  assert.ok(fs.existsSync(path.join(root, thumb)), thumb);
  assert.strictEqual(L.portraitFile([{ id: id, file: found[1] }], id), found[1]);
});

var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
var chunkStart = app.indexOf('const THUMB_W');
var chunkEnd = app.indexOf('/* 縮圖失敗');
var helpers = new Function('esc', app.slice(chunkStart, chunkEnd) + '\nreturn cardImgAttrs;');
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
var attrs = helpers(esc)('img/scientists/1A_celsius.webp', true);
assert.ok(attrs.indexOf('src="img/scientists/thumb/1A_celsius.webp"') >= 0, attrs);
assert.ok(fs.existsSync(path.join(root, 'img/scientists/thumb/1A_celsius.webp')));

/* A1 restore room / A2 leave guard / A3 ready gate */
assert.ok(online.indexOf('function probe(token)') >= 0);
assert.ok(online.indexOf("rpc('pba_pbr_state')") >= 0);
assert.ok(online.indexOf('api.enterOnline = enterOnline') >= 0);
assert.ok(online.indexOf('if (inRoom() && insideRoomView()) { render(); return; }') >= 0);
assert.ok(online.indexOf("code === 'already_in_room'") >= 0);
assert.ok(online.indexOf('function confirmLeave(target)') >= 0);
assert.ok(online.indexOf("api.onLeaveScreen = function (target)") >= 0);
assert.ok(online.indexOf('api.inRoom = inRoom') >= 0);
assert.ok(online.indexOf('readyHumanCount()') >= 0);
assert.ok(online.indexOf("'已就緒 ' + ready + ' / 真人 ' + humans") >= 0);
assert.ok(online.indexOf('未按就緒者開賽時會被移出') >= 0);
assert.ok(online.indexOf("$('pbr-start').disabled = !host || ready < 2") >= 0);
assert.ok(online.indexOf("if (readyHumanCount() < 2)") >= 0);
assert.ok(solo.indexOf('PBROnline.onLeaveScreen(name) === false') >= 0);
assert.ok(solo.indexOf("PBROnline.onLeaveScreen(target || 'home') === false") >= 0);
assert.ok(solo.indexOf('if (window.PBROnline && PBROnline.inRoom && PBROnline.inRoom()) PBROnline.resume();') >= 0);
assert.ok(css.indexOf('.big-cta:disabled{') >= 0);

console.log('pbr ui fix tests passed');
