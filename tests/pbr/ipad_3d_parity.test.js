'use strict';
/* v7.32.1: Fix iPad WebGL context-loss crash from antialias rebuild and
   align phone & iPad 3D rendering quality (1.5 -> 1.25 floor, 360 -> 520 dust). */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
var pbr3d = fs.readFileSync(path.join(root, 'js/pbr-3d.js'), 'utf8');

assert.ok(html.indexOf('js/app.js?v=127') >= 0, 'app.js?v=127');
assert.ok(html.indexOf('js/pbr-3d.js?v=54') >= 0, 'pbr-3d.js?v=54');

assert.ok(pbr3d.indexOf('rebuildRendererAntialias') < 0, 'no mid-race AA rebuild');
assert.ok(pbr3d.indexOf('forceContextLoss') < 0, 'never force-lose live context in pbr-3d');
assert.ok(pbr3d.indexOf('const BASE_PIXEL_CAP = 1.5') >= 0, 'unified 1.5 DPR cap');
assert.ok(pbr3d.indexOf('const MIN_PIXEL_CAP = 1.25') >= 0, 'unified 1.25 DPR floor');
assert.ok(pbr3d.indexOf('applyQualityExtras') >= 0 && pbr3d.indexOf('particleBudgetForCap') >= 0, 'adaptive dust budget intact');
assert.ok(pbr3d.indexOf('function replaceCanvasNode') >= 0 && pbr3d.indexOf('isContextLost') >= 0, 'context-lost canvas recovery');
assert.ok(pbr3d.indexOf('stageObserver') >= 0, 'ResizeObserver follows reparented stage');

var startFn = pbr3d.slice(pbr3d.indexOf('function start('), pbr3d.indexOf('function debug('));
assert.ok(startFn.indexOf('hideFail()') >= 0, 'start clears stale fail banner');

var hasWebGLFn = app.slice(app.indexOf('function hasWebGL('), app.indexOf('function setRace3dMode('));
assert.ok(hasWebGLFn.indexOf('webgl2') >= 0 && hasWebGLFn.indexOf('WEBGL_lose_context') >= 0, 'WebGL probe releases slot');

console.log('ipad 3d parity tests passed');
