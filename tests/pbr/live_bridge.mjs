import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const db = process.env.PBR_TEST_DB || 'pba_pbr_test';
const port = Number(process.env.PBR_LIVE_PORT || 8766);

function psql(sql) {
  return new Promise((resolve, reject) => {
    const child = spawn('psql', ['-d', db, '-v', 'ON_ERROR_STOP=1', '-qAt', '-c', sql], { encoding: 'utf8' });
    let out = '';
    let err = '';
    child.stdout.on('data', (c) => { out += c; });
    child.stderr.on('data', (c) => { err += c; });
    child.on('close', (code) => {
      if (code !== 0) reject(new Error(err || out || ('psql ' + code)));
      else resolve(out.trim());
    });
  });
}

function uid(n) {
  return '00000000-0000-4000-8000-' + String(n).padStart(12, '0');
}

function q(value) {
  return "'" + String(value).replace(/'/g, "''") + "'";
}

async function asUser(n, statement) {
  const id = uid(n);
  const claims = JSON.stringify({
    sub: id,
    email: 'racer' + n + '@lstyoungkhl.edu.hk',
    user_metadata: { full_name: 'Racer ' + n }
  });
  const sql = [
    'begin;',
    `select set_config('request.jwt.claim.sub', ${q(id)}, true);`,
    `select set_config('request.jwt.claims', ${q(claims)}, true);`,
    'set local role authenticated;',
    statement,
    'commit;'
  ].join(' ');
  const text = await psql(sql);
  const line = text.split('\n').map((s) => s.trim()).filter((s) => s.startsWith('{') || s.startsWith('[')).pop();
  return line ? JSON.parse(line) : null;
}

const bank = {
  questions: [{ qid: 'q1', prompt: 'What?', options: ['a', 'b', 'c', 'd'], answer: 1 }]
};

function call(fn, args) {
  if (fn === 'pba_pbr_create_room') return `select public.pba_pbr_create_room(${q(args.p_route)})::text;`;
  if (fn === 'pba_pbr_join') return `select public.pba_pbr_join(${q(args.p_code)})::text;`;
  if (fn === 'pba_pbr_upload_bank') return `select public.pba_pbr_upload_bank($pbr$${JSON.stringify(args.p_payload)}$pbr$::jsonb)::text;`;
  if (fn === 'pba_pbr_ready') return `select public.pba_pbr_ready(${args.p_ready ? 'true' : 'false'})::text;`;
  if (fn === 'pba_pbr_start') return 'select public.pba_pbr_start()::text;';
  if (fn === 'pba_pbr_state') return 'select public.pba_pbr_state()::text;';
  if (fn === 'pba_pbr_submit') {
    return `select public.pba_pbr_submit(${Number(args.p_ord)}, ${Number(args.p_choice)}, ${q(args.p_idem)}::uuid, ${args.p_arm ? 'true' : 'false'})::text;`;
  }
  if (fn === 'pba_pbr_arm') return 'select public.pba_pbr_arm()::text;';
  if (fn === 'pba_pbr_leave') return 'select public.pba_pbr_leave()::text;';
  throw new Error('rpc not allowed: ' + fn);
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'POST' && req.url === '/rpc') {
      const body = JSON.parse(await readBody(req));
      const data = await asUser(Number(body.user), call(body.fn, body.args || {}));
      return json(res, 200, { data: data });
    }
    if (req.method === 'POST' && req.url === '/peer') {
      const body = JSON.parse(await readBody(req));
      await asUser(202, call('pba_pbr_join', { p_code: body.code }));
      await asUser(202, call('pba_pbr_upload_bank', { p_payload: bank }));
      const data = await asUser(202, call('pba_pbr_ready', { p_ready: true }));
      return json(res, 200, { data: data });
    }
    if (req.method === 'POST' && req.url === '/peer-answer') {
      const choice = (await psql(`select s.answer_idx from pba_pbr.snapshot_items s join pba_pbr.races r on r.id = s.race_id join pba_pbr.seats seat on seat.room_id = r.room_id where seat.user_id = '${uid(201)}'::uuid and s.ord = 0 order by r.created_at desc limit 1`)).trim();
      const data = await asUser(202, call('pba_pbr_submit', {
        p_ord: 0, p_choice: Number(choice), p_idem: '00000000-0000-4000-8000-000000000202', p_arm: false
      }));
      return json(res, 200, { data: data });
    }
    if (req.method === 'POST' && req.url === '/warp') {
      await psql(`update pba_pbr.races set starts_at = clock_timestamp() - interval '2 seconds', ends_at = clock_timestamp() + interval '90 seconds', status = 'countdown' where room_id in (select room_id from pba_pbr.seats where user_id = '${uid(201)}'::uuid) and status in ('countdown','racing'); update pba_pbr.rooms set status = 'countdown' where id in (select room_id from pba_pbr.seats where user_id = '${uid(201)}'::uuid) and status in ('countdown','racing');`);
      return json(res, 200, { ok: true });
    }
    if (req.method === 'POST' && req.url === '/stale') {
      await psql(`update pba_pbr.seats set last_seen_at = clock_timestamp() - interval '31 seconds' where user_id = '${uid(201)}'::uuid;`);
      return json(res, 200, { ok: true });
    }
    if (req.method === 'GET' && req.url === '/answer') {
      const choice = (await psql(`select s.answer_idx::text from pba_pbr.snapshot_items s join pba_pbr.races r on r.id = s.race_id join pba_pbr.seats seat on seat.room_id = r.room_id where seat.user_id = '${uid(201)}'::uuid and s.ord = 0 order by r.created_at desc limit 1`)).trim();
      return json(res, 200, { choice: Number(choice) });
    }
    if (req.method === 'POST' && req.url === '/reset') {
      await psql(`delete from pba_pbr.seats where user_id in ('${uid(201)}'::uuid, '${uid(202)}'::uuid);`);
      return json(res, 200, { ok: true });
    }
    if (req.method === 'POST' && req.url === '/done') {
      const body = await readBody(req);
      fs.writeFileSync('/tmp/pbr-live-result.json', body);
      return json(res, 200, { ok: true });
    }
    const rel = decodeURIComponent(req.url.split('?')[0]);
    const file = rel === '/' ? path.join(import.meta.dirname, 'live.html') : path.join(root, rel.replace(/^\/+/, ''));
    if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
    const data = fs.readFileSync(file);
    const type = file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html';
    res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
    res.end(data);
  } catch (err) {
    json(res, 500, { error: { message: String(err.message || err) } });
  }
});

function readBody(req) {
  return new Promise((resolve, reject) => {
    let buf = '';
    req.on('data', (c) => { buf += c; });
    req.on('end', () => resolve(buf || '{}'));
    req.on('error', reject);
  });
}
function json(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
}

server.listen(port, '127.0.0.1', () => {
  console.log('live bridge http://127.0.0.1:' + port + '/');
});
