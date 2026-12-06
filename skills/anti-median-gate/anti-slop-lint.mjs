#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { mkdir, readFile, realpath, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire, globalPaths } from 'node:module';
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const bans = {
  generic: ['knowledge compounds. like a misty step', 'like a misty step', 'supercharge', 'revolutionize',
    'unlock the power', 'game-changer', 'next-generation ai', 'unleash the power', 'elevate your',
    'seamless experience', 'cutting-edge'],
  mistystep: ['$7,500', '14-day', '14 days', 'half-contract', 'half contract', 'reset preview', 'lock integrity', 'software factory'],
  'starving-plumbers': ['admin org agent', "jake's field", 'upkeep'],
};

async function launch() {
  const require = createRequire(import.meta.url);
  const paths = [import.meta.dirname, process.cwd(), ...globalPaths];
  try { paths.push(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim()); } catch {}
  for (const name of ['playwright', 'playwright-core']) {
    let entry;
    try { entry = require.resolve(name, { paths }); } catch { continue; }
    const { chromium } = require(entry);
    const candidates = process.env.CHROME_PATH ? [process.env.CHROME_PATH]
      : ['/usr/bin/google-chrome', '/usr/bin/chromium', chromium.executablePath()];
    for (const executablePath of candidates.filter(existsSync)) {
      const browser = await chromium.launch({ executablePath });
      if (browser.version().startsWith('151.')) return browser;
      await browser.close();
    }
  }
  throw new Error('Install Playwright or playwright-core and point CHROME_PATH at Chrome 151.');
}

async function serve(file) {
  file = await realpath(file);
  if (!/\.html?$/i.test(file) || !(await stat(file)).isFile()) throw new Error('Expected a local HTML file.');
  const root = dirname(file);
  const types = { html: 'text/html', htm: 'text/html', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript',
    json: 'application/json', svg: 'image/svg+xml', wasm: 'application/wasm', png: 'image/png', jpg: 'image/jpeg',
    webp: 'image/webp', woff2: 'font/woff2' };
  const server = createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      if (path === '/favicon.ico' && !existsSync(join(root, path))) return res.writeHead(204).end();
      const asset = await realpath(join(root, path.endsWith('/') ? path + 'index.html' : path));
      const rel = relative(root, asset);
      if (rel === '..' || rel.startsWith('..' + sep)) return res.writeHead(403).end();
      const body = await readFile(asset);
      res.writeHead(200, { 'Content-Type': types[extname(asset).slice(1)] || 'application/octet-stream' }).end(body);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise((done, fail) => server.once('error', fail).listen(0, '127.0.0.1', done));
  return { server, url: 'http://127.0.0.1:' + server.address().port + '/' + encodeURIComponent(basename(file)) };
}

