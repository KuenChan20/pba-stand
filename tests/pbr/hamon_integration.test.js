'use strict';
/* Hamon Arena integration regression checks in site-physics-bizarre-adventure. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var styleCss = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
var hamonCss = fs.readFileSync(path.join(root, 'css/hamon.css'), 'utf8');
var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
var hamonMain = fs.readFileSync(path.join(root, 'js/hamon/main.js'), 'utf8');
var hamonChars = fs.readFileSync(path.join(root, 'js/hamon/characters.js'), 'utf8');
var hamonArena = fs.readFileSync(path.join(root, 'js/hamon/arena.js'), 'utf8');
var deploySh = fs.readFileSync(path.join(root, 'tools/deploy_pages.sh'), 'utf8');

assert.ok(html.indexOf('css/hamon.css?v=5') >= 0, 'hamon.css linked in index.html');
assert.ok(html.indexOf('js/app.js?v=133') >= 0, 'app.js cache-bust updated in index.html');
assert.ok(html.indexOf('id="dash-hamon"') >= 0, 'Home card #dash-hamon present');
assert.ok(html.indexOf('id="screen-hamon"') >= 0, '#screen-hamon present');
assert.ok(html.indexOf('自由回能') === -1 && html.indexOf('btn-q-practice') === -1, 'Strict quiz-gated energy (no practice button)');
['hamon-canvas', 'hamon-mode-screen', 'hamon-leftover', 'hamon-join-form', 'hamon-faction-screen', 'hamon-lobby-screen', 'hamon-lobby-topics', 'hamon-show-qr', 'hamon-hud', 'hamon-question-card', 'hamon-joystick-zone', 'hamon-result-screen', 'hamon-btn-exit'].forEach(function (id) {
  assert.ok(html.indexOf('id="' + id + '"') >= 0, 'Prefixed Hamon DOM id ' + id);
});

assert.strictEqual(fs.existsSync(path.join(root, 'js/hamon/shade.js')), false, 'No duplicate js/hamon/shade.js');
assert.ok(hamonChars.indexOf("from '../race3d/shade.js'") >= 0, 'characters.js shares race3d/shade.js');
assert.ok(hamonArena.indexOf("from '../race3d/shade.js'") >= 0, 'arena.js shares race3d/shade.js');
assert.ok(hamonMain.indexOf('export function mountHamon(') >= 0, 'main.js exports mountHamon');
assert.ok(!/^new THREE\.WebGLRenderer/m.test(hamonMain), 'main.js does not instantiate renderer at top level');

assert.ok(styleCss.indexOf('grid-template-columns:repeat(3,1fr)') >= 0, 'style.css .dash-grid uses 3 columns');
assert.ok(!/^\s*(\*|html|body|button)\s*[,{]/m.test(hamonCss), 'hamon.css must not leak global selectors');
assert.ok(hamonCss.indexOf('#screen-hamon') >= 0, 'hamon.css scoped to #screen-hamon');

["'hamon'", 'openHamonMode', 'unmountHamonMode', 'startHamonMatch', "new URL('js/hamon/main.js?v=6', document.baseURI).href", 'hamonMatches', 'window.PBR3D'].forEach(function (tok) {
  assert.ok(app.indexOf(tok) >= 0, 'app.js token ' + tok);
});
['css/hamon.css', 'js/hamon/main.js', 'js/hamon/online.js', 'js/hamon/game.js', 'js/hamon/ui.js'].forEach(function (f) {
  assert.ok(fs.existsSync(path.join(root, f)), 'Hamon file exists: ' + f);
});
['css/hamon.css', 'js/hamon/main.js', 'js/hamon/game.js', 'js/hamon/ui.js'].forEach(function (f) {
  assert.ok(deploySh.indexOf(f) >= 0, 'deploy_pages.sh requires ' + f);
});
console.log('hamon_integration.test.js PASS');
