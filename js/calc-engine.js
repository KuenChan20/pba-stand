'use strict';
/* ==========================================================================
   PBACalc — 計算題安全算式解析、單位換算判分與計算機介面
   sin / cos / tan 一律以「度 (deg)」計算；不使用 eval / new Function。
   ========================================================================== */
(function () {
  const FAMILIES = [
    { J: 1, kJ: 1000, MJ: 1e6, kWh: 3.6e6 },
    { W: 1, kW: 1000, MW: 1e6 },
    { '°C': 1 },
    { K: 1 },
    { 'J kg⁻¹': 1, 'kJ kg⁻¹': 1000 },
    { 'J kg⁻¹ °C⁻¹': 1, 'kJ kg⁻¹ °C⁻¹': 1000 },
    { Pa: 1, kPa: 1000, MPa: 1e6 },
    { m: 1, cm: 0.01, mm: 0.001, 'μm': 1e-6, nm: 1e-9 },
    { 'm³': 1, 'cm³': 1e-6 },
    { s: 1, min: 60, minutes: 60, h: 3600, day: 86400, days: 86400, years: 365.25 * 86400 },
    { eV: 1, MeV: 1e6 },
    { kg: 1, g: 0.001 },
    { A: 1, mA: 0.001 },
    { 'Ω': 1, 'kΩ': 1000, 'MΩ': 1e6 },
    { C: 1, mC: 0.001, 'μC': 1e-6, nC: 1e-9 },
    { T: 1, mT: 0.001, 'μT': 1e-6 },
    { Hz: 1, kHz: 1000, MHz: 1e6, GHz: 1e9, '×10¹⁴ Hz': 1e14 },
    { 'm s⁻¹': 1, 'km h⁻¹': 1 / 3.6 },
    { 'N C⁻¹': 1, 'V m⁻¹': 1 },
  ];
  const DIMENSIONLESS_UNITS = new Set([
    '', '—', '%', 'turns', 'times', 'nuclei', 'molecules', 'electrons per photon',
  ]);
  const isDimensionless = u => !u || DIMENSIONLESS_UNITS.has(String(u).trim());

  const UNIT_SPECS = {
    /* Heat & Gases */
    '°C': { same: [], conf: ['K', 'J', 'cm', 'W'] },
    K: { same: [], conf: ['°C', 'Pa', 'mol', 'J'] },
    J: { same: ['kJ', 'MJ'], conf: ['W', '°C', 'N', 'V'] },
    kJ: { same: ['J', 'MJ'], conf: ['kW', 'W', '°C', 'J kg⁻¹'] },
    'J kg⁻¹': { same: ['kJ kg⁻¹'], conf: ['J kg⁻¹ °C⁻¹', 'J °C⁻¹', 'J', 'kg'] },
    'J kg⁻¹ °C⁻¹': { same: ['kJ kg⁻¹ °C⁻¹'], conf: ['J °C⁻¹', 'J kg⁻¹', 'J', '°C'] },
    'J °C⁻¹': { same: [], conf: ['J kg⁻¹ °C⁻¹', 'J kg⁻¹', 'J', '°C'] },
    Pa: { same: ['kPa', 'MPa'], conf: ['N', 'm³', 'K', 'J'] },
    kPa: { same: ['Pa', 'MPa'], conf: ['cm³', 'm³', 'K', 'mol'] },
    'm³': { same: ['cm³'], conf: ['m²', 'kPa', 'mol', 'K'] },
    'cm³': { same: ['m³'], conf: ['cm', 'kPa', 'K', 'm²'] },
    mol: { same: [], conf: ['kg', 'kg mol⁻¹', 'K', 'kPa'] },
    'kg mol⁻¹': { same: [], conf: ['kg', 'mol', 'J', 'm s⁻¹'] },
    /* Force & Motion */
    m: { same: ['cm', 'mm', 'μm', 'nm'], conf: ['m s⁻¹', 's', 'm²', 'N'] },
    cm: { same: ['m', 'mm', 'μm'], conf: ['m²', '°', 's', 'm s⁻¹'] },
    mm: { same: ['m', 'cm', 'μm', 'nm'], conf: ['Hz', '°', 'm²', 'm s⁻¹'] },
    'μm': { same: ['mm', 'nm', 'cm', 'm'], conf: ['Hz', '°', 'm s⁻¹', 's'] },
    nm: { same: ['μm', 'mm', 'm'], conf: ['Hz', 'eV', 'm s⁻¹', 's'] },
    'm s⁻¹': { same: ['km h⁻¹'], conf: ['m', 's', 'm s⁻²', 'N'] },
    'm s⁻²': { same: [], conf: ['m s⁻¹', 'N', 'm', 's'] },
    N: { same: [], conf: ['kg', 'm s⁻²', 'J', 'N m'] },
    kg: { same: ['g'], conf: ['N', 'J', 'm s⁻²', 'kg m s⁻¹'] },
    'N m': { same: [], conf: ['N', 'J', 'm', 'kg m s⁻¹'] },
    'kg m s⁻¹': { same: [], conf: ['N', 'J', 'm s⁻¹', 'kg'] },
    '°': { same: [], conf: ['rad s⁻¹', 'm', 'cm', 'm s⁻¹'] },
    'rad s⁻¹': { same: [], conf: ['m s⁻¹', 'Hz', 's', '°'] },
    'm³ s⁻²': { same: [], conf: ['m s⁻²', 'm s⁻¹', 'rad s⁻¹', 'm³'] },
    s: { same: ['min', 'h'], conf: ['Hz', 'm s⁻¹', 'm', 'rad s⁻¹'] },
    min: { same: ['s', 'h', 'days'], conf: ['Hz', 'Bq', 's⁻¹', 'W'] },
    minutes: { same: ['s', 'h'], conf: ['Hz', 'W', 'J', '°C'] },
    h: { same: ['min', 's', 'days'], conf: ['Hz', 'rad s⁻¹', 'Bq', 'm s⁻¹'] },
    days: { same: ['h', 'years'], conf: ['Bq', 's⁻¹', 'counts/min', 'Hz'] },
    years: { same: ['days', 'h'], conf: ['Bq', 's⁻¹', 'counts/min', 'Hz'] },
    /* Wave Motion */
    Hz: { same: ['kHz', 'MHz', 'GHz'], conf: ['s', 'm', 'm s⁻¹', 'eV'] },
    GHz: { same: ['MHz', 'kHz', 'Hz'], conf: ['s', 'm', 'cm', 'm s⁻¹'] },
    '×10¹⁴ Hz': { same: ['Hz'], conf: ['GHz', 'nm', 'm s⁻¹', 's'] },
    /* Electricity & Magnetism */
    W: { same: ['kW', 'MW'], conf: ['J', 'V', 'A', 'Ω'] },
    kW: { same: ['W', 'MW'], conf: ['kWh', 'kJ', 'J', 'V'] },
    V: { same: [], conf: ['A', 'Ω', 'W', 'C'] },
    A: { same: ['mA'], conf: ['V', 'Ω', 'W', 'C'] },
    'Ω': { same: ['kΩ', 'MΩ'], conf: ['V', 'A', 'W', 'Ω m'] },
    'Ω m': { same: [], conf: ['Ω', 'm', 'm²', 'V'] },
    C: { same: ['mC', 'μC', 'nC'], conf: ['A', 'V', 'N C⁻¹', 'J'] },
    'N C⁻¹': { same: ['V m⁻¹'], conf: ['N', 'C', 'V', 'J'] },
    'V m⁻¹': { same: ['N C⁻¹'], conf: ['V', 'm', 'N', 'C'] },
    T: { same: ['mT', 'μT'], conf: ['Wb', 'N', 'A', 'V'] },
    Wb: { same: [], conf: ['T', 'V', 'm²', 'A'] },
    /* Radioactivity & Nuclear */
    Bq: { same: [], conf: ['s⁻¹', 'counts/min', 's', 'MeV'] },
    'counts/min': { same: [], conf: ['Bq', 's⁻¹', 'min', 's'] },
    's⁻¹': { same: [], conf: ['Bq', 's', 'min', 'counts/min'] },
    MeV: { same: ['eV'], conf: ['J', 'kg', 'Hz', 'Bq'] },
    /* Electives: Atomic World & Energy */
    eV: { same: ['MeV'], conf: ['J', 'Hz', 'V', 'nm'] },
    lx: { same: [], conf: ['lm', 'W m⁻²', 'm²', 'W'] },
    lm: { same: [], conf: ['lx', 'W', 'm²', 'W m⁻²'] },
    'm²': { same: [], conf: ['m', 'm³', 'W', 'lx'] },
    kWh: { same: ['MJ', 'kJ', 'J'], conf: ['kW', 'W', 'h', 'V'] },
    'W m⁻² K⁻¹': { same: [], conf: ['W m⁻¹ K⁻¹', 'W', 'W m⁻²', 'J °C⁻¹'] },
    'W m⁻¹ K⁻¹': { same: [], conf: ['W m⁻² K⁻¹', 'W', 'm', 'K'] },
  };

  const DEG = Math.PI / 180;
  const FUNCS = {
    sin: x => Math.sin(x * DEG), cos: x => Math.cos(x * DEG), tan: x => Math.tan(x * DEG),
    asin: x => Math.asin(x) / DEG, acos: x => Math.acos(x) / DEG, atan: x => Math.atan(x) / DEG,
    sqrt: Math.sqrt, cbrt: Math.cbrt, log: Math.log10, ln: Math.log, abs: Math.abs, exp: Math.exp,
  };
  const familyOf = u => FAMILIES.find(f => Object.prototype.hasOwnProperty.call(f, u)) || null;

  function isMagnitudeReasonable(expected, fromUnit, toUnit) {
    if (fromUnit === toUnit) return true;
    if (!Number.isFinite(expected) || expected === 0) return false;
    const inTarget = convertUnit(expected, fromUnit, toUnit);
    if (inTarget === null || !Number.isFinite(inTarget)) return false;
    const abs = Math.abs(inTarget);
    return abs >= 0.1 * (1 - 1e-12) && abs < 100000 * (1 - 1e-12);
  }

  function specForUnit(u) {
    if (Object.prototype.hasOwnProperty.call(UNIT_SPECS, u)) return UNIT_SPECS[u];
    const fam = familyOf(u);
    if (fam) {
      const keys = Object.keys(fam);
      const base = keys.find(k => Object.prototype.hasOwnProperty.call(UNIT_SPECS, k));
      if (base) {
        return {
          same: keys.filter(k => k !== u && k !== 'minutes' && k !== 'day'),
          conf: UNIT_SPECS[base].conf,
        };
      }
    }
    return null;
  }

  function deterministicShuffle(arr, seedStr) {
    const out = arr.slice();
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    for (let i = out.length - 1; i > 0; i--) {
      h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
      const j = h % (i + 1);
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function unitOptionsFor(q) {
    if (!q) return [];
    const targetUnit = q.unit == null ? '' : String(q.unit).trim();
    if (isDimensionless(targetUnit)) return [];
    const spec = specForUnit(targetUnit);
    if (!spec) return [targetUnit];
    const expected = Number(q.answer);
    const opts = [targetUnit];
    const seen = new Set(opts);
    for (const u of spec.same) {
      if (seen.has(u) || opts.length >= 5) continue;
      if (isMagnitudeReasonable(expected, targetUnit, u)) {
        opts.push(u);
        seen.add(u);
      }
    }
    const targetFam = familyOf(targetUnit);
    const needConf = Math.max(4 - opts.length, Math.min(1, 6 - opts.length));
    let added = 0;
    for (const c of spec.conf) {
      if (added >= needConf || opts.length >= 6) break;
      if (seen.has(c)) continue;
      if (targetFam && Object.prototype.hasOwnProperty.call(targetFam, c)) continue;
      opts.push(c);
      seen.add(c);
      added++;
    }
    const seed = (q.qid || '') + '|' + String(q.answer) + '|' + targetUnit;
    return deterministicShuffle(opts, seed);
  }

  function normalizeExpr(raw) {
    let s = String(raw == null ? '' : raw).trim();
    s = s.replace(/×|·/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/π/g, 'pi').replace(/√\s*\(/g, 'sqrt(');
    s = s.replace(/,/g, '');
    /* 隱式乘法: 2pi -> 2*pi, pi(3) -> pi*(3), 2(3) -> 2*(3), )( -> )*(, )2 -> )*2 */
    s = s.replace(/(\d)(pi|[a-zA-Z(])/g, (m, a, b, off) => {
      if ((b === 'e' || b === 'E') && /^[+-]?\d/.test(s.slice(off + 2))) return m;
      return a + '*' + b;
    });
    s = s.replace(/\bpi\s*(?=\(|\d)/gi, 'pi*');
    s = s.replace(/\)\s*(\d|\(|pi|[a-zA-Z])/g, ')*$1');
    return s;
  }

  function parseExpression(s) {
    let i = 0;
    const skip = () => { while (s[i] === ' ' || s[i] === '\t') i++; };
    function parseSum() {
      let v = parseProd();
      for (;;) {
        skip();
        if (s[i] === '+') { i++; v += parseProd(); }
        else if (s[i] === '-') { i++; v -= parseProd(); }
        else break;
      }
      return v;
    }
    function parseProd() {
      let v = parsePow();
      for (;;) {
        skip();
        if (s[i] === '*') { i++; v *= parsePow(); }
        else if (s[i] === '/') { i++; v /= parsePow(); }
        else break;
      }
      return v;
    }
    function parsePow() {
      skip();
      if (s[i] === '+') { i++; return +parsePow(); }
      if (s[i] === '-') { i++; return -parsePow(); }
      const base = parsePrimary();
      skip();
      if (s[i] === '^') { i++; return Math.pow(base, parsePow()); }
      return base;
    }
    function parsePrimary() {
      skip();
      if (s[i] === '(') {
        i++; const v = parseSum(); skip();
        if (s[i] !== ')') throw new Error('括號不對稱');
        i++; return v;
      }
      if ((s[i] >= '0' && s[i] <= '9') || s[i] === '.') {
        const m = s.slice(i).match(/^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
        if (!m) throw new Error('數字格式錯誤');
        i += m[0].length; return Number(m[0]);
      }
      const m = s.slice(i).match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
      if (m) {
        const name = m[0].toLowerCase(); i += m[0].length;
        if (name === 'pi') return Math.PI;
        if (Object.prototype.hasOwnProperty.call(FUNCS, name)) {
          skip();
          if (s[i] !== '(') throw new Error('函數缺少括號');
          i++; const arg = parseSum(); skip();
          if (s[i] !== ')') throw new Error('括號不對稱');
          i++; return FUNCS[name](arg);
        }
        throw new Error('不支援符號: ' + name);
      }
      throw new Error('無效輸入');
    }
    const val = parseSum();
    skip();
    if (i < s.length || !Number.isFinite(val)) throw new Error('算式無法計算');
    return val;
  }

  function evalExpr(raw) {
    const norm = normalizeExpr(raw);
    if (!norm) throw new Error('請輸入算式或數字');
    return parseExpression(norm);
  }
  function convertUnit(val, fromUnit, toUnit) {
    if (!fromUnit || !toUnit || fromUnit === toUnit) return val;
    const fam = familyOf(toUnit);
    if (!fam || !Object.prototype.hasOwnProperty.call(fam, fromUnit)) return null;
    return val * fam[fromUnit] / fam[toUnit];
  }

  function markAnswer(rawInput, q, chosenUnit) {
    const targetUnit = (q && q.unit != null) ? String(q.unit).trim() : '';
    const expected = Number(q && q.answer);
    const expectedDisplay = (q && q.answer_display) || (String(expected) + (targetUnit ? ' ' + targetUnit : ''));
    if (rawInput == null || String(rawInput).trim() === '') {
      return { ok: false, invalid: true, error: 'Enter a value first', expectedDisplay };
    }
    let val;
    try { val = evalExpr(rawInput); }
    catch (e) { return { ok: false, invalid: true, error: 'Invalid number format', expectedDisplay }; }
    const unitRequired = !isDimensionless(targetUnit);
    const rawUnit = chosenUnit == null ? '' : String(chosenUnit).trim();
    if (unitRequired && !rawUnit) {
      /* 冇揀單位當答錯,照計一次作答(唔再擋住提交) */
      return { ok: false, unitWrong: true, unitMissing: true, value: val, chosenUnit: '', error: 'No unit selected', expectedDisplay };
    }
    const tol = (q && typeof q.tol === 'number' && q.tol > 0) ? q.tol : 0.02;
    if (!unitRequired) {
      if (rawUnit && rawUnit !== targetUnit && !isDimensionless(rawUnit)) {
        return { ok: false, unitWrong: true, value: val, chosenUnit: rawUnit, error: 'Wrong unit', expectedDisplay };
      }
      const diff = Math.abs(val - expected);
      const ok = expected === 0 ? diff <= 0.01 : diff <= Math.abs(expected) * tol;
      return { ok, value: val, converted: val, chosenUnit: rawUnit || targetUnit, expectedDisplay };
    }
    const unit = rawUnit;
    const converted = convertUnit(val, unit, targetUnit);
    if (converted === null) {
      return { ok: false, unitWrong: true, value: val, chosenUnit: unit, error: 'Wrong unit', expectedDisplay };
    }
    if (unit !== targetUnit) {
      const offered = unitOptionsFor(q);
      const isSciHzPair = (targetUnit === '×10¹⁴ Hz' && unit === 'Hz') || (targetUnit === 'Hz' && unit === '×10¹⁴ Hz');
      if (!isSciHzPair && (!isMagnitudeReasonable(expected, targetUnit, unit) || !offered.includes(unit))) {
        return { ok: false, unitWrong: true, value: val, converted, chosenUnit: unit, error: 'Wrong unit', expectedDisplay };
      }
    }
    const diff = Math.abs(converted - expected);
    const ok = expected === 0 ? diff <= 0.01 : diff <= Math.abs(expected) * tol;
    return {
      ok, value: val, converted, chosenUnit: unit, expectedDisplay
    };
  }

  const BANK = (typeof window !== 'undefined' ? (window.PBA_CALC_BANK = window.PBA_CALC_BANK || {}) : {});
  function register(sid, topicId, list) {
    if (!sid || !Array.isArray(list)) return;
    if (!BANK[sid]) BANK[sid] = [];
    list.forEach((item, idx) => {
      BANK[sid].push(Object.assign({}, item, {
        type: 'calc',
        topic: item.topic || topicId || (sid + '-calc-1'),
        qid: item.qid || (sid + '-calc-' + (idx + 1)),
        q: typeof item.q === 'string' ? { en: item.q, zh: '' } : (item.q || { en: '', zh: '' }),
      }));
    });
  }
  function reset() {
    for (const k of Object.keys(BANK)) delete BANK[k];
  }
  function getQuestions(sid, topicId) {
    const arr = BANK[sid] || [];
    if (!topicId) return arr.slice();
    const filtered = arr.filter(x => x.topic === topicId);
    return filtered.length ? filtered : arr.slice();
  }
  function fmtNum(v) {
    if (!Number.isFinite(v)) return '—';
    if (v === 0) return '0';
    const abs = Math.abs(v);
    if (abs >= 1e6 || abs < 1e-3) return v.toExponential(3);
    return Number(v.toPrecision(5)).toString();
  }
  function escHtml(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function renderMath(el) {
    if (!el || typeof renderMathInElement !== 'function') return;
    try {
      renderMathInElement(el, { delimiters: [
        { left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true },
      ], throwOnError: false });
    } catch (e) {}
  }

  let _container = null;
  function revealHint(q) {
    if (!_container) return;
    const box = _container.querySelector('#calc-hint-box');
    if (!box) return;
    const raw = q && q.formula ? String(q.formula).trim() : (q && q.hint ? String(q.hint).trim() : '');
    if (!raw) { box.textContent = 'Hint: check the unit conversion and given values'; box.hidden = false; return; }
    const html = (typeof plainFormulaToLatex === 'function' && raw.indexOf('=') >= 0)
      ? '<span class="katex-formula">' + escHtml(raw) + '</span>'
      : (typeof richPhysicsHtml === 'function' ? richPhysicsHtml(raw) : escHtml(raw));
    box.innerHTML = '<span class="calc-hint-label">HINT</span> ' + html;
    if (typeof renderFormulas === 'function') renderFormulas(box);
    box.hidden = false;
    renderMath(box);
  }

  function showFeedback(res, q, onNext) {
    if (!_container) return;
    const wrap = _container.querySelector('.calc-wrap');
    if (wrap) wrap.classList.add('is-graded');
    _container.querySelectorAll('button.calc-key, #calc-input, #calc-unit-btn, .calc-unit-option').forEach(el => { el.disabled = true; });
    const inp = _container.querySelector('#calc-input');
    if (inp) inp.classList.add(res.ok ? 'is-ok' : 'is-bad');
    const unitBtn = _container.querySelector('#calc-unit-btn');
    if (unitBtn && (res.ok || res.unitWrong)) unitBtn.classList.add(res.ok ? 'is-ok' : 'is-bad');
    const fb = _container.querySelector('#calc-feedback');
    if (!fb) return;
    /* 計算題不顯示解題步驟與參考答案 */
    const head = res.ok
      ? '<div class="calc-fb-head ok">Correct ✓</div>'
      : '<div class="calc-fb-head bad">' + (res.timeout ? "Time's up!" : (res.error ? escHtml(res.error) : 'Not quite')) + '</div>';
    const nextHtml = onNext ? '<button type="button" class="calc-next-btn big-cta" id="calc-next-btn">NEXT →</button>' : '';
    fb.innerHTML = head + nextHtml;
    fb.hidden = false;
    const nb = fb.querySelector('#calc-next-btn');
    if (nb && onNext) nb.onclick = onNext;
  }

  const KEYS = [
    ['7','7'],['8','8'],['9','9'],['÷','÷'],['⌫','BS'],
    ['4','4'],['5','5'],['6','6'],['×','×'],['C','CLR'],
    ['1','1'],['2','2'],['3','3'],['−','-'],['(','('],
    ['0','0'],['.','.'],['×10^','×10^'],['+','+'],[')',')'],
    ['sin','sin('],['cos','cos('],['tan','tan('],['√','sqrt('],['xʸ','^'],
    ['sin⁻¹','asin('],['cos⁻¹','acos('],['tan⁻¹','atan('],['ln','ln('],['π','π'],
    ['log','log('],['10ˣ','10^('],['x²','^2'],['eˣ','exp('],['±','NEG'],
  ];

  /* 手機兩層 keypad:123 主層 + fx 函數層(iPad/桌面用上面全鍵盤) */
  const MOBILE_MAIN = [
    ['7','7'],['8','8'],['9','9'],['÷','÷'],['⌫','BS'],
    ['4','4'],['5','5'],['6','6'],['×','×'],['C','CLR'],
    ['1','1'],['2','2'],['3','3'],['−','-'],['(','('],
    ['0','0'],['00','00'],['.','.'],['+','+'],[')',')'],
  ];
  const MOBILE_FX = [
    ['sin','sin('],['cos','cos('],['tan','tan('],['√','sqrt('],['xʸ','^'],
    ['sin⁻¹','asin('],['cos⁻¹','acos('],['tan⁻¹','atan('],['ln','ln('],['π','π'],
    ['log','log('],['10ˣ','10^('],['x²','^2'],['eˣ','exp('],['⌫','BS'],
    ['(','('],[') ',')'],['÷','÷'],['×','×'],['C','CLR'],
  ];

  function isTouchDevice() {
    if (typeof window === 'undefined') return false;
    try {
      if (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) return true;
    } catch (e) {}
    return ('ontouchstart' in window) || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
  }

  function mount(container, q, opts) {
    _container = container;
    const onSubmit = (opts && opts.onSubmit) || (() => {});
    const units = unitOptionsFor(q);
    const unitHtml = units.length
      ? '<div class="calc-unit-picker">' +
          '<button type="button" id="calc-unit-btn" class="calc-unit-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Choose unit">' +
            '<span id="calc-unit-label">Unit</span><span class="calc-unit-caret" aria-hidden="true">▾</span></button>' +
          '<div id="calc-unit-menu" class="calc-unit-menu" role="listbox" aria-label="Unit options" hidden>' +
            units.map(u => '<button type="button" class="calc-unit-option" role="option" aria-selected="false" data-unit="' + escHtml(u) + '">' + escHtml(u) + '</button>').join('') +
          '</div></div>'
      : '';
    const keyBtn = ([label, val]) => {
      const cls = (val === 'BS' || val === 'CLR') ? 'fn' : (/^[0-9.]+$/.test(val) ? 'num' : 'op');
      return '<button type="button" class="calc-key ' + cls + '" data-val="' + escHtml(val) + '">' + escHtml(label.trim()) + '</button>';
    };
    const keysHtml = KEYS.map(keyBtn).join('');
    const mobileBottom = toggleLabel =>
      '<button type="button" class="calc-key layer-toggle" data-layer-toggle aria-label="切換函數鍵盤">' + toggleLabel + '</button>' +
      keyBtn(['×10^','×10^']) + keyBtn(['±','NEG']) +
      '<button type="button" class="calc-key submit calc-submit-btn">SUBMIT</button>';
    const mobileKeysHtml =
      '<div class="calc-layer calc-layer-main">' + MOBILE_MAIN.map(keyBtn).join('') + mobileBottom('fx') + '</div>' +
      '<div class="calc-layer calc-layer-fx">' + MOBILE_FX.map(keyBtn).join('') + mobileBottom('123') + '</div>';
    const touch = isTouchDevice();
    const inputModeAttr = touch ? ' readonly inputmode="none"' : ' inputmode="decimal"';
    container.innerHTML =
      '<div class="calc-wrap">' +
        '<div id="calc-hint-box" class="calc-hint-box" hidden></div>' +
        '<div class="calc-input-row">' +
          '<input id="calc-input" class="calc-input" type="text"' + inputModeAttr + ' autocomplete="off" spellcheck="false" placeholder="Enter value" aria-label="Enter your answer">' +
          unitHtml +
        '</div>' +
        '<div id="calc-preview" class="calc-preview" aria-live="polite"></div>' +
        '<div class="calc-keypad calc-keypad-full">' + keysHtml + '</div>' +
        '<div class="calc-keypad calc-keypad-mobile">' + mobileKeysHtml + '</div>' +
        '<button type="button" class="calc-key submit calc-submit-btn" id="calc-submit-btn">SUBMIT</button>' +
        '<div id="calc-feedback" class="calc-feedback" hidden></div>' +
      '</div>';
    const inp = container.querySelector('#calc-input');
    if (inp && touch) inp.readOnly = true;
    const prev = container.querySelector('#calc-preview');
    const unitBtn = container.querySelector('#calc-unit-btn');
    const unitMenu = container.querySelector('#calc-unit-menu');
    const unitLabel = container.querySelector('#calc-unit-label');
    let chosenUnit = '';
    if (unitBtn && unitMenu) {
      unitBtn.onclick = () => {
        const open = unitMenu.hidden;
        unitMenu.hidden = !open;
        unitBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      unitMenu.querySelectorAll('.calc-unit-option').forEach(opt => {
        opt.onclick = () => {
          chosenUnit = opt.dataset.unit || '';
          if (unitLabel) unitLabel.textContent = chosenUnit;
          unitMenu.querySelectorAll('.calc-unit-option').forEach(o => {
            const on = o === opt;
            o.classList.toggle('selected', on);
            o.setAttribute('aria-selected', on ? 'true' : 'false');
          });
          unitMenu.hidden = true;
          unitBtn.setAttribute('aria-expanded', 'false');
          unitBtn.classList.remove('is-bad');
        };
      });
    }
    const updatePreview = () => {
      const v = inp.value.trim();
      if (!v) { prev.textContent = ''; prev.classList.remove('err'); return; }
      try { prev.textContent = '= ' + fmtNum(evalExpr(v)); prev.classList.remove('err'); }
      catch (e) { prev.textContent = ''; prev.classList.add('err'); }
    };
    const submit = () => {
      const u = chosenUnit;
      const res = markAnswer(inp.value, q, u);
      if (res.invalid) {
        prev.textContent = res.error || 'Check your input';
        prev.classList.add('err');
        inp.classList.add('is-bad');
        if (!touch) { try { inp.focus(); } catch (e) {} }
        return;
      }
      inp.classList.remove('is-bad');
      onSubmit(res);
    };
    inp.addEventListener('input', () => { inp.classList.remove('is-bad'); updatePreview(); });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); submit(); }
    });
    container.querySelectorAll('.calc-key[data-val]').forEach(btn => {
      btn.onclick = () => {
        const val = btn.dataset.val;
        if (val === 'BS') inp.value = inp.value.slice(0, -1);
        else if (val === 'CLR') inp.value = '';
        else if (val === 'NEG') inp.value = toggleSign(inp.value);
        else inp.value += val;
        inp.classList.remove('is-bad');
        updatePreview();
        if (!touch) { try { inp.focus(); } catch (e) {} }
      };
    });
    container.querySelectorAll('.calc-submit-btn').forEach(b => { b.onclick = submit; });
    const mobilePad = container.querySelector('.calc-keypad-mobile');
    if (mobilePad) mobilePad.querySelectorAll('[data-layer-toggle]').forEach(b => {
      b.onclick = () => mobilePad.classList.toggle('show-fx');
    });
  }

  function toggleSign(raw) {
    const s = String(raw == null ? '' : raw);
    if (!s) return '-';
    if (/(?:\^|\^\(|[eE]|×|÷|\()$/.test(s)) return s + '-';
    if (/(?:\^|\^\(|[eE])-$/.test(s)) return s.slice(0, -1);
    return s.startsWith('-') ? s.slice(1) : '-' + s;
  }

  const api = { FAMILIES, evalExpr, convertUnit, unitOptionsFor, markAnswer, register, reset, getQuestions, mount, revealHint, showFeedback, fmtNum, toggleSign };
  if (typeof globalThis !== 'undefined') globalThis.PBACalc = api;
  if (typeof window !== 'undefined') window.PBACalc = api;

})();