// Serialized by Playwright and evaluated in the rendered document.
function scan({ phrases, domain, strict }) {
  const findings = [];
  const all = (root, selector) => [...root.querySelectorAll(selector)];
  const visible = el => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && el.getClientRects().length;
  const clean = text => text.replace(/\s+/gu, ' ').trim();
  const label = el => clean(el.innerText ?? el.textContent ?? '');
  const bounds = el => el.getBoundingClientRect();
  function flag(code, el, message, sample = label(el)) {
    const path = [];
    for (let node = el; node; node = node.parentElement) {
      if (node.id) { path.unshift('#' + CSS.escape(node.id)); break; }
      const index = node.parentElement ? [...node.parentElement.children].indexOf(node) + 1 : 1;
      path.unshift(node.localName + ':nth-child(' + index + ')');
    }
    findings.push({ code, message, selector: path.join(' > '), sample: sample.slice(0, 180) });
  }

  const elements = [document.body, ...all(document.body, '*')].filter(visible);
  for (const heading of elements.filter(el => el.matches('h1,h2,h3'))) {
    const wrapper = heading.closest('header,section,article,.hero,#hero,[data-hero]')
      || heading.parentElement?.closest('[class*="hero"],[id*="hero"]');
    const roots = [heading.previousElementSibling, heading.parentElement?.previousElementSibling, wrapper?.firstElementChild];
    const candidates = new Set(roots.filter(el => el && (!wrapper || wrapper.contains(el))).flatMap(el => [el, ...el.querySelectorAll('*')]));
    for (const el of candidates) {
      if (!(el.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING) || el.contains(heading) || !visible(el)) continue;
      const above = bounds(el), below = bounds(heading);
      const gap = below.top - above.bottom;
      if (gap < 0 || gap > 48 || above.right <= below.left || above.left >= below.right) continue;
      const text = label(el);
      const css = getComputedStyle(el);
      const letters = text.match(/\p{L}/gu) ?? [];
      const capitals = text.match(/\p{Lu}/gu) ?? [];
      const upper = css.textTransform === 'uppercase' || (letters.length >= 4 && capitals.length >= letters.length * 0.8);
      const size = parseFloat(css.fontSize);
      const tracked = parseFloat(css.letterSpacing) >= Math.min(0.9, size * 0.08);
      const badge = ['Top', 'Right', 'Bottom', 'Left'].some(side => parseFloat(css['border' + side + 'Width']) > 0)
        || (parseFloat(css.borderRadius) > 0 && parseFloat(css.paddingLeft) > 0);
      if (text && upper && size <= 13.5 && (tracked || badge)) {
        flag('EYEBROW_ABOVE_HEADING', el, 'Uppercase micro-label above ' + heading.localName);
        break;
      }
    }
  }

  for (const el of elements) {
    const css = getComputedStyle(el);
    if (+css.columnCount > 1 && css.columnRuleStyle !== 'none') flag('BROADSHEET_GRID', el, 'Ruled text columns');
    if (el.childElementCount < 3 || el.closest('nav,footer') ||
        !el.closest('header,section,article,[class*="hero"],[class*="editorial"],[id*="hero"],[data-hero]')) continue;
    const columns = [...el.children].filter(visible).sort((a, b) => bounds(a).top - bounds(b).top || bounds(a).left - bounds(b).left);
    let streak = 1;
    for (let i = 1; i < columns.length; i++) {
      const [left, right] = columns.slice(i - 1, i + 1);
      const a = bounds(left), b = bounds(right);
      const ruled = getComputedStyle(left).borderRightWidth === '1px' || getComputedStyle(right).borderLeftWidth === '1px';
      streak = ruled && b.left >= a.right - 1 && Math.abs(a.width - b.width) <= 1
        && Math.abs(a.top - b.top) <= 1 && Math.abs(a.bottom - b.bottom) <= 1 ? streak + 1 : 1;
      if (streak === 3) { flag('BROADSHEET_GRID', el, 'Equal columns with full-height hairlines'); break; }
    }
  }

  const dateline = /\b(?:vol\.\s*(?:\d+|[ivxlcdm]+\b)|issue\s+no\.?(?:\s*\d+|\s*$)|(?:morning|evening|daily|weekly|first|final|weekend|city|print)\s+edition\b|edition\s*(?:[|·—–:#]|\d+)|^edition$)/i;
  for (const el of elements) {
    if (!el.matches('p,span,div,small,time,header,aside,li') || el.childElementCount && [...el.children].some(child => dateline.test(label(child)))) continue;
    const text = label(el);
    if (text.length <= 120 && dateline.test(text)) flag('BROADSHEET_GRID', el, 'Publication dateline', text);
  }

  // Preserve inline word boundaries without inspecting hidden drafts or changing page styles.
  function visibleText(el) {
    const css = getComputedStyle(el);
    if (css.display === 'none' || css.opacity === '0' || css.contentVisibility === 'hidden') return '';
    if (el.localName === 'br') return ' ';
    let text = '';
    for (const node of el.childNodes) {
      if (node.nodeType === Node.ELEMENT_NODE) text += visibleText(node);
      else if (node.nodeType === Node.TEXT_NODE && css.visibility === 'visible') text += node.data;
    }
    return css.display.startsWith('inline') || css.display === 'contents' ? text : ' ' + text + ' ';
  }
  const copy = clean(visibleText(document.body)).toLowerCase().replaceAll('’', "'");
  for (const phrase of phrases) {
    if (copy.includes(phrase)) flag('BANNED_COPY_TROPE', document.body, 'Banned copy: ' + phrase, phrase);
  }

  if (domain === 'starving-plumbers') {
    for (const link of all(document, 'header a,nav a').filter(el => !el.closest('footer'))) {
      const href = link.getAttribute('href') || '';
      const route = /\/(admin|field)(?:\/|$|[?#])/i;
      if (route.test(link.pathname) || route.test(label(link)) || /\b(office|admin|field|org agent)\b/i.test(label(link)))
        flag('STAFF_NAV_LEAK', link, 'Staff link in public navigation', label(link) + ' ' + href);
    }
  }
  const heading = elements.find(el => el.matches('h1'));
  const hero = heading?.closest('section,header,article,.hero,#hero,[data-hero]')
    || elements.find(el => el.matches('section,.hero,#hero,[data-hero]') && bounds(el).top < innerHeight)
    || heading?.closest('main') || document.body;
  for (const el of all(hero, 'a,button').filter(visible)) {
    if (el.closest('nav,footer') || bounds(el).top >= innerHeight || bounds(el).bottom <= 0) continue;
    const text = label(el);
    if (text.split(' ').length > (strict ? 4 : 5)) flag('CTA_TOO_LONG', el, 'Hero action exceeds word limit', text);
  }
  const width = document.documentElement.scrollWidth;
  if (width > innerWidth + 1) flag('HORIZONTAL_OVERFLOW', document.documentElement, 'Page exceeds viewport', width + 'px vs ' + innerWidth + 'px');
  return findings;
}

async function inspect(browser, url, viewport, options, report) {
  const page = await browser.newPage({ viewport: viewports[viewport], deviceScaleFactor: 1 });
  const record = (code, message, sample = '') => report.violations.push({ code, viewport, message, selector: '', sample });
  page.on('console', msg => { if (msg.type() === 'error') record('CONSOLE_ERROR', msg.text(), msg.location().url); });
  page.on('pageerror', error => record('PAGE_ERROR', error.message));
  const local = resource => [url, page.url()].some(base => new URL(resource).origin === new URL(base).origin);
  page.on('response', res => {
    if (res.status() >= 400 && (local(res.url()) || res.request().isNavigationRequest()))
      record('RESOURCE_ERROR', 'HTTP ' + res.status(), res.url());
  });
  page.on('requestfailed', req => {
    if (local(req.url())) record('RESOURCE_ERROR', req.failure()?.errorText || 'Request failed', req.url());
  });
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30_000 });
    await page.waitForFunction(() => document.fonts.status === 'loaded', undefined, { timeout: 10_000 });
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    if (options['screenshot-dir']) {
      await page.screenshot({ path: join(options['screenshot-dir'], viewport + '.png'), timeout: 10_000 });
    }
    const { domain, strict } = options;
    const phrases = domain === 'generic' ? bans.generic : [...bans.generic, ...bans[domain]];
    const findings = await page.evaluate(scan, { domain, strict, phrases });
    report.violations.push(...findings.map(finding => ({ ...finding, viewport })));
  } catch (error) { record('RENDER_ERROR', error.message); }
  finally { await page.close(); }
}

const report = { ok: false, url: '', domain: 'generic', viewports, violations: [], summary: '' };
let browser, server;
try {
  const { positionals, values } = parseArgs({ allowPositionals: true, options: {
    domain: { type: 'string', default: 'generic' }, json: { type: 'boolean' }, strict: { type: 'boolean' },
    'screenshot-dir': { type: 'string' },
  } });
  if (positionals.length !== 1 || !Object.hasOwn(bans, values.domain))
    throw new Error('Usage: anti-slop-lint.mjs <url-or-file> [--domain generic|mistystep|starving-plumbers] [--json] [--strict] [--screenshot-dir <dir>]');
  report.domain = values.domain;
  report.url = positionals[0];
  let url = report.url;
  if (!/^https?:\/\//i.test(url)) ({ server, url } = await serve(resolve(url)));
  if (values['screenshot-dir']) await mkdir(values['screenshot-dir'], { recursive: true });
  browser = await launch();
  for (const viewport of Object.keys(viewports)) await inspect(browser, url, viewport, values, report);
} catch (error) {
  report.violations.push({ code: 'GATE_ERROR', viewport: 'setup', message: error.message, selector: '', sample: '' });
} finally {
  await browser?.close();
  server?.closeAllConnections();
  server?.close();
}
report.ok = report.violations.length === 0;
report.summary = report.ok ? 'Both viewports passed.' : report.violations.length + ' violation(s).';
console.log(process.argv.includes('--json') ? JSON.stringify(report) :
  [...report.violations.map(v => [v.viewport, v.code, v.message, v.selector, v.sample].filter(Boolean).join(' | ')), report.summary].join('\n'));
process.exitCode = Number(!report.ok);
