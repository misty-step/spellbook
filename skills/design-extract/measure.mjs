#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const help = `Usage: node measure.mjs <mode> <source> <out-dir>

  site  <http(s)://url or file://html>  Render 1440×900 and 390×844 in Chromium.
  css   <html-or-css-file>            Read authored declarations offline.
  image <png-or-jpg-file>             Measure the original raster at native size.

All modes write digest.json. Site writes desktop.png and mobile.png.
Site and image use Playwright (npm install playwright) and CHROME_PATH,
/usr/bin/google-chrome, or Playwright-managed Chromium.
Exit codes: 0 success, 1 measurement failed, 2 usage error.`;

const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};
const unique = (values) => [...new Set(values)].sort();

async function launchBrowser() {
  let chromium;
  try {
    const localRequire = createRequire(import.meta.url);
    const cwdRequire = createRequire(resolve('package.json'));
    let playwright;
    try {
      playwright = localRequire.resolve('playwright');
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') throw error;
      playwright = cwdRequire.resolve('playwright');
    }
    ({ chromium } = localRequire(playwright));
  } catch (error) {
    throw new Error('Playwright unavailable. Install it with npm install playwright.', { cause: error });
  }
  const systemChrome = '/usr/bin/google-chrome';
  const executablePath = process.env.CHROME_PATH || (existsSync(systemChrome) ? systemChrome : undefined);
  try {
    return await chromium.launch({ executablePath });
  } catch (error) {
    throw new Error('Chromium could not start. Set CHROME_PATH or run npx playwright install chromium.\n' + error.message.split('\n')[0]);
  }
}

async function sampleImage(page, bytes, mime = 'image/png') {
  return page.evaluate(async (source) => {
    const img = new Image();
    img.src = source;
    await img.decode();
    const { naturalWidth: width, naturalHeight: height } = img;
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(img, 0, 0);
    const { data } = context.getImageData(0, 0, width, height);
    const counts = new Map();
    for (let offset = 0; offset < data.length; offset += 4) {
      const color = data[offset] * 0x1000000 + (data[offset + 1] << 16)
        + (data[offset + 2] << 8) + data[offset + 3];
      counts.set(color, (counts.get(color) ?? 0) + 1);
    }
    const colors = [...counts].sort(([a, aCount], [b, bCount]) => bCount - aCount || a - b);
    const hex = (color) => {
      const rgba = color.toString(16).padStart(8, '0');
      return '#' + (rgba.endsWith('ff') ? rgba.slice(0, 6) : rgba);
    };
    const totalPixels = width * height;
    const share = (pixels) => pixels / totalPixels * 100;
    const palette = colors.slice(0, 24).map(([color, pixels]) => ({
      color: hex(color), pixels, sharePercent: share(pixels),
    }));
    const remaining = totalPixels - palette.reduce((sum, entry) => sum + entry.pixels, 0);
    return {
      width, height, totalPixels, palette,
      otherSharePercent: share(remaining),
      histogram: Object.fromEntries(colors.map(([color, pixels]) => [hex(color), pixels])),
    };
  }, 'data:' + mime + ';base64,' + bytes.toString('base64'));
}

function scanViewport() {
  const sheets = new Set();
  const inaccessibleStylesheets = [];
  const keyframes = [];
  function readRules(rules) {
    for (const rule of rules) {
      if (rule.type === CSSRule.KEYFRAMES_RULE) keyframes.push({ name: rule.name, css: rule.cssText });
      else if (rule.styleSheet) readSheet(rule.styleSheet);
      else if (rule.cssRules) readRules(rule.cssRules);
    }
  }
  function readSheet(sheet) {
    if (sheets.has(sheet)) return;
    sheets.add(sheet);
    try {
      readRules(sheet.cssRules);
    } catch (error) {
      if (error.name !== 'SecurityError') throw error;
      inaccessibleStylesheets.push(sheet.href);
    }
  }
  for (const sheet of [...document.styleSheets, ...document.adoptedStyleSheets]) readSheet(sheet);

  const rootStyle = getComputedStyle(document.documentElement);
  const customProperties = Object.fromEntries(Array.from(rootStyle)
    .filter((name) => name.startsWith('--')).sort()
    .map((name) => [name, rootStyle.getPropertyValue(name).trim()]));
  const box = document.documentElement;
  const round = (value) => Math.round(value * 100) / 100;
  const layoutViewport = { width: box.clientWidth, height: box.clientHeight };
  const rows = [];
  const count = (values, value, sample) => {
    const key = JSON.stringify(value);
    const existing = values.get(key);
    if (existing) existing.elements += 1;
    else values.set(key, { ...value, elements: 1, sample });
  };
  const borders = new Map();
  const radii = new Map();
  const shadows = new Map();
  const transitions = new Map();
  const animations = new Map();
  const columns = [];
  const visible = (el) => {
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.right > 0 && rect.bottom > 0
      && rect.left < layoutViewport.width && rect.top < layoutViewport.height;
  };

  Array.from(document.querySelectorAll('*')).forEach((el, index) => {
    if (!visible(el)) return;
    const style = getComputedStyle(el);
    const tag = el.localName;
    const sample = tag + (el.id ? '#' + el.id : '');
    const text = Array.from(el.childNodes).filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent).join(' ').trim().replace(/\s+/g, ' ');
    if (text) {
      rows.push({ index, text: text.slice(0, 100), sample,
        role: el.getAttribute('role') || tag, family: style.fontFamily, weight: style.fontWeight,
        size: style.fontSize, lineHeight: style.lineHeight, tracking: style.letterSpacing,
        style: style.fontStyle, color: style.color });
    }
    const sides = ['Top', 'Right', 'Bottom', 'Left'].flatMap((side) => {
      const width = style['border' + side + 'Width'];
      return Number.parseFloat(width) ? [{
        width, style: style['border' + side + 'Style'], color: style['border' + side + 'Color'],
      }] : [];
    });
    for (const border of new Map(sides.map((side) => [JSON.stringify(side), side])).values()) count(borders, border, sample);
    const corners = [style.borderTopLeftRadius, style.borderTopRightRadius,
      style.borderBottomRightRadius, style.borderBottomLeftRadius];
    if (corners.some((radius) => radius !== '0px')) count(radii, { corners }, sample);
    if (style.boxShadow !== 'none') count(shadows, { property: 'box-shadow', value: style.boxShadow }, sample);
    if (style.textShadow !== 'none') count(shadows, { property: 'text-shadow', value: style.textShadow }, sample);
    if (style.transitionProperty !== 'none' && style.transitionDuration.split(',').some((time) => parseFloat(time) > 0)) {
      count(transitions, { property: style.transitionProperty, duration: style.transitionDuration,
        timingFunction: style.transitionTimingFunction, delay: style.transitionDelay }, sample);
    }
    for (const animation of el.getAnimations()) {
      if (!(animation instanceof CSSAnimation)) continue;
      const { duration, delay, easing, direction, iterations } = animation.effect.getTiming();
      count(animations, { name: animation.animationName, duration, delay, easing,
        direction, iterations: iterations === Infinity ? 'infinite' : iterations,
        keyframes: animation.effect.getKeyframes() }, sample);
    }

    const grid = style.gridTemplateColumns;
    const clientWidth = el.clientWidth;
    const contentWidth = clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    if (contentWidth <= 0) return;
    const flexRow = style.display.includes('flex') && style.flexDirection.startsWith('row');
    const tracks = [...grid.matchAll(/(?:^|\s)(\d+(?:\.\d+)?)px(?=\s|$)/g)].map((match) => Number(match[1]));
    if (tracks.length < 2 && !flexRow) return;
    const items = Array.from(el.children).filter(visible).map((child) => {
      const rect = child.getBoundingClientRect();
      return { x: round(rect.x), y: round(rect.y), width: round(rect.width),
        sharePercent: round(rect.width / contentWidth * 100) };
    });
    if (tracks.length < 2 && items.length < 2) return;
    columns.push({ sample, display: style.display, contentWidth: round(contentWidth), gap: style.columnGap,
      tracks: tracks.map((width) => ({ width, sharePercent: round(width / contentWidth * 100) })), items });
  });

  return { rows, layoutViewport, customProperties, columns, keyframes, inaccessibleStylesheets,
    borders: [...borders.values()], radii: [...radii.values()], shadows: [...shadows.values()],
    transitions: [...transitions.values()], animations: [...animations.values()] };
}

async function renderedStyles(page) {
  const session = await page.context().newCDPSession(page);
  try {
    await session.send('DOM.enable');
    await session.send('CSS.enable');
    const { root } = await session.send('DOM.getDocument', { depth: 0 });
    const { nodeIds } = await session.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '*' });
    const { rows, ...styles } = await page.evaluate(scanViewport);
    const typeScale = new Map();
    const fonts = new Map();
    for (let start = 0; start < rows.length; start += 64) {
      await Promise.all(rows.slice(start, start + 64).map(async ({ index, sample, text, ...style }) => {
        const nodeId = nodeIds[index];
        const rendered = nodeId ? (await session.send('CSS.getPlatformFontsForNode', { nodeId })
          .catch(() => ({ fonts: [] }))).fonts.filter((font) => font.glyphCount > 0) : [];
        const families = unique(rendered.map((font) => font.familyName));
        const key = JSON.stringify([style, families]);
        if (typeScale.has(key)) typeScale.get(key).elements += 1;
        else typeScale.set(key, { ...style, renderedFamilies: families, elements: 1, sample, text });
        for (const font of rendered) {
          const key = JSON.stringify([font.familyName, font.postScriptName, font.isCustomFont]);
          if (fonts.has(key)) fonts.get(key).glyphCount += font.glyphCount;
          else fonts.set(key, { ...font });
        }
      }));
    }
    return { ...styles, fonts: [...fonts.values()].sort((a, b) => b.glyphCount - a.glyphCount),
      typeScale: [...typeScale.values()].sort((a, b) => parseFloat(b.size) - parseFloat(a.size)) };
  } finally {
    await session.detach();
  }
}

async function measureSite(browser, source, output) {
  const result = {};
  const captures = [];
  const sampler = await browser.newPage();
  for (const [name, viewport] of Object.entries(viewports)) {
    const mobile = name === 'mobile';
    const page = await browser.newPage({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
    try {
      const response = await page.goto(source, { waitUntil: 'load', timeout: 30_000 });
      if (response && response.status() >= 400) throw new Error('HTTP ' + response.status() + ' for ' + page.url());
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      const screenshot = name + '.png';
      const bytes = await page.screenshot({ scale: 'css' });
      const styles = await renderedStyles(page);
      result[name] = { url: page.url(), viewport, screenshot, ...styles, pixels: await sampleImage(sampler, bytes) };
      captures.push([screenshot, bytes]);
    } finally {
      await page.close();
    }
  }
  for (const [filename, bytes] of captures) await writeFile(join(output, filename), bytes);
  return { viewports: result };
}

// Split declarations at top-level delimiters so quoted values, gradients and data URLs survive.
function cssDeclarations(css) {
  const declarations = [];
  let value = '';
  let depth = 0;
  for (const [token] of css.matchAll(/\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\\[\s\S]|[{};()]|[^/"'\\{};()]+|./gs)) {
    if (token.startsWith('/*')) continue;
    if (token === '(') depth += 1;
    if (token === ')') depth -= 1;
    if (depth || !'{};'.includes(token)) value += token;
    else {
      if (token !== '{') collect();
      value = '';
    }
  }
  collect();
  return declarations;

  function collect() {
    const match = /^\s*(--[\w-]+|[a-z][\w-]*)\s*:\s*([\s\S]+?)\s*$/i.exec(value);
    if (match) declarations.push([match[1].startsWith('--') ? match[1] : match[1].toLowerCase(), match[2]]);
  }
}

const namedColors = new Set((`aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet
brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod
darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen
darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick
floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo
ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen
lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen
linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen
mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange
orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple
rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray
slategrey snow springgreen steelblue tan teal thistle tomato transparent turquoise violet wheat white whitesmoke yellow yellowgreen`).split(/\s+/));

function cssColors(value) {
  const colors = [];
  const tokens = /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|#[\w-]+|[\w-]+(?:\()?/g;
  let match;
  while ((match = tokens.exec(value))) {
    const token = match[0].toLowerCase();
    if (/^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.test(token) || namedColors.has(token)) colors.push(token);
    if (!/^(?:rgba?|hsla?|hwb|(?:ok)?l(?:ab|ch)|color(?:-mix)?|url)\($/.test(token)) continue;
    let end = match.index + token.length;
    let depth = 1;
    while (depth && end < value.length) {
      const char = value[end++];
      if (char === '(') depth += 1;
      if (char === ')') depth -= 1;
    }
    if (!depth && token !== 'url(') colors.push(value.slice(match.index, end));
    if (token === 'url(') tokens.lastIndex = end;
  }
  return colors;
}

async function measureCss(source) {
  const input = await readFile(source, 'utf8');
  let declarations;
  if (/\.html?$/i.test(source)) {
    const html = input.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
    const attributes = (tag) => Object.fromEntries(Array.from(
      tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g),
      ([, name, double, single, unquoted]) => [name.toLowerCase(), double ?? single ?? unquoted]));
    declarations = [];
    for (const [tag, block] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>|<[a-z][\w:-]*(?:[^>"']|"[^"]*"|'[^']*')*>/gi)) {
      if (block !== undefined) declarations.push(...cssDeclarations(block));
      else {
        const { style, rel, href } = attributes(tag);
        if (style) declarations.push(...cssDeclarations(style.replace(/&quot;/gi, '"').replace(/&apos;|&#39;/gi, "'").replace(/&amp;/gi, '&')));
        if (/^<link\b/i.test(tag) && rel?.toLowerCase().split(/\s+/).includes('stylesheet') && href) {
          const url = new URL(href, pathToFileURL(resolve(source)));
          if (url.protocol === 'file:' && !url.host) declarations.push(...cssDeclarations(await readFile(fileURLToPath(url), 'utf8')));
        }
      }
    }
  } else declarations = cssDeclarations(input);

  const values = (filter) => unique(declarations.filter(([name]) => filter.test(name)).map(([, value]) => value));
  const customProperties = Object.create(null);
  for (const [name, value] of declarations) {
    if (name.startsWith('--')) (customProperties[name] ??= []).push(value);
  }
  for (const name of Object.keys(customProperties)) customProperties[name] = unique(customProperties[name]);
  const timings = Object.create(null);
  for (const [name, value] of declarations) {
    if (/^(transition|animation)(?:-|$)/.test(name)) (timings[name] ??= []).push(value);
  }
  for (const name of Object.keys(timings)) timings[name] = unique(timings[name]);
  return {
    customProperties, fonts: values(/^font(?:-family)?$/), radii: values(/^border(?:-[\w-]+)?-radius$/), timings,
    colors: unique(values(/^(?:--|color$|background|border|outline|fill$|stroke$|(?:box|text)-shadow$|[\w-]+-color$)/)
      .flatMap(cssColors)),
  };
}

async function main(args) {
  if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
    console.log(help);
    return 0;
  }
  const [mode, source, output] = args;
  if (args.length !== 3 || !['site', 'css', 'image'].includes(mode) || !source || !output) {
    console.error(help);
    return 2;
  }
  const imageTypes = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
  const mime = imageTypes[extname(source).toLowerCase()];
  if (mode === 'image' && !mime) throw new Error('Image input must be a PNG, JPG or JPEG file.');
  if (mode === 'site' && !/^(?:https?|file):\/\//i.test(source)) {
    throw new Error('Site input must be an HTTP(S) or local file URL.');
  }
  await mkdir(output, { recursive: true });
  let measurements;
  if (mode === 'css') measurements = await measureCss(source);
  else {
    let browser;
    try {
      browser = await launchBrowser();
    } catch (error) {
      const fallback = mode === 'site' ? '\nOffline fallback: node measure.mjs css <local-html-or-css-file> <out-dir>' : '';
      throw new Error(error.message + fallback);
    }
    try {
      if (mode === 'site') measurements = await measureSite(browser, source, output);
      else {
        const reference = mime === 'image/png' ? 'reference.png' : 'reference.jpg';
        const bytes = await readFile(source);
        measurements = { reference, pixels: await sampleImage(await browser.newPage(), bytes, mime) };
        if (resolve(source) !== resolve(output, reference)) await copyFile(source, join(output, reference));
      }
    } finally {
      await browser.close();
    }
  }
  const filename = join(output, 'digest.json');
  await writeFile(filename, JSON.stringify({ mode, source, ...measurements }) + '\n');
  console.log(filename);
  return 0;
}

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  console.error('measure: ' + error.message);
  process.exitCode = 1;
}
