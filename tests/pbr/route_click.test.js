'use strict';
/* Clicks on the portrait, shade, and title of an online route card must
   reach the create-room handler. Uses a tiny DOM so the real pbr-online.js
   can run under node. */
var assert = require('assert');
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var root = path.join(__dirname, '../..');
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var online = fs.readFileSync(path.join(root, 'js/pbr-online.js'), 'utf8');
var solo = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');

var routesBlock = html.slice(html.indexOf('id="pbr-routes"'), html.indexOf('id="pbr-lobby"'));
var modeBlock = html.slice(html.indexOf('id="pbr-mode"'), html.indexOf('id="pbr-join"'));
assert.ok(routesBlock.indexOf('id="pbr-routes-note"') >= 0, 'routes page needs its own note');
assert.ok(modeBlock.indexOf('id="pbr-flag-note"') >= 0);
assert.ok(modeBlock.indexOf('pbr-routes-note') < 0);
assert.ok(online.indexOf("closest('.route-card')") >= 0);
assert.ok(online.indexOf('role="button"') >= 0);
assert.ok(online.indexOf('<button class="route-card"') < 0);
assert.ok(online.indexOf("note('pbr-routes-note', msg)") >= 0);
assert.ok(online.indexOf("note('pbr-routes-note', ERR.backend)") >= 0);
assert.ok(solo.indexOf("bindRoute('#screen-routes .route-card')") >= 0);
assert.ok(solo.indexOf("bindRoute('#modal-route .route-card')") >= 0);
assert.ok(solo.indexOf('#pbr-route-grid') < 0);
assert.ok(solo.indexOf('<div class="route-card" role="button"') >= 0);

var VOID = { img: 1, br: 1, input: 1, meta: 1, link: 1 };
var byId = {};

