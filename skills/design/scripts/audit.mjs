#!/usr/bin/env node
// Inspect real page loads and explicit actions in Chromium. Requires Playwright or playwright-core.
import { existsSync } from 'node:fs';
import { mkdir, readFile, realpath, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire, globalPaths } from 'node:module';
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const USAGE = `Usage: audit.mjs <url-or-html-file> [options]
  --viewport desktop|mobile   repeatable, defaults to both
  --setup <css|text>          click before the first capture (repeatable)
  --toggle <css|text>         click, then capture each step in order (repeatable)
  --expect <css>              require a visible result in the final state (repeatable)
  --primary <css>             legacy spelling for one --expect
  --screenshot-dir <dir>      save viewport PNGs and a full-page initial capture
  --label <name>              filename prefix for captures
  --header "Name: value"      only for the input origin (repeatable)
                              VISUAL_ANTISLOP_HEADERS also accepts one header per line
  --headed                    show Chrome on a worker display (default headless)
  --out <file>                save the JSON report
  --json                      print JSON instead of a summary

Example: audit.mjs index.html --toggle "Open chart" --expect "#chart"
Exit 1 for load or script errors, horizontal overflow or failed steps.
A clean run covers only the states and expectations exercised.`;

async function launch(headed) {
  const require = createRequire(import.meta.url);
  const paths = [import.meta.dirname, process.cwd(), ...globalPaths];
  try { paths.push(execFileSync('npm', ['root', '-g'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()); } catch {}
  for (const name of ['playwright', 'playwright-core']) {
    let entry;
    try { entry = require.resolve(name, { paths }); } catch { continue; }
    const { chromium } = require(entry);
    const candidates = process.env.CHROME_PATH ? [process.env.CHROME_PATH]
      : ['/usr/bin/google-chrome', '/usr/bin/chromium', chromium.executablePath()];
    const executablePath = candidates.find(existsSync);
    if (executablePath) return chromium.launch({ executablePath, headless: !headed });
  }
  throw new Error('Install playwright or playwright-core and Chrome (or set CHROME_PATH).');
}

async function serve(file) {
  file = await realpath(file);
  if (!/\.html?$/i.test(file) || !(await stat(file)).isFile()) throw new Error('Expected a URL or a local HTML file.');
  const root = dirname(file);
  const types = { html: 'text/html', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json',
    svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', woff2: 'font/woff2' };
  const server = createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      if (path === '/favicon.ico' && !existsSync(join(root, path))) return res.writeHead(204).end();
      const asset = await realpath(join(root, path.endsWith('/') ? path + 'index.html' : path));
      const rel = relative(root, asset);
      if (rel === '..' || rel.startsWith('..' + sep)) return res.writeHead(403).end();
      res.writeHead(200, { 'Content-Type': types[extname(asset).slice(1)] || 'application/octet-stream' }).end(await readFile(asset));
    } catch { res.writeHead(404).end(); }
  });
  await new Promise((done, fail) => server.once('error', fail).listen(0, '127.0.0.1', done));
  return { server, url: 'http://127.0.0.1:' + server.address().port + '/' + encodeURIComponent(basename(file)) };
}

