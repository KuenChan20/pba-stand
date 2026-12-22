'use strict';
/* ==========================================================================
   GasSync — 雲端題庫載入器 (Google Sheets gviz API)
   --------------------------------------------------------------------------
   僅保留題庫 gviz 讀取功能。GAS SSO、成績上傳、排行榜已移除（改用 Supabase）。
   questions 分頁：舊 MC、Ball Run、波紋、E1/E4 Bonus 與後備題庫。
   concept / calc 分頁：Adventure 793 定版 Concept（362）與 Calc（431）；
   以嚴格表頭檢查防呆，讀取失敗或表頭不符時自動保留內建 793 題庫。
   ========================================================================== */
const GasSync = (function () {
  const themeCfg = (window.PBA_THEME && window.PBA_THEME.sheets) || {};
  const CFG = {
    STORE_URL: themeCfg.storeUrl || '',
  };

  function isConfigured() { return !!(CFG.STORE_URL); }

  /* ---------------- 雲端題庫(10 分鐘快取) ---------------- */
  const BANK_KEY = 'pba_gas_bank_v1';
  const CONCEPT_KEY = 'pba_gas_concept_v1';
  const CALC_KEY = 'pba_gas_calc_v1';
  const BANK_TTL = 10 * 60 * 1000;
  const SHEET_ID = themeCfg.sheetId || '1xAeTNrN10WW8yKIIcy-Lv7PEHvBwYRyQtD75jaRtw2w';

  const CONCEPT_HEADERS = [
    'qid', 'scientist_id', 'topic', 'group', 'question',
    'option_a', 'option_b', 'option_c', 'option_d', 'answer',
  ];
  const CALC_HEADERS = [
    'qid', 'scientist_id', 'topic', 'group', 'formula', 'question',
    'answer_value', 'answer_display', 'answer_unit', 'tolerance_percent', 'solution_steps',
  ];

  function cellValue(cell) {
    if (!cell || cell.v == null) return '';
    return cell.v;
  }

  function headerLabels(table) {
    return ((table && table.cols) || []).map(c => String((c && (c.label || c.id)) || '').trim());
  }

  function headersMatch(table, expected) {
    const labels = headerLabels(table);
    if (labels.length < expected.length) return false;
    for (let i = 0; i < expected.length; i++) {
      if (labels[i] !== expected[i]) return false;
    }
    return true;
  }

  function parseGviz(text) {
    const m = String(text || '').match(/setResponse\(([\s\S]+)\);?\s*$/);
    if (!m) return null;
    try { return JSON.parse(m[1]); } catch (e) { return null; }
  }

  function sheetUrl(tab) {
    return 'https://docs.google.com/spreadsheets/d/' + SHEET_ID +
      '/gviz/tq?tqx=out:json&sheet=' + encodeURIComponent(tab) + '&headers=1&_r=' + Date.now();
  }

  function fetchBankPublic() {
    return fetch(sheetUrl('questions'), { cache: 'no-store' }).then(r => r.text()).then(text => {
      const data = parseGviz(text);
      if (!data || !data.table) return null;
      const rows = data.table.rows;
      const bank = {};
      for (const row of rows) {
        if (!row.c) continue;
        const sid = row.c[0] && row.c[0].v;
        const q = row.c[1] && row.c[1].v;
        if (!sid || !q) continue;
        const opts = [row.c[2]&&row.c[2].v, row.c[3]&&row.c[3].v, row.c[4]&&row.c[4].v, row.c[5]&&row.c[5].v];
        const ans = row.c[6] && row.c[6].v;
        const topic = row.c[7] && row.c[7].v;
        const qid = row.c[8] && row.c[8].v;
        if (opts.some(o => !o) || ans == null) continue;
        const as = String(ans).trim().toUpperCase();
        let ansIdx = 'ABCD'.indexOf(as);
        if (ansIdx < 0) { const n = parseInt(as, 10); ansIdx = (n >= 1 && n <= 4) ? n - 1 : -1; }
        if (ansIdx < 0) continue;
        if (!bank[sid]) bank[sid] = [];
        bank[sid].push({ q: String(q), opts: opts.map(String), answer: ansIdx, topic: topic ? String(topic).trim() : '', qid: qid ? String(qid).trim() : '' });
      }
      return Object.keys(bank).length ? bank : null;
    }).catch(() => null);
  }

  function answerIndex(letter) {
    const as = String(letter == null ? '' : letter).trim().toUpperCase();
    return 'ABCD'.indexOf(as);
  }

  function parseConceptTable(table) {
    if (!headersMatch(table, CONCEPT_HEADERS)) return null;
    const groups = {};
    let count = 0;
    for (const row of (table.rows || [])) {
      if (!row || !row.c) continue;
      const qid = String(cellValue(row.c[0])).trim();
      const sid = String(cellValue(row.c[1])).trim();
      const topic = String(cellValue(row.c[2])).trim();
      const group = String(cellValue(row.c[3])).trim();
      const question = String(cellValue(row.c[4]));
      const options = [
        cellValue(row.c[5]), cellValue(row.c[6]),
        cellValue(row.c[7]), cellValue(row.c[8]),
      ].map(v => String(v));
      const ans = answerIndex(cellValue(row.c[9]));
      if (!qid || !sid || !topic || !question || options.some(o => !o) || ans < 0) continue;
      if (!groups[sid]) groups[sid] = {};
      if (!groups[sid][topic]) groups[sid][topic] = [];
      groups[sid][topic].push({
        qid: qid,
        group: group,
        type: 'concept',
        topic: topic,
        q: question,
        options: options,
        answer: ans,
      });
      count++;
    }
    return count ? groups : null;
  }

  function parseCalcTable(table) {
    if (!headersMatch(table, CALC_HEADERS)) return null;
    const groups = {};
    let count = 0;
    for (const row of (table.rows || [])) {
      if (!row || !row.c) continue;
      const qid = String(cellValue(row.c[0])).trim();
      const sid = String(cellValue(row.c[1])).trim();
      const topic = String(cellValue(row.c[2])).trim();
      const group = String(cellValue(row.c[3])).trim();
      const formula = String(cellValue(row.c[4]));
      const question = String(cellValue(row.c[5]));
      const ansRaw = cellValue(row.c[6]);
      const answer = ansRaw === '' ? NaN : Number(ansRaw);
      const displayRaw = String(cellValue(row.c[7]));
      const unitRaw = String(cellValue(row.c[8])).trim();
      const tolRaw = cellValue(row.c[9]);
      const tolPct = tolRaw === '' ? NaN : Number(tolRaw);
      const stepsRaw = String(cellValue(row.c[10]));
      if (!qid || !sid || !topic || !question || !Number.isFinite(answer)) continue;
      const answerDisplay = displayRaw || (unitRaw ? (String(ansRaw) + ' ' + unitRaw) : String(ansRaw));
      const tol = (Number.isFinite(tolPct) && tolPct > 0) ? (tolPct / 100) : 0.02;
      const steps = stepsRaw ? stepsRaw.split('\n') : [];
      if (!groups[sid]) groups[sid] = {};
      if (!groups[sid][topic]) groups[sid][topic] = [];
      groups[sid][topic].push({
        qid: qid,
        group: group,
        formula: formula,
        q: { en: question, zh: '' },
        answer: answer,
        answer_display: answerDisplay,
        unit: unitRaw,
        tol: tol,
        steps: steps,
        type: 'calc',
        topic: topic,
      });
      count++;
    }
    return count ? groups : null;
  }

  function fetchSheetTable(tab) {
    return fetch(sheetUrl(tab), { cache: 'no-store' }).then(r => r.text()).then(text => {
      const data = parseGviz(text);
      return data && data.table ? data.table : null;
    });
  }

  function readCache(key) {
    try {
      const c = JSON.parse(sessionStorage.getItem(key));
      if (c && Date.now() - c.t < BANK_TTL) return c.bank;
    } catch (e) {}
    return null;
  }

  function writeCache(key, bank) {
    if (!bank) return bank;
    try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), bank: bank })); } catch (e) {}
    return bank;
  }

  function fetchBank(force) {
    if (!isConfigured()) return Promise.resolve(null);
    if (!force) {
      const cached = readCache(BANK_KEY);
      if (cached) return Promise.resolve(cached);
    }
    return fetchBankPublic().then(bank => writeCache(BANK_KEY, bank));
  }

  function fetchConceptBank(force) {
    if (!isConfigured()) return Promise.resolve(null);
    if (!force) {
      const cached = readCache(CONCEPT_KEY);
      if (cached) return Promise.resolve(cached);
    }
    return fetchSheetTable('concept').then(table => {
      const bank = table ? parseConceptTable(table) : null;
      return writeCache(CONCEPT_KEY, bank);
    }).catch(() => null);
  }

  function fetchCalcBank(force) {
    if (!isConfigured()) return Promise.resolve(null);
    if (!force) {
      const cached = readCache(CALC_KEY);
      if (cached) return Promise.resolve(cached);
    }
    return fetchSheetTable('calc').then(table => {
      const bank = table ? parseCalcTable(table) : null;
      return writeCache(CALC_KEY, bank);
    }).catch(() => null);
  }

  function hasAnyEntries(groups) {
    if (!groups || typeof groups !== 'object') return false;
    for (const sid of Object.keys(groups)) {
      const topics = groups[sid];
      if (!topics || typeof topics !== 'object') continue;
      for (const topicId of Object.keys(topics)) {
        if (Array.isArray(topics[topicId]) && topics[topicId].length) return true;
      }
    }
    return false;
  }

  function applyConceptBank(groups) {
    if (!hasAnyEntries(groups) || typeof PBAConcept === 'undefined' || !PBAConcept.register) return false;
    if (PBAConcept.reset) PBAConcept.reset();
    for (const sid of Object.keys(groups)) {
      for (const topicId of Object.keys(groups[sid])) {
        PBAConcept.register(sid, topicId, groups[sid][topicId]);
      }
    }
    return true;
  }

  function applyCalcBank(groups) {
    if (!hasAnyEntries(groups) || typeof PBACalc === 'undefined' || !PBACalc.register) return false;
    if (PBACalc.reset) PBACalc.reset();
    for (const sid of Object.keys(groups)) {
      for (const topicId of Object.keys(groups[sid])) {
        PBACalc.register(sid, topicId, groups[sid][topicId]);
      }
    }
    return true;
  }

  function fetchAdventureBanks(force) {
    return Promise.all([fetchConceptBank(force), fetchCalcBank(force)]).then(pair => ({
      concept: pair[0],
      calc: pair[1],
    }));
  }

  return {
    isConfigured, fetchBank, fetchConceptBank, fetchCalcBank, fetchAdventureBanks,
    applyConceptBank, applyCalcBank, CONCEPT_HEADERS, CALC_HEADERS,
    parseConceptTable, parseCalcTable,
  };
})();
window.GasSync = GasSync;
