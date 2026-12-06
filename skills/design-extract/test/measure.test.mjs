import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { constants } from 'node:fs';
import { access, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const tool = fileURLToPath(new URL('../measure.mjs', import.meta.url));
const fixture = new URL('./station.html', import.meta.url);
const canvas = new URL('../canvas/', import.meta.url);
const chrome = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const run = (args, options) => exec(process.execPath, [tool, ...args], { timeout: 60000, ...options });
const readDigest = async dir => JSON.parse(await readFile(join(dir, 'digest.json'), 'utf8'));

async function scratch(t) {
  const dir = await mkdtemp(join(tmpdir(), 'design-extract-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

async function serve(t) {
  const routes = new Map([
    ['/', ['text/html', await readFile(fixture)]],
    ['/canvas/', ['text/html', await readFile(new URL('index.html', canvas))]],
    ['/canvas/canvas.js', ['text/javascript', await readFile(new URL('canvas.js', canvas))]],
  ]);
  const server = createServer((request, response) => {
    const route = routes.get(request.url);
    if (!route) return response.writeHead(404).end();
    response.writeHead(200, { 'content-type': route[0] }).end(route[1]);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => {
    server.close(resolve);
    server.closeAllConnections();
  }));
  return `http://127.0.0.1:${server.address().port}`;
}

let chromium;
let browserUnavailable;
try {
  await access(chrome, constants.X_OK);
  ({ chromium } = await import('playwright'));
} catch {
  browserUnavailable = 'Requires Playwright and an executable Chrome (CHROME_PATH)';
}

test('--help describes all modes and usage errors exit 2', async () => {
  const { stdout, stderr } = await run(['--help']);
  assert.match(stdout, /Usage \(Node 20\+\)/);
  assert.match(stdout, /site <url>.*\n.*css <html-or-css>.*\n.*image <png-or-jpg>/);
  assert.equal(stderr, '');
  await assert.rejects(run(['wrong']), { code: 2 });
  await assert.rejects(run(['css', '/nonexistent/fixture.css', tmpdir()]), { code: 1 });
});

test('static HTML preserves declared colors, typography, borders and motion', async t => {
  const dir = await scratch(t);
  await run(['css', fileURLToPath(fixture), dir]);
  const digest = await readDigest(dir);
  const css = digest.declarations;
  assert.equal(digest.rendered, false);
  assert.deepEqual(css.customProperties['--station-paper'], ['#f3efe3']);
  assert.match(css.fonts.font[1], /\.95 Georgia, serif/);
  assert.deepEqual(css.fonts['letter-spacing'], ['-.055em', '.045em']);
  assert.deepEqual(css.colors['border-color'], ['rgba(25, 55, 51, .25)']);
  assert.deepEqual(css.borders['border-top'], ['1px solid var(--station-line)']);
  assert.deepEqual(css.radii['border-radius'], ['2px']);
  assert.deepEqual(css.shadows['box-shadow'], ['0 1px 3px rgb(25 55 51 / 12%)']);
  assert(css.timings.transition.includes('transform 180ms var(--station-curve)'));
  assert.deepEqual(css.keyframes, ['traverse']);
});

test('offline HTML reads local linked CSS and reports remote stylesheets', async t => {
  const dir = await scratch(t);
  const markup = join(dir, 'example.html');
  await writeFile(markup, `<link href="theme.css" rel="stylesheet">
    <link href="https://invalid.invalid/remote.css" rel="stylesheet">`);
  await writeFile(join(dir, 'theme.css'), `:root { --font: 'A; B', serif; --ink: color-mix(in srgb, rgb(1 2 3), white); }
    @media (max-width: 500px) { :root { --font: Arial, sans-serif; } }`);
  await run(['css', markup, dir]);
  const digest = await readDigest(dir);
  assert.deepEqual(digest.declarations.customProperties['--font'], ["'A; B', serif", 'Arial, sans-serif']);
  assert.deepEqual(digest.declarations.colors['--ink'], ['color-mix(in srgb, rgb(1 2 3), white)']);
  assert.deepEqual(digest.unavailableStylesheets, ['https://invalid.invalid/remote.css']);
});

test('site falls back to unrendered CSS with a diagnostic when Chrome is missing', async t => {
  const dir = await scratch(t);
  const url = await serve(t);
  const { stderr } = await run(['site', url, dir], { env: { ...process.env, CHROME_PATH: join(dir, 'missing-chrome') } });
  assert.match(stderr, /Falling back to static CSS/);
  const digest = await readDigest(dir);
  assert.equal(digest.rendered, false);
  assert.equal(digest.fallback, 'browser-unavailable');
  assert.equal(digest.views, undefined);
  assert.deepEqual(digest.declarations.customProperties['--station-paper'], ['#f3efe3']);
});

test('canvas has a linked, valid script, all semantic tokens and six numeric rules', async () => {
  const markup = await readFile(new URL('index.html', canvas), 'utf8');
  assert.match(markup, /^<!doctype html>/i);
  assert.match(markup, /<template id="taste-sheet">[\s\S]+<\/template>/);
  assert.match(markup, /<script defer src="\.\/canvas\.js"><\/script>/);
  await exec(process.execPath, ['--check', fileURLToPath(new URL('canvas.js', canvas))]);
  const tokens = [...markup.matchAll(/^\s*(--taste-[a-z-]+):/gm)].map(([, name]) => name);
  assert.deepEqual([...new Set(tokens)], ['ground', 'surface', 'ink', 'ink-soft', 'line', 'accent', 'display', 'sans', 'mono', 'radius', 'ease'].map(token => `--taste-${token}`));
  const rules = markup.match(/<ol class="rule-list">([\s\S]*?)<\/ol>/)[1];
  const numeric = [...rules.matchAll(/<li>([^<]+)<\/li>/g)].map(([, rule]) => rule);
  assert.equal(numeric.length, 6);
  assert(numeric.every(rule => /\d/.test(rule) && rule.length <= 130));
});

test('site uses Chromium pixels, responsive geometry and rendered fonts on both viewports', { skip: browserUnavailable }, async t => {
  const dir = await scratch(t);
  const url = await serve(t);
  await run(['site', url, dir]);
  const { rendered, views } = await readDigest(dir);
  assert.equal(rendered, true);
  for (const [view, width, height, size] of [[views.desktop, 1440, 900, '92px'], [views.mobile, 390, 844, '44px']]) {
    const png = await readFile(join(dir, view.screenshot));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height]);
    assert.deepEqual(view.viewport, { width, height });
    const pixels = view.pixels;
    assert.equal(pixels.totalPixels, width * height);
    assert.equal(Object.values(pixels.histogram).reduce((a, b) => a + b, 0), width * height);
    assert.equal(pixels.dominant[0].color, '#f3efe3');
    assert.equal(pixels.dominant[0].sharePercent, pixels.histogram['#f3efe3'] / (width * height) * 100);
    const heading = view.typography.find(row => row.role === 'h1');
    assert.equal(heading['font-size'], size);
    assert.equal(heading['font-weight'], '400');
    assert(heading.renderedFonts.some(font => font.glyphCount > 0));
    assert(view.borders.some(({ values }) => values.width === '1px' && values.color === 'rgba(25, 55, 51, 0.25)'));
    assert(view.radii.some(({ values }) => values === '2px'));
    assert(view.shadows.some(({ values }) => values['box-shadow']));
    assert(view.transitions.some(({ values }) => values['transition-duration'] === '0.18s'));
    assert(view.animations.some(({ values }) => values['animation-duration'] === '1.2s'));
    assert(view.keyframes.some(frame => frame.name === 'traverse'));
    assert.equal(view.customProperties.root['--station-paper'], '#f3efe3');
  }
  const tracks = view => view.layout.find(item => item.element.id === 'reading').trackSharesPercent;
  assert(tracks(views.desktop)[0] > tracks(views.desktop)[1]);
  assert.deepEqual(tracks(views.mobile), [100]);

  const imageDir = join(dir, 'image');
  await run(['image', join(dir, 'mobile.png'), imageDir]);
  assert.deepEqual((await readDigest(imageDir)).pixels, views.mobile.pixels);
});

test('canvas renders within a mobile viewport and its controls work in Chromium', { skip: browserUnavailable }, async t => {
  const url = await serve(t);
  const browser = await chromium.launch({ executablePath: chrome });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, permissions: ['clipboard-read', 'clipboard-write'] });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${url}/canvas/`);
  const host = page.locator('taste-canvas');
  assert.equal(await host.getByRole('heading', { name: 'Tide Station' }).count(), 1);
  assert.equal(await host.locator('.lead section, .piece').count(), 8);
  assert.equal(await host.evaluate(element => element.scrollWidth), await host.evaluate(element => element.clientWidth));
  const swatchRatio = await host.locator('.palette').evaluate(element => element.firstChild.getBoundingClientRect().width / element.clientWidth);
  assert(Math.abs(swatchRatio - .9049) < .002);
  await page.getByRole('button', { name: 'Dark canvas' }).click();
  assert.equal(await host.locator('.sheet').getAttribute('data-theme'), 'dark');
  await page.getByRole('button', { name: 'Copy tokens' }).click();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /--taste-ground: #172e2b/);
  await page.getByRole('combobox', { name: 'Zoom' }).selectOption('1.25');
  assert(await host.evaluate(element => element.scrollWidth > element.clientWidth));
  await page.getByRole('combobox', { name: 'Zoom' }).selectOption('fit');
  assert(await host.evaluate(element => element.scrollWidth === element.clientWidth));
  await host.getByRole('button', { name: 'Play loop' }).click();
  assert.equal(await host.getByRole('button', { name: 'Pause loop' }).getAttribute('aria-pressed'), 'true');
  await host.getByText('North causeway').click();
  assert(await host.getByText('Crossing opens for 42 minutes after low water.').isVisible());
  assert.deepEqual(errors, []);
});
