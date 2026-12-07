'use strict';
/* v7.32.0: Phase 3 UX Accessibility & Classroom Multiplayer Flow —
   topic picker quick tools (last/clear/zone toggle), ?room= invite link +
   pure-JS SVG QR projector modal, ModalFocus trap, and keyboard shortcuts. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var L = require(path.join(root, 'js/pbr-logic.js'));
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');

// 1. Runtime unit tests for invite helpers & pure-JS ISO QR generator
assert.strictEqual(L.parseRoomCode('?room=0428'), '0428');
assert.strictEqual(L.parseRoomCode('?foo=1&room=9999&bar=2'), '9999');
assert.strictEqual(L.parseRoomCode('?room=12'), '');
assert.strictEqual(L.parseRoomCode('?room=abcd'), '');
assert.strictEqual(L.parseRoomCode(''), '');

assert.strictEqual(L.inviteUrl('https://pba-stand.pages.dev', '/', '0428'), 'https://pba-stand.pages.dev/?room=0428');
assert.strictEqual(L.inviteUrl('https://pba-stand.pages.dev/', '/index.html?x=1#y', '1234'), 'https://pba-stand.pages.dev/index.html?room=1234');
assert.strictEqual(L.inviteUrl('https://pba-stand.pages.dev', '/', 'bad'), '');

var q3 = L.qrMatrix('https://pba-stand.pages.dev/?room=0428');
assert.ok(q3, 'V3 QR matrix generated');
assert.strictEqual(q3.version, 3);
assert.strictEqual(q3.size, 29);
assert.strictEqual(q3.modules[0][0], 1, 'top-left finder outer');
assert.strictEqual(q3.modules[1][1], 0, 'top-left finder white ring');
assert.strictEqual(q3.modules[3][3], 1, 'top-left finder core');
assert.strictEqual(q3.modules[0][22], 1, 'top-right finder outer');
assert.strictEqual(q3.modules[22][0], 1, 'bottom-left finder outer');
assert.strictEqual(q3.modules[4 * q3.version + 9][8], 1, 'dark module');
assert.strictEqual(q3.modules[6][8], 1, 'timing row dark');
assert.strictEqual(q3.modules[6][9], 0, 'timing row light');
assert.strictEqual(q3.modules[8][6], 1, 'timing col dark');
assert.strictEqual(q3.modules[9][6], 0, 'timing col light');

var svg = L.qrSvg('https://pba-stand.pages.dev/?room=0428', { size: 260, label: 'Room 0428' });
assert.ok(svg.indexOf('<svg ') === 0, 'SVG starts with <svg');
assert.ok(svg.indexOf('viewBox="0 0 37 37"') >= 0, 'SVG includes quiet zone 4 (29+8=37)');
assert.ok(svg.indexOf('<path fill="#111111" d="M') >= 0 && svg.indexOf('</svg>') >= 0, 'SVG path & closing tag');

assert.strictEqual(L.qrMatrix('hello').version, 1, 'V1 short string');
assert.strictEqual(L.qrMatrix('1234567890123456789012345').version, 2, 'V2 string');
assert.strictEqual(L.qrMatrix('a'.repeat(65)).version, 4, 'V4 string');
assert.strictEqual(L.qrMatrix('a'.repeat(95)).version, 5, 'V5 string');
assert.strictEqual(L.qrMatrix('a'.repeat(107)), null, 'oversize returns null');

// 2. Static integration assertions
assert.ok(/css\/style\.css\?v=\d+/.test(html), 'style.css numeric ?v=');
assert.ok(/js\/app\.js\?v=\d+/.test(html), 'app.js numeric ?v=');
assert.ok(/js\/pbr-logic\.js\?v=\d+/.test(html), 'pbr-logic.js numeric ?v=');
assert.ok(/js\/pbr-online\.js\?v=\d+/.test(html), 'pbr-online.js numeric ?v=');

['btn-run-topics-last', 'btn-run-topics-clear', 'pbr-sci-last', 'pbr-sci-clear',
  'pbr-copy-link', 'pbr-show-qr', 'modal-pbr-qr'].forEach(function (id) {
  assert.ok(html.indexOf('id="' + id + '"') >= 0, 'html has #' + id);
});

assert.ok(app.indexOf('window.ModalFocus') >= 0, 'ModalFocus helper');
assert.ok(app.indexOf('_confirmReturnFocus') >= 0, 'confirm focus restore preserved');
assert.ok(app.indexOf('pba_last_topics_v1') >= 0, 'last topics memory');
assert.ok(app.indexOf('sg-zone-toggle') >= 0, 'solo zone toggle');
assert.ok(app.indexOf('consumePendingRoom') >= 0, 'auth hook consumes pending room');
assert.ok(app.indexOf('onSkillKey') >= 0, 'online skill keys wired');
assert.ok(app.indexOf("abcd = { a: 0, b: 1, c: 2, d: 3 }") >= 0, 'battle A-D shortcuts');
assert.ok(app.indexOf('useStandAttack()') >= 0, 'solo E key stand attack');

assert.ok(online.indexOf('pba_pending_room') >= 0, 'pending room storage');
assert.ok(online.indexOf('function openQrModal') >= 0, 'openQrModal');
assert.ok(online.indexOf('L.qrSvg') >= 0 && online.indexOf('L.inviteUrl') >= 0, 'QR + invite helpers used');
assert.ok(online.indexOf('api.onSkillKey') >= 0 && online.indexOf('api.consumePendingRoom') >= 0, 'PBROnline API extensions');
assert.ok(online.indexOf('sg-zone-toggle') >= 0, 'online zone toggle');

assert.ok(css.indexOf('.topic-quick-bar') >= 0 && css.indexOf('.pbr-qr-box') >= 0, 'Phase 3 CSS rules');

console.log('phase3 ux classroom tests passed');
