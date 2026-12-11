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
  try { paths.push(execFileSync('npm', ['root', '-g'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()); } catch {}
  const found = ['playwright', 'playwright-core'].some(name => { try { return require.resolve(name, { paths }); } catch { return false; } });
  const chrome = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean).some(existsSync);
  return found && chrome;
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
const codes = (report, viewport, state) => [...new Set(report.violations
  .filter(v => (!viewport || v.viewport === viewport) && (!state || v.state === state)).map(v => v.code))].sort();

async function fixture(t, html, extra = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'visual-antislop-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = join(dir, 'page.html');
  await writeFile(file, '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=icon href="data:,">' + html);
  for (const [name, body] of Object.entries(extra)) await writeFile(join(dir, name), body);
  return { dir, file };
}

async function listen(t, handler) {
  const server = createServer(handler);
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  t.after(() => { server.closeAllConnections(); server.close(); });
  return 'http://127.0.0.1:' + server.address().port;
}

const calm = `<style>
  body { margin:0; font:16px/1.4 system-ui, sans-serif; }
  header { height:56px; display:flex; justify-content:space-between; align-items:center; padding:0 24px; }
  main { display:grid; grid-template-columns:1fr 280px; gap:32px; padding:24px; }
  main.closed { grid-template-columns:1fr; } main.closed aside { display:none; }
  .num { font-variant-numeric: tabular-nums; }
  header button { min-height:44px; min-width:44px; }
  @media (max-width:700px) { main { grid-template-columns:1fr; } }
</style>
<header><b>Shop</b><button aria-expanded="true" data-secondary-toggle onclick="document.querySelector('main').classList.toggle('closed'); this.setAttribute('aria-expanded', this.getAttribute('aria-expanded') !== 'true')">Crew</button></header>
<main><section data-primary-task><h1>Inbox</h1><p>Burst pipe · Mill Valley <span class="num">$1,240.00</span></p></section>
<aside><h2>Crew</h2><p>Jake · Alex</p></aside></main>`;

test('calm surface passes in both viewports and both panel states, with fold captures', { skip }, async t => {
  const { dir, file } = await fixture(t, calm);
  const report = await audit(file, '--screenshot-dir', dir, '--label', 'calm');
  assert.deepEqual(codes(report), [], JSON.stringify(report.violations));
  for (const [viewport, [width, height]] of Object.entries({ desktop: [1440, 900], mobile: [390, 844] })) {
    const run = report.runs[viewport];
    assert.deepEqual(Object.keys(run.states), ['default', 'toggle-crew-closed']);
    assert.equal(run.states.default.primary_task.how, '[data-primary-task]');
    assert.equal(run.states.default.currency.tabular_pct, 100);
    assert.equal(run.states.default.words.page, run.states.default.words.above_fold);
    const png = await readFile(join(dir, `calm-${viewport}-default.png`));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height]);
  }
});

test('slop surface trips every structural check, including Crew burying the Inbox', { skip }, async t => {
  const fonts = await listen(t, (req, res) => res.writeHead(200, { 'Content-Type': 'font/woff2', 'Access-Control-Allow-Origin': '*' }).end('x'));
  const filler = Array.from({ length: 60 }, (_, i) => `<p>Here is a helpful explanation number ${i} that tells you what this panel is for and why it matters.</p>`).join('');
  const { file } = await fixture(t, `<style>
    @font-face { font-family: Remote; src: url(${fonts}/remote.woff2) format('woff2'); }
    body { margin:0; font:16px/1.4 Remote, sans-serif; }
    .eyebrow { font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:#8a6a2f; margin:0 0 4px; }
    .card { border:1px solid #ddd; border-radius:12px; padding:16px; margin:12px; }
    .big { font-size:28px; font-weight:700; margin:0; }
    #crew { height:900px; }
    .wide { width:1800px; height:4px; }
  </style>
  <section class="card"><p class="eyebrow">Today at a glance</p><h1>Good morning</h1>
    <div class="card"><p class="eyebrow">Booked</p><p class="big">$5,185</p></div>
    <button aria-expanded="false" onclick="document.getElementById('crew').hidden=false;this.setAttribute('aria-expanded','true')">Crew today</button>
    <div id="crew" hidden>Jake and Alex</div></section>
  <section class="card" aria-label="Requests"><p class="eyebrow">Step one</p><h2>Requests</h2>${filler}</section>
  <div class="wide"></div>
  <script>setTimeout(() => document.body.insertAdjacentHTML('afterbegin', '<div style="height:40px">Late banner</div>'), 250)</script>`);
  const report = await audit(file, '--viewport', 'desktop', '--toggle', 'Crew today');
  assert.deepEqual(codes(report, 'desktop', 'default'), ['ABOVE_FOLD_WORD_BUDGET', 'CLS', 'EYEBROW_ABOVE_HEADING', 'HORIZONTAL_OVERFLOW',
    'NESTED_CARD', 'PAGE_WORD_BUDGET', 'TABULAR_NUMS_MISSING']);
  assert.ok(codes(report, 'desktop').includes('CLS'));
  assert.ok(codes(report, 'desktop').includes('EXTERNAL_FONT'));
  const states = report.runs.desktop.states;
  assert.equal(states.default.primary_task.how, 'landmark-label');
  assert.ok(states.default.primary_task.y_ratio < 0.4, 'Inbox starts above the fold');
  assert.ok(states['toggle-crew-today-open'].primary_task.y_ratio > 1, 'opening Crew buries the Inbox');
  assert.ok(codes(report, 'desktop', 'toggle-crew-today-open').includes('PRIMARY_TASK_BELOW_FOLD'));
  assert.deepEqual(states.default.eyebrows.items.map(e => e.text), ['TODAY AT A GLANCE', 'BOOKED', 'STEP ONE']);
  assert.equal(states.default.currency.items[0].tabular, false);
});

