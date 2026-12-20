import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let i = 0;
  let inQuotes = false;
  const src = text.replace(/^\uFEFF/, '');
  while (i < src.length) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') { field += '"'; i += 2; continue; }
        inQuotes = false; i += 1; continue;
      }
      field += ch; i += 1; continue;
    }
    if (ch === '"') { inQuotes = true; i += 1; continue; }
    if (ch === ',') { row.push(field); field = ''; i += 1; continue; }
    if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i += 1;
      row.push(field); field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = []; i += 1; continue;
    }
    field += ch; i += 1;
  }
  if (field.length || row.length) {
    row.push(field);
    if (row.length > 1 || row[0] !== '') rows.push(row);
  }
  const headers = rows[0];
  return rows.slice(1).map((cols) => {
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = cols[idx] == null ? '' : cols[idx]; });
    return obj;
  });
}

function readCsvDir(dir) {
  return fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.csv')).sort()
    .flatMap((f) => parseCsv(read(path.join(dir, f))));
}

const ctx = { window: {}, globalThis: {}, console };
ctx.globalThis = ctx;
ctx.window = ctx;
for (const f of [
  'js/theme.js',
  'js/concept-bank.js',
  'js/calc-engine.js',
  'js/concept/heat.js',
  'js/concept/force.js',
  'js/concept/wave.js',
  'js/concept/em.js',
  'js/concept/nuclear_electives.js',
  'js/calc/heat.js',
  'js/calc/force.js',
  'js/calc/wave.js',
  'js/calc/em.js',
  'js/calc/nuclear_electives.js',
]) {
  vm.runInNewContext(read(f), ctx);
}

const T = ctx.window.PBA_THEME;
const concept = ctx.PBAConcept;
const calc = ctx.PBACalc;
const bonus = new Set(['E1', 'E4']);
const zoneKey = { '1': 'heat', '2': 'mechanics', '3': 'waves', '4': 'electricity', '5': 'radioactivity', E2: 'e2', E3: 'e3' };

const conceptCsv = readCsvDir('tests/banks/concept');
const calcCsv = readCsvDir('tests/banks/calc');
assert.equal(conceptCsv.length, 355);
assert.equal(calcCsv.length, 441);

const conceptByQid = new Map();
const calcByQid = new Map();
const seen = new Set();
const zoneCounts = {};
const answerDist = {};

for (const c of T.characters) {
  if (bonus.has(c.zone)) continue;
  const zk = zoneKey[c.zone];
  if (!zoneCounts[zk]) zoneCounts[zk] = { concept: 0, calc: 0 };
  if (!answerDist[zk]) answerDist[zk] = { A: 0, B: 0, C: 0, D: 0 };
  const topics = T.topics[c.id] || [];
  const cps = topics.filter((t) => t.type === 'concept');
  const calcs = topics.filter((t) => t.type === 'calc');
  const bosses = topics.filter((t) => t.type === 'boss');
  assert.equal(bosses.length, 1, `${c.id} boss`);
  if (c.id === '5A') assert.equal(calcs.length, 0, 'Curie has no Calc');
  else assert.ok(calcs.length >= 1, `${c.id} needs Calc`);
  for (const cp of cps) {
    assert.equal(cp.mode, 'check');
    const qs = concept.getQuestions(c.id, cp.id);
    assert.equal(qs.length, cp.count, `${c.id}/${cp.id} count`);
    for (const q of qs) {
      assert.ok(q.qid && !seen.has(q.qid), `dup/empty qid ${q.qid}`);
      seen.add(q.qid);
      assert.ok(q.q.en && q.q.en.trim());
      assert.equal(q.options.length, 4);
      q.options.forEach((o) => assert.ok(o.en && o.en.trim()));
      assert.ok(q.answer >= 0 && q.answer <= 3);
      conceptByQid.set(q.qid, q);
      zoneCounts[zk].concept += 1;
      answerDist[zk]['ABCD'[q.answer]] += 1;
    }
  }
  for (const ct of calcs) {
    assert.equal(ct.mode, 'check');
    const qs = calc.getQuestions(c.id, ct.id);
    assert.equal(qs.length, ct.count, `${c.id}/${ct.id} count`);
    if (c.id === '1E') assert.equal(qs.length, 5, 'Black latent-heat group has 5 questions');
    for (const q of qs) {
      assert.ok(q.qid && !seen.has(q.qid), `dup/empty qid ${q.qid}`);
      seen.add(q.qid);
      assert.ok(q.q.en && q.q.en.trim());
      assert.equal(Number.isFinite(Number(q.answer)), true);
      assert.ok(q.formula);
      assert.ok(Array.isArray(q.steps) && q.steps.length);
      calcByQid.set(q.qid, q);
      zoneCounts[zk].calc += 1;
      const unit = calc.displayUnit ? calc.displayUnit(q.unit) : q.unit;
      const res = calc.markAnswer(String(q.answer), q, unit || '');
      assert.equal(res.ok, true, `${q.qid} self-mark failed ${JSON.stringify(res)}`);
    }
  }
}