function headersFrom(values) {
  const lines = [...(values || []), ...(process.env.VISUAL_ANTISLOP_HEADERS || '').split('\n')];
  const out = {};
  for (const line of lines) {
    const at = line.indexOf(':');
    if (at > 0) out[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  return out;
}

async function click(page, target) {
  const css = page.locator(target);
  // A label can also parse as a CSS selector. Prefer a real match, never a partial text guess.
  if (await css.count().catch(() => 0)) return css.click();
  const text = page.getByText(target, { exact: true });
  return text.or(page.getByLabel(target, { exact: true })).click();
}

async function audit(browser, url, viewport, options, report) {
  const size = VIEWPORTS[viewport];
  const mobile = viewport === 'mobile';
  const context = await browser.newContext({ viewport: size, isMobile: mobile, hasTouch: mobile });
  const run = report.runs[viewport] = { size, states: {} };
  let state = 'default';
  const fail = (code, message) => report.violations.push({ viewport, state, code, message });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  page.on('pageerror', error => fail('PAGE_ERROR', error.message));
  page.on('console', msg => {
    if (msg.type() === 'error' && !msg.text().startsWith('Failed to load resource:')) fail('CONSOLE_ERROR', msg.text());
  });
  page.on('response', res => {
    if (res.status() >= 400) fail('HTTP_ERROR', res.status() + ' ' + res.url());
  });
  page.on('requestfailed', req => {
    const reason = req.failure()?.errorText;
    if (reason !== 'net::ERR_ABORTED') fail('HTTP_ERROR', reason + ' ' + req.url());
  });

  try {
    const headers = headersFrom(options.header);
    if (Object.keys(headers).length) {
      const origin = new URL(url).origin;
      // Apply overrides to one network hop at a time, including same-origin redirects.
      const session = await context.newCDPSession(page);
      session.on('Fetch.requestPaused', async ({ requestId, request }) => {
        const merged = new Headers(request.headers);
        for (const [name, value] of Object.entries(headers)) merged.set(name, value);
        const entries = Array.from(merged, ([name, value]) => ({ name, value }));
        await session.send('Fetch.continueRequest', { requestId, headers: entries });
      });
      await session.send('Fetch.enable', { patterns: [{ urlPattern: origin + '/*' }] });
    }
    await page.goto(url, { waitUntil: 'load', timeout: 30_000 });
    for (const target of options.setup) await click(page, target);
    for (const [index, target] of [null, ...options.toggle].entries()) {
      state = index ? 'step-' + index : 'default';
      if (index) await click(page, target);
      if (index === options.toggle.length) {
        for (const selector of options.expect) {
          try { await page.locator(selector).waitFor({ state: 'visible' }); }
          catch (error) { fail('EXPECT_ERROR', selector + ' — ' + error.message.split('\n')[0]); }
        }
      }
      const metrics = await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
        const root = document.scrollingElement || document.documentElement;
        return { overflow_px: Math.max(0, root.scrollWidth - root.clientWidth), page_height_px: root.scrollHeight };
      });
      run.states[state] = { target, url: page.url(), ...metrics };
      if (metrics.overflow_px) fail('HORIZONTAL_OVERFLOW', metrics.overflow_px + 'px beyond viewport');
      const dir = options['screenshot-dir'];
      if (dir) {
        const prefix = [options.label, viewport, state].join('-');
        run.states[state].screenshot = prefix + '.png';
        await page.screenshot({ path: join(dir, prefix + '.png') });
        if (!index) await page.screenshot({ path: join(dir, prefix + '-full.png'), fullPage: true });
      }
    }
  } catch (error) {
    fail('RENDER_ERROR', error.message);
  } finally {
    await context.close();
  }
}

const repeated = { type: 'string', multiple: true, default: [] };
const { positionals, values } = parseArgs({ allowPositionals: true, options: {
  json: { type: 'boolean' }, out: { type: 'string' }, 'screenshot-dir': { type: 'string' }, label: { type: 'string' },
  viewport: repeated, setup: repeated, toggle: repeated, expect: repeated, primary: { type: 'string' },
  headed: { type: 'boolean' }, header: repeated, help: { type: 'boolean', short: 'h' },
} });
if (values.help || positionals.length !== 1) { console.log(USAGE); process.exit(values.help ? 0 : 2); }

const input = positionals[0];
const viewports = values.viewport.length ? [...new Set(values.viewport)] : Object.keys(VIEWPORTS);
const report = { tool: 'design/scripts/audit.mjs', version: 2, input, audited_at: new Date().toISOString(), runs: {}, violations: [] };
let browser, server;
try {
  if (viewports.some(name => !Object.hasOwn(VIEWPORTS, name))) throw new Error('Unknown viewport. Use desktop or mobile.');
  let url = input;
  if (!/^https?:\/\//i.test(input)) ({ server, url } = await serve(resolve(input)));
  const label = values.label || (/^https?:/i.test(input) ? new URL(url).hostname : basename(input, extname(input)));
  values.label = label.replace(/[^a-z0-9._-]+/gi, '-');
  if (values.primary) values.expect = [...values.expect, values.primary];
  if (values['screenshot-dir']) await mkdir(values['screenshot-dir'], { recursive: true });
  browser = await launch(values.headed);
  report.browser = browser.version();
  for (const viewport of viewports) await audit(browser, url, viewport, values, report);
} catch (error) {
  report.violations.push({ code: 'AUDIT_ERROR', message: error.message });
} finally {
  await browser?.close();
  server?.closeAllConnections();
  server?.close();
}
report.ok = report.violations.length === 0;
const text = JSON.stringify(report, null, 2);
if (values.out) await writeFile(values.out, text + '\n');
console.log(values.json ? text : [
  ...Object.entries(report.runs).map(([vp, run]) => `${vp} — ${Object.keys(run.states).length} state(s) captured`),
  ...report.violations.map(v => [v.viewport, v.state, v.code, v.message].filter(Boolean).join(' | ')),
  report.ok ? 'PASS' : `FAIL: ${report.violations.length} issue(s)`].join('\n'));
process.exitCode = report.ok ? 0 : 1;
