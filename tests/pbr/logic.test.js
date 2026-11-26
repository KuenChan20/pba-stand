'use strict';
var assert = require('assert');
var L = require('../../js/pbr-logic.js');

assert.strictEqual(L.GOAL, 130);
assert.strictEqual(L.DRIFT, 0.56);
assert.strictEqual(L.RACE_SECONDS, 180);

/* v7.19.0 instant awards (no baked 2.5 / 6.5 burst terms). */
assert.strictEqual(L.scoreCorrect(1, 6, false), 1);
assert.strictEqual(L.scoreCorrect(1, 4, false), 1.5);
assert.strictEqual(L.scoreCorrect(1, 6, true), 5);
assert.strictEqual(L.scoreCorrect(1, 4, true), 5.5);
assert.strictEqual(L.scoreCorrect(6, 9, false), 2.5);
assert.strictEqual(L.scoreCorrect(6, 4, false), 3);
assert.strictEqual(L.scoreCorrect(8, 9, false), 2.5);
assert.strictEqual(L.scoreCorrect(6, 4, true), 7);

/* Constant-cruise display (no windows) still matches 0.56 * elapsed. */
assert.strictEqual(L.displayKm(10, 1000, 5000, null, null), 12.24);
assert.strictEqual(L.displayKm(10, 1000, 9000, 5000, null), 12.24);
assert.strictEqual(L.displayKm(10, 1000, 9000, 5000, 60), 60);
assert.strictEqual(L.displayKm(200, 0, 0, null, null), 130);
assert.strictEqual(Math.round(L.DRIFT * L.RACE_SECONDS * 10) / 10, 100.8);

/* Golden burst window: 3.6s at ×3.0 adds ~4.032 above base cruise. */
var goldenExtra = L.accrueCruise(0, 0, 0, null, 3600, {
  burstUntilMs: 3600,
  burstMult: 3,
  pickupUntilMs: null,
  slowUntilMs: null
}) - L.accrueCruise(0, 0, 0, null, 3600, {});
assert.ok(Math.abs(goldenExtra - 0.56 * 2 * 3.6) < 0.001, 'golden extra ~4.032');

/* Slow ×0.55 then resume — no rewind. */
var slowPart = L.accrueCruise(0, 0, 0, null, 2500, { slowUntilMs: 2500 });
var afterSlow = L.accrueCruise(slowPart, 2500, 0, null, 5000, { slowUntilMs: 2500 });
var expected = 0.56 * 0.55 * 2.5 + 0.56 * 2.5;
assert.ok(Math.abs(afterSlow - expected) < 0.001, 'slow then resume');
assert.ok(afterSlow > slowPart, 'distance keeps growing after slow ends');

assert.strictEqual(L.botKm(0.508, 0.3, 10), 5.2014);
assert.strictEqual(L.botKm(0.508, 0.3, 0), 0);
assert.strictEqual(L.botKm(0.508, 0.3, -4), 0);
assert.strictEqual(L.botKm(0.508, 0.3, 400), 130);

assert.strictEqual(L.initials('廖梓聰'), '廖');
assert.strictEqual(L.initials('LEE YAN'), 'LY');
assert.strictEqual(L.initials('someone@school.edu.hk'), '賽');
assert.strictEqual(L.safeAvatar('https://example.com/a.png'), 'https://example.com/a.png');
assert.strictEqual(L.safeAvatar('javascript:alert(1)'), '');
assert.strictEqual(L.safeAvatar('https://example.com/a@b.png'), '');
assert.strictEqual(L.safeAvatar('img/scientists/1A_celsius.webp'), '');
assert.strictEqual(L.portraitFile([
  { id: '1A', file: 'img/scientists/1A_celsius.webp', chineseName: '攝氏' }
], '1A'), 'img/scientists/1A_celsius.webp');
assert.strictEqual(L.portraitFile([
  { id: '1A', file: 'img/scientists/1A_celsius.webp' }
], ''), '');
assert.strictEqual(L.portraitFile([
  { id: '1A', file: 'img/scientists/1A_celsius.webp' }
], '9Z'), '');
assert.strictEqual(L.startRefreshDelay(5000, 1200), 3800);
assert.strictEqual(L.startRefreshDelay(5000, 5000), 0);
assert.strictEqual(L.startRefreshDelay(5000, 6400), 0);

