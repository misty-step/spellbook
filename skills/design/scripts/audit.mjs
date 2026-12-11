#!/usr/bin/env node
// Visual anti-slop gate: measures the rendered page, not the source.
// Eyebrows, word budget, primary-task fold position (default and with secondary panels open),
// tabular currency, nested cards, rounded-card stripes, theme <select>s, glyph icons, 44px mobile tap
// targets, CLS, overflow, external fonts and runtime errors.
import { existsSync } from 'node:fs';
import { mkdir, readFile, realpath, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire, globalPaths } from 'node:module';
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const USAGE = `Usage: audit.mjs <url-or-file> [options]
  --json                    print the JSON report
  --out <file>              also write the JSON report to a file
  --screenshot-dir <dir>    save <label>-<viewport>-<state>.png fold captures (+ -full.png)
  --label <name>            capture/report label (default: host or file name)
  --viewport <name>         desktop|mobile (repeatable; default both)
  --setup <text|css>        click before measuring, e.g. a tab (repeatable, in order)
  --primary <css>           primary task container (default: [data-primary-task], then Inbox/Requests)
  --toggle <text|css>       secondary panel toggle measured as an extra state (repeatable;
                            default: [data-secondary-toggle], then a visible Crew/Team control)
  --word-budget <n>         max visible words above the fold (default 140)
  --page-word-budget <n>    max visible words on the whole page (default 400)
  --primary-max <ratio>     max primary-task top / viewport height in every state (default 0.40)
  --headed                  run headed Chrome (needs DISPLAY)
  --header "Name: value"    request header sent only to the audited origin (repeatable;
                            VISUAL_ANTISLOP_HEADERS env adds newline-separated headers)`;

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

