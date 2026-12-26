// CSV 原稿欄位檢查:每行欄位數要同表頭一致(逗號未加引號會令答案/單位移位)
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

function parseCsv(text) {
  const rows = []; let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.length > 1 || r[0] !== '');
}

for (const file of ['docs/concept_795.csv', 'docs/calc_795.csv']) {
  const rows = parseCsv(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
  const cols = rows[0].length;
  for (const r of rows.slice(1)) {
    assert.equal(r.length, cols, `${file} ${r[0]}: ${r.length} fields, expected ${cols}`);
  }
  console.log(file, rows.length - 1, 'rows OK');
}
console.log('ALL csv-bank tests passed!');
