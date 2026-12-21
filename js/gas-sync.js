'use strict';
/* ==========================================================================
   GasSync — 雲端題庫載入器 (Google Sheets gviz API)
   --------------------------------------------------------------------------
   僅保留題庫 gviz 讀取功能。GAS SSO、成績上傳、排行榜已移除（改用 Supabase）。
   questions 分頁：Boss 舊 MC、Ball Run、波紋。
   concept / calc 分頁：Adventure Concept 與 Calc；失敗則保留內建題庫。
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

  const CONCEPT_HEADERS = ['qid', 'zone', 'scientist', 'concept', 'question', 'option_a', 'option_b', 'option_c', 'option_d', 'answer'];
  const CALC_HEADERS = ['qid', 'zone', 'scientist', 'formula', 'question', 'answer_value', 'answer_unit', 'tolerance_percent', 'solution_steps'];

  const SCIENTIST_MAP = {
    'heat|Celsius': '1A',
    'heat|Joule': '1B',
    'heat|Black': '1E',
    'heat|Boyle': '1C',
    'heat|Boltzmann': '1D',
    'mechanics|Galileo': '2A',
    'mechanics|Newton I': '2B',
    'mechanics|Archimedes': '2E',
    'mechanics|Watt': '2F',
    'mechanics|Huygens (Mechanics)': '2G',
    'mechanics|Descartes': '2C',
    'mechanics|Newton II': '2D',
    'waves|Snell': '3A',
    'waves|Huygens (Wave)': '3B',
    'waves|Thomas Young': '3C',
    'waves|Rayleigh': '3D',
    'waves|Hertz': '3E',
    'electricity|Coulomb': '4A',
    'electricity|Volta': '4E',
    'electricity|Ohm': '4B',
    'electricity|Ampere': '4C',
    'electricity|Faraday': '4D',
    'electricity|Tesla': '4F',
    'radioactivity|Curie': '5A',
    'radioactivity|Becquerel': '5B',
    'radioactivity|Einstein': '5C',
    'e2|Einstein (E2)': 'E2A',
    'e2|Bohr': 'E2B',
    'e2|de Broglie': 'E2C',
    'e3|Lambert': 'E3A',
    'e3|Fourier': 'E3B',
    'e3|Betz': 'E3C',
  };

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

  function sidOf(zone, scientist) {
    return SCIENTIST_MAP[String(zone || '').trim() + '|' + String(scientist || '').trim()] || '';
  }

  function stageSeq(qid, kind) {
    const re = kind === 'calc' ? /-f(\d+)-\d{2}$/ : /-c(\d+)-\d{2}$/;
    const m = String(qid || '').match(re);
    return m ? ((kind === 'calc' ? 'f' : 'c') + m[1]) : '';
  }

  function answerIndex(letter) {
    const as = String(letter == null ? '' : letter).trim().toUpperCase();
    const idx = 'ABCD'.indexOf(as);
    return idx;
  }

  function isDashUnit(unit) {
    const u = String(unit || '').trim();
    return u === '—' || u === '–' || u === '-' || u === '−';
  }

  function parseConceptTable(table) {
    if (!headersMatch(table, CONCEPT_HEADERS)) return null;
    const groups = {};
    let count = 0;
    for (const row of (table.rows || [])) {
      if (!row || !row.c) continue;
      const qid = String(cellValue(row.c[0])).trim();
      const zone = String(cellValue(row.c[1])).trim();
      const scientist = String(cellValue(row.c[2])).trim();
      const question = String(cellValue(row.c[4]));
      const options = [cellValue(row.c[5]), cellValue(row.c[6]), cellValue(row.c[7]), cellValue(row.c[8])].map(v => String(v));
      const ans = answerIndex(cellValue(row.c[9]));
      const sid = sidOf(zone, scientist);
      const seq = stageSeq(qid, 'concept');
      if (!qid || !sid || !seq || !question || options.some(o => !o) || ans < 0) continue;
      const topicId = sid + '-' + seq;
      if (!groups[sid]) groups[sid] = {};
      if (!groups[sid][topicId]) groups[sid][topicId] = [];
      groups[sid][topicId].push({ qid: qid, q: question, options: options, answer: ans });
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
      const zone = String(cellValue(row.c[1])).trim();
      const scientist = String(cellValue(row.c[2])).trim();
      const formula = String(cellValue(row.c[3]));
      const question = String(cellValue(row.c[4]));
      const answer = Number(cellValue(row.c[5]));
      const unitRaw = String(cellValue(row.c[6]));
      const tolPct = Number(cellValue(row.c[7]));
      const steps = String(cellValue(row.c[8]));
      const sid = sidOf(zone, scientist);
      const seq = stageSeq(qid, 'calc');
      if (!qid || !sid || !seq || !question || !Number.isFinite(answer)) continue;
      const unit = isDashUnit(unitRaw) ? '' : unitRaw;
      const topicId = sid + '-' + seq;
      if (!groups[sid]) groups[sid] = {};
      if (!groups[sid][topicId]) groups[sid][topicId] = [];
      groups[sid][topicId].push({
        qid: qid,
        formula: formula,
        q: question,
        answer: answer,
        answer_display: unit ? (String(cellValue(row.c[5])) + ' ' + unit) : String(cellValue(row.c[5])),
        unit: unit,
        tol: (Number.isFinite(tolPct) && tolPct > 0) ? (tolPct / 100) : 0.02,
        steps: steps ? [steps] : [],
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

  function applyConceptBank(groups) {
    if (!groups || typeof PBAConcept === 'undefined' || !PBAConcept.register) return false;
    if (PBAConcept.reset) PBAConcept.reset();
    for (const sid of Object.keys(groups)) {
      for (const topicId of Object.keys(groups[sid])) {
        PBAConcept.register(sid, topicId, groups[sid][topicId]);
      }
    }
    return true;
  }

  function applyCalcBank(groups) {
    if (!groups || typeof PBACalc === 'undefined' || !PBACalc.register) return false;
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
  };
})();
window.GasSync = GasSync;
