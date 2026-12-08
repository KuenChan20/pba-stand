const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');

assert.ok(html.indexOf('css/style.css?v=127') >= 0, 'style.css bumped to v127');

// v7.32.2 iPad / tablet low compact question card rules
const blockStart = css.indexOf('v7.32.2 — IPAD LOW COMPACT QUESTION CARD');
assert.ok(blockStart >= 0, 'v7.32.2 CSS block exists');
const block = css.slice(blockStart);

assert.ok(block.indexOf('.race-arena:has(.race-console.open) .race-skill-stack') >= 0, 'hides disabled skill stack while card is open on wide viewports');
assert.ok(block.indexOf('padding-left:192px;') >= 0 && block.indexOf('padding-right:192px;') >= 0, 'solo card centers symmetrically while clearing 168px coarse iPad stick');
assert.ok(block.indexOf('left:192px;') >= 0 && block.indexOf('right:192px;') >= 0, 'online card centers symmetrically while clearing 168px coarse iPad stick');
assert.ok(block.indexOf('calc(10px + env(safe-area-inset-bottom, 0px))') >= 0, 'card docks low near bottom edge');
assert.ok(block.indexOf('max-height:min(35dvh, 260px)') >= 0, 'compact vertical cap preserves ~65-70% 3D race view');
assert.ok(block.indexOf('body.race3d-on #screen-race #run-options.quiz-options') >= 0, 'solo options pinned to 2x2 grid');
assert.ok(block.indexOf('body.race3d-on #screen-pbr-race #pbr-options.quiz-options') >= 0, 'online options pinned to 2x2 grid');

// Legacy mobile/2D guardrails preserved
assert.ok(css.indexOf('--race-controls-h:200px') >= 0, 'legacy iPad --race-controls-h preserved');
assert.ok(css.indexOf('body:not(.race3d-on) .race-arena{height:auto;min-height:100vh;overflow:visible}') >= 0, '2D fallback rule preserved');

console.log('ipad low card tests passed');
