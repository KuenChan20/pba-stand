export function corsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = String(env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const allowOrigin = allowed.includes(origin) ? origin : (allowed[0] || '*');
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

export function jsonResp(data, status, request, env) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(request, env),
    },
  });
}

const AUTH_CACHE = new Map();
const AUTH_CACHE_TTL_MS = 30000;
const AUTH_CACHE_MAX = 200;

function readAuthCache(token) {
  const entry = AUTH_CACHE.get(token);
  if (!entry) return null;
  if (Date.now() >= entry.exp) { AUTH_CACHE.delete(token); return null; }
  return entry.user;
}

function writeAuthCache(token, user) {
  if (AUTH_CACHE.size >= AUTH_CACHE_MAX) {
    const oldest = AUTH_CACHE.keys().next().value;
    if (oldest) AUTH_CACHE.delete(oldest);
  }
  AUTH_CACHE.set(token, { user, exp: Date.now() + AUTH_CACHE_TTL_MS });
}

export async function verifyUser(request, env) {
  const url = new URL(request.url);
  const authHeader = request.headers.get('Authorization') || '';
  let token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) token = String(url.searchParams.get('token') || '').trim();
  if (!token) throw { code: 'unauthorized', status: 401 };

  const cached = readAuthCache(token);
  if (cached) return cached;

  const res = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, {
    headers: {
      apikey: env.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw { code: 'unauthorized', status: 401 };
  const user = await res.json();
  const email = String(user && user.email || '').toLowerCase();
  const domain = String(env.ALLOWED_DOMAIN || '').toLowerCase();
  if (!user || !user.id || (domain && !email.endsWith(domain))) {
    throw { code: 'forbidden', status: 403 };
  }

  const md = user.user_metadata || {};
  let displayName = String(md.full_name || md.name || md.display_name || '').trim().slice(0, 48);
  if (!displayName) displayName = email.split('@')[0].slice(0, 48) || '玩家';

  try {
    const profRes = await fetch(
      `${env.SUPABASE_URL}/rest/v1/user_profiles?select=display_name&user_id=eq.${encodeURIComponent(user.id)}&limit=1`,
      { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } }
    );
    if (profRes.ok) {
      const rows = await profRes.json();
      const dn = rows && rows[0] && String(rows[0].display_name || '').trim();
      if (dn && !dn.includes('@')) displayName = dn.slice(0, 48);
    }
  } catch {}

  const avatarUrl = md.avatar_url || md.picture || null;
  const verified = { id: user.id, email, displayName, avatarUrl };
  writeAuthCache(token, verified);
  return verified;
}
