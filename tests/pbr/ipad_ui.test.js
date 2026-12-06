'use strict';
/* v7.23.0 iPad UI pass: home mode tiles + Ball Run hub room-code layout.
   Static assertions only; the browser probe is tests/pbr/live.html. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
var app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
function assertNumericCache(src, rel, label) {
  var re = new RegExp(String(rel).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\?v=(\\d+)');
  var m = String(src).match(re);
  assert.ok(m, (label || rel) + ' has numeric ?v=');
  return m[1];
}

/* Home: the two dashboard cards are modes, not stat panels. */
assert.ok(html.indexOf('>冒險模式<') >= 0, 'home adventure mode title');
assert.ok(html.indexOf('>競速模式<') >= 0, 'home race mode title');
assert.ok(html.indexOf('<span class="dash-cta" id="dash-adv-cta">') >= 0, 'adventure CTA is a span');
assert.ok(html.indexOf('<span class="dash-cta" id="dash-run-cta">') >= 0, 'race CTA is a span');
assert.ok(html.indexOf('<button class="dash-cta" id="dash-adv-cta">') < 0, 'no nested adventure button');
assert.ok(html.indexOf('<button class="dash-cta" id="dash-run-cta">') < 0, 'no nested race button');
assert.ok(html.indexOf('aria-labelledby="dash-dex-num dash-dex-label"') >= 0);
assert.ok(html.indexOf('aria-labelledby="dash-notes-num dash-notes-label"') >= 0);
assert.ok(html.indexOf('aria-labelledby="dash-records-num dash-records-label"') >= 0);
assert.ok(css.indexOf('.dash-adv{') >= 0 && css.indexOf('--mode:#b98cff') >= 0, 'adventure accent');
assert.ok(css.indexOf('.dash-run{') >= 0 && css.indexOf('--mode:#f0d060') >= 0, 'race accent');
assert.ok(css.indexOf('.dash-card::after') >= 0, 'home card scrim');
assert.ok(css.indexOf('.dash-adv .dash-card-bg,') >= 0 && css.indexOf('opacity:.32') >= 0, 'home image opacity');
assert.ok(css.indexOf('.dash-cta{') >= 0 && css.indexOf('min-height:44px') >= 0, 'home CTA target');
assert.ok(app.indexOf("const _dac = $('#dash-adv-cta')") < 0, 'old CTA listener removed');
assert.ok(app.indexOf("const _drc = $('#dash-run-cta')") < 0, 'old run CTA listener removed');

/* Ball Run hub: room code comes before the mode cards, and the form is a
   compact horizontal grid on tablet widths. */
var joinAt = html.indexOf('id="pbr-join-form"');
var gridAt = html.indexOf('class="pbr-mode-grid"');
assert.ok(joinAt >= 0 && gridAt > joinAt, 'join form precedes mode cards in DOM');
assert.ok(css.indexOf('@media(min-width:700px)') >= 0, 'tablet form breakpoint');
assert.ok(css.indexOf('"lead label input button"') >= 0, 'compact form grid areas');
assert.ok(css.indexOf('#pbr-join-form{order:4}') >= 0, 'join form visual order');
assert.ok(css.indexOf('.pbr-mode-grid{order:5}') >= 0, 'mode cards follow join form');
assert.ok(css.indexOf('#pbr-mode .screen-title{font-size:clamp(1.9rem,3.2vw,2.35rem)}') >= 0, 'landscape title shrink');
assert.ok(css.indexOf('.pbr-mode-card{') >= 0 && css.indexOf('min-height:160px') >= 0, 'mode cards shrink');
assert.ok(css.indexOf('--obsidian:#1e1e2a') >= 0, 'menu surface lift');
assertNumericCache(html, 'css/style.css', 'style cache');
assertNumericCache(html, 'js/app.js', 'app cache');

/* v7.23.1: touch / a11y polish. */
assert.ok(html.indexOf('aria-label="以房號加入房間"') >= 0, 'join form label');
assert.ok(html.indexOf('id="pbr-flag-note" role="status" aria-live="polite"') >= 0, 'join status live region');
assert.ok(css.indexOf('.pbr-look summary:focus-visible') >= 0, 'rider look focus ring');
assert.ok(css.indexOf('touch-action:manipulation') >= 0, 'touch action');
assert.ok(css.indexOf('@media(pointer:coarse)') >= 0, 'coarse pointer guard');
assert.ok(css.indexOf('@media(prefers-reduced-motion:reduce)') >= 0, 'reduced motion guard');

/* v7.23.2: race card, type floor, nav semantics, title lift. */
assert.ok(css.indexOf('--race-controls-h') >= 0, 'controls height variable');
assert.ok(css.indexOf('flex-direction:column') >= 0, 'race card flex column');
assert.ok(css.indexOf('#run-question.quiz-question') >= 0 && css.indexOf('overflow-y:auto') >= 0, 'prompt scrolls');
assert.ok(css.indexOf('@media(max-height:600px)') >= 0, 'short landscape rule');
assert.ok(app.indexOf('function syncRaceControlsHeight') >= 0, 'controls measurement');
assert.ok(html.indexOf('aria-current="page"') >= 0, 'bottom nav current page');
assert.ok(html.indexOf('role="tablist"') < 0, 'bottom nav is not a tablist');
assert.ok(css.indexOf('.lane-sub{font-size:.62rem}') >= 0, 'type floor sample');
assert.ok(css.indexOf('.title-bg{filter:brightness(.68)') >= 0, 'title lift');
assert.ok(css.indexOf('#screen-pbr #pbr-mode-back{display:none}') >= 0, 'single home action on Ball Run hub');

/* v7.24.0: low-brightness pass; v7.24.1: high contrast is permanent default. */
assert.ok(css.indexOf('intrinsic 960x540') >= 0, 'topic image sizing fix');
assert.ok(css.indexOf('--obsidian:#242430') >= 0, 'menu midtone lift');
assert.ok(css.indexOf('.dex-card.unknown .dc-img img{filter:brightness(.34)') >= 0, 'dex silhouette lift');
assert.ok(html.indexOf('<body class="high-contrast">') >= 0, 'high contrast default body');
assert.ok(html.indexOf('id="contrast-btn"') < 0, 'contrast button removed');
assert.ok(app.indexOf('applyHighContrast') < 0, 'contrast toggle removed from JS');
assert.ok(css.indexOf('#contrast-btn') < 0, 'contrast button css removed');
assert.ok(css.indexOf('.dash-mini::before') >= 0, 'mini card scrim');
assert.ok(css.indexOf('body.high-contrast .dash-mini-bg') >= 0, 'mini cards match mode tiles');

console.log('iPad UI tests passed');