// Serialized into the page. Locates a visible element by CSS selector, else by its visible label.
function locate({ target, fallback }) {
  const visible = el => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && el.getClientRects().length;
  const label = el => (el.innerText || el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
  const controls = () => [...document.querySelectorAll('button,summary,a,[role=button],[role=tab],[aria-expanded]')].filter(visible);
  let el = null, how = '';
  if (target) {
    try { el = [...document.querySelectorAll(target)].find(visible); how = 'css'; } catch {}
    if (!el) {
      const words = target.trim().toLowerCase();
      el = controls().find(c => label(c).toLowerCase() === words)
        || controls().find(c => label(c).toLowerCase().startsWith(words))
        || controls().find(c => new RegExp('\\b' + words.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(label(c)));
      how = 'text';
    }
  } else if (fallback) {
    el = [...document.querySelectorAll('[data-secondary-toggle]')].find(visible);
    how = 'data-secondary-toggle';
    if (!el) { el = controls().find(c => /\b(crew|team)\b/i.test(label(c)) && (c.hasAttribute('aria-expanded') || c.localName === 'summary')); how = 'auto:crew'; }
  }
  if (!el) return null;
  document.querySelectorAll('[data-vas-target]').forEach(x => x.removeAttribute('data-vas-target'));
  el.setAttribute('data-vas-target', '');
  return { how, label: label(el).slice(0, 60), expanded: el.getAttribute('aria-expanded') ?? (el.localName === 'summary' ? String(el.parentElement?.open) : null) };
}

// Serialized into the page. Every metric is measured on the rendered DOM at scroll 0.
function measure({ primary }) {
  const vw = innerWidth, vh = innerHeight;
  const clean = s => s.replace(/\s+/g, ' ').trim();
  const visible = el => el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true });
  const rect = el => el.getBoundingClientRect();
  const round = n => Math.round(n * 10) / 10;
  const path = el => {
    const parts = [];
    for (let node = el; node && node !== document.documentElement; node = node.parentElement) {
      if (node.id) { parts.unshift('#' + CSS.escape(node.id)); break; }
      parts.unshift(node.localName + (node.classList[0] ? '.' + CSS.escape(node.classList[0]) : ''));
    }
    return parts.slice(-4).join(' > ');
  };
  const alpha = color => { const m = color.match(/rgba?\(([^)]+)\)/); if (!m) return 1; const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? parseFloat(p[3]) : 1; };

  // Clip rectangles: overflow hidden/clip always clips; scrollers clip only what is "above the fold".
  const clipCache = new Map();
  function clips(el) {
    if (!el || el === document.body || el === document.documentElement) return { hard: [-1e9, -1e9, 1e9, 1e9], soft: [-1e9, -1e9, 1e9, 1e9] };
    if (clipCache.has(el)) return clipCache.get(el);
    const up = clips(el.parentElement);
    const css = getComputedStyle(el);
    let { hard, soft } = up;
    // Per axis: hidden/clip (or paint containment) always hides; auto/scroll hides only from the fold.
    const r = rect(el), paint = css.contain.includes('paint');
    const cut = (a, x, y) => [x ? Math.max(a[0], r.left) : a[0], y ? Math.max(a[1], r.top) : a[1], x ? Math.min(a[2], r.right) : a[2], y ? Math.min(a[3], r.bottom) : a[3]];
    const hides = v => paint || v === 'hidden' || v === 'clip';
    hard = cut(hard, hides(css.overflowX), hides(css.overflowY));
    soft = cut(soft, css.overflowX !== 'visible' || paint, css.overflowY !== 'visible' || paint);
    const out = { hard, soft };
    clipCache.set(el, out);
    return out;
  }
  const area = (r, c) => Math.max(0, Math.min(r.right, c[2]) - Math.max(r.left, c[0])) * Math.max(0, Math.min(r.bottom, c[3]) - Math.max(r.top, c[1]));

  // 1. Words: every visible token with a letter or digit, positioned by its own range.
  const skip = new Set(['script', 'style', 'noscript', 'template', 'title', 'textarea', 'option']);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const tokens = [];
  const visibleCache = new Map();
  for (let node; (node = walker.nextNode());) {
    const parent = node.parentElement;
    if (!parent || skip.has(parent.localName) || parent.closest('svg')) continue;
    if (!visibleCache.has(parent)) visibleCache.set(parent, visible(parent) && parseFloat(getComputedStyle(parent).fontSize) >= 6);
    if (!visibleCache.get(parent)) continue;
    const { hard, soft } = clips(parent);
    for (const m of node.data.matchAll(/\S+/g)) {
      if (!/[\p{L}\p{N}]/u.test(m[0])) continue;
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      const r = range.getBoundingClientRect();
      if (r.width < 1 || r.height < 1 || area(r, hard) < 4) continue;
      const fold = [Math.max(0, soft[0]), Math.max(0, soft[1]), Math.min(vw, soft[2]), Math.min(vh, soft[3])];
      tokens.push({ text: m[0], parent, above: area(r, fold) >= 0.5 * r.width * r.height, rects: [...range.getClientRects()] });
    }
  }
  const words = { above_fold: tokens.filter(t => t.above).length, page: tokens.length };

  // 2. Eyebrows: tiny uppercase / tracked / small-caps labels sitting directly above a heading or title.
  const all = [...document.body.querySelectorAll('*')].filter(el => !skip.has(el.localName) && !el.closest('svg') && visible(el) && el.getClientRects().length);
  const ownText = el => clean([...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join(' '));
  const textEls = all.filter(el => ownText(el) || el.matches('h1,h2,h3,h4,[role=heading]'));
  const styleOf = new Map(textEls.map(el => [el, getComputedStyle(el)]));
  const size = el => parseFloat(styleOf.get(el).fontSize);
  const isMicroLabel = el => {
    const css = styleOf.get(el), text = clean(el.innerText || '');
    if (!text || text.split(' ').length > 8 || size(el) > 14.5) return false;
    const letters = text.match(/\p{L}/gu) ?? [], caps = text.match(/\p{Lu}/gu) ?? [];
    const upper = css.textTransform === 'uppercase' || (letters.length >= 3 && caps.length >= letters.length * 0.8);
    const tracked = parseFloat(css.letterSpacing) >= 0.05 * size(el);
    return upper || tracked || /small-caps|all-small-caps/.test(css.fontVariantCaps);
  };
  const isTitle = el => {
    if (el.matches('h1,h2,h3,h4,[role=heading]')) return clean(el.innerText || '').length > 0;
    const css = styleOf.get(el), text = ownText(el);
    return text.split(' ').length <= 14 && (size(el) >= 20 || (size(el) >= 15 && parseInt(css.fontWeight) >= 600));
  };
  const titles = textEls.filter(isTitle);
  const eyebrows = [];
  const microLabels = textEls.filter(el => isMicroLabel(el) && !el.closest('button,a,[role=button],[role=tab],label,code,pre,kbd,samp') && !el.matches('h1,h2,h3,h4') || (el.matches('h1,h2,h3,h4') && isMicroLabel(el)));
  for (const label of microLabels) {
    const a = rect(label);
    let best = null;
    for (const title of titles) {
      if (title === label || title.contains(label) || label.contains(title) || !(label.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
      const b = rect(title);
      const gap = b.top - a.bottom;
      const overlap = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      if (gap < -2 || gap > Math.max(28, size(title) * 0.9) || overlap < Math.min(a.width, b.width) * 0.3) continue;
      if (size(title) < size(label) * 1.15 && parseInt(styleOf.get(title).fontWeight) <= parseInt(styleOf.get(label).fontWeight)) continue;
      if (!best || gap < best.gap) best = { title, gap };
    }
    if (best) eyebrows.push({ text: clean(label.innerText).slice(0, 60), above: (best.title.localName.match(/^h\d$/) ? best.title.localName : 'title') + ': ' + clean(best.title.innerText).slice(0, 50), y: Math.round(a.top + scrollY), selector: path(label) });
  }
  const microHeadings = textEls.filter(el => el.matches('h1,h2,h3,h4,h5,h6') && isMicroLabel(el)).length;

  // 3. Currency and metric typography.
  const tabular = el => { const css = getComputedStyle(el); return css.fontVariantNumeric.includes('tabular-nums') || /["']tnum["'](?!\s+0|\s+off)/.test(css.fontFeatureSettings); };
  const money = /(?:[$€£¥]\s?\d[\d,]*(?:\.\d+)?(?:\s?[kKmM]\b)?|\b\d[\d,]*(?:\.\d{2})?\s?(?:USD|EUR|GBP)\b)/g;
  const metric = /^[+\-−]?[$€£]?\d[\d,.]*\s?(?:%|[kKmM]|\/\s?\d+)?$|^\d{1,2}:\d{2}(?::\d{2})?$/;
  const currency = [], metrics = [];
  for (const t of tokens) {
    // Re-match currency within the token's text node so "$4,500" split by spaces still reads as one figure.
    if (money.test(t.text)) {
      money.lastIndex = 0;
      const css = getComputedStyle(t.parent);
      const tops = new Set(t.rects.filter(r => r.width > 0).map(r => Math.round(r.top)));
      currency.push({ text: t.text.replace(/[^\d$€£¥.,kKmM]/g, ''), tabular: tabular(t.parent), wrapped: tops.size > 1, size: parseFloat(css.fontSize), weight: parseInt(css.fontWeight), y: Math.round(t.rects[0].top + scrollY), selector: path(t.parent) });
    }
    money.lastIndex = 0;
  }
  for (const el of textEls) {
    const text = clean(el.innerText || '');
    if (!ownText(el) || el.childElementCount || !metric.test(text) || money.test(text)) { money.lastIndex = 0; continue; }
    money.lastIndex = 0;
    metrics.push({ text, tabular: tabular(el), y: Math.round(rect(el).top + scrollY), selector: path(el) });
  }
  const pct = list => list.length ? round(100 * list.filter(x => x.tabular).length / list.length) : 100;
  const styles = new Set(currency.map(c => c.size + '/' + c.weight));

  // 4. Nested cards: framed boxes (border on 3+ sides, shadow, or filled + rounded) inside another framed box.
  const bg = el => { const css = getComputedStyle(el); return alpha(css.backgroundColor) > 0.05 ? css.backgroundColor : null; };
  const isCard = el => {
    if (el.matches('input,select,textarea,img,svg,video,canvas,iframe,hr,table,tr,td,th,code,kbd,samp') ) return false;
    if (getComputedStyle(el).display === 'inline') return false; // inline boxes wrap text; they are never cards
    const r = rect(el);
    if (r.width < 120 || r.height < 48 || r.width >= vw - 4) return false;
    if (el.matches('button,a,[role=button],[role=tab],label') && r.height < 56) return false;
    const css = getComputedStyle(el);
    const sides = ['Top', 'Right', 'Bottom', 'Left'].filter(s => parseFloat(css['border' + s + 'Width']) >= 1 && css['border' + s + 'Style'] !== 'none' && alpha(css['border' + s + 'Color']) > 0.05).length;
    const shadow = css.boxShadow !== 'none' && [...css.boxShadow.matchAll(/(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/g)].some(m => +m[3] >= 2) && !/inset/.test(css.boxShadow);
    let parentBg = null;
    for (let p = el.parentElement; p && !parentBg; p = p.parentElement) parentBg = bg(p);
    const filled = bg(el) && bg(el) !== parentBg && parseFloat(css.borderTopLeftRadius) >= 4;
    const padded = Math.max(parseFloat(css.paddingTop), parseFloat(css.paddingLeft)) >= 8;
    const rounded = parseFloat(css.borderTopLeftRadius) >= 4;
    return (sides >= 3 && (rounded || padded)) || (shadow && (rounded || padded)) || (filled && padded);
  };
  const cards = all.filter(isCard);
  const cardSet = new Set(cards);
  const nested = cards.filter(card => { for (let p = card.parentElement; p; p = p.parentElement) if (cardSet.has(p)) return true; return false; });

  // 5. Primary task position (document coordinates; the page is scrolled to 0).
  let primaryEl = null, primaryHow = null;
  const pick = (how, el) => { if (!primaryEl && el) { primaryEl = el; primaryHow = how; } };
  if (primary) { try { pick('css:' + primary, [...document.querySelectorAll(primary)].find(visible)); } catch {} }
  pick('[data-primary-task]', [...document.querySelectorAll('[data-primary-task]')].find(visible));
  const task = /\b(inbox|requests|needs you)\b/i;
  pick('landmark-label', all.find(el => el.matches('nav,section,aside,ul,ol,[role=region],[role=list],[role=tabpanel],[role=feed]') && task.test(el.getAttribute('aria-label') || '')));
  const heading = all.find(el => el.matches('h1,h2,h3,[role=heading]') && task.test(clean(el.innerText || el.textContent)));
  pick('heading-text', heading && (heading.closest('section,article,nav,[role=region]') || heading));
  // Marketing/pitch surfaces without an inbox: the first short action after the h1.
  const h1 = all.find(el => el.matches('h1') && rect(el).width > 1);
  pick('primary-cta', h1 && all.find(el => el.matches('a[href],button') && !el.closest('nav,header,footer')
    && (h1.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) && clean(el.innerText || '').split(' ').length <= 6 && clean(el.innerText || '')));
  const pr = primaryEl && rect(primaryEl);
  const primaryTask = pr ? { found: true, how: primaryHow, selector: path(primaryEl), y_px: Math.round(pr.top + scrollY), y_ratio: Math.round((pr.top + scrollY) / vh * 1000) / 1000, label: clean(primaryEl.innerText || primaryEl.getAttribute('aria-label') || '').slice(0, 50) } : { found: false };

  // 6. Theme pickers must be one icon-only cycle button, never a <select>.
  const themeWords = /\b(theme|appearance|colou?r[- ]?scheme|dark[- ]?mode|light[- ]?mode)\b/i;
  const selectLabel = el => [el.id, el.name, el.className, el.getAttribute('aria-label'), ...[...(el.labels || [])].map(l => l.innerText)].filter(Boolean).join(' ');
  const themeSelects = [...document.querySelectorAll('select')].filter(el => {
    const options = [...el.options].map(o => clean(o.textContent).toLowerCase());
    return themeWords.test(selectLabel(el)) || (options.some(o => /\blight\b/.test(o)) && options.some(o => /\bdark\b/.test(o)));
  }).map(path);

  // 7. Raw Unicode glyphs standing in for drawn icons (moons, suns, half-discs, hamburger, gear, close).
  const glyphRe = /[\u2600\u2601\u263C\u263D\u263E\u25D0-\u25D3\u2630\u2699\u2715\u2716\u{1F311}-\u{1F31E}]/u;
  const glyphIcons = [];
  for (const el of all) {
    if (el.closest('code,pre,kbd,samp')) continue; // a glyph quoted as text is not an icon
    const own = ownText(el);
    const pseudo = ['::before', '::after'].map(p => getComputedStyle(el, p).content).filter(c => c && c !== 'none' && c !== 'normal').join(' ');
    const hit = (own.match(glyphRe) || pseudo.match(glyphRe));
    if (hit) glyphIcons.push({ glyph: hit[0], selector: path(el) });
  }

  // 8. Accent stripes on rounded cards: a one-sided thick border or a flat inset side shadow.
  const stripes = [];
  for (const el of all) {
    const css = getComputedStyle(el);
    if (parseFloat(css.borderTopLeftRadius) < 2 && parseFloat(css.borderTopRightRadius) < 2 && parseFloat(css.borderBottomLeftRadius) < 2) continue;
    const w = s => (css['border' + s + 'Style'] === 'none' || alpha(css['border' + s + 'Color']) <= 0.05) ? 0 : parseFloat(css['border' + s + 'Width']);
    const [top, right, bottom, left] = ['Top', 'Right', 'Bottom', 'Left'].map(w);
    const side = Math.max(left, right), cross = Math.max(top, bottom);
    const borderStripe = side >= 2 && side > cross + 0.5 && Math.min(left, right) < side;
    const insetStripe = css.boxShadow !== 'none' && [...css.boxShadow.matchAll(/(-?[\d.]+)px (-?[\d.]+)px ([\d.]+)px(?: (-?[\d.]+)px)?(?=[^,]*inset)/g)]
      .some(m => Math.abs(+m[1]) >= 2 && +m[2] === 0 && +m[3] === 0 && +(m[4] || 0) === 0);
    if (borderStripe || insetStripe) stripes.push({ how: borderStripe ? 'border' : 'inset-shadow', selector: path(el) });
  }

  // 9. Tap targets: every interactive control at least 44x44 CSS px (inline links inside running text are exempt).
  const interactive = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=link],[tabindex]:not([tabindex="-1"])';
  const smallTargets = [];
  for (const el of document.querySelectorAll(interactive)) {
    if (!visible(el) || !el.getClientRects().length || el.closest('[inert],[aria-hidden=true]')) continue;
    const css = getComputedStyle(el);
    // WCAG 2.5.8 inline exception: an inline target sharing its line box with other text in the same block.
    const inlineInText = css.display === 'inline' && clean(el.parentElement?.textContent || '').length > clean(el.textContent || '').length;
    if (inlineInText) continue;
    const r = rect(el);
    if (r.width < 44 - 0.5 || r.height < 44 - 0.5) smallTargets.push({ selector: path(el), width: round(r.width), height: round(r.height), label: clean(el.innerText || el.getAttribute('aria-label') || '').slice(0, 30) });
  }

  const fonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, ''));
  return {
    words, eyebrows: { count: eyebrows.length, items: eyebrows, micro_label_headings: microHeadings, tracked_micro_labels: microLabels.length },
    currency: { count: currency.length, tabular_pct: pct(currency), missing: currency.filter(c => !c.tabular).length, wrapped: currency.filter(c => c.wrapped).length, size_weight_variants: styles.size, items: currency.slice(0, 60) },
    metrics: { count: metrics.length, tabular_pct: pct(metrics), missing: metrics.filter(m => !m.tabular).length, items: metrics.slice(0, 60) },
    dollar_metric_tabular_pct: pct([...currency, ...metrics]),
    cards: { count: cards.length, nested: nested.length, nested_items: nested.slice(0, 20).map(path) },
    primary_task: primaryTask,
    theme_selects: themeSelects,
    glyph_icons: glyphIcons.slice(0, 20),
    card_stripes: stripes.slice(0, 20),
    small_tap_targets: smallTargets.slice(0, 40),
    overflow_px: Math.max(0, document.documentElement.scrollWidth - vw, document.body.scrollWidth - vw),
    page_height_px: document.documentElement.scrollHeight,
    loaded_font_faces: [...new Set(fonts)],
  };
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

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo(0, 0);
    await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
  await page.waitForTimeout(400);
}

// Scroll the document and every large inner scroller end to end so scroll-revealed copy is counted, then return to top.
async function reveal(page) {
  await page.evaluate(async () => {
    const pause = ms => new Promise(done => setTimeout(done, ms));
    const scrollers = [document.scrollingElement, ...[...document.querySelectorAll('body *')].filter(el => {
      const css = getComputedStyle(el);
      return /auto|scroll/.test(css.overflowY) && el.scrollHeight > el.clientHeight + 40 && el.clientHeight > innerHeight * 0.5;
    })];
    for (const el of scrollers) {
      for (let y = 0, steps = 0; y < el.scrollHeight && steps < 60; y += innerHeight * 0.7, steps++) { el.scrollTop = y; await pause(60); }
      el.scrollTop = el.scrollHeight; await pause(150);
      el.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  });
  await settle(page);
}

async function audit(browser, target, viewportName, opts, report) {
  const viewport = VIEWPORTS[viewportName];
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: viewportName === 'mobile', hasTouch: viewportName === 'mobile' });
  const origin = new URL(target).origin;
  const extra = headersFrom(opts.header);
  if (Object.keys(extra).length) {
    await context.route('**/*', route => new URL(route.request().url()).origin === origin
      ? route.continue({ headers: { ...route.request().headers(), ...extra } }) : route.continue());
  }
  await context.addInitScript(() => {
    window.__vasCLS = 0;
    new PerformanceObserver(list => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__vasCLS += e.value; })
      .observe({ type: 'layout-shift', buffered: true });
  });
  const page = await context.newPage();
  const run = { viewport: viewportName, size: viewport, errors: [], font_requests: [], external_font_requests: [], states: {} };
  page.on('console', m => { if (m.type() === 'error') run.errors.push({ kind: 'console', text: m.text().slice(0, 200) }); });
  page.on('pageerror', e => run.errors.push({ kind: 'page', text: e.message.slice(0, 200) }));
  page.on('response', r => { if (r.status() >= 400) run.errors.push({ kind: 'http', text: r.status() + ' ' + r.url().slice(0, 160) }); });
  page.on('requestfailed', r => run.errors.push({ kind: 'request', text: (r.failure()?.errorText || 'failed') + ' ' + r.url().slice(0, 160) }));
  page.on('request', r => {
    const url = r.url();
    if (url.startsWith('data:')) return;
    const fontish = r.resourceType() === 'font' || /fonts\.(googleapis|gstatic)\.com|use\.typekit\.net|fonts\.bunny\.net|fontshare\.com/.test(url);
    if (!fontish) return;
    run.font_requests.push(url.slice(0, 160));
    if (new URL(url).origin !== origin) run.external_font_requests.push(url.slice(0, 160));
  });
  const shot = async (state, full) => {
    if (!opts['screenshot-dir']) return null;
    const file = join(opts['screenshot-dir'], `${opts.label}-${viewportName}-${state}${full ? '-full' : ''}.png`);
    await page.screenshot({ path: file, fullPage: !!full, timeout: 20_000 });
    return basename(file);
  };
  try {
    await page.goto(target, { waitUntil: 'networkidle', timeout: 45_000 });
    run.final_url = page.url();
    await settle(page);
    for (const step of opts.setup || []) {
      const found = await page.evaluate(locate, { target: step });
      if (!found) { run.errors.push({ kind: 'setup', text: 'Setup target not found: ' + step }); continue; }
      await page.click('[data-vas-target]', { timeout: 5_000 });
      await settle(page);
    }
    await page.waitForTimeout(600);
    run.cls = await page.evaluate(() => Math.round(window.__vasCLS * 1e6) / 1e6);
    await reveal(page);
    const record = async state => {
      const metrics = await page.evaluate(measure, { primary: opts.primary });
      metrics.screenshot = await shot(state);
      if (state === 'default') metrics.screenshot_full = await shot(state, true);
      run.states[state] = metrics;
    };
    await record('default');
    const toggles = opts.toggle?.length ? opts.toggle : [null];
    for (const t of toggles) {
      const found = await page.evaluate(locate, { target: t, fallback: !t });
      if (!found) { if (t) run.errors.push({ kind: 'toggle', text: 'Toggle not found: ' + t }); continue; }
      await page.click('[data-vas-target]', { timeout: 5_000 });
      await settle(page);
      const after = await page.evaluate(() => document.querySelector('[data-vas-target]')?.getAttribute('aria-expanded') ?? null);
      const name = 'toggle-' + found.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) + (after === 'true' ? '-open' : after === 'false' ? '-closed' : '');
      await record(name);
      run.states[name].toggle = { ...found, expanded_after: after };
    }
    run.cls_after_interaction = await page.evaluate(() => Math.round(window.__vasCLS * 1e6) / 1e6);
  } catch (error) {
    run.errors.push({ kind: 'render', text: error.message.split('\n')[0] });
  } finally {
    await context.close();
  }
  report.runs[viewportName] = run;
}