function matches(el, sel) {
  if (!el || el.nodeType !== 1) return false;
  var tag = null;
  var cls = [];
  var id = null;
  var re = /([.#]?)([^\s.#]+)/g;
  var m;
  while ((m = re.exec(sel))) {
    if (m[1] === '.') cls.push(m[2]);
    else if (m[1] === '#') id = m[2];
    else tag = m[2].toUpperCase();
  }
  if (tag && el.tagName !== tag) return false;
  if (id && el.id !== id) return false;
  for (var i = 0; i < cls.length; i++) if (!el.classList.contains(cls[i])) return false;
  return true;
}

function queryAll(rootEl, sel) {
  var out = [];
  function rec(el) {
    var kids = el.children || [];
    for (var i = 0; i < kids.length; i++) {
      if (kids[i].nodeType !== 1) continue;
      if (matches(kids[i], sel)) out.push(kids[i]);
      rec(kids[i]);
    }
  }
  rec(rootEl);
  return out;
}

function dispatch(start, type, extra) {
  var ev = {
    type: type,
    target: start,
    bubbles: true,
    cancelable: true,
    key: extra ? extra.key : '',
    defaultPrevented: false,
    preventDefault: function () { ev.defaultPrevented = true; }
  };
  var cur = start;
  while (cur) {
    ev.currentTarget = cur;
    var list = (cur._lsn && cur._lsn[type] ? cur._lsn[type].slice() : []);
    for (var i = 0; i < list.length; i++) list[i].call(cur, ev);
    cur = cur.parentElement || null;
  }
  return ev;
}

function create(tag) {
  var el = {
    nodeType: 1,
    tagName: String(tag || 'div').toUpperCase(),
    id: '',
    className: '',
    children: [],
    parentElement: null,
    hidden: false,
    checked: false,
    value: '',
    _text: '',
    _html: '',
    _lsn: {},
    style: {},
    classList: null
  };
  el.classList = {
    contains: function (name) { return el.className.split(/\s+/).indexOf(name) >= 0; },
    add: function (name) { if (!el.classList.contains(name)) el.className = (el.className + ' ' + name).trim(); },
    toggle: function (name, on) {
      var has = el.classList.contains(name);
      if (on === true || (on == null && !has)) el.classList.add(name);
      else el.className = el.className.split(/\s+/).filter(function (c) { return c && c !== name; }).join(' ');
    }
  };
  el.setAttribute = function (name, value) {
    el._attr = el._attr || {};
    el._attr[name] = String(value);
    if (name === 'id') {
      if (el.id && byId[el.id] === el) delete byId[el.id];
      el.id = String(value);
      byId[el.id] = el;
    }
    if (name === 'class') el.className = String(value);
  };
  el.getAttribute = function (name) {
    if (name === 'id') return el.id;
    if (name === 'class') return el.className;
    return (el._attr && el._attr[name]) || null;
  };
  el.addEventListener = function (type, fn) {
    (el._lsn[type] = el._lsn[type] || []).push(fn);
  };
  el.removeEventListener = function () {};
  el.appendChild = function (child) {
    child.parentElement = el;
    el.children.push(child);
    if (child.id) byId[child.id] = child;
    return child;
  };
  el.contains = function (node) {
    var cur = node;
    while (cur) {
      if (cur === el) return true;
      cur = cur.parentElement || null;
    }
    return false;
  };
  el.closest = function (sel) {
    var cur = el;
    while (cur) {
      if (matches(cur, sel)) return cur;
      cur = cur.parentElement || null;
    }
    return null;
  };
  el.querySelector = function (sel) { return queryAll(el, sel)[0] || null; };
  el.querySelectorAll = function (sel) { return queryAll(el, sel); };
  el.focus = function () {};
  el.click = function () { dispatch(el, 'click'); };
  Object.defineProperty(el, 'textContent', {
    get: function () { return el._text; },
    set: function (v) { el._text = v == null ? '' : String(v); el.children = []; el._html = ''; }
  });
  Object.defineProperty(el, 'innerHTML', {
    get: function () { return el._html; },
    set: function (htmlStr) {
      el.children.forEach(function (child) { child.parentElement = null; });
      el.children = [];
      el._text = '';
      el._html = String(htmlStr || '');
      parseHTML(el._html, el);
    }
  });
  return el;
}

function parseAttrs(raw, el) {
  var re = /([^\s=\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|(\S+)))?/g;
  var m;
  while ((m = re.exec(raw))) {
    el.setAttribute(m[1], m[2] != null ? m[2] : (m[3] != null ? m[3] : (m[4] != null ? m[4] : '')));
  }
}

function parseHTML(htmlStr, parent) {
  var re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)([^>]*)>|([^<]+)/g;
  var stack = [parent];
  var m;
  while ((m = re.exec(htmlStr))) {
    if (m[0].charAt(0) !== '<') continue;
    var closing = m[1] === '/';
    var tag = m[2].toLowerCase();
    if (closing) {
      while (stack.length > 1 && stack[stack.length - 1].tagName !== tag.toUpperCase()) stack.pop();
      if (stack.length > 1) stack.pop();
      continue;
    }
    var node = create(tag);
    parseAttrs(m[3] || '', node);
    stack[stack.length - 1].appendChild(node);
    var self = VOID[tag] || /\/\s*$/.test(m[3] || '');
    if (!self) stack.push(node);
  }
}

function make(id, tag) {
  var el = create(tag || 'div');
  el.id = id;
  byId[id] = el;
  document.body.appendChild(el);
  return el;
}

var calls = [];
var failRpc = false;
var document = {
  readyState: 'complete',
  body: null,
  addEventListener: function () {},
  getElementById: function (id) { return byId[id] || null; },
  createElement: function (tag) { return create(tag); },
  querySelector: function (sel) { return queryAll(document.body, sel)[0] || null; },
  querySelectorAll: function (sel) { return queryAll(document.body, sel); }
};
document.body = create('body');
document.body.tagName = 'BODY';

['pbr-pick-solo', 'pbr-pick-online', 'pbr-mode-back', 'pbr-join-back', 'pbr-go-create',
  'pbr-routes-back', 'pbr-ready', 'pbr-start', 'pbr-lobby-leave', 'pbr-dropout',
  'pbr-results-leave', 'pbr-rematch', 'pbr-dismiss', 'pbr-golden'].forEach(function (id) {
  make(id, 'button');
});
make('pbr-join-form', 'form');
make('pbr-code', 'input');
make('pbr-bot-fill', 'input');
make('pbr-flag-note', 'p');
make('pbr-lobby-note', 'p');
make('pbr-routes-note', 'p');
make('pbr-route-grid', 'div');
make('pbr-lobby-route', 'span');
make('pbr-room-code', 'p');
make('pbr-seat-count', 'p');
make('pbr-seats', 'div');
make('pbr-computers', 'div');
make('pbr-fill-label', 'label');
make('pbr-mode', 'div');
make('pbr-join', 'div');
make('pbr-routes', 'div');
make('pbr-lobby', 'div');
make('pbr-results', 'div');
make('pbr-verdict', 'div');

var routes = [
  { zone: '1', en: 'Heat', zh: '熱學', color: '#e74c3c', bg: 'img/scientists/1D_boltzmann.webp', sids: ['1D'] },
  { zone: '2', en: 'Motion', zh: '力學', color: '#4a90d9', bg: 'img/scientists/2D_newton_gravity.webp', sids: ['2D'] }
];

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
global.document = document;
global.PBA_THEME = { supabase: { ballRunOnline: true } };
global.PBRLogic = require('../../js/pbr-logic.js');
global.esc = function (s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
};
global.cardImgAttrs = function (file) { return 'src="' + global.esc(file || '') + '" alt=""'; };
global.showScreen = function () {};
global.PBARunBridge = {
  getRoutes: function () { return routes; },
  getScientists: function () {
    return [
      { id: '1D', questions: [{ q: 'Heat?', options: ['a', 'b', 'c', 'd'], answer: 1, qid: 'q1' }] },
      { id: '2D', questions: [{ q: 'Force?', options: ['a', 'b', 'c', 'd'], answer: 0, qid: 'q2' }] }
    ];
  },
  getBank: function () { return {}; }
};
global.SupabaseAuth = {
  user: { id: 'teacher-1' },
  client: {
    rpc: function (name, args) {
      calls.push({ name: name, args: args || {} });
      if (failRpc && name === 'pba_pbr_create_room') {
        return Promise.resolve({ data: null, error: { message: 'pbr:bad_route' } });
      }
      return Promise.resolve({
        data: {
          seq: calls.length,
          server_now: '2026-11-16T00:00:00.000Z',
          room: {
            id: 'room-1',
            status: 'lobby',
            code: '2468',
            route_id: (args && args.p_route) || '1',
            you_host: true,
            seat_count: 1,
            human_count: 1,
            bot_fill: true
          },
          seats: []
        },
        error: null
      });
    },
    channel: channel,
    removeChannel: function () {},
    auth: { getSession: function () { return Promise.resolve({ data: {} }); } },
    realtime: {}
  }
};

vm.runInThisContext(online, { filename: 'js/pbr-online.js' });

function creates() {
  return calls.filter(function (c) { return c.name === 'pba_pbr_create_room'; });
}

document.getElementById('pbr-go-create').click();
var grid = document.getElementById('pbr-route-grid');
var cards = grid.querySelectorAll('.route-card');
assert.strictEqual(cards.length, 2);
assert.strictEqual(cards[0].tagName, 'DIV');
assert.strictEqual(cards[0].getAttribute('role'), 'button');
assert.ok(grid.innerHTML.indexOf('<button') < 0, grid.innerHTML.slice(0, 180));
assert.ok(cards[0].querySelector('img'));
assert.ok(cards[0].querySelector('.zn-shade'));
assert.ok(cards[0].querySelector('.zn-body'));
assert.ok(cards[0].querySelector('.zn-name'));

function createdZones() {
  return creates().map(function (c) { return c.args.p_route; });
}
function flush() {
  return new Promise(function (resolve) { setTimeout(resolve, 0); });
}

(async function () {
  cards[0].querySelector('img').click();
  await flush();
  cards[0].querySelector('.zn-shade').click();
  await flush();
  cards[1].querySelector('.zn-body').click();
  await flush();
  cards[1].querySelector('.zn-name').click();
  await flush();
  var title = cards[0].querySelector('.zn-name');
  dispatch({ nodeType: 3, parentElement: title }, 'click');
  await flush();
  assert.deepStrictEqual(createdZones(), ['1', '1', '2', '2', '1']);

  document.getElementById('pbr-go-create').click();
  var again = grid.querySelectorAll('.route-card');
  assert.strictEqual(again.length, 2);
  again[1].querySelector('.zn-shade').click();
  await flush();
  assert.deepStrictEqual(createdZones(), ['1', '1', '2', '2', '1', '2']);

  dispatch(grid, 'click');
  assert.strictEqual(creates().length, 6);

  var keyed = grid.querySelectorAll('.route-card')[0];
  dispatch(keyed, 'keydown', { key: 'Enter' });
  await flush();
  assert.strictEqual(creates().length, 7);
  assert.strictEqual(creates()[6].args.p_route, '1');
  var ignored = dispatch(keyed, 'keydown', { key: 'Escape' });
  assert.strictEqual(ignored.defaultPrevented, false);
  assert.strictEqual(creates().length, 7);

  document.getElementById('pbr-go-create').click();
  var live = grid.querySelectorAll('.route-card');
  var before = creates().length;
  global.SupabaseAuth.user = null;
  live[0].querySelector('img').click();
  assert.strictEqual(creates().length, before);
  assert.strictEqual(document.getElementById('pbr-routes-note').textContent, '聯機後端未安裝。可以繼續單人模式。');
  assert.strictEqual(document.getElementById('pbr-routes').hidden, false);

  global.SupabaseAuth.user = { id: 'teacher-1' };
  failRpc = true;
  live[1].querySelector('.zn-body').click();
  await flush();
  assert.strictEqual(creates().length, before + 1);
  assert.strictEqual(creates()[creates().length - 1].args.p_route, '2');
  assert.strictEqual(document.getElementById('pbr-routes-note').textContent, '這條路線不能用來開房。');
  assert.strictEqual(document.getElementById('pbr-flag-note').textContent, '這條路線不能用來開房。');
  console.log('pbr route click tests passed');
  process.exit(0);
})().catch(function (err) {
  console.error(err);
  process.exit(1);
});
