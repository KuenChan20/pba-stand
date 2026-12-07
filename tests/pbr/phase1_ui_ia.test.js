'use strict';
/* v7.30.0: Phase 1 UI & Information Architecture — Stand Dex filters,
   Zone -> Training Notes shortcut, and manual Quiet / Focus mode. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');

// Cache bumps
assert.ok(/css\/style\.css\?v=\d+/.test(html), 'style.css numeric ?v=');
assert.ok(/js\/app\.js\?v=\d+/.test(html), 'app.js numeric ?v=');

// 1. Quiet / Focus mode
assert.ok(html.indexOf('id="quiet-toggle"') >= 0, 'quiet-toggle button in index.html');
assert.ok(app.indexOf('pba_quiet_mode') >= 0, 'pba_quiet_mode storage key');
assert.ok(app.indexOf('function setQuietMode') >= 0, 'setQuietMode helper');
assert.ok(app.indexOf('let reducedMotion =') >= 0, 'mutable reducedMotion');
assert.ok(css.indexOf('body.quiet-mode') >= 0, 'body.quiet-mode CSS rules');

// 2. Zone -> Training Notes shortcut & return
assert.ok(html.indexOf('id="btn-zone-notes"') >= 0, 'zone notes shortcut button');
assert.ok(html.indexOf('id="btn-notes-return-zone"') >= 0, 'notes return-to-zone button');
assert.ok(app.indexOf('function openNotesForZone') >= 0, 'openNotesForZone helper');
assert.ok(app.indexOf('notes-zone-group') >= 0, 'notes-zone-group wrapper');
assert.ok(css.indexOf('.zone-notes-btn') >= 0 && css.indexOf('.notes-zone-focus') >= 0, 'zone notes CSS');

// 3. Stand Dex filters + rankEl fix
var dexFn = app.slice(app.indexOf('function renderDex()'), app.indexOf('/* ============================== NOTES'));
assert.ok(dexFn.indexOf("style.display = 'none'") < 0, 'dex filter no longer hidden');
assert.ok(app.indexOf("let dexStatus = 'ALL'") >= 0, 'dexStatus state');
assert.ok(app.indexOf('function isDexAllS') >= 0, 'isDexAllS helper');
assert.ok(dexFn.indexOf('dex-empty') >= 0, 'dex-empty state');
assert.ok(dexFn.indexOf("let rankEl = '', topicRow = ''") >= 0, 'rankEl initialized cleanly');
assert.ok(css.indexOf('.dex-filter-row') >= 0 && css.indexOf('.dex-empty') >= 0, 'dex filter CSS');

console.log('phase1 ui/ia tests passed');
