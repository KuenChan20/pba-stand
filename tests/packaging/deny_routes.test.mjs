import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const config = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
const routes = config.routes.map((route) => new RegExp('^' + route.src + '$'));

function denied(path) {
  return routes.some((re) => re.test(path));
}

const blocked = [
  '/sql/pbr_setup.sql',
  '/sql/pbr_rollback.sql',
  '/SQL/PBR_SETUP.SQL',
  '/tests/pbr/security_tests.sql',
  '/tests/pbr/harness.sql',
  '/tests/pbr/live.html',
  '/tests/pbr/logic.test.js',
  '/tests/pbr/mock-ui.html',
  '/docs/DEPLOY.md',
  '/docs/questions_v2.csv',
  '/data/client_secret_old.json',
  '/gas/Code.gs',
  '/supabase/migration.sql',
  '/tools/deploy_pages.sh',
  '/demo/tab-demo.html',
  '/AGENTS.md',
  '/agents.md',
  '/.env',
  '/.env.local',
  '/.env.production',
  '/js/.env',
  '/js/.env.local',
  '/client_secret.json',
  '/client_secret_123.json',
  '/nested/client_secret_abc.json',
  '/notes/leak.sql',
  '/secrets/app.pem',
  '/secrets/app.key',
  '/debug.log',
  '/review.diff',
  '/audio/bgm/bgm1.mp3',
  '/audio/bgm/bgm_ball%20run.mp3',
];

const allowed = [
  '/',
  '/index.html',
  '/404.html',
  '/css/style.css',
  '/js/app.js',
  '/js/theme.js',
  '/js/supabase.js',
  '/js/pbr-logic.js',
  '/js/pbr-online.js',
  '/js/gas-sync.js',
  '/js/vendor/supabase.min.js',
  '/robots.txt',
  '/sitemap.xml',
  '/site.webmanifest',
  '/fonts/NotoSerifTC-Regular.woff2',
  '/img/scientists/thumb/1A_celsius.webp',
  '/img/icon/favicon-32.png',
  '/audio/sfx/start_golden experience.mp3',
  '/audio/hit/hit 1_single-ora.mp3',
  '/audio/skill/skill_the world.mp3',
];

for (const path of blocked) assert.equal(denied(path), true, path);
for (const path of allowed) assert.equal(denied(path), false, path);

assert.equal(config.routes.every((route) => route.status === 404 && !route.dest), true);
const csp = config.headers[0].headers.find((header) => header.key === 'Content-Security-Policy').value;
assert.match(csp, /wss:\/\/\*\.supabase\.co/);
assert.equal(config.headers[1].source, '/(audio)/(.*)');
assert.equal(config.headers[2].source, '/(img|fonts)/(.*)');

const theme = readFileSync(new URL('../../js/theme.js', import.meta.url), 'utf8');
assert.match(theme, /"ballRunOnline": true/);
assert.doesNotMatch(theme, /"ballRunOnline": false/);

console.log('deny route tests passed');
