'use strict';
/* v7.18.0 Phase 1: post-race archive SQL + teacher Records UI shape checks. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const sql = read('sql/pbr_race_archive.sql');
function assertNumericCache(src, rel, label) {
  var re = new RegExp(String(rel).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\?v=(\\d+)');
  var m = String(src).match(re);
  assert.ok(m, (label || rel) + ' has numeric ?v=');
  return m[1];
}
assert.ok(/Applied on production 2026-11-26/i.test(sql), 'marks SQL applied 2026-11-26');
assert.ok(sql.indexOf('create table if not exists pba_pbr.archive_races') >= 0, 'archive_races table');
assert.ok(sql.indexOf('create table if not exists pba_pbr.archive_roster') >= 0, 'archive_roster table');
assert.ok(sql.indexOf('create table if not exists pba_pbr.archive_submissions') >= 0, 'archive_submissions table');
assert.ok(sql.indexOf('create table if not exists pba_pbr.archive_snapshot_items') >= 0, 'archive_snapshot_items table');
assert.ok(sql.indexOf('create table if not exists pba_pbr.race_nicknames') >= 0, 'race_nicknames cache');
assert.ok(sql.indexOf('pba_pbr.archive_finished_race') >= 0, 'archive helper');
assert.ok(sql.indexOf('perform pba_pbr.archive_finished_race') >= 0, 'finalize hooks archive');
assert.ok(sql.indexOf('remember_runner_name') >= 0, 'nickname remember helper');
assert.ok(sql.indexOf('on conflict (source_race_id)') >= 0, 'idempotent upsert on source_race_id');

/* Archive summary must not FK-cascade-delete with live rooms/races. */
assert.ok(!/archive_races[\s\S]{0,800}references pba_pbr\.(rooms|races)/i.test(sql), 'archive_races has no FK to rooms/races');
assert.ok(!/race_nicknames[\s\S]{0,400}references pba_pbr\.(rooms|races)/i.test(sql), 'race_nicknames has no FK to rooms/races');
assert.ok(!/create table if not exists pba_pbr\.archive_races[\s\S]*?on delete cascade/i.test(
  sql.slice(sql.indexOf('create table if not exists pba_pbr.archive_races'),
            sql.indexOf('create table if not exists pba_pbr.archive_roster'))
), 'archive_races itself has no on delete cascade from live tables');

assert.ok(sql.indexOf('pba_is_teacher()') >= 0, 'teacher gate');
assert.ok(sql.indexOf('public.pba_pbr_teacher_races') >= 0, 'teacher races RPC');
assert.ok(sql.indexOf('public.pba_pbr_teacher_race_roster') >= 0, 'teacher roster RPC');
assert.ok(sql.indexOf('grant execute on function public.pba_pbr_teacher_races() to authenticated') >= 0, 'grant authenticated races');
assert.ok(sql.indexOf('grant execute on function public.pba_pbr_teacher_race_roster(uuid) to authenticated') >= 0, 'grant authenticated roster');
assert.ok(sql.indexOf('grant execute on function pba_pbr.teacher_races() to authenticated') >= 0, 'grant authenticated inner teacher_races');
assert.ok(sql.indexOf('grant execute on function pba_pbr.teacher_race_roster(uuid) to authenticated') >= 0, 'grant authenticated inner teacher_race_roster');
assert.ok(sql.indexOf('revoke all on function public.pba_pbr_teacher_races() from public, anon') >= 0, 'revoke anon races');
assert.ok(sql.indexOf('revoke all on function public.pba_pbr_teacher_race_roster(uuid) from public, anon') >= 0, 'revoke anon roster');

/* Teacher payload comments / select lists: nicknames only. */
assert.ok(sql.indexOf('intentionally no email / user_id') >= 0, 'comments ban email/user_id in teacher payload');
const teacherRacesFn = sql.slice(sql.indexOf('create or replace function pba_pbr.teacher_races'), sql.indexOf('create or replace function pba_pbr.teacher_race_roster'));
const teacherRosterFn = sql.slice(sql.indexOf('create or replace function pba_pbr.teacher_race_roster'), sql.indexOf('revoke all on function pba_pbr.teacher_races'));
assert.ok(!/\bemail\b/.test(teacherRacesFn.replace(/--[^\n]*/g, '')), 'teacher_races SQL omits email column');
assert.ok(!/\bemail\b/.test(teacherRosterFn.replace(/--[^\n]*/g, '')), 'teacher_roster SQL omits email column');
assert.ok(!/\buser_id\b/.test(teacherRacesFn.replace(/--[^\n]*/g, '')), 'teacher_races SQL omits user_id');
assert.ok(!/\bsource_user_id\b/.test(teacherRosterFn.replace(/--[^\n]*/g, '')), 'roster RPC omits source_user_id');
assert.ok(/r\.nickname/.test(teacherRosterFn), 'roster returns nickname');

const html = read('index.html');
assert.ok(html.indexOf('鋼鐵球競速 · 場次') >= 0, 'admin heading present');
assert.ok(html.indexOf('admin-pbr-races-tbody') >= 0, 'races tbody');
assert.ok(html.indexOf('admin-pbr-roster-tbody') >= 0, 'roster tbody');
assert.ok(html.indexOf('pbr-results-archive-note') >= 0, 'in-room archive note markup');
assertNumericCache(html, 'css/style.css', 'style cache');
assertNumericCache(html, 'js/app.js', 'app cache');
assertNumericCache(html, 'js/supabase.js', 'supabase cache');
assertNumericCache(html, 'js/pbr-online.js', 'online cache');

const app = read('js/app.js');
assert.ok(app.indexOf('adminPbrRaces') >= 0, 'app loads teacher races');
assert.ok(app.indexOf('adminPbrRaceRoster') >= 0, 'app loads roster');
assert.ok(app.indexOf('鋼鐵球競速 · 場次') >= 0 || html.indexOf('鋼鐵球競速 · 場次') >= 0, 'heading wired');
assert.ok(app.indexOf('_adminPbrOutcome') >= 0, 'outcome labels helper');
assert.ok(app.indexOf('斷線放棄') >= 0 && app.indexOf('主動退出') >= 0, 'outcome Chinese labels');

const sb = read('js/supabase.js');
assert.ok(sb.indexOf("rpc('pba_pbr_teacher_races')") >= 0, 'supabase races rpc');
assert.ok(sb.indexOf("rpc('pba_pbr_teacher_race_roster'") >= 0, 'supabase roster rpc');

const online = read('js/pbr-online.js');
assert.ok(online.indexOf('pbr-results-archive-note') >= 0, 'online paints archive note');
assert.ok(online.indexOf('教師可於「紀錄 → 教師後台」稍後重溫本場') >= 0, 'one-line teacher review note');

const agents = read('AGENTS.md');
assert.ok(agents.indexOf('v7.18.0') >= 0, 'AGENTS mentions v7.18.0');
assert.ok(agents.indexOf('pbr_race_archive.sql') >= 0, 'AGENTS mentions archive SQL');

const deploy = read('docs/DEPLOY.md');
assert.ok(deploy.indexOf('pbr_race_archive.sql') >= 0, 'DEPLOY step for archive SQL');
assert.ok(/已於 2026-11-26 在正式庫執行/.test(deploy.slice(deploy.indexOf('pbr_race_archive.sql') - 80)), 'DEPLOY marks applied 2026-11-26');

console.log('race_archive.test.js: ok');