var local = [
  { qid: 'q1', prompt: ' One? ', options: ['a', 'b', 'c', 'd'], answer: 1 },
  { qid: 'q2', prompt: 'Two?', options: ['e', 'f', 'g', 'h'], answer: 0 }
];
assert.strictEqual(L.questionsAgree(local, [
  { qid: 'q2', prompt: 'Two?', options: ['h', 'e', 'f', 'g'] },
  { qid: 'q1', prompt: 'One?', options: ['d', 'c', 'b', 'a'] }
]).ok, true);
assert.strictEqual(L.questionsAgree(local, [
  { qid: 'q1', prompt: 'Changed', options: ['a', 'b', 'c', 'd'] },
  { qid: 'q2', prompt: 'Two?', options: ['e', 'f', 'g', 'h'] }
]).reason, 'prompt');
assert.strictEqual(L.questionsAgree(local, [
  { qid: 'q1', prompt: 'One?', options: ['a', 'b', 'c', 'd'], answer: 1 }
]).reason, 'answer_leaked');

var bank = L.collectRouteBank(
  { sids: ['S'] },
  [{ id: 'S', questions: [
    { q: { en: 'Same' }, options: [{ en: 'a' }, { en: 'b' }, { en: 'c' }, { en: 'd' }], answer: 0, qid: 'dup' },
    { q: { en: 'Same 2' }, options: [{ en: 'a' }, { en: 'b' }, { en: 'c' }, { en: 'd' }], answer: 2, qid: 'dup' }
  ] }],
  {}
);
assert.deepStrictEqual(bank.map(function (q) { return q.qid; }), ['dup', 'dup#1']);
assert.strictEqual(bank[0].prompt, 'Same');

var placed = L.placeRunners([
  { id: 'a', outcome: 'dnf', distance: 90, eventAt: 4, eventSeq: 1, finishAt: 0, finishSeq: 0 },
  { id: 'b', outcome: 'time', distance: 6, eventAt: 120, eventSeq: 0, finishAt: 0, finishSeq: 0 }
]);
var byId = {};
placed.forEach(function (row) { byId[row.id] = row; });
assert.strictEqual(byId.b.champion, true);
assert.strictEqual(byId.a.champion, false);
assert.ok(byId.b.place < byId.a.place);

var tied = L.placeRunners([
  { id: 'a', outcome: 'time', distance: 6, eventAt: 1, eventSeq: 0, finishAt: 0, finishSeq: 0 },
  { id: 'b', outcome: 'time', distance: 6, eventAt: 1, eventSeq: 0, finishAt: 0, finishSeq: 0 }
]);
assert.strictEqual(tied[0].place, 1);
assert.strictEqual(tied[1].place, 1);
assert.strictEqual(tied[0].tied, true);
assert.strictEqual(tied[0].champion, true);

var finish = L.placeRunners([
  { id: 'late', outcome: 'finished', distance: 70, eventAt: 10, eventSeq: 2, finishAt: 10, finishSeq: 2 },
  { id: 'early', outcome: 'finished', distance: 61, eventAt: 8, eventSeq: 1, finishAt: 8, finishSeq: 1 }
]);
assert.strictEqual(finish[0].id, 'early');
assert.strictEqual(finish[0].place, 1);
assert.strictEqual(finish[1].place, 2);

var hint = L.broadcastHint({ seq: 9, runners: [{ distance_km: 999 }] });
assert.strictEqual(hint.applyState, false);
assert.strictEqual(hint.refresh, true);
assert.strictEqual(hint.seq, 9);

assert.strictEqual(L.answerWasCorrect({ correct_n: 1, combo: 1 }, { correct_n: 2, combo: 2 }), true);
assert.strictEqual(L.answerWasCorrect({ correct_n: 0, combo: 0 }, { correct_n: 0, combo: 1 }), true);
assert.strictEqual(L.answerWasCorrect({ correct_n: 1, combo: 3 }, { correct_n: 1, combo: 0 }), false);
assert.strictEqual(L.answerWasCorrect(null, {}), false);

var localQ = { qid: 'q1', prompt: 'One?', options: ['a', 'b', 'c', 'd'], answer: 1 };
assert.strictEqual(L.revealedIndex(localQ, ['d', 'c', 'b', 'a']), 2);
assert.strictEqual(L.revealedIndex(localQ, ['a', 'c', 'd', 'x']), -1);
assert.strictEqual(L.revealedIndex(null, ['b']), -1);
assert.strictEqual(L.questionsAgree([localQ], [
  { qid: 'q1', prompt: 'One?', options: ['d', 'c', 'b', 'a'], answer: 1 }
]).reason, 'answer_leaked');

console.log('pbr logic tests passed');
