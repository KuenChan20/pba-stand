'use strict';
/* ==========================================================================
   GasSync — 雲端題庫載入器 (Google Sheets gviz API)
   --------------------------------------------------------------------------
   僅保留題庫 gviz 讀取功能。GAS SSO、成績上傳、排行榜已移除（改用 Supabase）。
   ========================================================================== */
const GasSync = (function () {
  const themeCfg = (window.PBA_THEME && window.PBA_THEME.sheets) || {};
  const CFG = {
    STORE_URL: themeCfg.storeUrl || '',
  };

  function isConfigured() { return !!(CFG.STORE_URL); }

  /* ---------------- 雲端題庫(10 分鐘快取) ---------------- */
  const BANK_KEY = 'pba_gas_bank_v1';
  const BANK_TTL = 10 * 60 * 1000;
  const SHEET_ID = themeCfg.sheetId || '1xAeTNrN10WW8yKIIcy-Lv7PEHvBwYRyQtD75jaRtw2w';

  function fetchBankPublic() {
    const url = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID +
      '/gviz/tq?tqx=out:json&sheet=questions&headers=1&_r=' + Date.now();
    return fetch(url, { cache: 'no-store' }).then(r => r.text()).then(text => {
      const m = text.match(/setResponse\(([\s\S]+)\);?\s*$/);
      if (!m) return null;
      const data = JSON.parse(m[1]);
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

  function fetchBank(force) {
    if (!isConfigured()) return Promise.resolve(null);
    if (!force) {
      try {
        const c = JSON.parse(sessionStorage.getItem(BANK_KEY));
        if (c && Date.now() - c.t < BANK_TTL) return Promise.resolve(c.bank);
      } catch (e) {}
    }
    const save = (bank) => {
      if (bank) { try { sessionStorage.setItem(BANK_KEY, JSON.stringify({ t: Date.now(), bank })); } catch (e) {} }
      return bank;
    };
    return fetchBankPublic().then(save);
  }

  return {
    isConfigured, fetchBank,
  };
})();
window.GasSync = GasSync;
