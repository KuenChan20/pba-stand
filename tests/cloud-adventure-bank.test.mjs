import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function createEnv(fetchImpl) {
  const storage = new Map();
  const ctx = {
    console, Date, Math, Number, String, Array, Object, JSON, Promise, Set, Map, encodeURIComponent,
    PBA_THEME: {
      sheets: {
        storeUrl: 'https://example.invalid/store',
        sheetId: '1xAeTNrN10WW8yKIIcy-Lv7PEHvBwYRyQtD75jaRtw2w',
      },
    },
    sessionStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k),
      clear: () => storage.clear(),
    },
    fetch: fetchImpl,
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  const files = [
    'js/concept-bank.js',
    'js/concept/heat.js', 'js/concept/force.js', 'js/concept/wave.js', 'js/concept/em.js', 'js/concept/nuclear_electives.js',
    'js/calc-engine.js',
    'js/calc/heat.js', 'js/calc/force.js', 'js/calc/wave.js', 'js/calc/em.js', 'js/calc/nuclear_electives.js',
    'js/gas-sync.js',
  ];
  for (const f of files) {
    vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
  }
  return ctx;
}

function gvizWrap(cols, rows) {
  const payload = {
    table: {
      cols: cols.map((label, i) => ({ id: String.fromCharCode(65 + i), label })),
      rows: rows.map((r) => ({ c: r.map((v) => ({ v })) })),
    },
  };
  return 'google.visualization.Query.setResponse(' + JSON.stringify(payload) + ');';
}

function countBuiltIn(ctx) {
  const allSids = new Set([
    ...Object.keys(ctx.PBA_CALC_BANK || {}),
    '1A','1B','1C','1D','1E','2A','2B','2C','2D','2E','2F','2G',
    '3A','3B','3C','3D','3E','4A','4B','4C','4D','4E','4F',
    '5A','5B','5C','E2A','E2B','E2C','E3A','E3B','E3C',
  ]);
  let concept = 0;
  let calc = 0;
  for (const sid of allSids) {
    concept += ctx.PBAConcept.getQuestions(sid).length;
    calc += ctx.PBACalc.getQuestions(sid).length;
  }
  return { concept, calc, total: concept + calc };
}

// Test 1: Valid concept & calc gviz tables override built-in banks (including *-boss-surplus & unit fields)
{
  const conceptGviz = gvizWrap(
    ['qid','scientist_id','topic','group','question','option_a','option_b','option_c','option_d','answer'],
    [
      ['cloud-c1-01','1A','1A-cp-1','heat-celsius','Cloud concept Q?','Opt A','Opt B','Opt C','Opt D','B'],
      ['cloud-c1-02','1A','1A-boss-surplus','heat-celsius','Cloud boss surplus Q?','X1','X2','X3','X4','D'],
    ]
  );
  const calcGviz = gvizWrap(
    ['qid','scientist_id','topic','group','formula','question','answer_value','answer_display','answer_unit','tolerance_percent','solution_steps'],
    [
      ['cloud-f1-01','1A','1A-calc-1','heat-celsius','E = mcΔT','Find E.','4200','4200 J','J','2','E = 1 × 4200 × 1 = 4200 J'],
      ['cloud-f1-02','1A','1A-boss-surplus','heat-celsius','θ = (L-L0)/(L100-L0)×100','Find θ.','25','25 °C','°C','3','Line 1\nLine 2'],
    ]
  );
  const ctx = createEnv(async (url) => ({
    text: async () => (url.includes('sheet=concept') ? conceptGviz : calcGviz),
  }));
  const before = countBuiltIn(ctx);
  assert.equal(before.concept, 362);
  assert.equal(before.calc, 431);
  assert.equal(before.total, 793);
  const res = await ctx.GasSync.fetchAdventureBanks(true);
  assert.ok(res.concept && res.calc);
  assert.equal(ctx.GasSync.applyConceptBank(res.concept), true);
  assert.equal(ctx.GasSync.applyCalcBank(res.calc), true);
  const c1 = ctx.PBAConcept.getQuestions('1A', '1A-cp-1');
  const cBoss = ctx.PBAConcept.getQuestions('1A', '1A-boss-surplus');
  assert.equal(c1.length, 1);
  assert.equal(c1[0].qid, 'cloud-c1-01');
  assert.equal(c1[0].answer, 1);
  assert.equal(cBoss.length, 1);
  assert.equal(cBoss[0].qid, 'cloud-c1-02');
  assert.equal(cBoss[0].answer, 3);
  assert.equal(ctx.PBAConcept.getQuestions('1B').length, 0);
  const k1 = ctx.PBACalc.getQuestions('1A', '1A-calc-1');
  const kBoss = ctx.PBACalc.getQuestions('1A', '1A-boss-surplus');
  assert.equal(k1.length, 1);
  assert.equal(k1[0].answer, 4200);
  assert.equal(k1[0].unit, 'J');
  assert.equal(k1[0].answer_display, '4200 J');
  assert.equal(k1[0].tol, 0.02);
  assert.deepEqual(Array.from(kBoss[0].steps), ['Line 1', 'Line 2']);
  assert.equal(kBoss[0].tol, 0.03);
}

// Test 2: Strict header mismatch returns null and preserves built-in 793
{
  const wrongHeaderGviz = gvizWrap(
    ['scientist','question','opt_a','opt_b','opt_c','opt_d','answer','topic','qid'],
    [['1A','Legacy Q','A','B','C','D','A','1A-1','1A-q1']]
  );
  const ctx = createEnv(async () => ({ text: async () => wrongHeaderGviz }));
  const res = await ctx.GasSync.fetchAdventureBanks(true);
  assert.equal(res.concept, null);
  assert.equal(res.calc, null);
  assert.equal(ctx.GasSync.applyConceptBank(res.concept), false);
  assert.equal(ctx.GasSync.applyCalcBank(res.calc), false);
  const after = countBuiltIn(ctx);
  assert.equal(after.concept, 362);
  assert.equal(after.calc, 431);
  assert.equal(after.total, 793);
}

// Test 3: Network failure returns null and preserves built-in 793
{
  const ctx = createEnv(async () => { throw new Error('offline'); });
  const res = await ctx.GasSync.fetchAdventureBanks(true);
  assert.equal(res.concept, null);
  assert.equal(res.calc, null);
  assert.equal(ctx.GasSync.applyConceptBank({}), false);
  assert.equal(ctx.GasSync.applyCalcBank({}), false);
  const after = countBuiltIn(ctx);
  assert.equal(after.concept, 362);
  assert.equal(after.calc, 431);
  assert.equal(after.total, 793);
}

console.log('cloud-adventure-bank.test.mjs: all 3 test suites passed (793 built-in fallback & cloud override verified)');
