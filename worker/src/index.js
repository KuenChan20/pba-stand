import { corsHeaders, jsonResp, verifyUser } from './auth.js';
import { RoomRegistry } from './registry.js';
import { RaceRoom } from './room.js';

export { RoomRegistry, RaceRoom };

async function forwardRoom(env, roomId, action, user, body, origRequest) {
  const stub = env.RACE_ROOM.get(env.RACE_ROOM.idFromName(roomId));
  if (action === 'ws') {
    const hdrs = new Headers(origRequest.headers);
    hdrs.set('X-PBA-User', JSON.stringify(user));
    return stub.fetch('https://room/ws', { headers: hdrs });
  }
  return stub.fetch(`https://room/${action}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user, body: body || {} }),
  });
}

function wrapDoResponse(res, request, env) {
  if (res.status === 101) return res;
  const hdrs = new Headers(res.headers);
  const cors = corsHeaders(request, env);
  for (const [k, v] of Object.entries(cors)) hdrs.set(k, v);
  return new Response(res.body, { status: res.status, headers: hdrs });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) });
    }
    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/health') {
      return jsonResp({ ok: true, service: 'pba-room', ts: new Date().toISOString() }, 200, request, env);
    }
    if (!url.pathname.startsWith('/pbr/')) {
      return jsonResp({ error: 'not_found' }, 404, request, env);
    }

    let user;
    try {
      user = await verifyUser(request, env);
    } catch (err) {
      return jsonResp({ message: 'pbr:' + (err.code || 'unauthorized') }, err.status || 401, request, env);
    }

    const reg = env.ROOM_REGISTRY.get(env.ROOM_REGISTRY.idFromName('global'));

    if (request.method === 'POST' && url.pathname === '/pbr/create') {
      const body = await request.json().catch(() => ({}));
      const allocRes = await reg.fetch('https://registry/allocate', { method: 'POST' });
      const alloc = await allocRes.json();
      if (!allocRes.ok) return jsonResp({ message: alloc.error || 'pbr:code_exhausted' }, 409, request, env);
      const roomRes = await forwardRoom(env, alloc.room_id, 'create', user, { ...body, ...alloc }, request);
      if (!roomRes.ok) {
        await reg.fetch('https://registry/release', { method: 'POST', body: JSON.stringify(alloc) }).catch(() => {});
      }
      return wrapDoResponse(roomRes, request, env);
    }

    if (request.method === 'POST' && url.pathname === '/pbr/join') {
      const body = await request.json().catch(() => ({}));
      const code = String(body.p_code || body.code || '').replace(/\D/g, '');
      if (!/^\d{4}$/.test(code)) return jsonResp({ message: 'pbr:bad_code' }, 400, request, env);
      const lookRes = await reg.fetch(`https://registry/lookup?code=${code}`);
      const look = await lookRes.json().catch(() => ({}));
      if (!lookRes.ok || !look.room_id) return jsonResp({ message: 'pbr:not_found' }, 404, request, env);
      const roomRes = await forwardRoom(env, look.room_id, 'join', user, body, request);
      return wrapDoResponse(roomRes, request, env);
    }

    const m = url.pathname.match(/^\/pbr\/room\/([0-9a-f-]{36})\/([a-z_]+)$/i);
    if (m) {
      const [, roomId, action] = m;
      if (action === 'ws') {
        if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') {
          return jsonResp({ message: 'Expected websocket' }, 426, request, env);
        }
        return forwardRoom(env, roomId, 'ws', user, null, request);
      }
      if (request.method === 'POST') {
        const body = await request.json().catch(() => ({}));
        const roomRes = await forwardRoom(env, roomId, action, user, body, request);
        return wrapDoResponse(roomRes, request, env);
      }
    }

    return jsonResp({ error: 'not_found' }, 404, request, env);
  },
};