function judge(report, opts) {
  const v = [];
  const add = (code, viewport, state, message, value) => v.push({ code, viewport, state, message, value });
  for (const [vp, run] of Object.entries(report.runs)) {
    for (const e of run.errors) add(e.kind === 'http' || e.kind === 'request' ? 'HTTP_ERROR' : e.kind.toUpperCase() + '_ERROR', vp, null, e.text);
    if (run.cls > opts.clsMax) add('CLS', vp, 'default', `CLS ${run.cls} > ${opts.clsMax}`, run.cls);
    if (run.external_font_requests.length) add('EXTERNAL_FONT', vp, null, run.external_font_requests.length + ' external font request(s)', run.external_font_requests);
    for (const [state, m] of Object.entries(run.states)) {
      if (m.eyebrows.count) add('EYEBROW_ABOVE_HEADING', vp, state, m.eyebrows.count + ' eyebrow(s): ' + m.eyebrows.items.slice(0, 4).map(e => e.text).join(' | '), m.eyebrows.count);
      if (m.words.above_fold > opts.wordBudget) add('ABOVE_FOLD_WORD_BUDGET', vp, state, `${m.words.above_fold} words above the fold > ${opts.wordBudget}`, m.words.above_fold);
      if (state === 'default' && m.words.page > opts.pageWordBudget) add('PAGE_WORD_BUDGET', vp, state, `${m.words.page} visible words > ${opts.pageWordBudget}`, m.words.page);
      if (!m.primary_task.found) add('PRIMARY_TASK_NOT_FOUND', vp, state, 'No [data-primary-task], --primary, or Inbox/Requests container');
      else if (m.primary_task.y_ratio >= opts.primaryMax) add('PRIMARY_TASK_BELOW_FOLD', vp, state, `primary task top at ${m.primary_task.y_px}px = ${Math.round(m.primary_task.y_ratio * 100)}% of viewport >= ${Math.round(opts.primaryMax * 100)}%`, m.primary_task.y_ratio);
      if (m.dollar_metric_tabular_pct < 100) add('TABULAR_NUMS_MISSING', vp, state, `${m.currency.missing} currency + ${m.metrics.missing} metric figure(s) without tabular-nums (${m.dollar_metric_tabular_pct}% tabular)`, m.dollar_metric_tabular_pct);
      if (m.currency.wrapped) add('CURRENCY_WRAPPED', vp, state, m.currency.wrapped + ' currency figure(s) break across lines', m.currency.wrapped);
      if (m.cards.nested) add('NESTED_CARD', vp, state, m.cards.nested + ' card(s) inside cards', m.cards.nested);
      if (m.theme_selects.length) add('THEME_SELECT', vp, state, `theme picker is a <select> (${m.theme_selects[0]}); use one icon-only System/Light/Dark cycle button`, m.theme_selects.length);
      if (m.glyph_icons.length) add('GLYPH_ICON', vp, state, `${m.glyph_icons.length} raw glyph icon(s): ${m.glyph_icons.slice(0, 4).map(g => g.glyph + ' ' + g.selector).join(' | ')}`, m.glyph_icons.length);
      if (m.card_stripes.length) add('CARD_SIDE_STRIPE', vp, state, `${m.card_stripes.length} rounded box(es) with a one-sided accent stripe: ${m.card_stripes.slice(0, 3).map(s => s.selector).join(' | ')}`, m.card_stripes.length);
      if (vp === 'mobile' && m.small_tap_targets.length) add('TAP_TARGET_SMALL', vp, state, `${m.small_tap_targets.length} control(s) under 44x44px: ${m.small_tap_targets.slice(0, 3).map(s => `${s.selector} ${s.width}x${s.height}`).join(' | ')}`, m.small_tap_targets.length);
      if (m.overflow_px > 0) add('HORIZONTAL_OVERFLOW', vp, state, m.overflow_px + 'px horizontal overflow', m.overflow_px);
    }
  }
  return v;
}

