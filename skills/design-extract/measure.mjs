#!/usr/bin/env node
import { constants } from 'node:fs';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const usage = `Usage (Node 20+)
  node measure.mjs site <url> <out-dir>       Chromium capture of HTTP(S) or file URL
  node measure.mjs css <html-or-css> <out-dir>  Offline declaration inventory
  node measure.mjs image <png-or-jpg> <out-dir> Exact pixel histogram of a local image

Rendered modes use Playwright (npm install --no-save playwright) and CHROME_PATH
(default /usr/bin/google-chrome). Without a browser, site inventories served CSS
and marks the digest unrendered. Video and design exports can be sampled as PNGs.`;

const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const colorSyntax = /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\([^()]*(?:\([^()]*\)[^()]*)*\)/gi;

function htmlStyles(html) {
  const clean = html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
  return {
    blocks: [...clean.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi)].map(match => match[1]),
    tags: clean.match(/<(?:[^<>"']|"[^"]*"|'[^']*')+>/g) ?? [],
  };
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/\s([^\s=<>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
    .map(([, name, double, single, bare]) => [name.toLowerCase(), double ?? single ?? bare]));
}

function inventory(styles) {
  const bins = { customProperties: {}, fonts: {}, colors: {}, borders: {}, radii: {}, shadows: {}, timings: {}, keyframes: [] };
  const sets = new Map(Object.entries(bins).filter(([key]) => key !== 'keyframes').map(([key]) => [key, new Map()]));
  for (const sheet of styles) {
    // Strings and function arguments can contain declaration separators.
    const css = sheet.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\/\*[\s\S]*?\*\//g, (_, string) => string ?? '');
    bins.keyframes.push(...[...css.matchAll(/@(?:-webkit-)?keyframes\s+([^\s{]+)/gi)].map(match => match[1]));
    for (const [, rawName, rawValue] of css.matchAll(/(?:^|(?<=[{;]))\s*(--[\w-]+|[a-z-]+)\s*:\s*((?:[^;{}()'"]|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:[^()]|\([^()]*\))*\))+)/gi)) {
      const name = rawName.startsWith('--') ? rawName : rawName.toLowerCase();
      const value = rawValue.trim();
      const category = name.startsWith('--') ? 'customProperties'
        : /^(font(?:-|$)|line-height$|letter-spacing$)/.test(name) ? 'fonts'
        : /^border.*radius$/.test(name) ? 'radii'
        : /^border/.test(name) ? 'borders'
        : /shadow$/.test(name) ? 'shadows'
        : /^(transition|animation)/.test(name) ? 'timings'
        : null;
      const add = (bucket, key, item) => {
        const values = bucket.get(key) ?? new Set();
        values.add(item);
        bucket.set(key, values);
      };
      if (category) add(sets.get(category), name, value);
      const colors = value.match(colorSyntax) ?? [];
      if (/(?:^|-)color$|^background$|^fill$|^stroke$/.test(name) && /^[a-z]+$/i.test(value)) colors.push(value);
      for (const color of colors) add(sets.get('colors'), name, color);
    }
  }
  for (const [name, bucket] of sets) {
    bins[name] = Object.fromEntries([...bucket].map(([key, values]) => [key, [...values]]));
  }
  bins.keyframes = [...new Set(bins.keyframes)];
  return bins;
}

async function load(url) {
  if (url.protocol === 'file:') return { source: await readFile(url, 'utf8'), url };
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Expected HTTP(S) or file URL');
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return { source: await response.text(), url: new URL(response.url) };
}

async function staticDigest(source, base, isHtml) {
  if (!isHtml) return { rendered: false, declarations: inventory([source]) };
  const { blocks, tags } = htmlStyles(source);
  const links = [];
  for (const tag of tags) {
    const attrs = attributes(tag);
    if (attrs.style) blocks.push(attrs.style);
    if (/^<link\b/i.test(tag) && attrs.rel?.toLowerCase().split(/\s+/).includes('stylesheet') && attrs.href) {
      links.push(attrs.href);
    }
  }
  const uniqueLinks = [...new Set(links)];
  const stylesheets = await Promise.allSettled(uniqueLinks.map(async link => {
    const url = new URL(link, base);
    if (base.protocol === 'file:' && url.protocol !== 'file:') throw new Error('Remote stylesheet');
    return load(url);
  }));
  return {
    rendered: false,
    declarations: inventory([...blocks, ...stylesheets.filter(sheet => sheet.status === 'fulfilled').map(sheet => sheet.value.source)]),
    unavailableStylesheets: stylesheets.flatMap((sheet, i) => sheet.status === 'rejected' ? [uniqueLinks[i]] : []),
  };
}

async function launchBrowser() {
  const executablePath = process.env.CHROME_PATH || '/usr/bin/google-chrome';
  const [{ chromium }] = await Promise.all([
    import('playwright').catch(error => {
      if (error.code === 'ERR_MODULE_NOT_FOUND') throw new Error('Install Playwright beside the skill or in an ancestor directory');
      throw error;
    }),
    access(executablePath, constants.X_OK).catch(() => { throw new Error(`Chrome is unavailable at ${executablePath}. Set CHROME_PATH`); }),
  ]);
  return chromium.launch({ executablePath });
}

// Evaluated in a clean Chromium page, separately from any site JavaScript.
async function pixelHistogram({ base64, mime }) {
  const img = new Image();
  img.src = `data:${mime};base64,${base64}`;
  await img.decode();
  const canvas = new OffscreenCanvas(img.naturalWidth, img.naturalHeight);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const totalPixels = data.length / 4;
  const counts = new Map();
  for (let i = 0; i < data.length; i += 4) {
    const rgba = ((data[i] << 24) | (data[i + 1] << 16) | (data[i + 2] << 8) | data[i + 3]) >>> 0;
    counts.set(rgba, (counts.get(rgba) ?? 0) + 1);
  }
  const histogram = Object.fromEntries([...counts].sort(([a, ac], [b, bc]) => bc - ac || a - b).map(([rgba, count]) => {
    const hex = rgba.toString(16).padStart(8, '0');
    return [`#${hex.endsWith('ff') ? hex.slice(0, 6) : hex}`, count];
  }));
  const dominant = Object.entries(histogram).slice(0, 24)
    .map(([color, pixels]) => ({ color, pixels, sharePercent: pixels / totalPixels * 100 }));
  return { width: canvas.width, height: canvas.height, totalPixels, dominant, histogram };
}

function inspectViewport() {
  const sheets = new Set(document.styleSheets);
  const keyframes = [];
  const unavailableStylesheets = new Set();
  const typography = new Map();
  const layout = [];
  const treatments = {};
  const elements = [];
  function visit(element) {
    elements.push(element);
    if (element.shadowRoot) {
      for (const sheet of element.shadowRoot.styleSheets) sheets.add(sheet);
      for (const sheet of element.shadowRoot.adoptedStyleSheets) sheets.add(sheet);
      for (const child of element.shadowRoot.children) visit(child);
    }
    for (const child of element.children) visit(child);
  }
  visit(document.documentElement);
  for (const sheet of document.adoptedStyleSheets) sheets.add(sheet);

  function collectRules(sheet) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      unavailableStylesheets.add(sheet.href);
      return;
    }
    for (const rule of rules) {
      if (rule instanceof CSSImportRule && rule.styleSheet) collectRules(rule.styleSheet);
      if (rule instanceof CSSKeyframesRule) {
        keyframes.push({ name: rule.name, frames: [...rule.cssRules].map(frame => frame.cssText) });
      } else if (rule.cssRules) collectRules(rule);
    }
  }
  for (const sheet of sheets) collectRules(sheet);

  const properties = (style, names) => Object.fromEntries(names.map(name => [name, style.getPropertyValue(name)]));
  const customProperties = style => Object.fromEntries([...style].filter(name => name.startsWith('--'))
    .map(name => [name, style.getPropertyValue(name).trim()]));
  for (const [index, element] of elements.entries()) {
    const { x, y, width, height } = element.getBoundingClientRect();
    if (!width || !height || x >= innerWidth || y >= innerHeight || x + width <= 0 || y + height <= 0) continue;
    if (element.checkVisibility && !element.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) continue;
    const style = getComputedStyle(element);
    const tag = element.localName;
    const elementRef = { index, tag, ...(element.id && { id: element.id }) };
    if ([...element.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim())
      || ['input', 'textarea', 'select'].includes(tag)) {
      const role = element.getAttribute('role') || tag;
      const type = {
        role,
        ...properties(style, ['font-family', 'font-weight', 'font-size', 'line-height', 'letter-spacing', 'font-style']),
      };
      const key = JSON.stringify(type);
      if (!typography.has(key)) typography.set(key, { ...type, elements: [] });
      typography.get(key).elements.push(elementRef);
    }

    const record = (kind, values) => {
      const entries = treatments[kind] ??= {};
      const key = JSON.stringify(values);
      entries[key] ??= { values, count: 0, example: elementRef };
      entries[key].count++;
    };
    const parent = element.parentElement ?? element.getRootNode().host;
    if (parent) {
      const inherited = getComputedStyle(parent);
      const overrides = Object.fromEntries(Object.entries(customProperties(style))
        .filter(([name, value]) => value !== inherited.getPropertyValue(name).trim()));
      if (Object.keys(overrides).length) record('scopedCustomProperties', overrides);
    }
    for (const side of ['top', 'right', 'bottom', 'left']) {
      const border = style.getPropertyValue(`border-${side}-style`);
      const width = style.getPropertyValue(`border-${side}-width`);
      if (border !== 'none' && width !== '0px') record('borders', { side, width, style: border, color: style.getPropertyValue(`border-${side}-color`) });
    }
    if (style.borderRadius && style.borderRadius !== '0px') record('radii', style.borderRadius);
    for (const name of ['box-shadow', 'text-shadow']) {
      const value = style.getPropertyValue(name);
      if (value && value !== 'none') record('shadows', { [name]: value });
    }
    if (style.transitionDuration.split(',').some(time => parseFloat(time))) {
      record('transitions', properties(style, ['transition-property', 'transition-duration', 'transition-delay', 'transition-timing-function']));
    }
    if (style.animationName !== 'none') {
      record('animations', properties(style, ['animation-name', 'animation-duration', 'animation-delay', 'animation-timing-function', 'animation-iteration-count']));
    }
    const grid = style.display.includes('grid');
    const flexRow = style.display.includes('flex') && style.flexDirection.startsWith('row');
    if ((grid || flexRow) && element.children.length > 1) {
      const contentWidth = element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      if (contentWidth <= 0) continue;
      const tracks = grid && /^(?:[\d.]+px\s*)+$/.test(style.gridTemplateColumns)
        ? style.gridTemplateColumns.split(/\s+/).map(parseFloat) : [];
      layout.push({
        element: elementRef, contentWidth, ...properties(style, ['display', 'grid-template-columns', 'column-gap', 'row-gap']),
        trackSharesPercent: tracks.map(px => px / contentWidth * 100),
        children: [...element.children].filter(child => child.getBoundingClientRect().width > 0).map(child => {
          const box = child.getBoundingClientRect();
          return { tag: child.localName, x: box.x - x, y: box.y - y, width: box.width, sharePercent: box.width / contentWidth * 100 };
        }),
      });
    }
  }
  return {
    typography: [...typography.values()],
    layout,
    ...Object.fromEntries(['borders', 'radii', 'shadows', 'transitions', 'animations', 'scopedCustomProperties'].map(kind => [kind, Object.values(treatments[kind] ?? {})])),
    customProperties: {
      root: customProperties(getComputedStyle(document.documentElement)),
      body: document.body ? customProperties(getComputedStyle(document.body)) : {},
    },
    keyframes,
    unavailableStylesheets: [...unavailableStylesheets],
  };
}

async function platformFonts(page, typography) {
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument', { depth: -1, pierce: true });
    const nodeIds = [];
    function visit(node) {
      if (node.nodeType === 1) nodeIds.push(node.nodeId);
      for (const shadow of node.shadowRoots ?? []) {
        if (shadow.shadowRootType === 'open') visit(shadow);
      }
      for (const child of node.children ?? []) {
        if (child.nodeType === 1) visit(child);
      }
    }
    visit(root);
    for (const row of typography) {
      const fonts = new Map();
      for (const element of row.elements) {
        const nodeId = nodeIds[element.index];
        if (!nodeId) continue;
        const { fonts: rendered } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
        for (const { glyphCount, ...font } of rendered) {
          const key = JSON.stringify(font);
          if (!fonts.has(key)) fonts.set(key, { ...font, glyphCount: 0 });
          fonts.get(key).glyphCount += glyphCount;
        }
      }
      row.renderedFonts = [...fonts.values()];
      row.elementCount = row.elements.length;
      row.example = row.elements[0];
      delete row.elements;
    }
  } finally {
    await cdp.detach();
  }
}

async function capture(browser, url, outDir, sampler) {
  const views = {};
  for (const [name, viewport] of Object.entries(viewports)) {
    const mobile = name === 'mobile';
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
    try {
      const response = await page.goto(url.href, { waitUntil: 'load' });
      if (response && !response.ok()) throw new Error(`HTTP ${response.status()} for ${url}`);
      await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 10000 });
      const screenshot = `${name}.png`;
      const png = await page.screenshot({ path: join(outDir, screenshot), scale: 'css' });
      const computed = await page.evaluate(inspectViewport);
      await platformFonts(page, computed.typography);
      views[name] = {
        viewport, screenshot, finalUrl: page.url(), ...computed,
        pixels: await sampler.evaluate(pixelHistogram, { mime: 'image/png', base64: png.toString('base64') }),
      };
    } finally {
      await page.context().close();
    }
  }
  return { rendered: true, views };
}

async function main(args) {
  if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
    console.log(usage);
    return 0;
  }
  const [mode, input, outDir] = args;
  if (args.length !== 3 || !['site', 'css', 'image'].includes(mode)) {
    console.error(usage);
    return 2;
  }
  let digest;
  if (mode === 'css') {
    const source = await readFile(input, 'utf8');
    digest = await staticDigest(source, pathToFileURL(input), /\.html?$/i.test(input) || /^\s*</.test(source));
  } else {
    const url = mode === 'site' ? new URL(input) : null;
    if (url && !['http:', 'https:', 'file:'].includes(url.protocol)) throw new Error('Expected HTTP(S) or file URL');
    const browser = await launchBrowser().catch(error => {
      if (mode === 'image') throw error;
      console.error(`Browser unavailable (${error.message.split('\n')[0]}). Falling back to static CSS. Pixel audit still required.`);
    });
    if (browser) {
      try {
        const sampler = await browser.newPage();
        if (mode === 'image') {
          const extension = extname(input).toLowerCase();
          if (!['.png', '.jpg', '.jpeg'].includes(extension)) throw new Error('Expected a PNG or JPEG file');
          const mime = extension === '.png' ? 'image/png' : 'image/jpeg';
          const pixels = await sampler.evaluate(pixelHistogram, { mime, base64: (await readFile(input)).toString('base64') });
          digest = { rendered: false, pixels };
        } else {
          await mkdir(outDir, { recursive: true });
          digest = await capture(browser, url, outDir, sampler);
        }
      } finally {
        await browser.close();
      }
    } else {
      const page = await load(url);
      digest = { ...await staticDigest(page.source, page.url, true), fallback: 'browser-unavailable' };
    }
  }
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, 'digest.json'), JSON.stringify({ mode, input, ...digest }, null, 2) + '\n');
  console.log(join(outDir, 'digest.json'));
  return 0;
}

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  console.error(`measure: ${error.message.split('\n')[0]}`);
  process.exitCode = 1;
}
