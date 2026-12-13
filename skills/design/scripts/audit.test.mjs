import assert from 'node:assert/strict';
import { execFile, execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire, globalPaths } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const cli = fileURLToPath(new URL('./audit.mjs', import.meta.url));

function browserAvailable() {
  const require = createRequire(import.meta.url);
  const paths = [process.cwd(), ...globalPaths];
  try { paths.push(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim()); } catch {}
  for (const name of ['playwright', 'playwright-core']) {
    try {
      const { chromium } = require(require.resolve(name, { paths }));
      if ([process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', chromium.executablePath()].some(p => p && existsSync(p))) return true;
    } catch {}
  }
  return false;
}
const skip = browserAvailable() ? false : 'Playwright or Chrome unavailable';

async function audit(input, ...args) {
  let stdout, status = 0;
  try { ({ stdout } = await exec(process.execPath, [cli, input, '--json', ...args], { timeout: 90_000, env: { ...process.env, DISPLAY: '' } })); }
  catch (error) { assert.equal(error.code, 1, error.stderr || error.message); stdout = error.stdout; status = 1; }
  const report = JSON.parse(stdout);
  assert.equal(report.ok, report.violations.length === 0);
  assert.equal(status, Number(!report.ok));
  return report;
}

async function fixture(t, html) {
  const dir = await mkdtemp(join(tmpdir(), 'design-audit-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = join(dir, 'page.html');
  await writeFile(file, '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=icon href="data:,">' + html);
  return { dir, file };
}

test('invalid viewport fails before any browser or network access', async () => {
  const report = await audit('https://invalid.invalid/', '--viewport', 'tiny');
  assert.equal(report.version, 2);
  assert.match(report.violations[0].message, /viewport/);
});

test('a sideways lunar almanac with a long opening passes without an inferred task or click', { skip }, async t => {
  const { dir, file } = await fixture(t, `<style>
    body { margin:0; color:#ffe189; background:#1f1345 }
    header { min-height:110vh; writing-mode:vertical-rl; margin:auto; padding:1rem }
    small { letter-spacing:.2em; text-transform:uppercase }
    h1 { font:italic 12vmin Georgia; margin:0 }
    details { padding:2rem; border-left:8px solid coral; border-radius:2rem }
  </style>
  <header><small>June · plate IV</small><h1>The waning moon</h1></header>
  <details data-secondary-toggle><summary>☾ Field notes</summary>Look east before sunrise.</details>`);
  const report = await audit(file, '--screenshot-dir', dir, '--label', 'moon');
  assert.deepEqual(report.violations, []);
  for (const [vp, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const states = report.runs[vp].states;
    assert.deepEqual(Object.keys(states), ['default']);
    const png = await readFile(join(dir, `moon-${vp}-default.png`));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height]);
    const full = await readFile(join(dir, `moon-${vp}-default-full.png`));
    assert.ok(full.readUInt32BE(20) > height);
  }
});

test('each requested click is measured, including overflow confined to one mobile state', { skip }, async t => {
  const { file } = await fixture(t, `<button onclick="document.querySelector('details').hidden=false">Begin</button>
    <details hidden><summary>Open chart</summary><div style="width:720px">Chart</div></details>`);
  const report = await audit(file, '--setup', 'Begin', '--toggle', 'summary', '--toggle', 'Open chart', '--expect', 'details:not([open])');
  assert.deepEqual(report.violations.map(v => [v.viewport, v.state, v.code]), [['mobile', 'step-1', 'HORIZONTAL_OVERFLOW']]);
  assert.equal(report.runs.mobile.states['step-2'].overflow_px, 0);
});

test('clicking a dead control fails when its promised outcome never appears', { skip }, async t => {
  const { file } = await fixture(t, '<button>Reveal</button><p hidden id="story">Quiet.</p>');
  const report = await audit(file, '--viewport', 'desktop', '--toggle', 'Reveal', '--expect', '#story');
  assert.deepEqual(report.violations.map(v => v.code), ['EXPECT_ERROR']);
  assert.match(report.violations[0].message, /#story/);
});

test('a missing asset and an exception both surface without any selector contract', { skip }, async t => {
  const { file } = await fixture(t, '<img src="missing.jpg"><script>throw Error("broken exhibit")</script>');
  const report = await audit(file, '--viewport', 'desktop');
  assert.ok(report.violations.some(v => v.code === 'HTTP_ERROR' && v.message.includes('404')));
  assert.ok(report.violations.some(v => v.code === 'PAGE_ERROR' && v.message.includes('broken exhibit')));
});

async function listen(t, handler) {
  const server = createServer(handler);
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  t.after(() => { server.closeAllConnections(); server.close(); });
  return 'http://127.0.0.1:' + server.address().port;
}

test('auth headers reach only the audited origin', { skip }, async t => {
  const seen = [];
  const other = await listen(t, (req, res) => { seen.push(['other', req.headers['x-access']]); res.writeHead(200, { 'Content-Type': 'image/svg+xml' }).end('<svg xmlns="http://www.w3.org/2000/svg"/>'); });
  const site = await listen(t, (req, res) => {
    seen.push(['site', req.headers['x-access']]);
    if (req.headers['x-access'] !== 'token') return res.writeHead(403).end('denied');
    if (req.url === '/hop') return res.writeHead(302, { Location: other + '/via.svg' }).end();
    res.writeHead(200, { 'Content-Type': 'text/html' }).end(`<!doctype html><link rel=icon href="data:,"><img src="${other}/pixel.svg" alt=""><img src="/hop" alt="">`);
  });
  const report = await audit(site + '/', '--viewport', 'desktop', '--header', 'X-Access: token');
  assert.deepEqual(report.violations, []);
  assert.ok(seen.some(([who, value]) => who === 'site' && value === 'token'));
  assert.equal(seen.filter(([who]) => who === 'other').length, 2);
  assert.ok(seen.filter(([who]) => who === 'other').every(([, value]) => value === undefined));
});
