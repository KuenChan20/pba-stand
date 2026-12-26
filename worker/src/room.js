import {
  GOAL, RACE_SECONDS, TRACK_TOTAL_LENGTH,
  raceWindMult, surfaceFromLat, scoreAnswer, accrueCruise,
  humanOfficialKm, botOfficialKm, pickBots, boostPadS,
  canonBank, shuffleDeckIndices, buildPublicDeck, rankRace,
} from './physics.js';

const iso = (ms) => (ms == null ? null : new Date(ms).toISOString());

export class RaceRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)');
    this.data = null;
    this.bank = null;
    this.seq = 0;
    this.dirtyTick = false;
  }

  loadBank() {
    if (this.bank) return this.bank;
    const rows = [...this.sql.exec("SELECT v FROM kv WHERE k = 'bank' LIMIT 1")];
    if (rows.length) {
      this.bank = JSON.parse(rows[0].v);
      return this.bank;
    }
    if (this.data && Array.isArray(this.data.bank)) {
      this.bank = this.data.bank;
      return this.bank;
    }
    return [];
  }

  saveBank(bank) {
    this.bank = Array.isArray(bank) ? bank : [];
    this.sql.exec(
      "INSERT INTO kv (k, v) VALUES ('bank', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v",
      JSON.stringify(this.bank)
    );
  }

  load() {
    if (this.data) return this.data;
    const rows = [...this.sql.exec("SELECT v FROM kv WHERE k = 'state' LIMIT 1")];
    if (rows.length) {
      this.data = JSON.parse(rows[0].v);
      if (Array.isArray(this.data.bank) && this.data.bank.length) {
        this.saveBank(this.data.bank);
        delete this.data.bank;
      }
      this.seq = this.data?.room?.state_seq || 0;
    }
    return this.data;
  }

  save() {
    if (!this.data) return;
    if (this.data.bank) delete this.data.bank;
    this.sql.exec(
      "INSERT INTO kv (k, v) VALUES ('state', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v",
      JSON.stringify(this.data)
    );
  }

  boom(code, status = 400) {
    const err = new Error('pbr:' + code);
    err.pbrCode = code;
    err.status = status;
    throw err;
  }

  nextEventSeq() {
    this.data._evtSeq = (this.data._evtSeq || 0) + 1;
    return this.data._evtSeq;
  }

  stateJson(uid, opts) {
    const includeQuestions = !opts || opts.includeQuestions !== false;
    const d = this.load();
    if (!d || !d.room) this.boom('not_found', 404);
    const room = d.room;
    const seats = d.seats || [];
    if (!seats.some((s) => s.user_id === uid)) this.boom('not_in_room', 400);
    const now = Date.now();
    const race = d.race;
    const computers = (room.status === 'lobby' && room.bot_fill && seats.length < 6)
      ? pickBots(room.route_id, 6 - seats.length).map((b) => ({
          bot: true, bot_no: b.bot_no, scientist_id: b.scientist_id, display_name: b.display_name,
        }))
      : [];

    let raceOut = null;
    if (race) {
      const runners = (race.runners || []).map((r) => {
        const seat = seats.find((s) => s.user_id === r.user_id);
        return {
          user_id: r.user_id, seat_no: r.seat_no,
          display_name: seat ? seat.display_name : r.display_name,
          avatar_url: seat ? seat.avatar_url : r.avatar_url,
          scored_km: r.scored_km,
          distance_km: humanOfficialKm(r, race, now),
          motion_km: r.motion_km, motion_at: iso(r.motion_at),
          burst_until: iso(r.burst_until), burst_mult: r.burst_mult || 1,
          pickup_until: iso(r.pickup_until), slow_until: iso(r.slow_until),
          surface_mult: r.surface_mult || 1,
          contact_until: iso(r.contact_until), contact_mult: r.contact_mult || 1,
          combo: r.combo, max_combo: r.max_combo, correct_n: r.correct_n,
          status: r.status, place: r.place ?? null,
          champion: !!r.champion, tied: !!r.tied,
          self: r.user_id === uid, bot: false,
          last_seen_at: seat ? iso(seat.last_seen_at) : null,
        };
      });
      const bots = (race.bots || []).map((b) => ({
        user_id: null, seat_no: 6 + b.bot_no, bot_no: b.bot_no, bot_id: b.bot_id,
        display_name: b.display_name, avatar_url: null, scored_km: 0,
        distance_km: botOfficialKm(b, race, now),
        motion_km: b.motion_km || 0, motion_at: iso(b.motion_at),
        slow_until: iso(b.slow_until),
        combo: 0, max_combo: 0, correct_n: 0,
        status: b.status, place: b.place ?? null,
        champion: !!b.champion, tied: !!b.tied,
        self: false, bot: true,
        pace: b.pace, phase: b.phase, scientist_id: b.scientist_id,
      }));
      const myRun = (race.runners || []).find((r) => r.user_id === uid);
      const you = myRun ? {
        scored_km: myRun.scored_km, distance_km: humanOfficialKm(myRun, race, now),
        motion_km: myRun.motion_km, motion_at: iso(myRun.motion_at),
        burst_until: iso(myRun.burst_until), burst_mult: myRun.burst_mult || 1,
        pickup_until: iso(myRun.pickup_until), slow_until: iso(myRun.slow_until),
        surface_mult: myRun.surface_mult || 1,
        contact_until: iso(myRun.contact_until), contact_mult: myRun.contact_mult || 1,
        combo: myRun.combo, max_combo: myRun.max_combo,
        correct_n: myRun.correct_n, wrong_n: myRun.wrong_n,
        golden_ready_at: iso(myRun.golden_ready_at), stand_ready_at: iso(myRun.stand_ready_at),
        stand_pending: !!myRun.stand_pending, golden_armed: !!myRun.golden_armed,
        next_ord: myRun.next_ord, lock_until: iso(myRun.lock_until),
        served_at: iso(myRun.served_at), status: myRun.status,
        place: myRun.place ?? null, champion: !!myRun.champion, tied: !!myRun.tied,
      } : null;
      const deckMeta = (d.decks && d.decks[uid]) || null;
      raceOut = {
        id: race.id, status: race.status,
        starts_at: iso(race.starts_ms), ends_at: iso(race.ends_ms),
        wind_angle: race.wind_angle, wind_until: iso(race.wind_until),
        source_hash: 'worker', snapshot_hash: 'worker',
        you, runners: runners.concat(bots),
      };
      if (includeQuestions) {
        raceOut.questions = buildPublicDeck(this.loadBank(), deckMeta);
      }
    }

    return {
      ok: true, seq: room.state_seq, server_now: iso(now),
      partial: !includeQuestions,
      room: {
        id: room.id, code: room.code, route_id: room.route_id,
        sids: room.sids || [], topics: room.topics || [],
        status: room.status, host_id: room.host_id, cap: 20,
        seat_count: seats.length, you_host: room.host_id === uid,
        bot_fill: !!room.bot_fill, human_count: seats.length,
        computers, results_expires_at: iso(room.results_expires_at),
      },
      seats: seats.map((s) => ({
        user_id: s.user_id, seat_no: s.seat_no, display_name: s.display_name,
        avatar_url: s.avatar_url, ready: !!s.ready,
        online: s.disconnected_at == null,
        self: s.user_id === uid, host: s.user_id === room.host_id, bot: false,
      })),
      race: raceOut,
    };
  }

  broadcastState(opts) {
    const d = this.load();
    if (!d || !d.room) return;
    const isFull = !!(opts && opts.full);
    const msgType = isFull ? 'state_full' : 'state_tick';
    d.room.state_seq = (d.room.state_seq || 0) + 1;
    d.room.updated_at = Date.now();
    this.dirtyTick = false;
    this.save();
    for (const ws of this.ctx.getWebSockets()) {
      try {
        const att = ws.deserializeAttachment() || {};
        if (!att.uid || !(d.seats || []).some((s) => s.user_id === att.uid)) continue;
        ws.send(JSON.stringify({ type: msgType, data: this.stateJson(att.uid, { includeQuestions: isFull }) }));
      } catch {}
    }
  }

  broadcastEvent(event, payload) {
    const msg = JSON.stringify({ type: event, payload });
    for (const ws of this.ctx.getWebSockets()) {
      try { ws.send(msg); } catch {}
    }
  }

  async scheduleAlarm() {
    const d = this.load();
    if (!d || !d.room || d.room.status === 'closed') return;
    const now = Date.now();
    let at = null;
    if (d.room.status === 'countdown' && d.race) {
      at = Math.min(d.race.starts_ms, now + 1000);
    } else if (d.room.status === 'racing' && d.race) {
      at = now + 1000;
    } else if (d.room.status === 'results' && d.room.results_expires_at) {
      at = d.room.results_expires_at;
    } else if (d.room.status === 'lobby') {
      at = (d.room.updated_at || now) + 10 * 60 * 1000;
    }
    const disconnected = (d.seats || []).filter((s) => s.disconnected_at != null);
    if (disconnected.length) {
      const grace = (d.room.status === 'racing' || d.room.status === 'countdown') ? 20000 : 45000;
      for (const s of disconnected) {
        const cut = s.disconnected_at + grace;
        if (at == null || cut < at) at = cut;
      }
    }
    if (at != null) await this.ctx.storage.setAlarm(Math.max(now + 200, at));
  }

  async closeRoom() {
    const d = this.load();
    if (!d || !d.room) return;
    const roomId = d.room.id;
    const code = d.room.code;
    d.room.status = 'closed';
    d.room.closed_at = Date.now();
    d.seats = [];
    this.save();
    for (const ws of this.ctx.getWebSockets()) {
      try { ws.close(1000, 'room_closed'); } catch {}
    }
    try {
      const reg = this.env.ROOM_REGISTRY.get(this.env.ROOM_REGISTRY.idFromName('global'));
      await reg.fetch('https://registry/release', {
        method: 'POST',
        body: JSON.stringify({ room_id: roomId, code }),
      });
    } catch {}
  }

  async tick(now = Date.now()) {
    const d = this.load();
    if (!d || !d.room || d.room.status === 'closed') return false;
    const room = d.room;
    const race = d.race;
    let changed = false;

    const grace = (room.status === 'racing' || room.status === 'countdown') ? 20000 : 45000;
    const stale = (d.seats || []).filter((s) => s.disconnected_at != null && now - s.disconnected_at >= grace);
    if (stale.length) {
      const staleIds = new Set(stale.map((s) => s.user_id));
      if (race && (race.status === 'countdown' || race.status === 'racing')) {
        for (const r of race.runners || []) {
          if (staleIds.has(r.user_id) && r.status === 'racing') {
            r.frozen_km = humanOfficialKm(r, race, now);
            r.status = 'dnf';
            r.event_at = now;
            r.event_seq = this.nextEventSeq();
          }
        }
      }
      d.seats = (d.seats || []).filter((s) => !staleIds.has(s.user_id));
      if (!d.seats.length) {
        if (race && (race.status === 'countdown' || race.status === 'racing')) await this.finalizeRace(now);
        await this.closeRoom();
        return true;
      }
      if (!d.seats.some((s) => s.user_id === room.host_id)) room.host_id = d.seats[0].user_id;
      changed = true;
    }

    if (room.status === 'lobby' && now - (room.updated_at || now) >= 10 * 60 * 1000) {
      await this.closeRoom();
      return true;
    }
    if (room.status === 'results' && room.results_expires_at && now >= room.results_expires_at) {
      await this.closeRoom();
      return true;
    }
    if (!race || race.status === 'results' || race.status === 'closed') return changed;

    if (race.status === 'countdown' && now >= race.starts_ms) {
      race.status = 'racing';
      room.status = 'racing';
      changed = true;
    }
    if (race.status !== 'racing') return changed;

    if (!race.wind_until || now >= race.wind_until) {
      race.wind_angle = Math.random() * 2 * Math.PI;
      race.wind_until = now + 18000;
    }
    const asOf = Math.min(now, race.ends_ms);
    const windMult = raceWindMult(race.wind_angle);

    for (const r of race.runners || []) {
      if (r.status !== 'racing') continue;
      r.motion_km = accrueCruise(r, race.starts_ms, race.ends_ms, asOf, windMult);
      r.motion_at = asOf;
      if (humanOfficialKm(r, race, asOf) >= GOAL) {
        r.status = 'finished';
        r.frozen_km = GOAL;
        r.finish_at = asOf;
        r.finish_seq = this.nextEventSeq();
        r.event_at = asOf;
        r.event_seq = r.finish_seq;
        changed = true;
      }
    }
    for (const b of race.bots || []) {
      if (b.status !== 'racing') continue;
      if (botOfficialKm(b, race, asOf) >= GOAL) {
        b.status = 'finished';
        b.frozen_km = GOAL;
        b.finish_at = asOf;
        b.finish_seq = this.nextEventSeq();
        changed = true;
      }
    }

    const humansRacing = (race.runners || []).some((r) => r.status === 'racing');
    if (now >= race.ends_ms || !humansRacing) {
      await this.finalizeRace(now);
      return true;
    }
    return changed;
  }

  async finalizeRace(now = Date.now()) {
    const d = this.load();
    const race = d && d.race;
    if (!race || race.status === 'results') return;
    const asOf = Math.min(now, race.ends_ms || now);
    rankRace(race.runners || [], race.bots || [], race, asOf);
    race.status = 'results';
    race.finished_ms = now;
    d.room.status = 'results';
    d.room.results_expires_at = now + 15 * 60 * 1000;
    this.save();
    await this.exportToSupabase();
  }

  async exportToSupabase() {
    const d = this.load();
    const race = d && d.race;
    const key = this.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!race || race.exported || !key || !this.env.SUPABASE_URL) return;
    const baseHeaders = String(key).startsWith('sb_secret_')
      ? { 'Content-Type': 'application/json', apikey: key }
      : { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}` };
    const rows = (race.runners || []).map((r) => ({
      user_id: r.user_id,
      email: String(r.email || '').toLowerCase(),
      nickname: String(r.display_name || '未命名').slice(0, 48),
      scientist_id: 'RUN',
      zone: 0,
      score: Math.round(Number(r.frozen_km ?? r.scored_km) || 0),
      total: Math.max(0, Number(r.answered_n) || 0),
      rank: String(r.place || 99),
      max_combo: Math.max(0, Number(r.max_combo) || 0),
      level: 1,
    })).filter((row) => row.user_id && row.email);

    const hostSeat = (d.seats || []).find((s) => s.user_id === d.room.host_id);
    const hostRun = (race.runners || []).find((r) => r.user_id === d.room.host_id);
    const archivePayload = {
      source_race_id: race.id,
      room_code: d.room.code || '----',
      route_id: d.room.route_id || '',
      topics: d.room.topics || [],
      finished_at: iso(race.finished_ms || Date.now()),
      human_count: (race.runners || []).length,
      host_nickname: (hostSeat && hostSeat.display_name) || (hostRun && hostRun.display_name) || '',
      roster: (race.runners || []).map((r) => ({
        user_id: r.user_id,
        place: r.place || 99,
        nickname: String(r.display_name || '未命名').slice(0, 48),
        distance_km: Number(r.frozen_km ?? r.scored_km) || 0,
        outcome: r.status || 'time',
        correct_n: Number(r.correct_n) || 0,
        max_combo: Number(r.max_combo) || 0,
        champion: !!r.champion,
        tied: !!r.tied,
      })),
    };

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        if (rows.length) {
          const res = await fetch(`${this.env.SUPABASE_URL}/rest/v1/results`, {
            method: 'POST',
            headers: { ...baseHeaders, Prefer: 'return=minimal' },
            body: JSON.stringify(rows),
          });
          if (!res.ok) throw new Error('results_http_' + res.status);
        }
        const archRes = await fetch(`${this.env.SUPABASE_URL}/rest/v1/rpc/pba_pbr_worker_archive`, {
          method: 'POST',
          headers: baseHeaders,
          body: JSON.stringify({ p_payload: archivePayload }),
        });
        if (!archRes.ok) throw new Error('archive_http_' + archRes.status);
        race.exported = true;
        this.save();
        return;
      } catch {
        await new Promise((r) => setTimeout(r, 300 * (attempt + 1)));
      }
    }
  }

  async handleCreate(user, body) {
    const bank = canonBank(body.bank);
    if (!bank.length) this.boom('bank_missing');
    const now = Date.now();
    this.saveBank(bank);
    this.data = {
      _evtSeq: 0,
      room: {
        id: body.room_id, code: body.code,
        route_id: String(body.route_id || '1'),
        sids: Array.isArray(body.sids) ? body.sids : [],
        topics: Array.isArray(body.topics) ? body.topics : [],
        status: 'lobby', host_id: user.id,
        bot_fill: true, state_seq: 1,
        created_at: now, updated_at: now, results_expires_at: null,
      },
      seats: [{
        user_id: user.id, email: user.email, seat_no: 1,
        display_name: user.displayName, avatar_url: user.avatarUrl,
        ready: false, last_seen_at: now, disconnected_at: null,
      }],
      race: null, decks: {}, answers: {},
    };
    this.save();
    await this.scheduleAlarm();
    return this.stateJson(user.id, { includeQuestions: true });
  }

  async handleJoin(user) {
    const d = this.load();
    if (!d || !d.room || d.room.status === 'closed') this.boom('not_found', 404);
    if (d.room.status !== 'lobby') this.boom('race_locked');
    const existing = d.seats.find((s) => s.user_id === user.id);
    if (existing) {
      existing.display_name = user.displayName;
      existing.avatar_url = user.avatarUrl;
      existing.last_seen_at = Date.now();
      existing.disconnected_at = null;
      this.broadcastState();
      return this.stateJson(user.id);
    }
    if (d.seats.length >= 20) this.boom('room_full');
    const used = new Set(d.seats.map((s) => s.seat_no));
    let seatNo = 1;
    while (used.has(seatNo)) seatNo++;
    d.seats.push({
      user_id: user.id, email: user.email, seat_no: seatNo,
      display_name: user.displayName, avatar_url: user.avatarUrl,
      ready: false, last_seen_at: Date.now(), disconnected_at: null,
    });
    d.seats.sort((a, b) => a.seat_no - b.seat_no);
    this.broadcastState();
    await this.scheduleAlarm();
    return this.stateJson(user.id);
  }

  async handleLeave(user) {
    const d = this.load();
    if (!d || !d.room) return { ok: true, left: true };
    const now = Date.now();
    if (d.race && (d.race.status === 'countdown' || d.race.status === 'racing')) {
      const r = (d.race.runners || []).find((x) => x.user_id === user.id);
      if (r && r.status === 'racing') {
        r.status = 'quit';
        r.frozen_km = humanOfficialKm(r, d.race, now);
        r.event_at = now;
        r.event_seq = this.nextEventSeq();
      }
    }
    d.seats = (d.seats || []).filter((s) => s.user_id !== user.id);
    if (!d.seats.length) {
      if (d.race && (d.race.status === 'countdown' || d.race.status === 'racing')) await this.finalizeRace(now);
      await this.closeRoom();
      return { ok: true, left: true, closed: true };
    }
    if (d.room.host_id === user.id) d.room.host_id = d.seats[0].user_id;
    await this.tick(now);
    this.broadcastState();
    await this.scheduleAlarm();
    return { ok: true, left: true };
  }

  async handleReady(user, body) {
    const d = this.load();
    if (!d || !d.room || d.room.status !== 'lobby') this.boom('race_locked');
    const seat = d.seats.find((s) => s.user_id === user.id);
    if (!seat) this.boom('not_in_room');
    seat.ready = body.p_ready !== undefined ? !!body.p_ready : !seat.ready;
    seat.last_seen_at = Date.now();
    this.broadcastState();
    return this.stateJson(user.id);
  }

  async handleBotFill(user, body) {
    const d = this.load();
    if (!d || !d.room) this.boom('not_found', 404);
    if (d.room.host_id !== user.id) this.boom('not_host', 403);
    if (d.room.status !== 'lobby') this.boom('bad_phase');
    d.room.bot_fill = body.p_on !== undefined ? !!body.p_on : true;
    this.broadcastState();
    return this.stateJson(user.id);
  }

  async handleUploadBank(user, body) {
    const d = this.load();
    if (!d || !d.room || d.room.status !== 'lobby') this.boom('race_locked');
    const bank = canonBank(body?.p_payload?.questions || body?.questions);
    const cur = this.loadBank();
    if (bank.length && (!cur.length || d.room.host_id === user.id)) {
      this.saveBank(bank);
    }
    return this.stateJson(user.id, { includeQuestions: true });
  }

  async handleStart(user) {
    const d = this.load();
    if (!d || !d.room) this.boom('not_found', 404);
    if (d.room.status !== 'lobby') this.boom('bad_phase');
    if (d.room.host_id !== user.id) this.boom('not_host', 403);
    const bank = this.loadBank();
    if (!bank.length) this.boom('bank_missing');
    const hostSeat = d.seats.find((s) => s.user_id === user.id);
    if (!hostSeat) this.boom('not_in_room');
    hostSeat.ready = true;
    const readySeats = d.seats.filter((s) => s.ready);
    if (readySeats.length < 2) this.boom('need_two');
    d.seats = readySeats;
    const now = Date.now();
    const startsMs = now + 3000;
    const endsMs = startsMs + RACE_SECONDS * 1000;
    const bots = (d.room.bot_fill && d.seats.length < 6)
      ? pickBots(d.room.route_id, 6 - d.seats.length).map((b) => ({
          ...b, status: 'racing', motion_km: 0, motion_at: null, slow_until: null, frozen_km: null, finish_at: null, finish_seq: 0,
        }))
      : [];
    d.decks = {};
    d.answers = {};
    const runners = d.seats.map((s) => {
      const { order, perms, answerMap } = shuffleDeckIndices(bank);
      d.decks[s.user_id] = { order, perms };
      d.answers[s.user_id] = answerMap;
      return {
        user_id: s.user_id, email: s.email, seat_no: s.seat_no,
        display_name: s.display_name, avatar_url: s.avatar_url,
        scored_km: 0, motion_km: 0, motion_at: startsMs, frozen_km: null,
        burst_until: null, burst_mult: 1, pickup_until: null, slow_until: null,
        surface_mult: 1, contact_until: null, contact_mult: 1,
        combo: 0, max_combo: 0, correct_n: 0, wrong_n: 0, answered_n: 0, next_ord: 0,
        golden_armed: false, golden_ready_at: null,
        stand_pending: false, stand_ready_at: null, lock_until: null, served_at: startsMs,
        status: 'racing', place: null, champion: false, tied: false,
        finish_at: null, finish_seq: 0, event_at: startsMs, event_seq: 0,
        claimed_pickups: {}, idems: {},
      };
    });
    d.race = {
      id: crypto.randomUUID(), status: 'countdown', starts_ms: startsMs, ends_ms: endsMs,
      wind_angle: Math.random() * 2 * Math.PI, wind_until: startsMs + 18000,
      runners, bots, exported: false,
    };
    d.room.status = 'countdown';
    this.broadcastState({ full: true });
    await this.scheduleAlarm();
    return this.stateJson(user.id, { includeQuestions: true });
  }

  async handleRematch(user) {
    const d = this.load();
    if (!d || !d.room) this.boom('not_found', 404);
    if (d.room.host_id !== user.id) this.boom('not_host', 403);
    if (d.room.status !== 'results') this.boom('bad_phase');
    for (const s of d.seats) s.ready = false;
    d.room.status = 'lobby';
    d.room.results_expires_at = null;
    this.broadcastState();
    await this.scheduleAlarm();
    return this.stateJson(user.id);
  }

  async handleDismiss(user) {
    const d = this.load();
    if (!d || !d.room) return { ok: true, closed: true };
    if (d.room.host_id !== user.id) this.boom('not_host', 403);
    await this.closeRoom();
    return { ok: true, closed: true };
  }

  async handleArm(user) {
    const d = this.load();
    if (!d || !d.race || d.race.status !== 'racing') this.boom('not_racing');
    const r = d.race.runners.find((x) => x.user_id === user.id);
    if (!r || r.status !== 'racing') this.boom('not_racing');
    const now = Date.now();
    if (r.slow_until && now < r.slow_until) this.boom('stand_slowed');
    if (r.lock_until && now < r.lock_until) this.boom('stumble');
    if (r.golden_armed) return this.stateJson(user.id, { includeQuestions: false });
    if (r.golden_ready_at && now < r.golden_ready_at) this.boom('golden_cooldown');
    r.golden_armed = true;
    this.broadcastState();
    return this.stateJson(user.id, { includeQuestions: false });
  }

  async handleArmStand(user) {
    const d = this.load();
    if (!d || !d.race || d.race.status !== 'racing') this.boom('not_racing');
    const r = d.race.runners.find((x) => x.user_id === user.id);
    if (!r || r.status !== 'racing') this.boom('not_racing');
    const now = Date.now();
    if (r.stand_pending || (r.stand_ready_at && now < r.stand_ready_at)) this.boom('stand_cooldown');
    if (r.slow_until && now < r.slow_until) this.boom('stand_slowed');
    const myKm = humanOfficialKm(r, d.race, now);
    const hasHuman = d.race.runners.some((o) => o.user_id !== user.id && o.status === 'racing' && Math.abs(humanOfficialKm(o, d.race, now) - myKm) <= 25);
    const hasBot = d.race.bots.some((b) => b.status === 'racing' && Math.abs(botOfficialKm(b, d.race, now) - myKm) <= 25);
    if (!hasHuman && !hasBot) this.boom('no_target');
    r.stand_pending = true;
    this.broadcastState();
    return this.stateJson(user.id, { includeQuestions: false });
  }

  async handleDriveSync(user, body) {
    const d = this.load();
    if (!d || !d.race || d.race.status !== 'racing') this.boom('not_racing');
    const r = d.race.runners.find((x) => x.user_id === user.id);
    if (!r || r.status !== 'racing') this.boom('not_racing');
    const now = Math.min(Date.now(), d.race.ends_ms);
    const lat = Math.max(-30, Math.min(30, Number(body.p_lat) || 0));
    const hit = String(body.p_hit || '').toLowerCase();
    r.motion_km = accrueCruise(r, d.race.starts_ms, d.race.ends_ms, now, raceWindMult(d.race.wind_angle));
    r.motion_at = now;
    r.surface_mult = surfaceFromLat(lat);
    if (hit === 'prop') {
      r.contact_until = Math.max(r.contact_until || now, now + 800);
      r.contact_mult = 0.55;
    } else if (hit === 'bump' && (!r.contact_until || r.contact_until <= now || (r.contact_mult || 1) > 0.9)) {
      r.contact_until = Math.max(r.contact_until || now, now + 300);
      r.contact_mult = 0.9;
    }
    this.dirtyTick = true;
    this.save();
    return this.stateJson(user.id, { includeQuestions: false });
  }

  async handleClaimPickup(user, body) {
    const d = this.load();
    const idx = Number(body.p_boost_index);
    if (!Number.isInteger(idx) || idx < 0 || idx > 32) this.boom('bad_pickup');
    if (!d || !d.race || d.race.status !== 'racing') this.boom('not_racing');
    const r = d.race.runners.find((x) => x.user_id === user.id);
    if (!r || r.status !== 'racing') this.boom('not_racing');
    const now = Date.now();
    if (r.pickup_until && r.pickup_until > now) this.boom('pickup_active');
    if (r.claimed_pickups && r.claimed_pickups[idx]) this.boom('pickup_claimed');
    const padS = boostPadS(idx);
    if (padS == null) this.boom('bad_pickup');
    const trackPos = (humanOfficialKm(r, d.race, now) / GOAL) * TRACK_TOTAL_LENGTH;
    if (Math.abs(trackPos - padS) > 120) this.boom('pickup_far');
    r.claimed_pickups[idx] = 1;
    r.motion_km = accrueCruise(r, d.race.starts_ms, d.race.ends_ms, now, raceWindMult(d.race.wind_angle));
    r.motion_at = now;
    r.pickup_until = now + 3000;
    const mate = (idx % 2 === 1) ? idx - 1 : idx + 1;
    if (r.claimed_pickups[mate]) r.scored_km = Math.min(GOAL, r.scored_km + 1);
    await this.tick(now);
    this.broadcastState();
    return this.stateJson(user.id, { includeQuestions: false });
  }

  applyStandHit(attacker, now) {
    const d = this.data;
    const race = d.race;
    const myKm = humanOfficialKm(attacker, race, now);
    const windMult = raceWindMult(race.wind_angle);
    let best = null;
    const consider = (kind, ref, km) => {
      const gap = Math.abs(km - myKm);
      if (gap > 25) return;
      const ahead = km > myKm;
      if (!best || (ahead && !best.ahead) || (ahead === best.ahead && (gap < best.gap || (gap === best.gap && kind === 'human' && best.kind === 'bot')))) {
        best = { kind, ref, gap, ahead };
      }
    };
    for (const o of race.runners) {
      if (o.user_id !== attacker.user_id && o.status === 'racing') consider('human', o, humanOfficialKm(o, race, now));
    }
    for (const b of race.bots) {
      if (b.status === 'racing') consider('bot', b, botOfficialKm(b, race, now));
    }
    if (!best) return;
    if (best.kind === 'human') {
      best.ref.motion_km = accrueCruise(best.ref, race.starts_ms, race.ends_ms, now, windMult);
      best.ref.motion_at = now;
      best.ref.slow_until = now + 2500;
      this.broadcastEvent('stand', { attacker: attacker.user_id, target: best.ref.user_id, target_kind: 'human', at: iso(now) });
    } else {
      best.ref.motion_km = botOfficialKm(best.ref, race, now);
      best.ref.motion_at = now;
      best.ref.slow_until = now + 2500;
      best.ref.finish_at = null;
      this.broadcastEvent('stand', { attacker: attacker.user_id, target: null, target_kind: 'bot', target_bot_no: best.ref.bot_no, target_bot_id: best.ref.bot_id, at: iso(now) });
    }
  }

  async handleSubmit(user, body) {
    const d = this.load();
    const ord = Number(body.p_ord);
    const choice = Number(body.p_choice);
    const idem = String(body.p_idem || '').trim();
    if (!idem) this.boom('bad_idem');
    if (!Number.isInteger(choice) || choice < 0 || choice > 3) this.boom('bad_choice');
    if (!d || !d.race || d.race.status !== 'racing') this.boom('not_racing');
    const r = d.race.runners.find((x) => x.user_id === user.id);
    if (!r || r.status !== 'racing') this.boom('not_racing');
    if ((r.idems && r.idems[idem]) || ord < r.next_ord) return this.stateJson(user.id);
    if (ord !== r.next_ord) this.boom('bad_ord');
    const now = Date.now();
    if (r.slow_until && now < r.slow_until) this.boom('stand_slowed');
    if (r.lock_until && now < r.lock_until) this.boom('stumble');
    const deckMeta = (d.decks && d.decks[user.id]) || null;
    const deckLen = Array.isArray(deckMeta) ? deckMeta.length : (deckMeta && Array.isArray(deckMeta.order) ? deckMeta.order.length : 0);
    const ansMap = (d.answers && d.answers[user.id]) || {};
    if (!deckLen || ord < 0) this.boom('bad_ord');
    const answer = ansMap[ord % deckLen];
    if (body.p_arm && !r.golden_armed) {
      r.golden_armed = true;
    }
    const wasGolden = !!r.golden_armed;
    const wasStand = !!r.stand_pending;
    const correct = choice === answer;
    const elapsedSec = Math.max(0, (now - (r.served_at || d.race.starts_ms)) / 1000);
    if (correct) {
      r.combo += 1;
      r.max_combo = Math.max(r.max_combo, r.combo);
      r.correct_n += 1;
      r.motion_km = accrueCruise(r, d.race.starts_ms, d.race.ends_ms, now, raceWindMult(d.race.wind_angle));
      r.motion_at = now;
      if (wasStand) this.applyStandHit(r, now);
      else {
        r.scored_km = Math.round((r.scored_km + scoreAnswer(r.combo, elapsedSec, wasGolden)) * 10000) / 10000;
        r.burst_mult = wasGolden ? 3.0 : 2.2;
        r.burst_until = now + (wasGolden ? 3600 : 2200);
      }
    } else {
      r.wrong_n += 1;
      r.combo = 0;
      r.lock_until = now + 2000;
    }
    r.idems[idem] = 1;
    r.answered_n += 1;
    r.next_ord += 1;
    r.served_at = correct ? now : r.lock_until;
    r.golden_armed = false;
    r.stand_pending = false;
    if (wasStand) r.stand_ready_at = now + 6000;
    if (wasGolden) r.golden_ready_at = now + (correct ? 3000 : 5000);
    r.event_at = now;
    r.event_seq = this.nextEventSeq();
    if (humanOfficialKm(r, d.race, now) >= GOAL) {
      r.status = 'finished'; r.frozen_km = GOAL; r.finish_at = now; r.finish_seq = r.event_seq;
    }
    await this.tick(now);
    this.broadcastState();
    await this.scheduleAlarm();
    return this.stateJson(user.id, { includeQuestions: false });
  }

  async dispatchAction(user, action, body) {
    const d = this.load();
    if (d && d.seats) {
      const s = d.seats.find((x) => x.user_id === user.id);
      if (s) { s.last_seen_at = Date.now(); s.disconnected_at = null; }
    }
    switch (action) {
      case 'create': return this.handleCreate(user, body);
      case 'join': return this.handleJoin(user);
      case 'leave': return this.handleLeave(user);
      case 'state': {
        await this.tick(Date.now());
        this.save();
        const incQ = body && body.include_questions === false ? false : true;
        return this.stateJson(user.id, { includeQuestions: incQ });
      }
      case 'ready': return this.handleReady(user, body);
      case 'bot_fill': return this.handleBotFill(user, body);
      case 'upload_bank': return this.handleUploadBank(user, body);
      case 'start': return this.handleStart(user);
      case 'rematch': return this.handleRematch(user);
      case 'dismiss': return this.handleDismiss(user);
      case 'arm': return this.handleArm(user);
      case 'arm_stand': return this.handleArmStand(user);
      case 'drive_sync': return this.handleDriveSync(user, body);
      case 'claim_pickup': return this.handleClaimPickup(user, body);
      case 'submit': return this.handleSubmit(user, body);
      default: this.boom('unknown_action', 404);
    }
  }

  async fetch(request) {
    const url = new URL(request.url);
    const action = url.pathname.replace(/^\/+/, '');
    if (action === 'ws') {
      const hdr = request.headers.get('X-PBA-User');
      if (!hdr) return new Response('Unauthorized', { status: 401 });
      const user = JSON.parse(hdr);
      const d = this.load();
      if (!d || !d.room || d.room.status === 'closed') return new Response('Not found', { status: 404 });
      const seat = (d.seats || []).find((s) => s.user_id === user.id);
      if (!seat) return new Response('Not in room', { status: 403 });
      seat.disconnected_at = null;
      seat.last_seen_at = Date.now();
      this.save();
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.ctx.acceptWebSocket(server, [user.id]);
      server.serializeAttachment({ uid: user.id, email: user.email, displayName: user.displayName, avatarUrl: user.avatarUrl });
      server.send(JSON.stringify({ type: 'state_full', data: this.stateJson(user.id, { includeQuestions: true }) }));
      return new Response(null, { status: 101, webSocket: client });
    }
    try {
      const payload = await request.json().catch(() => ({}));
      const out = await this.dispatchAction(payload.user, action, payload.body || {});
      return Response.json(out);
    } catch (err) {
      return Response.json({ message: err.message || 'pbr:unknown', code: err.pbrCode || 'unknown' }, { status: err.status || 400 });
    }
  }

  async webSocketMessage(ws, raw) {
    const att = ws.deserializeAttachment() || {};
    if (!att.uid) return;
    let msg;
    try { msg = JSON.parse(typeof raw === 'string' ? raw : new TextDecoder().decode(raw)); } catch { return; }
    if (!msg || !msg.type) return;
    if (msg.type === 'ping') {
      const d = this.load();
      const s = d && d.seats && d.seats.find((x) => x.user_id === att.uid);
      if (s) { s.last_seen_at = Date.now(); s.disconnected_at = null; }
      ws.send(JSON.stringify({ type: 'pong', ts: Date.now() }));
      return;
    }
    const user = { id: att.uid, email: att.email, displayName: att.displayName, avatarUrl: att.avatarUrl };
    try {
      const res = await this.dispatchAction(user, msg.type, msg.body || msg);
      if (msg.reqId) ws.send(JSON.stringify({ type: 'ack', reqId: msg.reqId, ok: true, data: res }));
    } catch (err) {
      if (msg.reqId) ws.send(JSON.stringify({ type: 'ack', reqId: msg.reqId, ok: false, message: err.message, code: err.pbrCode || 'unknown' }));
    }
  }

  async webSocketClose(ws) {
    const att = ws.deserializeAttachment() || {};
    if (!att.uid) return;
    const stillOpen = this.ctx.getWebSockets(att.uid).some((other) => other !== ws);
    if (stillOpen) return;
    const d = this.load();
    const s = d && d.seats && d.seats.find((x) => x.user_id === att.uid);
    if (s) { s.disconnected_at = Date.now(); this.save(); await this.scheduleAlarm(); }
  }

  async webSocketError(ws) { return this.webSocketClose(ws); }

  async alarm() {
    const changed = await this.tick(Date.now());
    const d = this.load();
    if ((changed || this.dirtyTick) && d && d.room && d.room.status !== 'closed') {
      this.broadcastState();
    } else if (d && d.room && (d.room.status === 'racing' || d.room.status === 'countdown')) {
      // Push live bot/cruise positions every ~1s during active race only if WebSockets are connected.
      if (this.ctx.getWebSockets().length) this.broadcastState();
    }
    await this.scheduleAlarm();
  }
}
