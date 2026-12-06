'use strict';
/* v7.29.4: tapped answers resolve to applyFeedback or a play gate;
   SQL locks the verdict before trailing tick/stand/publish. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var sql = fs.readFileSync(path.join(root, 'sql/pbr_submit_commit_first.sql'), 'utf8');

assert.ok(html.indexOf('pbr-online.js?v=45') >= 0, 'online cache bump to v45');
assert.ok(html.indexOf('pbr-online.js?v=43') < 0, 'old v43 cache gone');

/* Client: silent retry + play gates + always applyFeedback */
assert.ok(online.indexOf('PLAY_SLOWED') >= 0, 'slowed play copy constant');
assert.ok(online.indexOf('減速中，稍後再答') >= 0, 'slowed play wording');
assert.ok(online.indexOf('PLAY_FINISHED') >= 0, 'finished play copy constant');
assert.ok(online.indexOf('比賽已經完結') >= 0, 'finished race wording');
assert.ok(online.indexOf('isRetryableAnswerErr') >= 0, 'retry classifier');
assert.ok(online.indexOf('playAnswerGate') >= 0, 'play gate helper');
assert.ok(online.indexOf('Silent one retry') >= 0 || online.indexOf('submitOnce().then(finishOk).catch') >= 0,
  'silent retry path');
assert.ok(online.indexOf('applyFeedback(correct, choice, prev, nextYou || {})') >= 0,
  'applyFeedback always after success');
assert.ok(online.indexOf('parseTime(you.slow_until)') >= 0, 'pre-check slow_until');
assert.ok(online.indexOf('leaveViaBeacon') >= 0, 'leave-on-close untouched');
assert.ok(online.indexOf("addEventListener('pagehide'") >= 0, 'pagehide leave untouched');
assert.ok(online.indexOf("addEventListener('beforeunload'") >= 0, 'beforeunload leave untouched');
/* Last-resort fallback may remain; must not be the only answer path. */
assert.ok(online.indexOf('今次未能作答，請再選一次') >= 0, 'fallback copy still present');
assert.ok(online.indexOf('伺服器函數重疊') < 0, 'no overload jargon');
assert.ok(online.indexOf("err.code === '42725'") >= 0, 'keep internal ambiguous map');

/* SQL: teacher gate + commit-first pattern */
assert.ok(sql.indexOf('DO NOT APPLY until the teacher confirms') >= 0
  || sql.indexOf('*** DO NOT APPLY until the teacher confirms') >= 0, 'teacher gate');
assert.ok(sql.indexOf('uzblgjlppsoiweecbvln') >= 0, 'MSA ban named');
assert.ok(sql.indexOf('rfmzuojgofcmjbestzfn') >= 0, 'official project named');
assert.ok(sql.indexOf('create or replace function pba_pbr.submit_answer(') >= 0, 'replaces submit_answer');
assert.ok(sql.indexOf('create or replace function pba_pbr.submit_answer_guarded(') >= 0, 'replaces guarded');
assert.ok(sql.indexOf('create or replace function public.pba_pbr_submit(') >= 0, 'keeps public wrapper');
assert.ok(sql.indexOf('grant execute on function public.pba_pbr_submit') >= 0, 'authenticated execute kept');
assert.ok(sql.indexOf('create or replace function pba_pbr.leave_room(') < 0, 'does not touch leave_room');
assert.ok(sql.indexOf('create or replace function pba_pbr.tick(') < 0, 'does not replace tick');
assert.ok(sql.indexOf('create or replace function pba_pbr.sweep_limited(') < 0, 'does not replace sweep');
assert.ok(sql.indexOf("perform pba_pbr.boom('stand_slowed')") >= 0, 'stand_slowed play gate kept');
assert.ok(sql.indexOf("perform pba_pbr.boom('stumble')") >= 0, 'stumble play gate kept');
assert.ok(sql.indexOf("perform pba_pbr.boom('not_racing')") >= 0, 'not_racing play gate kept');

/* Verdict locked before trailing work */
var submitAt = sql.indexOf('create or replace function pba_pbr.submit_answer(');
var guardedAt = sql.indexOf('create or replace function pba_pbr.submit_answer_guarded(');
assert.ok(submitAt >= 0 && guardedAt > submitAt, 'submit then guarded order');
var submitBody = sql.slice(submitAt, guardedAt);
assert.ok(submitBody.indexOf('insert into pba_pbr.submissions') >= 0, 'writes submissions');
assert.ok(submitBody.indexOf('exception when others then') >= 0, 'isolates trailing work');
assert.ok(/insert into pba_pbr\.submissions[\s\S]*begin\s+perform pba_pbr\.tick/i.test(submitBody),
  'tick after insert, inside exception block');
assert.ok(submitBody.indexOf('pba_pbr.state_json') >= 0, 'publish failure returns state_json');

/* Full-arg cruise / official_km — no new short overloads */
assert.ok(submitBody.indexOf('coalesce(v_run.surface_mult, 1)') >= 0, 'accrue uses surface');
assert.ok(submitBody.indexOf('v_run.contact_until') >= 0, 'accrue uses contact');
assert.ok(submitBody.indexOf('v_wind') >= 0, 'accrue uses wind');
assert.ok(sql.indexOf('drop function if exists pba_pbr.accrue_cruise') < 0, 'does not drop cruise');
assert.ok(sql.indexOf('create or replace function pba_pbr.accrue_cruise(') < 0, 'does not recreate cruise');
assert.ok(sql.indexOf('create or replace function pba_pbr.human_official_km(') < 0, 'does not recreate official_km');

/* Guarded isolates stand follow-up */
var guardedBody = sql.slice(guardedAt);
assert.ok(guardedBody.indexOf('exception when others then') >= 0, 'guarded isolates follow-up');
assert.ok(guardedBody.indexOf('return v_res') >= 0, 'guarded returns scored state on follow-up fail');
assert.ok(guardedBody.indexOf('stand_pending') >= 0, 'stand follow-up kept');

console.log('pbr submit_commit_first tests passed');
