import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const setup = readFileSync(new URL('../../sql/pbr_setup.sql', import.meta.url), 'utf8');
const preflight = readFileSync(new URL('../../sql/pbr_preflight.sql', import.meta.url), 'utf8');
const rollback = readFileSync(new URL('../../sql/pbr_rollback.sql', import.meta.url), 'utf8');
const theme = readFileSync(new URL('../../js/theme.js', import.meta.url), 'utf8');

assert.match(theme, /"ballRunOnline": true/);
assert.doesNotMatch(theme, /"ballRunOnline": false/);

assert.doesNotMatch(setup, /create\s+or\s+replace\s+function\s+public\.pba_is_school/i);
assert.doesNotMatch(setup, /create\s+table\s+(if\s+not\s+exists\s+)?public\.(rooms|players|matches|answers|bot_matches)\b/i);
assert.doesNotMatch(setup, /alter\s+table\s+realtime\.messages/i);
assert.doesNotMatch(setup, /drop\s+schema\s+public/i);
assert.match(setup, /create table if not exists pba_pbr\.rooms/i);
assert.match(setup, /private\s*=>\s*true/);
assert.match(setup, /if not public\.pba_is_school\(\)/);

for (const word of ['insert', 'update', 'delete', 'create', 'alter', 'drop', 'grant', 'revoke', 'truncate']) {
  assert.doesNotMatch(
    preflight,
    new RegExp('^\\s*' + word + '\\b', 'im'),
    'preflight must not start a statement with ' + word
  );
}
assert.match(preflight, /pba_is_school_invoker_stable/);
assert.match(preflight, /public_game_tables_present/);
assert.match(preflight, /realtime_policy_count_zero/);
assert.doesNotMatch(preflight, /from\s+auth\.users/i);
assert.doesNotMatch(preflight, /from\s+public\.(rooms|players|matches|answers|results)\b/i);

assert.doesNotMatch(rollback, /drop\s+function\s+(if\s+exists\s+)?public\.pba_is_school/i);
assert.doesNotMatch(rollback, /drop\s+table\s+(if\s+exists\s+)?public\.(rooms|players|matches|answers|bot_matches)\b/i);

console.log('preflight guard passed');
