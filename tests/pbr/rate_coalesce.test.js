'use strict';
/* Classroom heartbeat vs rate-limit coordination (client + unapplied SQL). */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var sql = fs.readFileSync(path.join(root, 'sql/pbr_presence_rate_coord.sql'), 'utf8');

assert.ok(/pbr-online\.js\?v=(\d+)/.test(html), 'online cache numeric');
assert.ok(html.indexOf('pbr-online.js?v=45') >= 0, 'online cache v45');

assert.ok(online.indexOf('REFRESH_MIN_GAP_MS') >= 0, 'refresh min gap');
assert.ok(online.indexOf('scheduleRefreshRetry') >= 0, 'refresh retry helper');
assert.ok(online.indexOf('refreshInFlight') >= 0, 'one in-flight refresh');
assert.ok(online.indexOf('DRIVE_SYNC_IDLE_MS') >= 0, 'drive idle throttle');
assert.ok(online.indexOf('presence_only') >= 0, 'client accepts presence_only');
assert.ok(online.indexOf("code === 'rate_limited' || (racing && !urgent)") >= 0
  || online.indexOf('rate_limited') >= 0 && online.indexOf('scheduleRefreshRetry(REFRESH_RATE_RETRY_MS)') >= 0,
  'quiet rate-limit refresh retry');
assert.ok(online.indexOf("if (code === 'rate_limited') {\n      return answering") >= 0
  || online.indexOf("/* Mid-race / play actions: never toast") >= 0,
  'playFailMsg suppresses 操作過於頻繁');
assert.ok(online.indexOf('leaveViaBeacon') >= 0, 'keep tab-close leave');
assert.ok(online.indexOf("addEventListener('pagehide'") >= 0, 'pagehide leave');
assert.ok(!/addEventListener\(\s*['"]visibilitychange['"]/.test(online), 'no visibility leave');

assert.ok(sql.indexOf('DO NOT APPLY until the teacher confirms') >= 0, 'teacher gate');
assert.ok(sql.indexOf('rfmzuojgofcmjbestzfn') >= 0, 'official project');
assert.ok(sql.indexOf('uzblgjlppsoiweecbvln') >= 0, 'MSA ban');
assert.ok(sql.indexOf("'presence_only'") >= 0 || sql.indexOf('presence_only') >= 0, 'SQL presence_only');
assert.ok(sql.indexOf('create or replace function pba_pbr.read_state(') >= 0, 'replaces read_state');
assert.ok(sql.indexOf('create or replace function pba_pbr.drive_sync(') >= 0, 'replaces drive_sync');
assert.ok(sql.indexOf("interval '30 seconds'") < 0, 'does not restore 30s grace');
assert.ok(sql.indexOf('pbr_leave_on_disconnect') >= 0, 'mentions applied disconnect SQL');

console.log('pbr rate coalesce tests passed');
