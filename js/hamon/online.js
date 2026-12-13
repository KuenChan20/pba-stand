import { CHARACTER_ROSTER } from './characters.js';

export function buildOnlineRoster(snap, myUid) {
  const room = snap?.room || {};
  const seats = Array.isArray(snap?.seats) ? snap.seats : [];
  const n = Math.max(2, Math.min(5, room.team_size || 2));
  const mySeat = seats.find((s) => s.user_id === myUid);
  const myFaction = mySeat ? mySeat.faction : 'hamon';
  const spawnZ = n <= 2 ? 12 : n === 3 ? 16 : n === 4 ? 19 : 22;
  const spread = n <= 2 ? 5.5 : n === 3 ? 10 : n === 4 ? 13 : 16;
  const botZh = ['一', '二', '三', '四', '五'];
  const defs = [];

  for (const faction of ['hamon', 'vampire']) {
    const teamSeats = seats.filter((s) => s.faction === faction).sort((a, b) => a.seat_no - b.seat_no);
    const used = new Set(teamSeats.map((s) => s.archetype));
    const avail = (CHARACTER_ROSTER[faction] || []).map((c) => c.id).filter((id) => !used.has(id));
    const slots = room.bot_fill ? Math.max(n, teamSeats.length) : teamSeats.length;
    const count = Math.min(n, slots);
    for (let i = 0; i < count; i++) {
      const t = count <= 1 ? 0 : (i / (count - 1)) * 2 - 1;
      const x = +(t * spread).toFixed(2);
      const arcOffset = Math.abs(t) * (n >= 4 ? 2.4 : 1.0);
      const zSign = faction === 'hamon' ? 1 : -1;
      const z = +(zSign * (spawnZ - arcOffset)).toFixed(2);
      const seat = teamSeats[i];
      if (seat) {
        const isMe = seat.user_id === myUid;
        defs.push({
          id: 'u_' + seat.user_id,
          uid: seat.user_id,
          label: isMe ? '你' : (seat.nickname || '玩家').slice(0, 10),
          isPlayer: isMe,
          isRemote: !isMe,
          team: faction === myFaction ? 'ally' : 'enemy',
          faction,
          archetype: seat.archetype || CHARACTER_ROSTER[faction][i % 5].id,
          archetypeIndex: i,
          spawn: [x, z],
          speed: isMe ? 14 : 12.5,
          quotaTimer: 0
        });
      } else {
        const arch = avail.shift() || CHARACTER_ROSTER[faction][i % 5].id;
        defs.push({
          id: 'bot_' + faction + '_' + (i + 1),
          uid: null,
          label: (faction === 'hamon' ? '波紋電腦' : '吸血電腦') + botZh[i],
          isPlayer: false,
          isRemote: false,
          team: faction === myFaction ? 'ally' : 'enemy',
          faction,
          archetype: arch,
          archetypeIndex: i,
          spawn: [x, z],
          speed: 11.5,
          quotaTimer: 7.0 + i * 1.1
        });
      }
    }
  }
  return { defs, teamSize: n, myFaction };
}

function friendlyErr(err) {
  const msg = String((err && (err.message || err.details || err)) || '');
  if (msg.includes('pba_hamon_') && (msg.includes('Could not find') || msg.includes('does not exist'))) {
    return '聯機後端尚未啟用（請在 Supabase SQL Editor 執行 sql/hamon_online_setup.sql）';
  }
  if (msg.includes('hamon:room_not_found')) return '找不到此 4 位房號';
  if (msg.includes('hamon:room_full')) return '房間人數已滿';
  if (msg.includes('hamon:already_started')) return '此房間已經開戰';
  if (msg.includes('hamon:not_host')) return '只有房主可以操作';
  if (msg.includes('hamon:need_two')) return '開戰需要至少 2 位玩家（或開啟電腦補位）';
  if (msg.includes('hamon:team_full')) return '該陣營已滿席，請選另一邊';
  return msg || '聯機連線失敗，請稍後再試';
}