test('labels inside controls and sentence-case meta lines are not eyebrows', { skip }, async t => {
  const { file } = await fixture(t, `<style>body{margin:0;font:16px system-ui} small{font-size:13px;color:#777}
    .tag{font-size:11px;text-transform:uppercase;letter-spacing:.1em} button{min-height:44px}</style>
    <main data-primary-task><small>Updated 4m ago</small><h1>Inbox</h1>
    <button><span class="tag">New</span><strong style="font-size:18px">Burst pipe</strong></button></main>`);
  const report = await audit(file, '--viewport', 'mobile');
  assert.equal(report.runs.mobile.states.default.eyebrows.count, 0);
  assert.deepEqual(codes(report), []);
});

test('auth headers reach only the audited origin', { skip }, async t => {
  const seen = [];
  const other = await listen(t, (req, res) => { seen.push(['other', req.headers['x-access']]); res.writeHead(200, { 'Content-Type': 'image/svg+xml' }).end('<svg xmlns="http://www.w3.org/2000/svg"/>'); });
  const site = await listen(t, (req, res) => {
    seen.push(['site', req.headers['x-access']]);
    if (req.headers['x-access'] !== 'token') return res.writeHead(403).end('denied');
    res.writeHead(200, { 'Content-Type': 'text/html' }).end(`<!doctype html><meta name=viewport content="width=device-width"><link rel=icon href="data:,">
      <main data-primary-task><h1>Inbox</h1><img src="${other}/pixel.svg" alt=""></main>`);
  });
  const report = await audit(site + '/', '--viewport', 'desktop', '--header', 'X-Access: token');
  assert.deepEqual(codes(report), []);
  assert.ok(seen.some(([who, value]) => who === 'site' && value === 'token'));
  assert.ok(seen.filter(([who]) => who === 'other').every(([, value]) => value === undefined));
});

test('missing primary task fails closed', { skip }, async t => {
  const { file } = await fixture(t, '<p>Just a paragraph.</p>');
  const report = await audit(file, '--viewport', 'desktop');
  assert.deepEqual(codes(report), ['PRIMARY_TASK_NOT_FOUND']);
});

test('planted theme <select>, raw moon glyph, rounded-card inset stripe, eyebrow and tiny tap target all fail', { skip }, async t => {
  const { file } = await fixture(t, `<style>
    body { margin:0; font:16px/1.4 system-ui, sans-serif; }
    header { display:flex; gap:8px; padding:8px; }
    .kicker { font-size:12px; letter-spacing:.14em; text-transform:uppercase; margin:0; }
    .note { border-radius:12px; box-shadow: inset 3px 0 0 #0562ef; padding:12px; margin:12px; }
    .pill { border-radius:8px; border:1px solid #ccc; border-left:4px solid #0562ef; padding:12px; margin:12px; }
    .moon { font-size:14px; padding:0; }
  </style>
  <header><label>Theme <select id="theme"><option>System</option><option>Light</option><option>Dark</option></select></label>
    <button class="moon" aria-label="Toggle theme">☾</button></header>
  <main data-primary-task><p class="kicker">Overview</p><h1>Library</h1>
    <div class="note">Fifteen skills.</div><div class="pill">Loaded on demand.</div></main>`);
  const report = await audit(file, '--viewport', 'mobile');
  const found = codes(report, 'mobile', 'default');
  for (const code of ['THEME_SELECT', 'GLYPH_ICON', 'CARD_SIDE_STRIPE', 'EYEBROW_ABOVE_HEADING', 'TAP_TARGET_SMALL']) assert.ok(found.includes(code), `${code} missing from ${found}`);
  const m = report.runs.mobile.states.default;
  assert.equal(m.glyph_icons[0].glyph, '☾');
  assert.deepEqual(m.card_stripes.map(s => s.how).sort(), ['border', 'inset-shadow']);
  assert.ok(m.small_tap_targets.some(s => s.label === '☾' || /moon/.test(s.selector)));
});

test('an icon-only drawn-SVG theme cycle button with 44px targets passes', { skip }, async t => {
  const { file } = await fixture(t, `<style>
    body { margin:0; font:16px/1.4 system-ui, sans-serif; }
    header { display:flex; justify-content:space-between; padding:8px; }
    button { width:44px; height:44px; display:grid; place-items:center; border:0; background:none; }
    .card { border:1px solid #ddd; border-radius:12px; padding:12px; margin:12px; }
  </style>
  <header><b>Spellbook</b><button aria-label="Theme: system. Switch to light"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor"/><path d="M10 3a7 7 0 0 1 0 14z"/></svg></button></header>
  <main data-primary-task><h1>Library</h1><div class="card">Fifteen skills.</div><p>Never ship <code>☾</code> as an icon. Read <a href="#more">more</a>.</p>
    <table><tr><td><code style="background:#eee;border-radius:4px;padding:8px;display:inline">a long inline code chip that wraps across several lines inside a narrow cell</code></td></tr></table>
    <h3 id="more"><code>will-change</code> <a href="#more">#</a></h3>
    <ul><li>Judges record <code style="font-size:13px">PASS</code></li></ul><h2>Builder etiquette</h2></main>`);
  const report = await audit(file, '--viewport', 'mobile');
  assert.deepEqual(codes(report), [], JSON.stringify(report.violations));
});
