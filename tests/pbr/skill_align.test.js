'use strict';
/* v7.19.0: solo/online skill alignment — button order, score, motion, stand bots, pickup, archive hooks. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const L = require('../../js/pbr-logic.js');

const html = read('index.html');
const sql = read('sql/pbr_skill_align.sql');
const online = read('js/pbr-online.js');
const logic = read('js/pbr-logic.js');
const pbr3d = read('js/pbr-3d.js');
function assertNumericCache(src, rel, label) {
  var re = new RegExp(String(rel).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\?v=(\\d+)');
  var m = String(src).match(re);
  assert.ok(m, (label || rel) + ' has numeric ?v=');
  return m[1];
}

/* --- HTML: online skill stack order matches solo (黃金迴旋 first / left / top) --- */
const stack = html.slice(html.indexOf('id="pbr-console"'), html.indexOf('id="pbr-countdown"'));
const skillStack = stack.slice(stack.indexOf('race-skill-stack'), stack.indexOf('</div>', stack.indexOf('id="pbr-stand"')));
const goldenAt = skillStack.indexOf('id="pbr-golden"');
const standAt = skillStack.indexOf('id="pbr-stand"');
assert.ok(goldenAt >= 0 && standAt >= 0, 'both skill buttons present');
assert.ok(goldenAt < standAt, '#pbr-golden appears before #pbr-stand');
assert.ok(skillStack.indexOf('黃金迴旋') >= 0, '黃金迴旋 label');
assert.ok(skillStack.indexOf('替身攻擊') >= 0, '替身攻擊 label');

/* --- scoreCorrect / SQL score_answer --- */
assert.strictEqual(L.scoreCorrect(1, 6.01, false), 1.0);
assert.strictEqual(L.scoreCorrect(1, 4, false), 1.5);
assert.strictEqual(L.scoreCorrect(1, 6, true), 5.0);
assert.strictEqual(L.scoreCorrect(6, 4, true), 7.0);

const scoreFn = sql.slice(
  sql.indexOf('create or replace function pba_pbr.score_answer'),
  sql.indexOf('$$;', sql.indexOf('create or replace function pba_pbr.score_answer')) + 3
);
assert.ok(scoreFn.indexOf("numeric '1.0'") >= 0, 'SQL base 1.0');
assert.ok(scoreFn.indexOf("numeric '4.0'") >= 0, 'SQL golden +4');
assert.ok(!/numeric '6\.5'/.test(scoreFn), 'SQL has no +6.5');
assert.ok(!/numeric '2\.5'/.test(scoreFn), 'SQL has no baked 2.5 base');
assert.ok(logic.indexOf('Live bursts are separate') >= 0 || logic.indexOf('Instant awards only') >= 0, 'logic comments');

/* --- official / display KM with golden burst --- */
const base = L.accrueCruise(0, 0, 0, null, 3600, {});
const withGolden = L.accrueCruise(0, 0, 0, null, 3600, {
  burstUntilMs: 3600, burstMult: 3, pickupUntilMs: null, slowUntilMs: null
});
assert.ok(Math.abs((withGolden - base) - 0.56 * 2 * 3.6) < 0.001, 'golden window adds ~4.032');

/* --- slow ×0.55 then resume, no rewind --- */
const during = L.cruiseRateAt(1000, { slowUntilMs: 2500 });
assert.ok(Math.abs(during - 0.56 * 0.55) < 1e-9, 'slow rate');
const after = L.cruiseRateAt(3000, { slowUntilMs: 2500 });
assert.strictEqual(after, 0.56, 'rate returns after slow');
const integrated = L.accrueCruise(0, 0, 0, null, 5000, { slowUntilMs: 2500 });
assert.ok(integrated > L.accrueCruise(0, 0, 0, null, 2500, { slowUntilMs: 2500 }), 'no rewind');

/* --- SQL stand targets bots; range uses official KM; human writes guarded --- */
const guarded = sql.slice(
  sql.indexOf('create or replace function pba_pbr.submit_answer_guarded'),
  sql.indexOf('create or replace function pba_pbr.claim_pickup')
);
assert.ok(guarded.indexOf('from pba_pbr.bots') >= 0, 'stand targets bots');
assert.ok(guarded.indexOf('human_official_km') >= 0, 'stand range uses official KM');
assert.ok(guarded.indexOf('bot_official_km') >= 0, 'bot official KM in stand');
assert.ok(guarded.indexOf('where race_id = v_race_id and user_id = v_target_uid') >= 0, 'guarded human write');
assert.ok(guarded.indexOf('where id = v_target.id') < 0, 'no runners.id write');
assert.ok(guarded.indexOf('b.race_id = v_race_id and b.bot_no = v_bot_no') >= 0, 'bot update by race_id+bot_no');
assert.ok(guarded.indexOf('target_bot_no') >= 0, 'broadcast includes bot key');

/* --- Pickup RPC / table --- */
assert.ok(sql.indexOf('create table if not exists pba_pbr.pickup_claims') >= 0, 'pickup_claims table');
assert.ok(sql.indexOf('primary key (race_id, user_id, boost_index)') >= 0, 'unique per race/user/index');
assert.ok(sql.indexOf('pickup_until is not null and v_run.pickup_until > v_now') >= 0, 'one active window');
assert.ok(sql.indexOf('enforce_rate(\'pickup\'') >= 0, 'rate-limit');
assert.ok(sql.indexOf('pickup_far') >= 0 || sql.indexOf('Proximity') >= 0, 'proximity guard');
assert.ok(sql.indexOf('public.pba_pbr_claim_pickup') >= 0, 'public claim RPC');
assert.ok(sql.indexOf('grant execute on function public.pba_pbr_claim_pickup(integer, numeric) to authenticated') >= 0, 'grant authenticated');
assert.ok(sql.indexOf('revoke all on function public.pba_pbr_claim_pickup(integer, numeric) from public, anon') >= 0, 'revoke anon');
assert.ok(online.indexOf("rpc('pba_pbr_claim_pickup'") >= 0, 'client calls claim RPC');
assert.ok(online.indexOf('PBR3D.consumeBoost') >= 0, 'online consumes boost');
assert.ok(pbr3d.indexOf('boostPendingIndex') >= 0, '3D returns boost index');
assert.ok(/function consumeBoost\(\)[\s\S]*?return null/.test(pbr3d), 'consumeBoost returns null when empty');

