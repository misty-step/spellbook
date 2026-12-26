#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const viewport = { width: 390, height: 844 };
const usage = 'Usage: node scripts/check-mobile-fold.mjs [--json] report.html [more.html ...]';

async function launch() {
  const require = createRequire(import.meta.url);
  for (const name of ['playwright', 'playwright-core']) {
    let entry;
    try { entry = require.resolve(name, { paths: [import.meta.dirname, process.cwd()] }); }
    catch { continue; }
    const { chromium } = require(entry);
    const executablePath = process.env.CHROME_PATH ||
      ['/usr/bin/google-chrome', '/usr/bin/chromium', chromium.executablePath()].find(existsSync);
    if (executablePath) return chromium.launch({ executablePath });
  }
  throw new Error('Install playwright and Chrome (or set CHROME_PATH).');
}

// Runs in Chrome. Use rendered text positions, including visible <summary> text,
// so empty wrappers, hidden desktop variants and collapsed evidence cannot qualify.
function inspect({ width, height }) {
  const errors = [];
  const all = selector => [...document.querySelectorAll(selector)];
  const clean = text => text.replace(/\s+/g, ' ').trim();
  function visible(el) {
    // Chrome can return line boxes for text directly inside a closed details.
    for (let d = el.closest('details:not([open])'); d; d = d.parentElement?.closest('details:not([open])')) {
      if (!d.querySelector(':scope > summary')?.contains(el)) return false;
    }
    return el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  }
  const inFrame = r => r.width > 0 && r.height > 0 && r.right > 0 && r.left < width && r.bottom > 0;
  const fits = r => r.top >= 0 && r.bottom <= height && r.left >= 0 && r.right <= width;
  // A line inside a clipped or independently scrolling panel may have a
  // perfectly good page coordinate even when it's impossible to read.
  function clipped(el, rect) {
    for (let parent = el; parent && parent !== document.body; parent = parent.parentElement) {
      const style = getComputedStyle(parent);
      if (style.overflowY === 'visible' || style.display === 'inline') continue;
      const box = parent.getBoundingClientRect();
      if (rect.top >= box.bottom || rect.bottom <= box.top) return true;
    }
    return false;
  }
  const before = (a, b) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
  if (document.documentElement.clientWidth !== width || visualViewport.scale !== 1) {
    errors.push('Use a device-width viewport at initial-scale=1.');
  }

  const runs = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const el = node.parentElement;
    if (!node.data.trim() || !visible(el)) continue;
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter(r => inFrame(r) && !clipped(el, r));
    if (rects.length) runs.push({ node, el, rects });
  }
  const inside = el => runs.filter(run => el.contains(run.node));
  // Inline emphasis must not add spaces before punctuation or split IDs.
  const content = parts => clean(parts.map(({ node, rects }, i) => {
    const prev = parts[i - 1]?.rects.at(-1);
    const adjacent = prev && Math.abs(prev.right - rects[0].left) < 1 && prev.bottom > rects[0].top;
    return (adjacent ? '' : ' ') + node.data;
  }).join(''));
  const headline = all('h1,[role=heading][aria-level="1"],[data-headline]').find(el => inside(el).length);
  const title = headline ? inside(headline) : [];
  const words = content(title).split(' ').filter(Boolean).length;
  if (!words || words > 9 || title.some(run => !run.rects.every(fits))) {
    errors.push('Show a complete answer headline of 1–9 words (found ' + words + ').');
  }

  const lists = 'ul,ol,[data-takeaways],.takeaways,[role=list]';
  const graphics = 'img,svg,canvas,video';
  const candidates = [];
  for (const el of all([lists, graphics, 'figure,table,[data-visual],.chart,.kpi-strip'].join(','))) {
    if (!visible(el) || el.closest('nav,h1,[aria-hidden=true],[role=presentation]') ||
        (headline && !before(headline, el))) continue;
    if (el.matches(lists)) {
      const items = [...el.children].map(inside).filter(parts => parts.length);
      if (items.length !== 3) continue;
      const rects = items.flat().flatMap(run => run.rects);
      candidates.push({ el, top: Math.min(...rects.map(r => r.top)), complete: rects.every(fits) });
      continue;
    }
    const box = el.getBoundingClientRect();
    if (!inFrame(box) || clipped(el.parentElement, box)) continue;
    // Ignore small icons and decorative media when inferring an unmarked visual.
    if (el.matches(graphics) && !el.hasAttribute('data-visual') && (box.width < 64 || box.height < 32)) continue;
    if (el.matches('img') && (!el.naturalWidth || el.getAttribute('alt') === '')) continue;
    if (el.matches('svg') && (el.closest('button,a') ||
        !el.querySelector('path,rect,text,circle,ellipse,line,polygon,polyline,image,use'))) continue;
    if (el.matches('canvas') && !el.matches('[data-visual],[role=img],[aria-label],figure canvas')) continue;
    if (!el.matches(graphics)) {
      // Measure the actual graphic in a figure, not its heading or padding.
      if (el.querySelector(graphics + ',table') && !el.matches('table')) continue;
      const parts = inside(el);
      if (!parts.length || (!el.hasAttribute('data-visual') &&
          parts.every(run => run.el.closest('figcaption,caption,h1,h2,h3,h4,h5,h6')))) continue;
      candidates.push({ el, top: parts[0].rects[0].top });
    } else {
      candidates.push({ el, top: box.top });
    }
  }
  const first = candidates.sort((a, b) => a.top - b.top)[0];
  const y = first?.top ?? null;
  if (y === null) errors.push('Missing visible visual or three-item takeaway list.');
  else if (y < 0 || y >= 520) errors.push('Start the visual or takeaways before y=520 (found ' + y + ').');
  if (first?.complete === false) errors.push('Fit all three takeaways on the first screen.');

  const status = [
    '[data-status],[role=status],.status,.badge,.chip,.pill,.tag,.eyebrow,.kicker',
    '[class$="-pill"],[class$="-badge"],.badges>*,.chips>*,.pills>*,.meta-row>span,.hero-badges>*',
  ].join(',');
  const opening = runs.filter(run => !first || before(run.node, first.el) ||
    run.el.closest('[data-lede],.hero-lead,.lede,.hero > p'));
  const screen = runs.filter(run => run.rects.some(r => r.top < height));
  const badges = new Set(screen.concat(opening).map(run => run.el.closest(status)).filter(Boolean));
  if (badges.size > 1) errors.push('Keep at most one status badge (found ' + badges.size + ').');
  for (const el of badges) {
    const lines = inside(el).flatMap(run => run.rects);
    if (lines.some(r => !fits(r) || r.top >= lines[0].bottom)) {
      errors.push('Keep the status on one visible line.');
      break;
    }
  }

  const lede = opening.filter(({ node, el }) =>
    (el.closest('p,.lede,.lead,[data-lede]') || (headline && before(headline, node))) &&
    !headline?.contains(node) && !el.closest(status + ',nav,summary,.hero-meta,figcaption'));
  const copy = content(lede);
  const chars = [...copy].length;
  const sentences = [...new Intl.Segmenter('en', { granularity: 'sentence' }).segment(copy)].length;
  if (chars > 220) errors.push('Shorten the lede to 220 characters (found ' + chars + ').');
  if (sentences > 2) errors.push('Use at most two sentences (found ' + sentences + ').');
  if (lede.some(run => !run.rects.every(fits))) errors.push('Fit the full lede on the first screen.');

  // Include text outside the hero, right down to the fold. Do not scan markup,
  // links' destinations, scripts, or evidence that requires opening a disclosure.
  const fragments = [...new Set([...screen, ...opening])].map(run => run.node.data);
  const rendered = [content(screen), content(opening)].join('\n');
  const text = rendered + '\n' + clean(fragments.join(' '));
  const forbidden = [
    ['job ID', /\bjob-[a-z0-9][\w-]*\b/i],
    ['commit SHA', /\b(?:(?=[a-f0-9]*[a-f])[a-f0-9]{7,40}|[a-f0-9]{64}|(?:head|sha|commit)\s+\d{7,40})\b/i],
    // Joining fragments with spaces would turn <b>before</b>/after into an absolute path.
    ['file or repo path', /(?:^|[\s("'‘“])(?:[a-z]:|~|\.{1,2})?[\\/][\w.-]+/i, rendered],
    ['file or repo path', /(?:^|[\s("'‘“])[\w.-]+(?:\\|\/[\w.-]+\/)[\w.-]+/],
    // A single slash between words needs a directory, repository cue or punctuation.
    ['file or repo path', /\b(?:src|lib|bin|docs|scripts|tests?|repo(?:sitory)?\s+[\w.-]+)\/\w/i],
    ['file or repo path', /(?:^|[\s("'‘“])(?:[\w.-]*[._-][\w.-]+\/\w|[\w.-]+\/[\w.-]*[._-]\w)/],
    ['file or repo path', /\b[\w.-]+\.(?:md|go|[cm]?[jt]sx?|py|rs|rb|sh|sql|db|json|ya?ml|html?|css|txt|log|csv)\b/i],
    ['SQL', /\b(?:select\b.{0,100}\bfrom\b|count\s*\(\s*\*|insert\s+into\b|group\s+by\b)/i],
    ['raw counts', /\b\d[\d,.]*\s*[kmb]?\s*(?:events?|rows?|traces?|queries|records?)\b/i],
    ['raw counts', /\b\d[\d,.]*\s*[kmb]?\s*(?:raw |sql |trace |tool |database |log |api )+(?:events?|rows?|traces?|queries|calls?|steps?|records?)\b/i],
    ['raw counts', /\b(?:events|rows|traces|queries|records)\s*[:=]\s*\d/i],
  ];
  const found = forbidden.filter(([, pattern, source = text]) => pattern.test(source)).map(([label]) => label);
  for (const label of new Set(found)) errors.push('Move ' + label + ' below the fold or into closed details.');
  if (screen.some(run => run.el.closest('.hero-meta,.methodology,[data-methodology],pre'))) {
    errors.push('Move metadata, methods and deep evidence below the fold or into closed details.');
  }
  return { badges: badges.size, words, chars, sentences, y, errors };
}

async function check(browser, input) {
  const page = await browser.newPage({ viewport, isMobile: true, reducedMotion: 'reduce', locale: 'en-US', timezoneId: 'UTC' });
  try {
    page.setDefaultTimeout(10000);
    const url = /^(https?|file):/i.test(input) ? input : pathToFileURL(input).href;
    const response = await page.goto(url);
    if (response && !response.ok()) throw new Error('HTTP ' + response.status());
    await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' });
    await page.evaluate(async () => { await document.fonts.ready; window.scrollTo(0, 0); });
    return await page.evaluate(inspect, viewport);
  } finally {
    await page.close();
  }
}

const { positionals, values } = parseArgs({ allowPositionals: true, options: {
  json: { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
} });
if (!positionals.length || values.help) {
  console.log(usage);
  process.exit(values.help ? 0 : 2);
}
let browser;
try {
  browser = await launch();
  for (const input of positionals) {
    const result = await check(browser, input).catch(error => ({ errors: [error.message] }));
    const ok = result.errors.length === 0;
    if (!ok) process.exitCode = 1;
    if (values.json) console.log(JSON.stringify({ input, ok, ...result }));
    else {
      console.log((ok ? 'PASS ' : 'FAIL ') + input + ' (390×844, first takeaway y=' + (result.y ?? 'missing') + ')');
      for (const error of result.errors) console.log('  ' + error);
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await browser?.close();
}
