import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

const ctx = { window: {}, globalThis: {} };
ctx.globalThis = ctx;
vm.runInNewContext(read('js/theme.js'), ctx);
vm.runInNewContext(read('js/calc-engine.js'), ctx);
for (const f of ['heat.js', 'force.js', 'wave.js', 'em.js', 'nuclear_electives.js']) {
  vm.runInNewContext(read('js/calc/' + f), ctx);
}

const T = ctx.window.PBA_THEME;
const calc = ctx.PBACalc;
const bonusIds = new Set(['E1', 'E4']);

for (const ti of T.titles) {
  assert.equal(typeof ti.check, 'function', `title check intact: ${ti.zh}`);
}

assert.equal((T.topics['5A'] || []).some((t) => t.type === 'calc'), false, '5A must not have calc stage');

let total = 0;
let calcScientists = 0;
let formulaStages = 0;
let bossCount = 0;
for (const c of T.characters) {
  if (bonusIds.has(c.zone)) continue;
  const calcTopics = (T.topics[c.id] || []).filter((t) => t.type === 'calc');
  const bossTopics = (T.topics[c.id] || []).filter((t) => t.type === 'boss');
  assert.equal(bossTopics.length, 1, `${c.id} should have 1 boss stage`);
  bossCount++;
  if (c.id === '5A') {
    assert.equal(calcTopics.length, 0);
    continue;
  }
  assert.ok(calcTopics.length >= 1, `${c.id} should have >=1 formula calc topic`);
  calcScientists++;
  for (const ct of calcTopics) {
    assert.equal(ct.mode, 'check', `${c.id}/${ct.id} must be check mode`);
    formulaStages++;
    const qs = calc.getQuestions(c.id, ct.id);
    const expected = c.id === '1E' ? 5 : 4;
    assert.equal(qs.length, expected, `${c.id}/${ct.id} expected ${expected} variations, got ${qs.length}`);
    for (const q of qs) {
      assert.equal(Number.isFinite(Number(q.answer)), true, `${q.qid} finite answer`);
      assert.ok(q.formula && q.formula.length > 0, `${q.qid} has formula`);
      assert.ok(Array.isArray(q.steps) && q.steps.length > 0, `${q.qid} has steps`);
      const unit = calc.displayUnit ? calc.displayUnit(q.unit) : (q.unit || '');
      const res = calc.markAnswer(String(q.answer), q, unit);
      assert.equal(res.ok, true, `${q.qid} self-mark failed: ${JSON.stringify(res)}`);
      total++;
    }
  }
}

assert.equal(calcScientists, 31, 'Expected 31 calc scientists');
assert.equal(bossCount, 32, 'Expected 32 core bosses');
assert.equal(total, 441, 'Expected 441 calc questions');
console.log(`ALL calc-bank tests passed! (${calcScientists} calc scientists, ${formulaStages} formula stages, ${total} questions, ${bossCount} bosses)`);