/* --- Archive hooks preserved in NEW file's finalize/tick/leave --- */
function bodyOf(name) {
  const start = sql.indexOf('create or replace function pba_pbr.' + name);
  assert.ok(start >= 0, name + ' present in skill_align');
  const end = sql.indexOf('\n$$;', start);
  return sql.slice(start, end + 4);
}
const finalize = bodyOf('finalize_open_race');
const tick = bodyOf('tick');
const leave = bodyOf('leave_room');
assert.ok(finalize.indexOf('archive_finished_race') >= 0, 'finalize archives');
assert.ok(finalize.indexOf('capture_seat_names') >= 0, 'finalize capture_seat_names');
assert.ok(tick.indexOf('remember_runner_name') >= 0, 'tick remembers names');
assert.ok(tick.indexOf('archive_finished_race') >= 0, 'tick archives');
assert.ok(leave.indexOf('remember_runner_name') >= 0, 'leave remembers names');
assert.ok(tick.indexOf('finish_cross_at') >= 0, 'tick uses variable-rate finish');
assert.ok(tick.indexOf("(numeric '130' - r.scored_km) / numeric '0.56'") < 0, 'no constant-0.56 finish formula');

/* Cap 20 / fill-to-6 not reverted in replaced state_json */
const stateJson = bodyOf('state_json');
assert.ok(stateJson.indexOf('coalesce(v_room.cap, 20)') >= 0, 'cap 20 kept');
assert.ok(stateJson.indexOf('6 - v_humans') >= 0, 'fill-to-6 kept');
assert.ok(stateJson.indexOf('burst_until') >= 0, 'state exposes burst_until');
assert.ok(stateJson.indexOf('pickup_until') >= 0, 'state exposes pickup_until');
assert.ok(stateJson.indexOf("'bot_no', b.bot_no") >= 0, 'bots expose bot_no');

/* Header / deploy markers */
assert.ok(/Applied on production 2026-11-26/i.test(sql), 'marks SQL applied 2026-11-26');
assert.ok(sql.indexOf('DEPLOY step 21') >= 0, 'DEPLOY step 21');
assert.ok(sql.indexOf('Do NOT re-run steps 1–20') >= 0 || sql.indexOf('Do NOT re-run steps 1-20') >= 0
  || sql.indexOf('do not re-run') >= 0, 'warn against re-running old SQL');

/* --- arm_stand matches submit targeting (official KM, humans + bots) --- */
const arm = (() => {
  const start = sql.indexOf('create or replace function pba_pbr.arm_stand');
  assert.ok(start >= 0, 'arm_stand is replaced in skill_align');
  const end = sql.indexOf('\n$$;', start);
  return sql.slice(start, end + 4);
})();
assert.ok(arm.indexOf('human_official_km') >= 0, 'arm_stand uses official KM');
assert.ok(arm.indexOf('from pba_pbr.bots') >= 0, 'arm_stand can arm versus bots');
assert.ok(arm.indexOf('scored_km - v_mykm') < 0, 'arm_stand does not use scored_km range');
assert.ok(arm.indexOf('<= 25') >= 0, 'arm_stand 25 KM official range');

/* Pickup official proximity cannot be bypassed by client p_track_s */
const claim = sql.slice(
  sql.indexOf('create or replace function pba_pbr.claim_pickup'),
  sql.indexOf('create or replace function public.pba_pbr_claim_pickup')
);
assert.ok(claim.indexOf("boom('pickup_far')") >= 0, 'pickup_far exists');
assert.ok(!/abs\(v_track - v_pad_s\) > v_slack\s+and \(p_track_s is null/.test(claim),
  'client p_track_s must not bypass official proximity');

/* Client golden VFX from official burst window */
assert.ok(online.indexOf('burst_mult >= 3') >= 0 || online.indexOf('burstMult >= 3') >= 0, 'golden VFX from burst_mult');
assert.ok(online.indexOf('scored > prev + 3.5') < 0, 'no scored-jump golden heuristic');

/* Cache tags */
assertNumericCache(html, 'js/pbr-logic.js', 'logic cache');
assertNumericCache(html, 'js/pbr-online.js', 'online cache');
assertNumericCache(html, 'js/pbr-3d.js', '3d cache');

/* Docs mention step 21 / v7.19.0 */
const deploy = read('docs/DEPLOY.md');
const agents = read('AGENTS.md');
assert.ok(deploy.indexOf('pbr_skill_align.sql') >= 0, 'DEPLOY lists skill_align');
const step21 = deploy.slice(deploy.indexOf('21. v7.19.0'), deploy.indexOf('本機驗證'));
assert.ok(/已於 2026-11-26 在正式庫執行/.test(step21), 'DEPLOY marks step 21 applied 2026-11-26');
assert.ok(agents.indexOf('v7.19.0') >= 0, 'AGENTS mentions v7.19.0');

console.log('pbr skill_align tests passed');
