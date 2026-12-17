export class RoomRegistry {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.sql = ctx.storage.sql;
    this.sql.exec(
      'CREATE TABLE IF NOT EXISTS codes (code TEXT PRIMARY KEY, room_id TEXT NOT NULL, created_at INTEGER NOT NULL)'
    );
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === 'POST' && url.pathname === '/allocate') {
      const now = Date.now();
      this.sql.exec('DELETE FROM codes WHERE created_at < ?', now - 2 * 60 * 60 * 1000);
      const used = new Set();
      for (const row of this.sql.exec('SELECT code FROM codes')) {
        used.add(row.code);
      }
      let code = null;
      for (let i = 0; i < 64; i++) {
        const c = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
        if (!used.has(c)) { code = c; break; }
      }
      if (!code) {
        for (let n = 0; n < 10000; n++) {
          const c = String(n).padStart(4, '0');
          if (!used.has(c)) { code = c; break; }
        }
      }
      if (!code) {
        return new Response(JSON.stringify({ error: 'pbr:code_exhausted' }), { status: 409 });
      }
      const roomId = crypto.randomUUID();
      this.sql.exec(
        'INSERT INTO codes (code, room_id, created_at) VALUES (?, ?, ?)',
        code, roomId, now
      );
      return Response.json({ code, room_id: roomId });
    }

    if (request.method === 'GET' && url.pathname === '/lookup') {
      const code = String(url.searchParams.get('code') || '').trim();
      const rows = [...this.sql.exec('SELECT room_id, created_at FROM codes WHERE code = ? LIMIT 1', code)];
      if (!rows.length || rows[0].created_at < Date.now() - 2 * 60 * 60 * 1000) {
        if (rows.length) this.sql.exec('DELETE FROM codes WHERE code = ?', code);
        return new Response(JSON.stringify({ error: 'pbr:not_found' }), { status: 404 });
      }
      return Response.json({ room_id: rows[0].room_id });
    }

    if (request.method === 'POST' && url.pathname === '/release') {
      const body = await request.json().catch(() => ({}));
      if (body.code) this.sql.exec('DELETE FROM codes WHERE code = ?', String(body.code));
      if (body.room_id) this.sql.exec('DELETE FROM codes WHERE room_id = ?', String(body.room_id));
      return Response.json({ ok: true });
    }

    return new Response('Not found', { status: 404 });
  }
}
