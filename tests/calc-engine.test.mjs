import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const src = fs.readFileSync(new URL('../js/calc-engine.js', import.meta.url), 'utf8');
const ctx = { window: {}, globalThis: {} };
ctx.globalThis = ctx;
vm.runInNewContext(src, ctx);
const calc = ctx.PBACalc;
assert.ok(calc, 'PBACalc exported');

const close = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `Expected ${a} ≈ ${b}`);

// Arithmetic & precedence
close(calc.evalExpr('2 + 3 * 4'), 14);
close(calc.evalExpr('(2 + 3) × 4'), 20);
close(calc.evalExpr('10 ÷ 4'), 2.5);
close(calc.evalExpr('2^3^2'), 512);
close(calc.evalExpr('-2^2'), -4);

// Scientific notation & constants & implicit multiply
close(calc.evalExpr('3×10^8'), 3e8, 1);
close(calc.evalExpr('3e8 / 6e14'), 5e-7, 1e-12);
close(calc.evalExpr('2π'), 2 * Math.PI);
close(calc.evalExpr('2(3+4)'), 14);

// Degree trig & functions
close(calc.evalExpr('sin(30)'), 0.5);
close(calc.evalExpr('cos(60)'), 0.5);
close(calc.evalExpr('tan(45)'), 1);
close(calc.evalExpr('√(81)'), 9);
close(calc.evalExpr('log(1000)'), 3);
close(calc.evalExpr('ln(exp(2))'), 2);

// Safety: reject arbitrary code
assert.throws(() => calc.evalExpr('process.exit(1)'));
assert.throws(() => calc.evalExpr('alert(1)'));
assert.throws(() => calc.evalExpr('(1+2'));
assert.throws(() => calc.evalExpr('1/0'));

// Marking with tolerance & SI unit conversion
const qHeat = { answer: 4200, unit: 'J', tol: 0.02, answer_display: '4200 J' };
assert.equal(calc.markAnswer('0.5*4200*2', qHeat, 'J').ok, true);
assert.equal(calc.markAnswer('4.2', qHeat, 'kJ').ok, true);
assert.equal(calc.markAnswer('4250', qHeat, 'J').ok, true); // within 2%
assert.equal(calc.markAnswer('4500', qHeat, 'J').ok, false);
assert.equal(calc.markAnswer('4.2', qHeat, 'm').ok, false);
// No unit selected = wrong answer (counts as an attempt, not invalid/blocked)
const noUnit = calc.markAnswer('4200', qHeat, '');
assert.equal(noUnit.ok, false);
assert.equal(noUnit.unitWrong, true);
assert.equal(noUnit.invalid, undefined);

const qLen = { answer: 1.5, unit: 'm', tol: 0.02 };
assert.equal(calc.markAnswer('150', qLen, 'cm').ok, true);
assert.equal(calc.markAnswer('1500', qLen, 'mm').ok, true);

const qCurr = { answer: 0.25, unit: 'A', tol: 0.02 };
assert.equal(calc.markAnswer('250', qCurr, 'mA').ok, true);

const qZero = { answer: 0, unit: 'N' };
assert.equal(calc.markAnswer('0', qZero, 'N').ok, true);
assert.equal(calc.markAnswer('0.1', qZero, 'N').ok, false);

// Bank registration
calc.register('1B', '1B-calc-1', [{ q: 'Test?', answer: 100, unit: 'J', steps: ['\\(E = 100\\)'] }]);
assert.equal(calc.getQuestions('1B', '1B-calc-1').length, 1);
assert.equal(calc.getQuestions('1B', '1B-calc-1')[0].type, 'calc');

console.log('ALL calc-engine tests passed!');