function summarize(report) {
  const rows = {};
  for (const [vp, run] of Object.entries(report.runs)) {
    const states = Object.values(run.states);
    const d = run.states.default;
    if (!d) continue;
    const ys = states.filter(s => s.primary_task.found).map(s => s.primary_task.y_ratio);
    rows[vp] = {
      eyebrows: Math.max(...states.map(s => s.eyebrows.count)),
      tracked_micro_labels: Math.max(...states.map(s => s.eyebrows.tracked_micro_labels)),
      words_above_fold: d.words.above_fold,
      words_page: d.words.page,
      currency_count: d.currency.count,
      currency_tabular_pct: d.currency.tabular_pct,
      dollar_metric_tabular_pct: Math.min(...states.map(s => s.dollar_metric_tabular_pct)),
      dollar_metric_missing_pct: Math.round((100 - Math.min(...states.map(s => s.dollar_metric_tabular_pct))) * 10) / 10,
      primary_task_y_px: Object.fromEntries(Object.entries(run.states).map(([k, s]) => [k, s.primary_task.found ? s.primary_task.y_px : null])),
      primary_task_y_ratio: Object.fromEntries(Object.entries(run.states).map(([k, s]) => [k, s.primary_task.found ? s.primary_task.y_ratio : null])),
      primary_task_y_ratio_worst: ys.length === states.length ? Math.max(...ys) : null,
      cards: d.cards.count,
      nested_cards: Math.max(...states.map(s => s.cards.nested)),
      cls: run.cls,
      overflow_px: Math.max(...states.map(s => s.overflow_px)),
      external_font_requests: run.external_font_requests.length,
      errors: run.errors.length,
    };
  }
  return rows;
}

