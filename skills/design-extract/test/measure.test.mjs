import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { Script } from 'node:vm';

const run = promisify(execFile);
const cli = fileURLToPath(new URL('../measure.mjs', import.meta.url));
const measure = (...args) => run(process.execPath, [cli, ...args], { timeout: 60_000 });
const canvas = new URL('../canvas/', import.meta.url);
const fixture = new URL('reference.html', import.meta.url);
const digest = async (directory) => JSON.parse(await readFile(join(directory, 'digest.json'), 'utf8'));

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch (error) {
  if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
}
const systemChrome = '/usr/bin/google-chrome';
const executablePath = process.env.CHROME_PATH || (existsSync(systemChrome) ? systemChrome : undefined);
const skipBrowser = !chromium ? 'Playwright unavailable'
  : !existsSync(executablePath ?? chromium.executablePath()) && 'Chromium unavailable';

async function temporary(t) {
  const directory = await mkdtemp(join(tmpdir(), 'design-extract-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

async function serve(t) {
  const files = {
    '/': [fixture, 'text/html'],
    '/canvas/': [new URL('index.html', canvas), 'text/html'],
    '/canvas/canvas.js': [new URL('canvas.js', canvas), 'text/javascript'],
  };
  const assets = Object.fromEntries(await Promise.all(Object.entries(files).map(
    async ([path, [file, type]]) => [path, { type, body: await readFile(file) }],
  )));
  const server = createServer((request, response) => {
    const asset = assets[request.url];
    if (!asset) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'Content-Type': asset.type }).end(asset.body);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  return 'http://127.0.0.1:' + server.address().port;
}

test('help and invalid usage have distinct exit codes', async () => {
  const { stdout } = await measure('--help');
  for (const word of ['Usage', 'site', 'css', 'image', 'CHROME_PATH', 'digest.json']) assert.match(stdout, new RegExp(word));
  await assert.rejects(measure('unknown'), { code: 2 });
  await assert.rejects(measure('css', '/missing/source.css', tmpdir()), { code: 1 });
});

test('static CSS mode reads files and authored HTML styles with local links', async (t) => {
  const directory = await temporary(t);
  const css = join(directory, 'theme.css');
  const html = join(directory, 'source.html');
  await writeFile(css, `
    /* --ground: red; */
    :root { --ground: #f0fafb; --Weight: 400; --caption: 'A; B'; }
    .note {
      font-family: Trebuchet MS, sans-serif;
      color: rebeccapurple;
      background: url(data:image/svg+xml;base64,abc) linear-gradient(#abc, rgb(24 42 39 / 14%));
      border-top-left-radius: 2px;
      transition: opacity 160ms cubic-bezier(.2, .75, .3, 1);
    }
    @media (width < 700px) { :root { --ground: #fff; } }
  `);
  await writeFile(html, `
    <!doctype html><link rel="stylesheet" href="theme.css">
    <style>h1 { font: 400 52px/54px Trebuchet MS, sans-serif; } </style>
    <script>const falsePositive = '<style>p { color: red; }</style>';</script>
    <h1 style="border-radius: 4px; animation-duration: 4s">Tides</h1>
  `);

  await measure('css', css, directory);
  const authored = await digest(directory);
  assert.deepEqual(authored.customProperties, {
    '--ground': ['#f0fafb', '#fff'], '--Weight': ['400'], '--caption': ["'A; B'"],
  });
  assert.deepEqual(authored.colors, ['#abc', '#f0fafb', '#fff', 'rebeccapurple', 'rgb(24 42 39 / 14%)']);
  assert.deepEqual(authored.fonts, ['Trebuchet MS, sans-serif']);
  assert.deepEqual(authored.radii, ['2px']);
  assert.deepEqual(authored.timings, { transition: ['opacity 160ms cubic-bezier(.2, .75, .3, 1)'] });
  assert.equal(authored.mode, 'css');

  await measure('css', html, directory);
  const linked = await digest(directory);
  assert.deepEqual(linked.colors, authored.colors);
  assert.deepEqual(linked.fonts, ['400 52px/54px Trebuchet MS, sans-serif', 'Trebuchet MS, sans-serif']);
  assert.deepEqual(linked.radii, ['2px', '4px']);
  assert.deepEqual(linked.timings['animation-duration'], ['4s']);
});

test('canvas template has the semantic tokens, numeric rules and editable pieces', async () => {
  const html = await readFile(new URL('index.html', canvas), 'utf8');
  const js = await readFile(new URL('canvas.js', canvas), 'utf8');
  for (const source of [html, await readFile(fixture, 'utf8')]) {
    assert.doesNotMatch(source, /Georgia|#(?:f2ecdc|e8dfca|ece7db)|--paper\b/i);
  }
  assert.match(html, /<meta name="viewport"/);
  assert.match(html, /<script defer src="canvas\.js"><\/script>/);
  for (const token of ['ground', 'surface', 'ink', 'ink-soft', 'line', 'accent', 'display', 'sans', 'mono', 'radius', 'ease']) {
    assert.match(html, new RegExp('--taste-' + token + '\\s*:'));
  }
  const rules = [...html.matchAll(/<li>([^<]+)<\/li>/g)].map(([, rule]) => rule);
  assert.ok(rules.length >= 5 && rules.length <= 6);
  assert.ok(rules.every((rule) => rule.length <= 130 && /\d/.test(rule)));
  const pieces = [...html.matchAll(/<template id="([^"]+)" data-piece="([^"]+)"/g)];
  assert.ok(pieces.length >= 6 && pieces.length <= 10);
  assert.equal(new Set(pieces.map(([, id]) => id)).size, pieces.length);
  for (const id of ['signature', 'palette', 'fonts', 'type-scale', 'control', 'motion', 'application']) {
    assert.ok(pieces.some(([, name]) => name === id));
  }
  assert.doesNotThrow(() => new Script(js));
});

test('site mode measures Chrome pixels, glyph fonts, layout and active CSS at both sizes', { skip: skipBrowser }, async (t) => {
  const directory = await temporary(t);
  const url = await serve(t);
  await measure('site', url, directory);
  const { viewports } = await digest(directory);
  const { desktop, mobile } = viewports;
  for (const [view, width, height] of [[desktop, 1440, 900], [mobile, 390, 844]]) {
    const png = await readFile(join(directory, view.screenshot));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height]);
    assert.deepEqual(view.viewport, { width, height });
    const pixels = view.pixels;
    assert.equal(pixels.totalPixels, width * height);
    assert.equal(Object.values(pixels.histogram).reduce((sum, count) => sum + count, 0), width * height);
    assert.equal(pixels.palette[0].color, '#f0fafb');
    assert.equal(pixels.palette[0].sharePercent, pixels.histogram['#f0fafb'] / pixels.totalPixels * 100);
    assert.ok(view.fonts.some(({ familyName, glyphCount }) => familyName && glyphCount > 0));
    const reading = view.typeScale.find((row) => row.text === '2.84');
    assert.equal(reading.weight, '400');
    assert.equal(reading.size, '68px');
    assert.equal(reading.lineHeight, '64px');
    assert.equal(reading.tracking, '-4.76px');
    assert.ok(reading.renderedFamilies.length > 0);
    assert.equal(view.customProperties['--ground'], '#f0fafb');
    assert.ok(view.borders.some(({ width, color }) => width === '1px' && color === 'rgba(6, 43, 64, 0.24)'));
    assert.ok(view.radii.some(({ corners }) => corners.every((radius) => radius === '2px')));
    assert.ok(view.shadows.some(({ property }) => property === 'box-shadow'));
    assert.ok(view.transitions.some(({ duration }) => duration === '0.16s, 0.16s'));
    assert.ok(view.keyframes.some(({ name, css }) => name === 'trace' && css.includes('stroke-dashoffset')));
    assert.ok(view.animations.some(({ name, duration }) => name === 'trace' && duration === 4000));
  }
  const columns = desktop.columns.find(({ sample }) => sample === 'div#reading-panel');
  assert.deepEqual(columns.tracks.map(({ sharePercent }) => sharePercent), [38, 62]);
  assert.ok(!mobile.columns.some(({ sample }) => sample === 'div#reading-panel'));

  const imageDirectory = join(directory, 'image');
  await measure('image', join(directory, 'mobile.png'), imageDirectory);
  const image = await digest(imageDirectory);
  assert.deepEqual(image.pixels, mobile.pixels);
  assert.deepEqual(await readFile(join(imageDirectory, image.reference)), await readFile(join(directory, 'mobile.png')));
});

test('missing Chrome gives an actionable offline fallback', { skip: !chromium && 'Playwright unavailable' }, async (t) => {
  const directory = await temporary(t);
  await assert.rejects(run(process.execPath, [cli, 'site', 'http://127.0.0.1/', directory], {
    env: { ...process.env, CHROME_PATH: join(directory, 'missing-chrome') },
  }), (error) => error.code === 1 && /Chromium could not start/.test(error.stderr)
    && /Offline fallback:.*css/.test(error.stderr));
});

test('canvas controls and specimens work in Chromium', { skip: skipBrowser }, async (t) => {
  const url = await serve(t);
  const browser = await chromium.launch({ executablePath });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(url + '/canvas/');
  assert.equal(await page.locator('#pieces .specimen').count(), 7);
  const board = page.locator('#pieces');
  const signature = page.locator('#signature-piece .specimen');
  const signatureBox = await signature.boundingBox();
  assert.ok(signatureBox.y + signatureBox.height <= 844);
  const rules = page.locator('.rules');
  const ruleToggle = rules.locator('summary');
  assert.equal(await rules.getAttribute('open'), null);
  await ruleToggle.focus();
  await page.keyboard.press('Enter');
  assert.equal(await rules.getAttribute('open'), '');
  await page.keyboard.press('Enter');
  const before = await signature.evaluate((node) => getComputedStyle(node).backgroundColor);
  const theme = page.getByRole('button', { name: 'Dark viewer' });
  await theme.click();
  assert.equal(await theme.getAttribute('aria-pressed'), 'true');
  assert.equal(await signature.evaluate((node) => getComputedStyle(node).backgroundColor), before);
  const width = (await board.boundingBox()).width;
  await page.getByRole('button', { name: 'Zoom in' }).click();
  assert.ok((await board.boundingBox()).width > width);
  await page.getByRole('button', { name: 'Fit to width' }).click();
  assert.equal((await board.boundingBox()).width, width);
  await page.getByRole('button', { name: 'Copy tokens' }).click();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /--taste-ground: #f0fafb;/);
  // A different source can replace both type and palette without restyling the viewer.
  const viewer = () => page.locator('h1').evaluate((node) => getComputedStyle(node).fontFamily);
  const viewerFont = await viewer();
  const override = await page.addStyleTag({ content: ':root { --taste-ground: #181522; --taste-display: monospace; }' });
  assert.equal(await signature.evaluate((node) => getComputedStyle(node).backgroundColor), 'rgb(24, 21, 34)');
  assert.equal(await signature.locator('.reading').evaluate((node) => getComputedStyle(node).fontFamily), 'monospace');
  assert.equal(await viewer(), viewerFont);
  await page.locator('#copy').click();
  const tokens = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(tokens, /--taste-ground: #181522;/);
  assert.match(tokens, /--taste-display: monospace;/);
  assert.doesNotMatch(tokens, /--viewer-/);
  await override.evaluate((node) => node.remove());
  const summary = page.locator('#control-piece summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('#control-piece details').getAttribute('open'), '');
  await page.getByRole('button', { name: 'Pause loop' }).click();
  const trace = page.locator('#motion-piece .trace');
  const animationState = () => trace.evaluate((node) => getComputedStyle(node).animationPlayState);
  assert.equal(await animationState(), 'paused');
  await page.getByRole('button', { name: 'Play loop' }).click();
  assert.equal(await animationState(), 'running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await trace.evaluate((node) => getComputedStyle(node).animationName), 'none');
  assert.equal(await page.getByRole('button', { name: 'Pause loop' }).isVisible(), false);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
  assert.deepEqual(errors, []);
});
