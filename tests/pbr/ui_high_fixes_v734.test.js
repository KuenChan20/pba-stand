'use strict';
/* v7.34.0: High-priority UI/UX & accessibility fixes verification. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const html = read('index.html');
const css = read('css/style.css');
const app = read('js/app.js');
const online = read('js/pbr-online.js');
const arch = read('docs/ARCHITECTURE.md');

// 0. Cache versions
assert.ok(html.indexOf('css/style.css?v=127') >= 0, 'style.css?v=127');
assert.ok(html.indexOf('js/app.js?v=128') >= 0, 'app.js?v=128');
assert.ok(html.indexOf('js/pbr-online.js?v=49') >= 0, 'pbr-online.js?v=49');

// 1. WCAG 1.4.3 AA contrast block
assert.ok(css.indexOf('.oc-stand,.enemy-stand,.ct-stand,.skill-select-enemy{color:#cdb8ff}') >= 0, 'stand purple lifted to #cdb8ff');
assert.ok(css.indexOf('.bt-topic,.ct-life,.ct-stand .stand-tag,.ct-formula .formula-tag,#achv-toast .at-label{color:var(--gold-light)}') >= 0, 'gold metadata lifted to --gold-light');
assert.ok(css.indexOf('#196b27') >= 0 && css.indexOf('#7a5608') >= 0 && css.indexOf('#9e211b') >= 0, 'HP fill darkened for white text contrast');

// 2. WCAG 1.4.1 non-color cues
assert.ok(css.indexOf(".quiz-progress .dot.done::before,.result-dots .dot.done::before,.zp-pip.won::before{content:'✓'}") >= 0, 'check cue on done dots');
assert.ok(css.indexOf(".quiz-progress .dot.wrong::before,.result-dots .dot.wrong::before{content:'✕'") >= 0, 'cross cue on wrong dots');
assert.ok(css.indexOf('.quiz-option.correct::after,.quiz-option.reveal-correct::after') >= 0, 'check cue on quiz options');
assert.ok(app.indexOf('aria-label="第 \'+(idx+1)+\' 題：\'') >= 0, 'progress dot aria-labels in battle');
assert.ok(app.indexOf('已擊破') >= 0 && app.indexOf('未擊破') >= 0, 'zone pip aria-labels');

// 3. Solo Ball Run HUD overlap fix
const highBlock = css.slice(css.indexOf('v7.34.0 — HIGH A11Y'));
assert.ok(highBlock.indexOf('.race-pb-chip{top:7.35rem;left:.9rem}') >= 0, 'PB chip moved below combo chip');

// 4. Landmarks, skip link, document.title & screen focus
assert.ok(html.indexOf('<a href="#main-content" class="skip-link">') >= 0, 'skip link present');
assert.ok(html.indexOf('<main id="main-content" tabindex="-1">') >= 0 && html.indexOf('</main>') > html.indexOf('id="screen-records"'), 'main landmark wraps all screens');
assert.ok(app.indexOf('const SCREEN_TITLES = {') >= 0 && app.indexOf('document.title = SCREEN_TITLES[name]') >= 0, 'document.title updated on navigation');
assert.ok(app.indexOf("focusEl.focus({ preventScroll: true })") >= 0, 'focus moves to new screen heading/main');

// 5. Result overlays outside </main> + ModalFocus + dialog & menu ARIA
const mainEnd = html.indexOf('</main>');
['overlay-victory', 'overlay-defeat', 'overlay-run-result', 'overlay-zone-clear'].forEach((id) => {
  const pos = html.indexOf('id="' + id + '"');
  assert.ok(pos > mainEnd, id + ' sits outside </main> so setScreensInert does not trap it');
  assert.ok(html.slice(pos - 80, pos + 140).indexOf('role="dialog" aria-modal="true"') >= 0, id + ' has dialog ARIA');
});
assert.ok(app.indexOf('function openOverlay(') >= 0 && app.indexOf('function hideOverlay(') >= 0, 'overlay ModalFocus helpers');
assert.ok(html.indexOf('id="modal-card" class="modal-overlay" style="display:none" role="dialog" aria-modal="true" aria-label="') >= 0, 'modal-card accessible name');
assert.ok(html.indexOf('id="modal-skill" class="modal-overlay" style="display:none" role="dialog" aria-modal="true" aria-labelledby="skill-modal-title"') >= 0, 'modal-skill aria-labelledby');
assert.ok(html.indexOf('id="modal-domain" class="modal-overlay" style="display:none" role="dialog" aria-modal="true" aria-labelledby="domain-modal-title"') >= 0, 'modal-domain aria-labelledby');
assert.ok(html.indexOf('id="pbr-menu-btn"') >= 0 && html.indexOf('aria-controls="pbr-menu-pop"') >= 0, 'pbr-menu-btn menu ARIA');
assert.ok(html.indexOf('id="race-menu-btn"') >= 0 && html.indexOf('aria-controls="race-menu-pop"') >= 0, 'race-menu-btn menu ARIA');
assert.ok(app.indexOf("opener.setAttribute('aria-expanded'") >= 0 && app.indexOf('openRacePop.hidden = true') >= 0, 'race menu aria-expanded + Esc close');

// 6. Destructive styling & copy
assert.ok(html.indexOf('id="btn-reset-save" class="retreat-btn danger"') >= 0, 'reset save button styled as danger');
assert.ok(css.indexOf('.retreat-btn.danger') >= 0 && css.indexOf('.big-cta.danger') >= 0, 'danger button CSS');
assert.ok(app.indexOf("ok.classList.toggle('danger', !!(o && o.danger))") >= 0, 'showConfirm supports danger variant');
assert.ok(online.indexOf('danger: true') >= 0, 'online destructive confirms marked danger');

// 7. Inline join error placement + accessible #err-banner
const formClose = html.indexOf('</form>', html.indexOf('id="pbr-join-form"'));
const flagNote = html.indexOf('id="pbr-flag-note"');
const modeGrid = html.indexOf('class="pbr-mode-grid"');
assert.ok(flagNote > formClose && flagNote < modeGrid, '#pbr-flag-note sits directly below #pbr-join-form and above .pbr-mode-grid');
assert.ok(css.indexOf('#pbr-join-form{order:4}') >= 0 && css.indexOf('.pbr-mode-grid{order:5}') >= 0, 'existing order rules preserved');
assert.ok(highBlock.indexOf('#pbr-flag-note{order:4') >= 0 && highBlock.indexOf('#pbr-code[aria-invalid="true"]') >= 0, 'flag note ordered directly under join form with invalid state');
assert.ok(online.indexOf('function setJoinError(') >= 0 && online.indexOf("inp.setAttribute('aria-invalid', 'true')") >= 0, 'pbr-online toggles aria-invalid on join errors');
assert.ok(app.indexOf("el.setAttribute('role', 'alert')") >= 0 && app.indexOf('err-banner-close') >= 0, 'err-banner has role=alert and close button');

// 8. Docs sync
assert.ok(arch.indexOf('| v7.34.0 |') >= 0, 'ARCHITECTURE.md records v7.34.0');

console.log('ui high fixes v734 tests passed');
