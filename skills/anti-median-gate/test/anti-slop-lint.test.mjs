import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const cli = fileURLToPath(new URL('../anti-slop-lint.mjs', import.meta.url));
const document = body => '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=icon href="data:,">' + body;

async function lint(input, ...opts) {
  let stdout, status = 0;
  try { ({ stdout } = await exec(process.execPath, [cli, input, '--json', ...opts], { timeout: 60_000 })); }
  catch (error) { assert.equal(error.code, 1, error.message); stdout = error.stdout; status = error.code; }
  const report = JSON.parse(stdout);
  assert.equal(report.ok, report.violations.length === 0);
  assert.equal(status, Number(!report.ok));
  for (const v of report.violations) {
    for (const key of ['code', 'viewport', 'message', 'selector', 'sample']) assert.equal(typeof v[key], 'string');
  }
  return report;
}

async function fixture(t, body) {
  const dir = await mkdtemp(join(tmpdir(), 'anti-median-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const file = join(dir, 'candidate #1.html');
  await writeFile(file, document(body));
  return { dir, file };
}

function expectCodes(report, codes, viewport) {
  const findings = report.violations.filter(v => !viewport || v.viewport === viewport);
  assert.deepEqual([...new Set(findings.map(v => v.code))].sort(), [...codes].sort(), JSON.stringify(report));
}

test('clean Misty Step page loads relative CSS and modules, captures both viewport PNGs', async t => {
  const { dir, file } = await fixture(t, `<link rel="stylesheet" href="page.css">
    <main><h1>What will you make?</h1><p>Bring us the problem you keep sketching.</p><a href="#work">See our work</a></main>
    <p class="draft">Supercharge</p><p style="opacity:0">unlock the power</p><p id="draft">software factory</p>
    <script type="module" src="ready.mjs"></script>`);
  await writeFile(join(dir, 'page.css'), '.draft { display:none }');
  await writeFile(join(dir, 'ready.mjs'), 'document.querySelector("#draft").remove()');
  const report = await lint(file, '--domain', 'mistystep', '--screenshot-dir', dir);
  expectCodes(report, []);
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const png = await readFile(join(dir, name + '.png'));
    assert.equal(png.toString('ascii', 1, 4), 'PNG');
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height]);
  }
});

test('public homeowner nav and footer staff links pass over HTTP', async t => {
  const html = document(`<header><nav><a href="/repair">Repairs</a></nav></header><main><h1>Water under the sink?</h1>
    <button>Book a plumber</button></main><footer><nav><a href="/admin">Staff portal</a><a href="/field">Field</a></nav></footer>`);
  const server = createServer((req, res) => res.writeHead(200, { 'Content-Type': 'text/html' }).end(html));
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  t.after(() => new Promise(done => server.close(done)));
  expectCodes(await lint('http://127.0.0.1:' + server.address().port, '--domain', 'starving-plumbers'), []);
});

test('eyebrows detected through adjacent wrappers with tracking or badge borders', async t => {
  const { file } = await fixture(t, `<style>h1,h2{margin:0}.tag{font:12px sans-serif;letter-spacing:1px;text-transform:uppercase}
    .pill{font-size:13.5px;border:1px solid}</style><header><div><span class="tag">From the shop</span></div>
    <div><h1>Furniture</h1></div></header><section><span class="pill">SETS</span><h2>Chairs</h2></section>
    <section><span style="font-size:12px">PLAIN</span><h2>Tables</h2></section>`);
  const report = await lint(file);
  for (const name of ['desktop', 'mobile']) {
    expectCodes(report, ['EYEBROW_ABOVE_HEADING'], name);
    assert.deepEqual(report.violations.filter(v => v.viewport === name).map(v => v.sample), ['FROM THE SHOP', 'SETS']);
  }
});

test('newspaper columns, equal ruled panels and masthead each fail', async t => {
  const { file } = await fixture(t, `<style>.grid{display:flex}.grid div{flex:1;box-sizing:border-box;border-left:1px solid}</style>
    <section><p style="columns:2;column-rule:1px solid">Water and stone.</p><p>Vol. IV · Issue No. 7</p>
    <div class="grid"><div>One</div><div>Two</div><div>Three</div></div></section>`);
  const report = await lint(file);
  for (const name of ['desktop', 'mobile']) {
    expectCodes(report, ['BROADSHEET_GRID'], name);
    assert.equal(report.violations.filter(v => v.viewport === name).length, 3);
  }
});

test('global and domain copy bans cross inline markup and ignore case', async t => {
  const { file } = await fixture(t, '<p>Supercharge for $7,500. Knowledge compounds. Like a <em>misty step</em>.</p>');
  const report = await lint(file, '--domain', 'mistystep');
  for (const name of ['desktop', 'mobile']) {
    expectCodes(report, ['BANNED_COPY_TROPE'], name);
    assert.deepEqual(report.violations.filter(v => v.viewport === name).map(v => v.sample).sort(),
      ['$7,500', 'knowledge compounds. like a misty step', 'like a misty step', 'supercharge']);
  }
});

test('storefront rejects staff nav by route or label and leaked brand copy', async t => {
  const { file } = await fixture(t, '<header><a href="/admin">Staff portal</a><nav><a href="/team">Admin Org Agent</a></nav></header><p>Upkeep</p>');
  const report = await lint(file, '--domain', 'starving-plumbers');
  expectCodes(report, ['STAFF_NAV_LEAK', 'BANNED_COPY_TROPE']);
  assert.equal(report.violations.filter(v => v.code === 'STAFF_NAV_LEAK').length, 4);
});

test('390px layout overflows independently of desktop', async t => {
  const { file } = await fixture(t, '<main style="width:640px"><h1>Furniture</h1></main>');
  const report = await lint(file);
  expectCodes(report, [], 'desktop');
  expectCodes(report, ['HORIZONTAL_OVERFLOW'], 'mobile');
});

test('hero CTA word limits honor strict mode and exclude later sections', async t => {
  const { file } = await fixture(t, '<main><section><h1>Repair</h1><button>Book a visit for tomorrow</button><button>Book a plumbing visit for tomorrow</button></section><section><a href="/">Browse all our other repair options</a></section></main>');
  for (const strict of [false, true]) {
    const report = await lint(file, ...(strict ? ['--strict'] : []));
    expectCodes(report, ['CTA_TOO_LONG']);
    assert.equal(report.violations.length, strict ? 4 : 2);
  }
});

test('console errors, uncaught exceptions and failed local assets block admission', async t => {
  const { file } = await fixture(t, '<script>console.error("bad state"); throw Error("failed init")</script><img src="missing.png">');
  const report = await lint(file);
  for (const name of ['desktop', 'mobile']) expectCodes(report, ['CONSOLE_ERROR', 'PAGE_ERROR', 'RESOURCE_ERROR'], name);
});

test('ordinary columns, product copy and distant uppercase labels pass', async t => {
  const { file } = await fixture(t, `<section><p style="font:12px sans-serif;letter-spacing:1px;margin:0 0 49px">DETAILS</p>
    <h1 style="margin:0">A limited edition print</h1><p style="columns:2">Available in 14 days.</p>
    <div style="display:grid;grid-template-columns:repeat(3,1fr)"><div>Small</div><div>Medium</div><div>Large</div></div></section>`);
  expectCodes(await lint(file), []);
});
