'use strict';
/* v7.29.3: answering failures stay game-like; tab-close leave + disconnect SQL. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var sql = fs.readFileSync(path.join(root, 'sql/pbr_leave_on_disconnect.sql'), 'utf8');

assert.ok(html.indexOf('pbr-online.js?v=45') >= 0, 'online cache bump');

assert.ok(online.indexOf('伺服器函數重疊') < 0, 'no overload jargon in client');
assert.ok(online.indexOf('今次未能作答，請再選一次') >= 0, 'answer fail copy');
assert.ok(online.indexOf("err.code === '42725'") >= 0, 'keep internal ambiguous map');
assert.ok(online.indexOf('leaveViaBeacon') >= 0, 'beacon leave helper');
assert.ok(online.indexOf("addEventListener('pagehide'") >= 0, 'pagehide leave');
assert.ok(online.indexOf("addEventListener('beforeunload'") >= 0, 'beforeunload leave');
assert.ok(online.indexOf('/rest/v1/rpc/pba_pbr_leave') >= 0, 'real leave RPC path');
assert.ok(online.indexOf('keepalive: true') >= 0, 'fetch keepalive');
/* Brief tab hide must not leave — classroom iPads background Safari often. */
assert.ok(!/addEventListener\(\s*['"]visibilitychange['"]/.test(online), 'no visibilitychange leave listener');

assert.ok(sql.indexOf('DO NOT APPLY until the teacher confirms') >= 0
  || sql.indexOf('Do NOT APPLY until the teacher confirms') >= 0
  || sql.indexOf('*** DO NOT APPLY until the teacher confirms') >= 0, 'teacher gate');
assert.ok(sql.indexOf('uzblgjlppsoiweecbvln') >= 0, 'MSA ban named');
assert.ok(sql.indexOf('rfmzuojgofcmjbestzfn') >= 0, 'official project named');
assert.ok(sql.indexOf("interval '5 seconds'") >= 0, 'short grace');
assert.ok(sql.indexOf("interval '30 seconds'") < 0, '30s grace cancelled');
assert.ok(sql.indexOf('create or replace function pba_pbr.tick(') >= 0, 'replaces tick');
assert.ok(sql.indexOf('create or replace function pba_pbr.sweep_limited(') >= 0, 'replaces sweep');
assert.ok(sql.indexOf('create or replace function pba_pbr.read_state(') >= 0, 'read_state left fix');
assert.ok(sql.indexOf('create or replace function pba_pbr.leave_room(') < 0, 'does not weaken leave_room');
assert.ok(sql.indexOf('human_official_km') >= 0, 'keeps drive-align distance');
assert.ok(/last_seen_at <= .*\n.*limit 8/s.test(sql) || sql.indexOf('last_seen_at <= clock_timestamp() - interval \'5 seconds\'') >= 0,
  'sweep finds stale seats');

console.log('pbr leave/disconnect tests passed');
