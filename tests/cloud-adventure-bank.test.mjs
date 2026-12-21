import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');

function gviz(headers, rows) {
  const cols = headers.map((label, i) => ({ id: String.fromCharCode(65 + i), label }));
  const tableRows = rows.map((vals) => ({
    c: vals.map((v) => (v == null ? null : { v })),
  }));
  return 'google.visualization.Query.setResponse(' + JSON.stringify({ table: { cols, rows: tableRows } }) + ');';
}

function loadRuntime(fetchImpl) {
  const store = {};
  const ctx = {
    window: {},
    console,
    Date,
    JSON,
    Promise,
    sessionStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
    },
    fetch: fetchImpl,
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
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
    'js/gas-sync.js',
  ]) {
    vm.runInNewContext(read(f), ctx);
  }
  return ctx;
}

const CONCEPT_HEADERS = ['qid', 'zone', 'scientist', 'concept', 'question', 'option_a', 'option_b', 'option_c', 'option_d', 'answer'];
const CALC_HEADERS = ['qid', 'zone', 'scientist', 'formula', 'question', 'answer_value', 'answer_unit', 'tolerance_percent', 'solution_steps'];
const QUESTIONS_HEADERS = ['scientist_id', 'question', 'opt_a', 'opt_b', 'opt_c', 'opt_d', 'answer', 'topic', 'question_id'];

const builtinConcept = 'Two water samples are at the same temperature, but one has a larger mass. What is true about their particles?';
const cloudConcept = 'CLOUD EDIT: two samples share the same temperature.';
const builtinCalcStemPrefix = 'A liquid-in-glass thermometer has L';
const cloudCalcStem = 'CLOUD EDIT: find the thermometer temperature.';

{
  const ctx = loadRuntime(async (url) => {
    const u = String(url);
    if (u.includes('sheet=concept')) {
      return {
        text: async () => gviz(CONCEPT_HEADERS, [[
          'heat-celsius-c1-01', 'heat', 'Celsius', 'Temperature and thermometer',
          cloudConcept, 'A-opt', 'B-opt', 'C-opt', 'D-opt', 'B',
        ]]),
      };
    }
    if (u.includes('sheet=calc')) {
      return {
        text: async () => gviz(CALC_HEADERS, [[
          'heat-celsius-f1-01', 'heat', 'Celsius', 'Calibration of thermometer',
          cloudCalcStem, '41', '°C', 2, 'cloud steps',
        ]]),
      };
    }
    throw new Error('unexpected url ' + u);
  });
  const before = ctx.PBAConcept.getQuestions('1A', '1A-c1')[0];
  assert.equal(before.q.en, builtinConcept);
  const banks = await ctx.GasSync.fetchAdventureBanks(true);
  assert.ok(banks.concept, 'concept cloud parsed');
  assert.ok(banks.calc, 'calc cloud parsed');
  assert.equal(ctx.GasSync.applyConceptBank(banks.concept), true);
  assert.equal(ctx.GasSync.applyCalcBank(banks.calc), true);
  const cq = ctx.PBAConcept.getQuestions('1A', '1A-c1');
  assert.equal(cq.length, 1);
  assert.equal(cq[0].qid, 'heat-celsius-c1-01');
  assert.equal(cq[0].q.en, cloudConcept);
  assert.deepEqual(Array.from(cq[0].options, (o) => o.en), ['A-opt', 'B-opt', 'C-opt', 'D-opt']);
  assert.equal(cq[0].answer, 1);
  const kq = ctx.PBACalc.getQuestions('1A', '1A-f1');
  assert.equal(kq.length, 1);
  assert.equal(kq[0].q.en, cloudCalcStem);
  assert.equal(Number(kq[0].answer), 41);
  assert.equal(kq[0].unit, '°C');
  console.log('successful cloud load applied');
}

{
  const ctx = loadRuntime(async (url) => {
    const u = String(url);
    if (u.includes('sheet=concept') || u.includes('sheet=calc')) {
      return {
        text: async () => gviz(QUESTIONS_HEADERS, [[
          '1A', 'What does temperature measure?', 'a', 'b', 'c', 'd', 'D', '1A-1', '1A-q1',
        ]]),
      };
    }
    throw new Error('unexpected url ' + u);
  });
  const banks = await ctx.GasSync.fetchAdventureBanks(true);
  assert.equal(banks.concept, null, 'header mismatch must fail concept read');
  assert.equal(banks.calc, null, 'header mismatch must fail calc read');
  const cq = ctx.PBAConcept.getQuestions('1A', '1A-c1')[0];
  const kq = ctx.PBACalc.getQuestions('1A', '1A-f1')[0];
  assert.equal(cq.q.en, builtinConcept);
  assert.ok(String(kq.q.en).startsWith(builtinCalcStemPrefix));
  console.log('header mismatch falls back to built-in');
}

{
  const ctx = loadRuntime(async () => { throw new Error('network down'); });
  const banks = await ctx.GasSync.fetchAdventureBanks(true);
  assert.equal(banks.concept, null);
  assert.equal(banks.calc, null);
  const cq = ctx.PBAConcept.getQuestions('1A', '1A-c1')[0];
  const kq = ctx.PBACalc.getQuestions('1A', '1A-f1')[0];
  assert.equal(cq.q.en, builtinConcept);
  assert.ok(String(kq.q.en).startsWith(builtinCalcStemPrefix));
  console.log('network failure falls back to built-in');
}

console.log('ALL cloud-adventure-bank tests passed');
