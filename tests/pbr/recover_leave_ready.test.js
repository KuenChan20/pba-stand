'use strict';
/* A1 restore the current room, A2 confirm before leaving a room, A3 ready gate.
   Runs the real js/pbr-online.js against a small DOM/RPC stub under node. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var root = path.join(__dirname, '../..');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');

var byId = {};
var screens = [];
var rpcCalls = [];
var leaveCalls = 0;
var joinFailOnce = false;
var stateNotInRoomOnce = false;
var createFailLeft = 0;
var createAmbiguous = false;
var confirmCalls = 0;
var confirmResolve = null;
var lastConfirm = null;
var seq = 0;
var currentData = null;

function create(tag) {
  var el = {
    nodeType: 1,
    tagName: String(tag || 'div').toUpperCase(),
    id: '',
    className: '',
    children: [],
    parentElement: null,
    hidden: false,
    disabled: false,
    checked: false,
    value: '',
    _text: '',
    _html: '',
    _lsn: {},
    style: {}
  };
  el.classList = {
    contains: function (name) { return el.className.split(/\s+/).indexOf(name) >= 0; },
    add: function (name) { if (!el.classList.contains(name)) el.className = (el.className + ' ' + name).trim(); },
    remove: function (name) {
      el.className = el.className.split(/\s+/).filter(function (c) { return c && c !== name; }).join(' ');
    },
    toggle: function (name, on) {
      var has = el.classList.contains(name);
      if (on === true || (on == null && !has)) el.classList.add(name);
      else el.classList.remove(name);
    }
  };
  el.setAttribute = function (name, value) { el._attr = el._attr || {}; el._attr[name] = String(value); };
  el.getAttribute = function (name) { return (el._attr && el._attr[name]) || null; };
  el.addEventListener = function (type, fn) { (el._lsn[type] = el._lsn[type] || []).push(fn); };
  el.removeEventListener = function () {};
  el.querySelector = function () { return null; };
  el.querySelectorAll = function () { return []; };
  el.focus = function () {};
  el.appendChild = function (child) { child.parentElement = el; el.children.push(child); return child; };
  el.contains = function (node) {
    var n = node;
    while (n) {
      if (n === el) return true;
      n = n.parentElement;
    }
    return false;
  };
  el.closest = function (sel) {
    var n = el;
    var wantCard = String(sel).indexOf('sci-card') >= 0;
    while (n) {
      if (wantCard && n.classList && n.classList.contains('sci-card') && n.getAttribute && n.getAttribute('data-topic')) return n;
      n = n.parentElement;
    }
    return null;
  };
  Object.defineProperty(el, 'textContent', {
    get: function () { return el._text; },
    set: function (v) { el._text = v == null ? '' : String(v); }
  });
  Object.defineProperty(el, 'innerHTML', {
    get: function () { return el._html; },
    set: function (v) { el._html = String(v || ''); }
  });
  return el;
}

function make(id, tag) {
  var el = create(tag || 'div');
  el.id = id;
  byId[id] = el;
  return el;
}

var document = {
  readyState: 'complete',
  addEventListener: function () {},
  getElementById: function (id) { return byId[id] || null; },
  createElement: function (tag) { return create(tag); },
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; }
};
document.body = create('body');

[
  'pbr-pick-solo', 'pbr-pick-online', 'pbr-mode-back', 'pbr-join-back', 'pbr-go-create',
  'pbr-routes-back', 'pbr-ready', 'pbr-start', 'pbr-lobby-leave', 'pbr-dropout',
  'pbr-results-leave', 'pbr-rematch', 'pbr-dismiss', 'pbr-golden',
  'pbr-sci-back', 'pbr-sci-create', 'pbr-sci-return', 'pbr-sci-leave'
].forEach(function (id) { make(id, 'button'); });
make('pbr-join-form', 'form');
make('pbr-code', 'input');
make('pbr-bot-fill', 'input');
make('pbr-flag-note', 'p');
make('pbr-lobby-note', 'p');
make('pbr-routes-note', 'p');
make('pbr-route-grid', 'div');
make('pbr-lobby-route', 'span');
make('pbr-lobby-topics', 'ul');
make('pbr-room-code', 'p');
make('pbr-seat-count', 'p');
make('pbr-seats', 'div');
make('pbr-computers', 'div');
make('pbr-fill-label', 'label');
make('pbr-mode', 'div');
make('pbr-join', 'div');
make('pbr-leftover', 'div');
make('pbr-leftover-text', 'p');
make('pbr-leftover-return', 'button');
make('pbr-leftover-leave', 'button');
make('pbr-routes', 'div');
make('pbr-lobby', 'div');
make('pbr-results', 'div');
make('pbr-results-list', 'div');
make('pbr-verdict', 'div');
make('pbr-sci-note', 'p');
make('pbr-sci-grid', 'div');
make('pbr-sci-room-actions', 'div').hidden = true;

function fire(el, type, extra) {
  var ev = Object.assign({
    type: type,
    target: el,
    defaultPrevented: false,
    preventDefault: function () { ev.defaultPrevented = true; }
  }, extra || {});
  (el._lsn[type] || []).slice().forEach(function (fn) { fn.call(el, ev); });
  return ev;
}

function lobby(seats, computers) {
  return {
    seq: ++seq,
    server_now: new Date().toISOString(),
    room: {
      id: 'room-1',
      status: 'lobby',
      code: '2468',
      route_id: '1',
      you_host: true,
      seat_count: seats.length,
      human_count: seats.filter(function (s) { return !s.bot; }).length,
      bot_fill: true,
      computers: computers || []
    },
    seats: seats,
    race: null
  };
}

function channel() {
  var ch = {
    topic: 'realtime:pbr:room-1',
    on: function () { return ch; },
    subscribe: function (cb) { if (cb) cb('SUBSCRIBED'); return ch; },
    track: function () { return Promise.resolve(); }
  };
  return ch;
}

global.window = global;
global.window.addEventListener = function () {};
global.window.removeEventListener = function () {};
global.document = document;
global.PBA_THEME = { supabase: { ballRunOnline: true } };
global.PBRLogic = require('../../js/pbr-logic.js');
global.esc = function (s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
};
global.cardImgAttrs = function (file) { return 'src="' + global.esc(file || '') + '" alt=""'; };
global.showScreen = function (name) { screens.push(name); };
global.showConfirm = function (opts) {
  confirmCalls++;
  lastConfirm = opts;
  return new Promise(function (resolve) { confirmResolve = resolve; });
};
global.PBARunBridge = {
  getRoutes: function () { return [{ zone: '1', en: 'Heat', zh: '熱學', color: '#f00', sids: [] }]; },
  getScientists: function () { return []; },
  getBank: function () { return {}; },
  getTopicMap: function () { return {}; },
  getTopicGroups: function () {
    return [{
      zone: { id: '1', en: 'Heat', zh: '熱學', color: '#c9a84c' },
      items: [
        { tid: '1A-1', sc: { id: '1A' }, zone: { id: '1' } },
        { tid: '1B-4', sc: { id: '1B' }, zone: { id: '1' } }
      ]
    }];
  },
  topicCardHTML: function (item) {
    return '<button class="sci-card" data-topic="' + item.tid + '"></button>';
  }
};
global.SupabaseAuth = {
  user: { id: 'u1' },
  client: {
    rpc: function (name) {
      rpcCalls.push(name);
      if (name === 'pba_pbr_join') {
        if (joinFailOnce) {
          joinFailOnce = false;
          return Promise.resolve({ data: null, error: { message: 'pbr:already_in_room' } });
        }
        return Promise.resolve({ data: currentData, error: null });
      }
      if (name === 'pba_pbr_leave') {
        leaveCalls++;
        return Promise.resolve({ data: { ok: true }, error: null });
      }
      if (name === 'pba_pbr_create_topic_room') {
        if (createAmbiguous) {
          createAmbiguous = false;
          return Promise.resolve({
            data: null,
            error: { code: '42725', message: 'function pba_pbr.accrue_cruise(numeric, timestamp with time zone) is not unique' }
          });
        }
        if (createFailLeft > 0) {
          createFailLeft--;
          return Promise.resolve({ data: null, error: { message: 'pbr:already_in_room', code: 'P0001' } });
        }
        return Promise.resolve({
          data: lobby([
            { user_id: 'u1', seat_no: 1, display_name: '甲', ready: false, self: true, host: true }
          ]),
          error: null
        });
      }
      if (name === 'pba_pbr_state') {
        if (stateNotInRoomOnce) {
          stateNotInRoomOnce = false;
          return Promise.resolve({ data: null, error: { message: 'pbr:not_in_room' } });
        }
        return Promise.resolve({ data: currentData, error: null });
      }
      return Promise.resolve({ data: { ok: true }, error: null });
    },
    channel: channel,
    removeChannel: function () {},
    auth: { getSession: function () { return Promise.resolve({ data: {} }); } },
    realtime: {}
  }
};

vm.runInThisContext(online, { filename: 'js/pbr-online.js' });

function flush() {
  return new Promise(function (resolve) { setTimeout(resolve, 0); });
}

(async function () {
  /* A1: entry stays on the hub and offers the leftover room. Return restores the lobby. */
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: true, self: true, host: true },
    { user_id: 'u2', seat_no: 2, display_name: '乙', ready: false, self: false, host: false },
    { bot: true, ready: true }
  ], [{ bot: true, bot_no: 1, scientist_id: '1D', display_name: 'Boltzmann' }]);
  document.getElementById('pbr-leftover').hidden = true;
  global.PBROnline.openMode();
  await flush();
  assert.ok(screens.indexOf('pbr') >= 0, screens.join(','));
  assert.strictEqual(document.getElementById('pbr-mode').hidden, false);
  assert.strictEqual(document.getElementById('pbr-lobby').hidden, true);
  assert.strictEqual(document.getElementById('pbr-join').hidden, true);
  assert.strictEqual(document.getElementById('pbr-leftover').hidden, false);
  assert.ok(document.getElementById('pbr-leftover-text').innerHTML.indexOf('2468') >= 0);
  assert.ok(document.getElementById('pbr-leftover-text').innerHTML.indexOf('pbr-code-digits') >= 0);
  assert.ok(document.getElementById('pbr-leftover-text').innerHTML.indexOf('候賽') >= 0);
  fire(document.getElementById('pbr-leftover-return'), 'click');
  await flush();
  await flush();
  assert.strictEqual(document.getElementById('pbr-lobby').hidden, false);
  assert.strictEqual(document.getElementById('pbr-mode').hidden, true);
  assert.strictEqual(document.getElementById('pbr-join').hidden, true);
  assert.strictEqual(document.getElementById('pbr-lobby-topics').hidden, true);
  assert.strictEqual(document.getElementById('pbr-room-code').textContent, '2468');

  /* A3: one ready human (bots ignored) keeps Start disabled and shows the count. */
  assert.strictEqual(document.getElementById('pbr-seat-count').textContent, '已就緒 1 / 真人 2');
  assert.strictEqual(document.getElementById('pbr-start').disabled, true);
  assert.ok(document.getElementById('pbr-lobby-note').textContent.indexOf('未按就緒者開賽時會被移出') >= 0);
  var starts = rpcCalls.filter(function (n) { return n === 'pba_pbr_start'; }).length;
  fire(document.getElementById('pbr-start'), 'click');
  await flush();
  assert.strictEqual(rpcCalls.filter(function (n) { return n === 'pba_pbr_start'; }).length, starts);

  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: true, self: true, host: true },
    { user_id: 'u2', seat_no: 2, display_name: '乙', ready: true, self: false, host: false }
  ], [{ bot: true, bot_no: 1, scientist_id: '1D', display_name: 'Boltzmann' }]);
  currentData.room.topics = ['1B-1', '2A-1'];
  global.PBARunBridge.getTopicMap = function () {
    return {
      '1B-1': { topic: { zh: '內能', en: 'Internal Energy' } },
      '2A-1': { topic: { en: 'Kinematics' } }
    };
  };
  await global.PBROnline.resume();
  await flush();
  assert.strictEqual(document.getElementById('pbr-seat-count').textContent, '已就緒 2 / 真人 2');
  assert.strictEqual(document.getElementById('pbr-start').disabled, false);
  assert.ok(document.getElementById('pbr-lobby-note').textContent.indexOf('可以開賽') >= 0);
  var topicsEl = document.getElementById('pbr-lobby-topics');
  assert.ok(topicsEl, 'pbr-lobby-topics');
  assert.strictEqual(topicsEl.hidden, false);
  assert.ok(topicsEl.innerHTML.indexOf('內能') >= 0, topicsEl.innerHTML);
  assert.ok(topicsEl.innerHTML.indexOf('Kinematics') >= 0, topicsEl.innerHTML);
  assert.ok(topicsEl.innerHTML.indexOf('Internal Energy') < 0, topicsEl.innerHTML);

  /* A2: Home/nav leaving asks first; cancel keeps the room, confirm leaves. */
  assert.strictEqual(global.PBROnline.inRoom(), true);
  assert.strictEqual(global.PBROnline.onLeaveScreen('home'), false);
  assert.strictEqual(confirmCalls, 1);
  assert.strictEqual(leaveCalls, 0);
  assert.ok(lastConfirm && lastConfirm.title.indexOf('離開房間') >= 0, lastConfirm && lastConfirm.title);
  confirmResolve(false);
  await flush();
  assert.strictEqual(leaveCalls, 0);
  assert.strictEqual(global.PBROnline.inRoom(), true);
  assert.strictEqual(document.getElementById('pbr-lobby').hidden, false);

  assert.strictEqual(global.PBROnline.onLeaveScreen('home'), false);
  assert.strictEqual(confirmCalls, 2);
  confirmResolve(true);
  await flush();
  await flush();
  assert.strictEqual(leaveCalls, 1);
  assert.strictEqual(global.PBROnline.inRoom(), false);
  assert.strictEqual(screens[screens.length - 1], 'home');
  assert.strictEqual(global.PBROnline.onLeaveScreen('home'), true);

  /* already_in_room on join: leave the leftover seat, then retry the join. */
  var joinsBefore = rpcCalls.filter(function (n) { return n === 'pba_pbr_join'; }).length;
  var leavesBefore = leaveCalls;
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: false, self: true, host: true }
  ]);
  currentData.room.code = '1234';
  joinFailOnce = true;
  document.getElementById('pbr-code').value = '1234';
  fire(document.getElementById('pbr-join-form'), 'submit');
  await flush();
  await flush();
  await flush();
  assert.strictEqual(rpcCalls.filter(function (n) { return n === 'pba_pbr_join'; }).length, joinsBefore + 2);
  assert.strictEqual(leaveCalls, leavesBefore + 1);
  assert.strictEqual(global.PBROnline.inRoom(), true);
  assert.strictEqual(document.getElementById('pbr-lobby').hidden, false);
  assert.ok(document.getElementById('pbr-flag-note').textContent.indexOf('已返回該房') < 0);
  assert.ok(document.getElementById('pbr-flag-note').textContent.indexOf('已離開先前的房間') < 0);

  /* A2: the explicit leave button still leaves without a confirm prompt. */
  var confirmsBefore = confirmCalls;
  fire(document.getElementById('pbr-lobby-leave'), 'click');
  await flush();
  await flush();
  assert.strictEqual(leaveCalls, 3);
  assert.strictEqual(confirmCalls, confirmsBefore);
  assert.strictEqual(document.getElementById('pbr-mode').hidden, false);

  /* Leftover banner: lobby leave stays on the entry page and does not confirm. */
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: false, self: true, host: true }
  ]);
  currentData.room.code = '1234';
  global.PBROnline.openMode();
  await flush();
  assert.strictEqual(document.getElementById('pbr-mode').hidden, false);
  assert.ok(document.getElementById('pbr-leftover-text').innerHTML.indexOf('1234') >= 0);
  confirmsBefore = confirmCalls;
  fire(document.getElementById('pbr-leftover-leave'), 'click');
  await flush();
  await flush();
  assert.strictEqual(confirmCalls, confirmsBefore);
  assert.strictEqual(leaveCalls, 4);
  assert.strictEqual(global.PBROnline.inRoom(), false);
  assert.strictEqual(document.getElementById('pbr-mode').hidden, false);
  assert.strictEqual(document.getElementById('pbr-lobby').hidden, true);

  /* Mid-race leftover leave keeps the drop-out confirm, then stays on the entry page. */
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: true, self: true, host: true }
  ]);
  currentData.room.status = 'racing';
  currentData.room.code = '5555';
  global.PBROnline.openMode();
  await flush();
  assert.ok(document.getElementById('pbr-leftover-text').innerHTML.indexOf('5555') >= 0);
  assert.ok(document.getElementById('pbr-leftover-text').innerHTML.indexOf('比賽中') >= 0);
  fire(document.getElementById('pbr-leftover-leave'), 'click');
  assert.strictEqual(confirmCalls, confirmsBefore + 1);
  assert.ok(lastConfirm.msg.indexOf('撤退') >= 0, lastConfirm.msg);
  assert.ok(lastConfirm.msg.indexOf('當下距離') >= 0, lastConfirm.msg);
  assert.strictEqual(leaveCalls, 4);
  confirmResolve(false);
  await flush();
  assert.strictEqual(global.PBROnline.inRoom(), true);
  fire(document.getElementById('pbr-leftover-leave'), 'click');
  assert.strictEqual(confirmCalls, confirmsBefore + 2);
  confirmResolve(true);
  await flush();
  await flush();
  assert.strictEqual(leaveCalls, 5);
  assert.strictEqual(global.PBROnline.inRoom(), false);
  assert.strictEqual(document.getElementById('pbr-mode').hidden, false);
  assert.strictEqual(document.getElementById('pbr-lobby').hidden, true);

  /* Mid-race leftover: joining another room asks first; cancel keeps the seat. */
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: true, self: true, host: true }
  ]);
  currentData.room.status = 'racing';
  currentData.room.code = '5555';
  global.PBROnline.openMode();
  await flush();
  leavesBefore = leaveCalls;
  confirmsBefore = confirmCalls;
  var joinsAtRace = rpcCalls.filter(function (n) { return n === 'pba_pbr_join'; }).length;
  joinFailOnce = true;
  document.getElementById('pbr-code').value = '1234';
  fire(document.getElementById('pbr-join-form'), 'submit');
  await flush();
  await flush();
  assert.strictEqual(confirmCalls, confirmsBefore + 1);
  assert.ok(lastConfirm && lastConfirm.msg.indexOf('放棄') >= 0, lastConfirm && lastConfirm.msg);
  assert.ok(lastConfirm.msg.indexOf('當下距離') >= 0, lastConfirm.msg);
  confirmResolve(false);
  await flush();
  await flush();
  assert.strictEqual(leaveCalls, leavesBefore);
  assert.strictEqual(global.PBROnline.inRoom(), true);
  assert.strictEqual(rpcCalls.filter(function (n) { return n === 'pba_pbr_join'; }).length, joinsAtRace + 1);

  /* Confirming the mid-race leave then retries the join. */
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: true, self: true, host: true }
  ]);
  currentData.room.status = 'racing';
  currentData.room.code = '5555';
  global.PBROnline.openMode();
  await flush();
  leavesBefore = leaveCalls;
  confirmsBefore = confirmCalls;
  joinsAtRace = rpcCalls.filter(function (n) { return n === 'pba_pbr_join'; }).length;
  joinFailOnce = true;
  document.getElementById('pbr-code').value = '1234';
  fire(document.getElementById('pbr-join-form'), 'submit');
  await flush();
  await flush();
  assert.strictEqual(confirmCalls, confirmsBefore + 1);
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: false, self: true, host: true }
  ]);
  currentData.room.code = '1234';
  confirmResolve(true);
  await flush();
  await flush();
  await flush();
  assert.strictEqual(leaveCalls, leavesBefore + 1);
  assert.strictEqual(rpcCalls.filter(function (n) { return n === 'pba_pbr_join'; }).length, joinsAtRace + 2);
  assert.strictEqual(global.PBROnline.inRoom(), true);
  assert.strictEqual(document.getElementById('pbr-lobby').hidden, false);

  /* already_in_room when state lies with not_in_room: still leave, then retry. */
  fire(document.getElementById('pbr-lobby-leave'), 'click');
  await flush();
  await flush();
  assert.strictEqual(global.PBROnline.inRoom(), false);
  leavesBefore = leaveCalls;
  var joinsBeforeState = rpcCalls.filter(function (n) { return n === 'pba_pbr_join'; }).length;
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: false, self: true, host: true }
  ]);
  currentData.room.code = '1234';
  joinFailOnce = true;
  stateNotInRoomOnce = true;
  document.getElementById('pbr-code').value = '1234';
  fire(document.getElementById('pbr-join-form'), 'submit');
  await flush();
  await flush();
  await flush();
  await flush();
  assert.strictEqual(leaveCalls, leavesBefore + 1);
  assert.strictEqual(rpcCalls.filter(function (n) { return n === 'pba_pbr_join'; }).length, joinsBeforeState + 2);
  assert.strictEqual(global.PBROnline.inRoom(), true);
  assert.strictEqual(document.getElementById('pbr-lobby').hidden, false);

  /* enterOnline with a leftover seat stays on the hub and shows the banner. */
  fire(document.getElementById('pbr-lobby-leave'), 'click');
  await flush();
  await flush();
  assert.strictEqual(global.PBROnline.inRoom(), false);
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: false, self: true, host: true }
  ]);
  currentData.room.code = '7777';
  global.PBROnline.openMode();
  await flush();
  fire(document.getElementById('pbr-pick-online'), 'click');
  await flush();
  await flush();
  assert.strictEqual(document.getElementById('pbr-leftover').hidden, false);
  assert.ok(document.getElementById('pbr-leftover-text').innerHTML.indexOf('7777') >= 0);
  assert.strictEqual(document.getElementById('pbr-mode').hidden, false);
  assert.ok(screens[screens.length - 1] !== 'pbr-sci');

  /* Topic-pick back peeks a leftover seat and shows the banner. */
  fire(document.getElementById('pbr-lobby-leave'), 'click');
  await flush();
  await flush();
  currentData = null;
  global.PBROnline.openMode();
  await flush();
  fire(document.getElementById('pbr-pick-online'), 'click');
  await flush();
  await flush();
  assert.strictEqual(screens[screens.length - 1], 'pbr-sci');
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: false, self: true, host: true }
  ]);
  currentData.room.code = '8888';
  fire(document.getElementById('pbr-sci-back'), 'click');
  await flush();
  await flush();
  assert.strictEqual(document.getElementById('pbr-mode').hidden, false);
  assert.strictEqual(document.getElementById('pbr-leftover').hidden, false);
  assert.ok(document.getElementById('pbr-leftover-text').innerHTML.indexOf('8888') >= 0);

  /* Mid-race drop-out sends leave immediately; home waits for the FX delay. */
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '甲', ready: true, self: true, host: true }
  ]);
  currentData.room.status = 'racing';
  global.PBROnline.openMode();
  await flush();
  fire(document.getElementById('pbr-leftover-return'), 'click');
  await flush();
  await flush();
  leavesBefore = leaveCalls;
  var screensAtDrop = screens.slice();
  fire(document.getElementById('pbr-dropout'), 'click');
  confirmResolve(true);
  await flush();
  await flush();
  assert.strictEqual(leaveCalls, leavesBefore + 1);
  assert.ok(screens[screens.length - 1] !== 'home' || screensAtDrop[screensAtDrop.length - 1] === 'home');
  await new Promise(function (resolve) { setTimeout(resolve, 650); });
  assert.strictEqual(leaveCalls, leavesBefore + 1);
  assert.strictEqual(screens[screens.length - 1], 'home');
  assert.strictEqual(global.PBROnline.inRoom(), false);

  /* v7.15.0: no_target drops 前方; lobby markup is in the page. */
  assert.ok(online.indexOf("no_target: '沒有可攻擊的對手。'") >= 0);
  assert.ok(online.indexOf('前方沒有可攻擊的對手') < 0);
  var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.indexOf('id="pbr-lobby-topics"') >= 0);
  assert.ok(html.indexOf('picker-toolbar') >= 0);
  assert.ok(html.indexOf('pbr-lobby-dock') >= 0);
  assert.ok(html.indexOf('id="pbr-sci-create"') >= 0);
  assert.ok(html.indexOf('開設房間 HOST') >= 0);
  assert.ok(html.indexOf('id="pbr-sci-room-actions"') >= 0);
  assert.ok(html.indexOf('開始比賽') >= 0);
  assert.ok(online.indexOf("on('pbr-sci-create', 'click', function () { createTopicRoom(false); })") >= 0);
  assert.ok(online.indexOf('retried = retried === true') >= 0);

  /* Finished race: result-screen LEAVE calls the leave RPC. HOME asks first. */
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '01 AI', ready: true, self: true, host: true }
  ]);
  currentData.room.status = 'results';
  currentData.room.code = '4642';
  global.PBROnline.openMode();
  await flush();
  fire(document.getElementById('pbr-leftover-return'), 'click');
  await flush();
  await flush();
  assert.strictEqual(document.getElementById('pbr-results').hidden, false);
  confirmsBefore = confirmCalls;
  leavesBefore = leaveCalls;
  assert.strictEqual(global.PBROnline.onLeaveScreen('home'), false);
  assert.strictEqual(confirmCalls, confirmsBefore + 1);
  assert.ok(lastConfirm.title.indexOf('離開房間') >= 0, lastConfirm.title);
  assert.strictEqual(leaveCalls, leavesBefore);
  confirmResolve(false);
  await flush();
  assert.strictEqual(global.PBROnline.inRoom(), true);
  fire(document.getElementById('pbr-results-leave'), 'click');
  await flush();
  await flush();
  assert.strictEqual(leaveCalls, leavesBefore + 1);
  assert.strictEqual(global.PBROnline.inRoom(), false);

  /* Topic HOST after a finished race must leave the old seat, then retry.
     The click event must not be treated as an already-retried attempt. */
  function pickTopic(tid) {
    var grid = document.getElementById('pbr-sci-grid');
    var card = create('button');
    card.className = 'sci-card';
    card.setAttribute('data-topic', tid);
    grid.appendChild(card);
    fire(grid, 'click', { target: card });
  }
  currentData = null;
  global.PBROnline.openMode();
  await flush();
  fire(document.getElementById('pbr-pick-online'), 'click');
  await flush();
  await flush();
  assert.strictEqual(screens[screens.length - 1], 'pbr-sci');
  pickTopic('1A-1');
  pickTopic('1B-4');
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '01 AI', ready: true, self: true, host: true }
  ]);
  currentData.room.status = 'results';
  currentData.room.code = '4642';
  createFailLeft = 1;
  leavesBefore = leaveCalls;
  confirmsBefore = confirmCalls;
  var createsBefore = rpcCalls.filter(function (n) { return n === 'pba_pbr_create_topic_room'; }).length;
  fire(document.getElementById('pbr-sci-create'), 'click');
  await flush();
  await flush();
  await flush();
  await flush();
  assert.strictEqual(confirmCalls, confirmsBefore, 'results seat leaves without the mid-race confirm');
  assert.strictEqual(leaveCalls, leavesBefore + 1);
  assert.strictEqual(rpcCalls.filter(function (n) { return n === 'pba_pbr_create_topic_room'; }).length, createsBefore + 2);
  assert.strictEqual(document.getElementById('pbr-lobby').hidden, false);
  assert.ok(document.getElementById('pbr-sci-note').textContent.indexOf('你仍在另一個房間') < 0);

  /* If leave does not clear the seat, the topic screen must show return / leave. */
  fire(document.getElementById('pbr-lobby-leave'), 'click');
  await flush();
  await flush();
  currentData = null;
  global.PBROnline.openMode();
  await flush();
  fire(document.getElementById('pbr-pick-online'), 'click');
  await flush();
  await flush();
  currentData = lobby([
    { user_id: 'u1', seat_no: 1, display_name: '01 AI', ready: true, self: true, host: true }
  ]);
  currentData.room.status = 'results';
  currentData.room.code = '4642';
  createFailLeft = 8;
  document.getElementById('pbr-sci-room-actions').hidden = true;
  fire(document.getElementById('pbr-sci-create'), 'click');
  await flush();
  await flush();
  await flush();
  await flush();
  assert.ok(document.getElementById('pbr-sci-note').textContent.indexOf('你仍在另一個房間') >= 0);
  assert.strictEqual(document.getElementById('pbr-sci-room-actions').hidden, false);
  assert.ok(html.indexOf('>返回房間</button>') >= 0);
  assert.ok(html.indexOf('>離開房間</button>') >= 0);
  leavesBefore = leaveCalls;
  confirmsBefore = confirmCalls;
  fire(document.getElementById('pbr-sci-leave'), 'click');
  await flush();
  await flush();
  assert.strictEqual(confirmCalls, confirmsBefore, 'finished-race leave is not the 30s retreat confirm');
  assert.strictEqual(leaveCalls, leavesBefore + 1);
  assert.strictEqual(global.PBROnline.inRoom(), false);

  /* 42725 has no pbr: prefix; player sees neutral game copy, never overload jargon. */
  currentData = null;
  global.PBROnline.openMode();
  await flush();
  fire(document.getElementById('pbr-pick-online'), 'click');
  await flush();
  await flush();
  createFailLeft = 0;
  createAmbiguous = true;
  leavesBefore = leaveCalls;
  fire(document.getElementById('pbr-sci-create'), 'click');
  await flush();
  await flush();
  assert.strictEqual(leaveCalls, leavesBefore);
  assert.ok(document.getElementById('pbr-sci-note').textContent.indexOf('今次未能完成') >= 0);
  assert.ok(document.getElementById('pbr-sci-note').textContent.indexOf('伺服器函數重疊') < 0);
  assert.ok(document.getElementById('pbr-sci-note').textContent.indexOf('聯機暫時失敗') < 0);

  console.log('pbr recover/leave/ready tests passed');
  process.exit(0);
})().catch(function (err) {
  console.error(err);
  process.exit(1);
});
