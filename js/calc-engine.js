'use strict';
/* ==========================================================================
   PBACalc — 計算題安全算式解析、單位換算判分與計算機介面
   sin / cos / tan 一律以「度 (deg)」計算；不使用 eval / new Function。
   ========================================================================== */
(function () {
  const FAMILIES = [
    { J: 1, kJ: 1000, MJ: 1e6 },
    { W: 1, kW: 1000, MW: 1e6 },
    { '°C': 1 },
    { K: 1 },
    { 'J kg⁻¹': 1, 'kJ kg⁻¹': 1000 },
    { 'J kg⁻¹ °C⁻¹': 1, 'kJ kg⁻¹ °C⁻¹': 1000 },
    { Pa: 1, kPa: 1000, MPa: 1e6 },
    { m: 1, cm: 0.01, mm: 0.001, 'μm': 1e-6, nm: 1e-9 },
    { 'm³': 1, 'cm³': 1e-6 },
    { s: 1, min: 60, h: 3600, day: 86400 },
    { eV: 1, MeV: 1e6 },
    { kg: 1, g: 0.001 },
    { A: 1, mA: 0.001 },
    { 'Ω': 1, 'kΩ': 1000, 'MΩ': 1e6 },
    { C: 1, mC: 0.001, 'μC': 1e-6, nC: 1e-9 },
    { T: 1, mT: 0.001, 'μT': 1e-6 },
    { Hz: 1, kHz: 1000, MHz: 1e6, GHz: 1e9 },
    { 'm s⁻¹': 1, 'km h⁻¹': 1 / 3.6 },
  ];
  const DEG = Math.PI / 180;
  const FUNCS = {
    sin: x => Math.sin(x * DEG), cos: x => Math.cos(x * DEG), tan: x => Math.tan(x * DEG),
    asin: x => Math.asin(x) / DEG, acos: x => Math.acos(x) / DEG, atan: x => Math.atan(x) / DEG,
    sqrt: Math.sqrt, cbrt: Math.cbrt, log: Math.log10, ln: Math.log, abs: Math.abs, exp: Math.exp,
  };
  const familyOf = u => FAMILIES.find(f => Object.prototype.hasOwnProperty.call(f, u)) || null;
  const isDashUnit = u => {
    const s = String(u == null ? '' : u).trim();
    return s === '—' || s === '–' || s === '-' || s === '−';
  };
  const displayUnit = u => (isDashUnit(u) ? '' : (u || ''));
  const unitOptionsOf = u => { const unit = displayUnit(u); const f = familyOf(unit); return f ? Object.keys(f) : (unit ? [unit] : []); };

  function normalizeExpr(raw) {
    let s = String(raw == null ? '' : raw).trim();
    s = s.replace(/×|·/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/π/g, 'pi').replace(/√\s*\(/g, 'sqrt(');
    s = s.replace(/,/g, '');
    /* 隱式乘法: 2pi -> 2*pi, 2(3) -> 2*(3), )( -> )*(, )2 -> )*2 */
    s = s.replace(/(\d)(pi|[a-zA-Z(])/g, (m, a, b) => (b === 'e' || b === 'E') ? m : a + '*' + b);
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
    let val;
    try { val = evalExpr(rawInput); }
    catch (e) { return { ok: false, error: e.message || '算式無效', expectedDisplay: q.answer_display || String(q.answer) }; }
    const targetUnit = displayUnit(q.unit || '');
    const unit = chosenUnit || targetUnit;
    const converted = convertUnit(val, unit, targetUnit);
    if (converted === null) {
      return { ok: false, value: val, chosenUnit: unit, error: '單位不符', expectedDisplay: q.answer_display || String(q.answer) };
    }
    const tol = (typeof q.tol === 'number' && q.tol > 0) ? q.tol : 0.02;
    const expected = Number(q.answer);
    const diff = Math.abs(converted - expected);
    const ok = expected === 0 ? diff <= 1e-6 : diff <= Math.abs(expected) * tol;
    return {
      ok, value: val, converted, chosenUnit: unit,
      expectedDisplay: q.answer_display || (String(expected) + (targetUnit ? ' ' + targetUnit : ''))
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
    for (const sid of Object.keys(BANK)) delete BANK[sid];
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
    const f = q && q.formula ? '\\(' + q.formula + '\\)' : (q && q.hint ? q.hint : '');
    if (!f) { box.textContent = '提示：檢查單位換算與已知數值'; box.hidden = false; return; }
    box.innerHTML = '<span class="calc-hint-label">核心公式 HINT</span> ' + escHtml(f);
    box.hidden = false;
    renderMath(box);
  }

  function showFeedback(res, q, onNext) {
    if (!_container) return;
    const wrap = _container.querySelector('.calc-wrap');
    if (wrap) wrap.classList.add('is-graded');
    _container.querySelectorAll('button.calc-key, #calc-input, #calc-unit').forEach(el => { el.disabled = true; });
    const inp = _container.querySelector('#calc-input');
    if (inp) inp.classList.add(res.ok ? 'is-ok' : 'is-bad');
    const fb = _container.querySelector('#calc-feedback');
    if (!fb) return;
    const stepsHtml = (Array.isArray(q.steps) && q.steps.length)
      ? '<div class="calc-steps">' + q.steps.map(st => '<div class="calc-step">' + escHtml(st) + '</div>').join('') + '</div>'
      : '';
    const head = res.ok
      ? '<div class="calc-fb-head ok">答案正確 ✓ ' + escHtml(res.expectedDisplay || '') + '</div>'
      : '<div class="calc-fb-head bad">' + (res.timeout ? '時間到！' : (res.error ? escHtml(res.error) + ' · ' : '答案未符 · ')) + '參考答案：' + escHtml(res.expectedDisplay || String(q.answer)) + '</div>';
    const nextHtml = onNext ? '<button type="button" class="calc-next-btn big-cta" id="calc-next-btn">下一題 NEXT →</button>' : '';
    fb.innerHTML = head + stepsHtml + nextHtml;
    fb.hidden = false;
    renderMath(fb);
    const nb = fb.querySelector('#calc-next-btn');
    if (nb && onNext) nb.onclick = onNext;
  }

  const KEYS = [
    ['7','7'],['8','8'],['9','9'],['÷','÷'],['⌫','BS'],
    ['4','4'],['5','5'],['6','6'],['×','×'],['C','CLR'],
    ['1','1'],['2','2'],['3','3'],['−','-'],['(','('],
    ['0','0'],['.','.'],['×10^','×10^'],['+','+'],[')',')'],
    ['sin','sin('],['cos','cos('],['tan','tan('],['√','sqrt('],['^','^'],
  ];

  function mount(container, q, opts) {
    _container = container;
    const onSubmit = (opts && opts.onSubmit) || (() => {});
    const shownUnit = displayUnit(q.unit || '');
    const units = unitOptionsOf(shownUnit);
    const unitHtml = units.length > 1
      ? '<select id="calc-unit" class="calc-unit-select" aria-label="選擇單位">' + units.map(u => '<option value="' + escHtml(u) + '"' + (u === shownUnit ? ' selected' : '') + '>' + escHtml(u) + '</option>').join('') + '</select>'
      : (shownUnit ? '<span class="calc-unit-badge">' + escHtml(shownUnit) + '</span>' : '');
    const keysHtml = KEYS.map(([label, val]) => {
      const cls = (val === 'BS' || val === 'CLR') ? 'fn' : (/^[0-9.]$/.test(val) ? 'num' : 'op');
      return '<button type="button" class="calc-key ' + cls + '" data-val="' + escHtml(val) + '">' + escHtml(label) + '</button>';
    }).join('');
    container.innerHTML =
      '<div class="calc-wrap">' +
        '<div id="calc-hint-box" class="calc-hint-box" hidden></div>' +
        '<div class="calc-input-row">' +
          '<input id="calc-input" class="calc-input" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="輸入數字或算式（如 2*9.8*5）" aria-label="輸入計算答案">' +
          unitHtml +
        '</div>' +
        '<div id="calc-preview" class="calc-preview" aria-live="polite"></div>' +
        '<div class="calc-keypad">' + keysHtml + '</div>' +
        '<button type="button" class="calc-key submit" id="calc-submit-btn">提交答案 SUBMIT</button>' +
        '<div id="calc-feedback" class="calc-feedback" hidden></div>' +
      '</div>';
    const inp = container.querySelector('#calc-input');
    const prev = container.querySelector('#calc-preview');
    const unitSel = container.querySelector('#calc-unit');
    const updatePreview = () => {
      const v = inp.value.trim();
      if (!v) { prev.textContent = ''; prev.classList.remove('err'); return; }
      try { prev.textContent = '= ' + fmtNum(evalExpr(v)); prev.classList.remove('err'); }
      catch (e) { prev.textContent = ''; prev.classList.add('err'); }
    };
    const submit = () => {
      const u = unitSel ? unitSel.value : displayUnit(q.unit || '');
      const res = markAnswer(inp.value, q, u);
      onSubmit(res);
    };
    inp.addEventListener('input', updatePreview);
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); submit(); }
    });
    container.querySelectorAll('.calc-key[data-val]').forEach(btn => {
      btn.onclick = () => {
        const val = btn.dataset.val;
        if (val === 'BS') inp.value = inp.value.slice(0, -1);
        else if (val === 'CLR') inp.value = '';
        else inp.value += val;
        updatePreview();
        inp.focus();
      };
    });
    const subBtn = container.querySelector('#calc-submit-btn');
    if (subBtn) subBtn.onclick = submit;
    setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }

  const api = { FAMILIES, evalExpr, convertUnit, markAnswer, register, getQuestions, mount, revealHint, showFeedback, fmtNum, displayUnit, reset };
  if (typeof globalThis !== 'undefined') globalThis.PBACalc = api;
  if (typeof window !== 'undefined') window.PBACalc = api;

})();