export class HamonOnline {
  constructor(opts = {}) {
    this.roomSnap = null;
    this.channel = null;
    this.onLobbyUpdate = opts.onLobbyUpdate || null;
    this.onMatchStart = opts.onMatchStart || null;
    this.onRemoteInput = opts.onRemoteInput || null;
    this.onRemoteEvent = opts.onRemoteEvent || null;
    this.lastRemoteSnap = null;
    this.lastNetSent = 0;
    this._beaconBound = null;
    this._token = null;
  }

  sb() { return window.SupabaseAuth && window.SupabaseAuth.client; }
  uid() { return (window.SupabaseAuth && window.SupabaseAuth.user && window.SupabaseAuth.user.id) || null; }
  isAvailable() { return !!(this.sb() && this.uid()); }
  isInRoom() { return !!(this.roomSnap && this.roomSnap.room && this.roomSnap.room.id); }
  isHost() { return !!(this.roomSnap && this.roomSnap.room && this.roomSnap.room.host_uid === this.uid()); }

  async rpc(name, args = {}) {
    const client = this.sb();
    if (!client) throw new Error('請先登入學校帳號');
    const res = await client.rpc(name, args);
    if (res.error) throw new Error(friendlyErr(res.error));
    return res.data;
  }

  applySnapshot(snap) {
    if (!snap || !snap.room) return snap;
    const prevStatus = this.roomSnap?.room?.status;
    this.roomSnap = snap;
    if (snap.room.status === 'playing' && prevStatus !== 'playing' && this.onMatchStart) {
      this.onMatchStart(snap);
    } else if (this.onLobbyUpdate) {
      this.onLobbyUpdate(snap);
    }
    return snap;
  }

  async createRoom(teamSize = 5, botFill = true, topics = []) {
    const snap = await this.rpc('pba_hamon_create_room', {
      p_team_size: Math.max(2, Math.min(5, teamSize || 5)),
      p_bot_fill: !!botFill,
      p_topics: Array.isArray(topics) ? topics : []
    });
    this.applySnapshot(snap);
    await this.connectChannel(snap.room.id);
    this.attachBeacon();
    return snap;
  }

  async joinRoom(code) {
    const clean = String(code || '').replace(/\D/g, '').slice(0, 4);
    if (clean.length !== 4) throw new Error('請輸入 4 位數字房號');
    const snap = await this.rpc('pba_hamon_join_room', { p_code: clean });
    this.applySnapshot(snap);
    await this.connectChannel(snap.room.id);
    this.attachBeacon();
    return snap;
  }

  async currentRoom() {
    if (!this.isAvailable()) return null;
    try {
      const snap = await this.rpc('pba_hamon_current_room');
      return snap && snap.room ? snap : null;
    } catch (e) { return null; }
  }

  async resumeRoom(snap) {
    if (!snap || !snap.room) return null;
    this.roomSnap = null;
    this.applySnapshot(snap);
    await this.connectChannel(snap.room.id);
    this.attachBeacon();
    return snap;
  }

  async leaveRoomById(roomId) {
    if (!roomId || !this.sb()) return;
    if (this.roomSnap?.room?.id === roomId) {
      await this.leaveRoom();
      return;
    }
    try { await this.rpc('pba_hamon_leave_room', { p_room_id: roomId }); } catch (e) {}
  }

  async fetchState() {
    if (!this.isInRoom()) return null;
    const snap = await this.rpc('pba_hamon_room_state', { p_room_id: this.roomSnap.room.id });
    return this.applySnapshot(snap);
  }

  async updateSeat(patch = {}) {
    if (!this.isInRoom()) return null;
    const snap = await this.rpc('pba_hamon_update_seat', {
      p_room_id: this.roomSnap.room.id,
      p_faction: patch.faction ?? null,
      p_archetype: patch.archetype ?? null,
      p_ready: typeof patch.ready === 'boolean' ? patch.ready : null
    });
    this.applySnapshot(snap);
    this.broadcast('lobby', { ts: Date.now() });
    return snap;
  }

