'use strict';
/* Host topic pick / create-room wiring after the old pbr-routes page was removed.
   Static checks only — keep this green without locking forever-stale ?v= pins. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');
var solo = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');

function assertNumericCache(src, rel, label) {
  var re = new RegExp(String(rel).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\?v=(\\d+)');
  var m = String(src).match(re);
  assert.ok(m, (label || rel) + ' has numeric ?v=');
  return m[1];
}

var modeBlock = html.slice(html.indexOf('id="pbr-mode"'), html.indexOf('id="pbr-lobby"'));
assert.ok(modeBlock.indexOf('id="pbr-flag-note"') >= 0, 'mode page keeps flag note');
assert.ok(modeBlock.indexOf('id="pbr-join-form"') >= 0, 'join-by-code form stays on the mode page');
assert.ok(html.indexOf('id="pbr-join"') < 0, 'dead join page removed');
assert.ok(html.indexOf('id="pbr-join-back"') < 0, 'dead join-back control removed');
assert.ok(html.indexOf('id="screen-pbr-sci"') >= 0, 'online topic pick screen');
assert.ok(html.indexOf('id="pbr-sci-note"') >= 0, 'sci page has its own note');
assert.ok(html.indexOf('id="pbr-sci-grid"') >= 0, 'sci grid for topic cards');
assert.ok(html.indexOf('id="pbr-go-create"') < 0, 'dead go-create control removed');
assert.ok(html.indexOf('id="run-topic-grid"') >= 0, 'solo topic grid remains');
assert.ok(html.indexOf('id="pbr-routes"') < 0, 'legacy pbr-routes page gone');
assert.ok(html.indexOf('pbr-routes-note') < 0, 'legacy routes note gone');

assert.ok(online.indexOf('pbr-go-create') < 0, 'go-create listener removed');
assert.ok(online.indexOf('pbr-join-back') < 0, 'join-back listener removed');
assert.ok(online.indexOf("'pbr-join'") < 0, 'show() no longer lists the dead join page');
assert.ok(online.indexOf("go('pbr-sci')") >= 0, 'host opens sci pick');
assert.ok(online.indexOf("note('pbr-sci-note'") >= 0, 'sci note helper used');
assert.ok(online.indexOf('pba_pbr_create_topic_room') >= 0, 'create topic room RPC');
assert.ok(online.indexOf('pbr-sci-grid') >= 0, 'sci grid click target');
assert.ok(
  online.indexOf('sci-card') >= 0 || online.indexOf('run-topic') >= 0 || online.indexOf('sg-card') >= 0,
  'topic card hit target'
);
assert.ok(online.indexOf("closest('.route-card')") < 0, 'old route-card closest gone');
assert.ok(online.indexOf('<button class="route-card"') < 0, 'no route-card button markup in online');

assert.ok(solo.indexOf('run-topic-grid') >= 0, 'solo topic pick');
assert.ok(solo.indexOf("bindRoute('#screen-routes .route-card')") < 0, 'solo bindRoute route-card gone');
assert.ok(solo.indexOf('#pbr-route-grid') < 0, 'solo pbr-route-grid gone');

assertNumericCache(html, 'js/pbr-online.js', 'online cache');
assertNumericCache(html, 'js/app.js', 'app cache');

console.log('pbr route click tests passed');
