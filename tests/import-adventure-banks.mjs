/**
 * Import Adventure Concept/Calc banks from the teacher CSV handoff.
 * Does not rewrite question text, option order, answers, or qids.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const conceptDir = path.join(root, 'tests/banks/concept');
const calcDir = path.join(root, 'tests/banks/calc');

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

const FILE_GROUPS = {
  heat: ['1A', '1B', '1C', '1D', '1E'],
  force: ['2A', '2B', '2C', '2D', '2E', '2F', '2G'],
  wave: ['3A', '3B', '3C', '3D', '3E'],
  em: ['4A', '4B', '4C', '4D', '4E', '4F'],
  nuclear_electives: ['5A', '5B', '5C', 'E2A', 'E2B', 'E2C', 'E3A', 'E3B', 'E3C'],
};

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
        if (src[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
      i += 1;
      continue;
    }
    if (ch === ',') {
      row.push(field);
      field = '';
      i += 1;
      continue;
    }
    if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i += 1;
      row.push(field);
      field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
      i += 1;
      continue;
    }
    field += ch;
    i += 1;
  }
  if (field.length || row.length) {
    row.push(field);
    if (row.length > 1 || row[0] !== '') rows.push(row);
  }
  if (!rows.length) return [];
  const headers = rows[0];
  return rows.slice(1).map((cols) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] == null ? '' : cols[idx];
    });
    return obj;
  });
}

function readCsvDir(dir) {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.csv'))
    .sort()
    .flatMap((f) => parseCsv(fs.readFileSync(path.join(dir, f), 'utf8')));
}

function sidOf(row) {
  const key = `${row.zone}|${row.scientist}`;
  const sid = SCIENTIST_MAP[key];
  if (!sid) throw new Error(`Unmapped scientist: ${key}`);
  return sid;
}

function stageSeq(qid) {
  const m = String(qid).match(/-([cf]\d+)-\d{2}$/);
  if (!m) throw new Error(`Bad stage in qid: ${qid}`);
  return m[1];
}

function answerIndex(letter) {
  const map = { A: 0, B: 1, C: 2, D: 3 };
  if (!(letter in map)) throw new Error(`Bad answer ${letter}`);
  return map[letter];
}

function js(val) {
  return JSON.stringify(val);
}

function isDashUnit(unit) {
  const u = String(unit || '').trim();
  return u === '—' || u === '–' || u === '-' || u === '−';
}

function numericStageSort(a, b) {
  return a.localeCompare(b, 'en', { numeric: true });
}

const conceptRows = readCsvDir(conceptDir);
const calcRows = readCsvDir(calcDir);

const conceptBySid = {};
const calcBySid = {};
const topicsBySid = {};

for (const row of conceptRows) {
  const sid = sidOf(row);
  const seq = stageSeq(row.qid);
  const topicId = `${sid}-${seq}`;
  if (!conceptBySid[sid]) conceptBySid[sid] = {};
  if (!conceptBySid[sid][topicId]) {
    conceptBySid[sid][topicId] = { title: row.concept, questions: [] };
  }
  if (conceptBySid[sid][topicId].title !== row.concept) {
    throw new Error(`Concept title mismatch in ${topicId}`);
  }
  conceptBySid[sid][topicId].questions.push({
    qid: row.qid,
    q: row.question,
    options: [row.option_a, row.option_b, row.option_c, row.option_d],
    answer: answerIndex(row.answer),
  });
}

for (const row of calcRows) {
  const sid = sidOf(row);
  const seq = stageSeq(row.qid);
  const topicId = `${sid}-${seq}`;
  if (!calcBySid[sid]) calcBySid[sid] = {};
  if (!calcBySid[sid][topicId]) {
    calcBySid[sid][topicId] = { formula: row.formula, questions: [] };
  }
  if (calcBySid[sid][topicId].formula !== row.formula) {
    throw new Error(`Calc formula mismatch in ${topicId}`);
  }
  const unit = isDashUnit(row.answer_unit) ? '' : row.answer_unit;
  const answer = Number(row.answer_value);
  if (!Number.isFinite(answer)) throw new Error(`Non-numeric calc answer ${row.qid}`);
  calcBySid[sid][topicId].questions.push({
    qid: row.qid,
    formula: row.formula,
    q: row.question,
    answer,
    answer_display: unit ? `${row.answer_value} ${unit}` : String(row.answer_value),
    unit,
    tol: Number(row.tolerance_percent) / 100,
    steps: row.solution_steps ? [row.solution_steps] : [],
  });
}

const coreIds = [...new Set(Object.values(SCIENTIST_MAP))];
for (const sid of coreIds) {
  const topics = [];
  const cps = conceptBySid[sid] || {};
  const calcs = calcBySid[sid] || {};
  const cpIds = Object.keys(cps).sort(numericStageSort);
  const calcIds = Object.keys(calcs).sort(numericStageSort);
  for (const id of cpIds) {
    topics.push({
      id,
      en: cps[id].title,
      type: 'concept',
      mode: 'check',
      count: cps[id].questions.length,
    });
  }
  for (const id of calcIds) {
    topics.push({
      id,
      type: 'calc',
      mode: 'check',
      en: calcs[id].formula,
      formula: calcs[id].formula,
      count: calcs[id].questions.length,
    });
  }
  topics.push({
    id: `${sid}-boss`,
    type: 'boss',
    en: 'Comprehensive Stand Battle',
    zh: '綜合替身對決',
  });
  topicsBySid[sid] = topics;
}

function writeConceptFile(group, sids) {
  const lines = [
    "'use strict';",
    '(function () {',
    "  if (typeof PBAConcept === 'undefined') return;",
    '',
  ];
  for (const sid of sids) {
    const stages = conceptBySid[sid] || {};
    const ids = Object.keys(stages).sort(numericStageSort);
    lines.push(`  /* ${sid} */`);
    for (const id of ids) {
      lines.push(`  PBAConcept.register(${js(sid)}, ${js(id)}, [`);
      for (const q of stages[id].questions) {
        lines.push(
          `    { qid: ${js(q.qid)}, q: ${js(q.q)}, options: ${js(q.options)}, answer: ${q.answer} },`
        );
      }
      lines.push('  ]);');
    }
    lines.push('');
  }
  lines.push('})();', '');
  fs.writeFileSync(path.join(root, 'js/concept', `${group}.js`), lines.join('\n'));
}

function writeCalcFile(group, sids) {
  const lines = [
    "'use strict';",
    '(function () {',
    "  if (typeof PBACalc === 'undefined') return;",
    '',
  ];
  for (const sid of sids) {
    const stages = calcBySid[sid] || {};
    const ids = Object.keys(stages).sort(numericStageSort);
    if (!ids.length) {
      lines.push(`  /* ${sid} — no Calc stages */`, '');
      continue;
    }
    lines.push(`  /* ${sid} */`);
    for (const id of ids) {
      lines.push(`  PBACalc.register(${js(sid)}, ${js(id)}, [`);
      for (const q of stages[id].questions) {
        lines.push('    {');
        lines.push(`      qid: ${js(q.qid)},`);
        lines.push(`      formula: ${js(q.formula)},`);
        lines.push(`      q: ${js(q.q)},`);
        lines.push(`      answer: ${js(q.answer)},`);
        lines.push(`      answer_display: ${js(q.answer_display)},`);
        lines.push(`      unit: ${js(q.unit)},`);
        lines.push(`      tol: ${js(q.tol)},`);
        lines.push(`      steps: ${js(q.steps)},`);
        lines.push('    },');
      }
      lines.push('  ]);');
    }
    lines.push('');
  }
  lines.push('})();', '');
  fs.writeFileSync(path.join(root, 'js/calc', `${group}.js`), lines.join('\n'));
}

for (const [group, sids] of Object.entries(FILE_GROUPS)) {
  writeConceptFile(group, sids);
  writeCalcFile(group, sids);
}

const themePath = path.join(root, 'js/theme.js');
const themeSrc = fs.readFileSync(themePath, 'utf8');
const ctx = { window: {}, console };
ctx.window = ctx;
vm.runInNewContext(themeSrc, ctx);
const theme = ctx.window.PBA_THEME;
if (!theme || !theme.topics) throw new Error('Failed to load theme.topics');

const nameChecks = {
  '1A': /celsius/i,
  '1B': /joule/i,
  '1E': /black/i,
  '1C': /boyle/i,
  '1D': /boltzmann/i,
  '2A': /galileo/i,
  '2B': /newton/i,
  '2E': /archimedes/i,
  '2F': /watt/i,
  '2G': /huygens/i,
  '2C': /descartes/i,
  '2D': /newton/i,
  '3A': /snell/i,
  '3B': /huygens/i,
  '3C': /young/i,
  '3D': /rayleigh/i,
  '3E': /hertz/i,
  '4A': /coulomb/i,
  '4E': /volta/i,
  '4B': /ohm/i,
  '4C': /amp/i,
  '4D': /faraday/i,
  '4F': /tesla/i,
  '5A': /curie/i,
  '5B': /becquerel/i,
  '5C': /einstein/i,
  E2A: /einstein/i,
  E2B: /bohr/i,
  E2C: /broglie/i,
  E3A: /lambert/i,
  E3B: /fourier/i,
  E3C: /betz/i,
};

for (const c of theme.characters) {
  const re = nameChecks[c.id];
  if (!re) continue;
  if (!re.test(String(c.englishName || ''))) {
    throw new Error(`Repo scientist ${c.id} (${c.englishName}) failed name check`);
  }
}

const nextTopics = {};
for (const [sid, list] of Object.entries(theme.topics)) {
  nextTopics[sid] = topicsBySid[sid] ? topicsBySid[sid] : list;
}
for (const sid of coreIds) {
  if (!nextTopics[sid]) throw new Error(`Missing topics for ${sid}`);
}

const topicsJson = JSON.stringify(nextTopics, null, 2)
  .split('\n')
  .map((line, idx) => (idx === 0 ? line : '  ' + line))
  .join('\n');

const start = themeSrc.indexOf('\n  "topics": {');
const end = themeSrc.indexOf('\n  "notes": {');
if (start < 0 || end < 0 || end <= start) {
  throw new Error('Could not locate topics block in theme.js');
}
const nextTheme =
  themeSrc.slice(0, start) + '\n  "topics": ' + topicsJson + ',' + themeSrc.slice(end);
fs.writeFileSync(themePath, nextTheme);

console.log(
  `Imported Concept ${conceptRows.length} + Calc ${calcRows.length} = ${
    conceptRows.length + calcRows.length
  }`
);
for (const sid of coreIds) {
  const cps = (topicsBySid[sid] || []).filter((t) => t.type === 'concept');
  const calcs = (topicsBySid[sid] || []).filter((t) => t.type === 'calc');
  console.log(`${sid}: concept ${cps.length} stages / calc ${calcs.length} stages`);
}