  async setBotFill(on) {
    if (!this.isInRoom()) return null;
    const snap = await this.rpc('pba_hamon_set_bot_fill', { p_room_id: this.roomSnap.room.id, p_bot_fill: !!on });
    this.applySnapshot(snap);
    this.broadcast('lobby', { ts: Date.now() });
    return snap;
  }

  async startMatch() {
    if (!this.isInRoom()) return null;
    const snap = await this.rpc('pba_hamon_start_match', { p_room_id: this.roomSnap.room.id });
    this.applySnapshot(snap);
    this.broadcast('lobby', { ts: Date.now() });
    return snap;
  }

  async finishMatch(winnerFaction) {
    if (!this.isInRoom() || !this.isHost()) return;
    try { await this.rpc('pba_hamon_finish_match', { p_room_id: this.roomSnap.room.id, p_winner: winnerFaction || 'draw' }); } catch (e) {}
  }

  async leaveRoom() {
    const rid = this.roomSnap?.room?.id;
    this.disconnect();
    if (rid && this.sb()) {
      try { await this.rpc('pba_hamon_leave_room', { p_room_id: rid }); } catch (e) {}
    }
  }

  async connectChannel(roomId) {
    const client = this.sb();
    if (!client || !roomId) return;
    if (this.channel && this.channel.topic === 'realtime:hamon:' + roomId) return;
    if (this.channel) client.removeChannel(this.channel);
    try {
      const s = await client.auth.getSession();
      this._token = s?.data?.session?.access_token || null;
      if (this._token && client.realtime?.setAuth) await client.realtime.setAuth(this._token);
    } catch (e) {}
    const ch = client.channel('hamon:' + roomId, { config: { private: true, broadcast: { self: false }, presence: { key: this.uid() || roomId } } });
    ch.on('broadcast', { event: 'lobby' }, () => { this.fetchState().catch(() => {}); });
    ch.on('broadcast', { event: 'snap' }, (msg) => { if (!this.isHost() && msg?.payload) this.lastRemoteSnap = msg.payload; });
    ch.on('broadcast', { event: 'inp' }, (msg) => { if (this.isHost() && this.onRemoteInput && msg?.payload) this.onRemoteInput(msg.payload); });
    ch.on('broadcast', { event: 'evt' }, (msg) => { if (!this.isHost() && this.onRemoteEvent && msg?.payload) this.onRemoteEvent(msg.payload); });
    ch.on('presence', { event: 'leave' }, () => { this.fetchState().catch(() => {}); });
    ch.subscribe((st) => { if (st === 'SUBSCRIBED') ch.track({ uid: this.uid() }).catch(() => {}); });
    this.channel = ch;
  }

  broadcast(event, payload) {
    if (!this.channel) return;
    this.channel.send({ type: 'broadcast', event, payload }).catch(() => {});
  }

  attachBeacon() {
    this.detachBeacon();
    const rid = this.roomSnap?.room?.id;
    const T = (window.PBA_THEME && window.PBA_THEME.supabase) || {};
    if (!rid || !T.url || !T.anonKey) return;
    this._beaconBound = () => {
      if (!this._token) return;
      try {
        fetch(T.url + '/rest/v1/rpc/pba_hamon_leave_room', {
          method: 'POST', keepalive: true,
          headers: { 'Content-Type': 'application/json', apikey: T.anonKey, Authorization: 'Bearer ' + this._token },
          body: JSON.stringify({ p_room_id: rid })
        }).catch(() => {});
      } catch (e) {}
    };
    window.addEventListener('pagehide', this._beaconBound);
  }

  detachBeacon() {
    if (this._beaconBound) { window.removeEventListener('pagehide', this._beaconBound); this._beaconBound = null; }
  }

  disconnect() {
    this.detachBeacon();
    const client = this.sb();
    if (this.channel && client) client.removeChannel(this.channel);
    this.channel = null;
    this.roomSnap = null;
    this.lastRemoteSnap = null;
  }
}