const { positionals, values } = parseArgs({ allowPositionals: true, options: {
  json: { type: 'boolean' }, out: { type: 'string' }, 'screenshot-dir': { type: 'string' }, label: { type: 'string' },
  viewport: { type: 'string', multiple: true }, setup: { type: 'string', multiple: true }, primary: { type: 'string' },
  toggle: { type: 'string', multiple: true }, 'word-budget': { type: 'string', default: '140' },
  'page-word-budget': { type: 'string', default: '400' }, 'primary-max': { type: 'string', default: '0.40' },
  'cls-max': { type: 'string', default: '0.01' }, headed: { type: 'boolean' }, header: { type: 'string', multiple: true },
  help: { type: 'boolean', short: 'h' },
} });
if (values.help || positionals.length !== 1) { console.log(USAGE); process.exit(values.help ? 0 : 2); }

const opts = { ...values, wordBudget: +values['word-budget'], pageWordBudget: +values['page-word-budget'],
  primaryMax: +values['primary-max'], clsMax: +values['cls-max'] };
const viewportNames = values.viewport?.length ? values.viewport : Object.keys(VIEWPORTS);
const report = { tool: 'design/scripts/audit.mjs', version: 1, ok: false, input: positionals[0], audited_at: new Date().toISOString(),
  thresholds: { eyebrows: 0, above_fold_words: opts.wordBudget, page_words: opts.pageWordBudget, primary_task_y_ratio_lt: opts.primaryMax,
    dollar_metric_tabular_pct: 100, nested_cards: 0, cls_max: opts.clsMax, overflow_px: 0, external_font_requests: 0 },
  options: { setup: values.setup || [], toggle: values.toggle || ['auto'], primary: values.primary || 'auto', headed: !!values.headed },
  runs: {}, summary: {}, violations: [] };
