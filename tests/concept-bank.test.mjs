import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = p => fs.readFileSync(new URL(p, root), 'utf8');

const ctx = { window: {}, globalThis: {} };
ctx.globalThis = ctx;
vm.runInNewContext(read('js/theme.js'), ctx);
vm.runInNewContext(read('js/concept-bank.js'), ctx);
for (const f of ['heat.js', 'force.js', 'wave.js', 'em.js', 'nuclear_electives.js']) {
  vm.runInNewContext(read('js/concept/' + f), ctx);
}

const T = ctx.window.PBA_THEME;
const concept = ctx.PBAConcept;
const bonusIds = new Set(['E1', 'E4']);

for (const ti of T.titles) {
  assert.equal(typeof ti.check, 'function', `title check intact: ${ti.zh}`);
}

let cpCount = 0;
let qTotal = 0;
const seenQids = new Set();

for (const c of T.characters) {
  const topics = T.topics[c.id] || [];
  if (bonusIds.has(c.zone)) {
    assert.ok(topics.every(t => t.mode !== 'check'), `Bonus ${c.id} must remain untouched`);
    continue;
  }
  const cps = topics.filter(t => (t.type || 'concept') === 'concept');
  assert.ok(cps.length >= 2, `${c.id} should have >=2 concept checkpoints`);
  for (const cp of cps) {
    assert.equal(cp.mode, 'check', `${c.id}/${cp.id} must be check mode`);
    assert.ok(cp.en && cp.en.trim().length > 0, `${c.id}/${cp.id} needs concise English title`);
    assert.ok(cp.count === 3 || cp.count === 5, `${c.id}/${cp.id} count must be 3 or 5`);
    const qs = concept.getQuestions(c.id, cp.id);
    assert.equal(qs.length, cp.count, `${c.id}/${cp.id} expected ${cp.count} qs, got ${qs.length}`);
    for (const q of qs) {
      assert.ok(q.q && q.q.en && q.q.en.trim().length > 0, `${q.qid} needs non-empty q.en`);
      assert.equal(q.options.length, 4, `${q.qid} needs 4 options`);
      for (const o of q.options) {
        assert.ok(o.en && o.en.trim().length > 0, `${q.qid} option cannot be empty`);
      }
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3, `${q.qid} invalid answer`);
      assert.equal(seenQids.has(q.qid), false, `duplicate qid ${q.qid}`);
      seenQids.add(q.qid);
      qTotal++;
    }
    cpCount++;
  }
}

assert.equal(cpCount, 85, `Expected 85 concept checkpoints, got ${cpCount}`);
assert.equal(qTotal, 299, `Expected 299 concept checkpoint questions, got ${qTotal}`);
console.log(`ALL concept-bank tests passed! (${cpCount} checkpoints, ${qTotal} curated English questions)`);
