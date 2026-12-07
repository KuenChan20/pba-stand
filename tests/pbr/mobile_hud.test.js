'use strict';
/* v7.29.2: phone leader names, question card only while armed, no 2D flash
   on leave, briefing once per signed-in user. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

var phone = css.slice(css.indexOf('@media(max-width:700px){'), css.indexOf('@media(max-width:700px){') + 900);
assert.ok(phone.indexOf('width:6.8rem') >= 0, 'phone rail wide enough for #1/#2 names');
assert.ok(phone.indexOf('width:2.2rem') < 0, 'phone rail no longer crushes the name board');
assert.ok(phone.indexOf('.rank-rail-board{right:2.15rem}') >= 0, 'name board sits inside the phone rail');
assert.ok(phone.indexOf('right:7.3rem') >= 0, 'distance pill clears the name column');
assert.ok(html.indexOf('id="pbr-lead1-name"') >= 0 && html.indexOf('id="pbr-lead2-name"') >= 0, 'online #1/#2 chips');

var flexAt = css.indexOf('body.race3d-on #screen-pbr-race .race-console.open{\n  display:flex');
assert.ok(flexAt >= 0, 'open card uses flex');
assert.ok(css.indexOf('body.race3d-on #screen-pbr-race .race-console{\n  display:flex') < 0, 'closed card is not forced open');
assert.ok(online.indexOf('setQuizOpen(false)') >= 0, 'answers close the card');
assert.ok(online.indexOf('!skillArmed(you)') >= 0, 'card stays closed until a skill is armed');

assert.ok(css.indexOf('#screen-pbr-race .race-track{display:none}') >= 0, 'online 2D lanes hidden by default');
assert.ok(css.indexOf('#screen-pbr-race.pbr-use-2d .race-track{display:flex}') >= 0, '2D only after 3D failure');
assert.ok(online.indexOf('function stop3D()') >= 0, 'stop3D');
assert.ok(online.indexOf('PBR3D.sleep') >= 0, 'stop3D sleeps the shared loop');
assert.ok(online.indexOf("getElementById('race-stage3d')") >= 0, 'canvas returns to the solo stage');
assert.ok(online.indexOf("getElementById('race-view')") >= 0, 'parks #race-view');
assert.ok(online.indexOf('api.stopRaceView = stop3D') >= 0, 'leave path can tear the view down');
assert.ok(online.indexOf("classList.remove('pbr-use-2d')") >= 0, 'leave clears the 2D fallback');
assert.ok(app.indexOf('PBROnline.stopRaceView') >= 0, 'showScreen stops the online view');

assert.ok(app.indexOf('pba_race_brief_user_') >= 0, 'briefing key includes the user id');
assert.ok(app.indexOf("sessionStorage.getItem('pba_race_brief_seen')") < 0, 'device session flag is not the skip');
assert.ok(app.indexOf('raceBriefOfferedUid') >= 0, 'lobby paints do not reopen the brief');
assert.ok(app.indexOf('function markRaceBriefStored') >= 0, 'seen is stored per account');
assert.ok(html.indexOf('style.css?v=126') >= 0, 'style cache');
assert.ok(html.indexOf('js/app.js?v=128') >= 0, 'app cache');
assert.ok(html.indexOf('js/pbr-online.js?v=49') >= 0, 'online cache');
assert.ok(css.indexOf('.race-controls{') >= 0 && css.indexOf('z-index:9') >= 0, 'controls above question card');
assert.ok(css.indexOf('--race-controls-h:200px') >= 0, 'iPad controls-h fallback');

console.log('pbr mobile hud tests passed');