let browser, server;
try {
  if (viewportNames.some(n => !VIEWPORTS[n])) throw new Error('Unknown viewport; use desktop or mobile.');
  let url = positionals[0];
  if (!/^https?:\/\//i.test(url)) ({ server, url } = await serve(resolve(url)));
  opts.label = values.label || (/^https?:/i.test(positionals[0]) ? new URL(url).pathname.split('/').filter(Boolean).slice(-1)[0] || new URL(url).host : basename(positionals[0], extname(positionals[0])));
  if (opts['screenshot-dir']) await mkdir(opts['screenshot-dir'], { recursive: true });
  browser = await launch(values.headed);
  report.browser = browser.version();
  for (const name of viewportNames) await audit(browser, url, name, opts, report);
} catch (error) {
  report.violations.push({ code: 'GATE_ERROR', viewport: null, state: null, message: error.message });
} finally {
  await browser?.close();
  server?.closeAllConnections();
  server?.close();
}
report.summary = summarize(report);
report.violations.push(...judge(report, opts));
report.ok = report.violations.length === 0;
const text = JSON.stringify(report, null, 2);
if (values.out) await writeFile(values.out, text + '\n');
console.log(values.json ? text : [
  ...report.violations.map(v => [v.viewport, v.state, v.code, v.message].filter(Boolean).join(' | ')),
  ...Object.entries(report.summary).map(([vp, s]) => `${vp}: eyebrows=${s.eyebrows} words=${s.words_above_fold}/${s.words_page} tabular=${s.dollar_metric_tabular_pct}% primary_y=${s.primary_task_y_ratio_worst} nested=${s.nested_cards} cls=${s.cls} overflow=${s.overflow_px} ext_fonts=${s.external_font_requests}`),
  report.ok ? 'PASS' : `FAIL: ${report.violations.length} violation(s)`].join('\n'));
process.exitCode = report.ok ? 0 : 1;