assert.equal(conceptByQid.size, 355);
assert.equal(calcByQid.size, 441);
assert.equal(seen.size, 796);

const expectedZones = {
  heat: [46, 53],
  mechanics: [85, 128],
  waves: [56, 56],
  electricity: [82, 108],
  radioactivity: [27, 20],
  e2: [29, 28],
  e3: [30, 48],
};
for (const [zk, [cN, kN]] of Object.entries(expectedZones)) {
  assert.equal(zoneCounts[zk].concept, cN, `${zk} concept`);
  assert.equal(zoneCounts[zk].calc, kN, `${zk} calc`);
}

const expectedDist = {
  heat: { A: 11, B: 11, C: 12, D: 12 },
  mechanics: { A: 21, B: 21, C: 20, D: 23 },
  waves: { A: 14, B: 14, C: 14, D: 14 },
  electricity: { A: 21, B: 21, C: 20, D: 20 },
  radioactivity: { A: 7, B: 7, C: 7, D: 6 },
  e2: { A: 7, B: 7, C: 8, D: 7 },
  e3: { A: 8, B: 8, C: 7, D: 7 },
};
for (const [zk, dist] of Object.entries(expectedDist)) {
  assert.deepEqual(answerDist[zk], dist, `${zk} answer distribution`);
}

for (const row of conceptCsv) {
  const q = conceptByQid.get(row.qid);
  assert.ok(q, `missing imported concept ${row.qid}`);
  assert.equal(q.q.en, row.question, `${row.qid} stem`);
  assert.deepEqual(Array.from(q.options, (o) => o.en), [row.option_a, row.option_b, row.option_c, row.option_d], `${row.qid} options`);
  assert.equal('ABCD'[q.answer], row.answer, `${row.qid} answer`);
}

for (const row of calcCsv) {
  const q = calcByQid.get(row.qid);
  assert.ok(q, `missing imported calc ${row.qid}`);
  assert.equal(q.q.en, row.question, `${row.qid} stem`);
  assert.equal(Number(q.answer), Number(row.answer_value), `${row.qid} answer`);
  const dash = ['—', '–', '-', '−'].includes(String(row.answer_unit).trim());
  if (dash) assert.equal(q.unit, '', `${row.qid} dash unit stored empty`);
  else assert.equal(q.unit, row.answer_unit, `${row.qid} unit`);
  assert.equal(q.steps[0], row.solution_steps, `${row.qid} steps`);
}

for (const qid of ['e2-einstein-photoelectric-f2-04', 'mechanics-watt-f1-04']) {
  const q = calcByQid.get(qid);
  assert.ok(q, qid);
  assert.equal(Number(q.answer), 0, `${qid} is a zero answer`);
  assert.equal(calc.markAnswer('0', q, q.unit || '').ok, true, `${qid} zero grades`);
  assert.equal(calc.markAnswer('0.1', q, q.unit || '').ok, false, `${qid} nonzero rejected`);
}

const sample = concept.getQuestions('1A', '1A-c1')[0];
const orders = new Set();
const qOrders = new Set();
for (let i = 0; i < 40; i++) {
  const shuffled = concept.withShuffledOptions(sample);
  assert.equal(shuffled.options[shuffled.answer].en, sample.options[sample.answer].en);
  orders.add(shuffled.options.map((o) => o.en).join('|'));
  qOrders.add(concept.shuffleCopy(concept.getQuestions('1A', '1A-c1')).map((q) => q.qid).join('|'));
}
assert.ok(orders.size > 1, 'option order reshuffles');
assert.ok(qOrders.size > 1, 'question order reshuffles');

const app = read('js/app.js');
assert.ok(app.includes("failCheckStage('wrong')"));
assert.ok(app.includes("failCheckStage('timeout')"));
assert.ok(app.includes('BT.enemyMax = 100;'));
assert.ok(app.includes('const bossUnlocked = s => {'));
assert.ok(!app.includes('未掌握 — 已放回隊尾'));

console.log('ALL adventure-bank tests passed (796 questions, shuffle, zero answers, CSV match)');
