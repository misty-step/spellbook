#!/usr/bin/env node
/**
 * Deterministic, zero-LLM anti-slop checker for CSS and HTML-like markup.
 * Zero external dependencies: Node built-ins only.
 *
 * Usage:
 *   node skills/design/scripts/slop-check.mjs [path ...] [--json]
 *
 * Exit codes: 0 clean, 1 findings, 2 usage or read error.
 * Opt a file out of one rule with a justified comment anywhere in it:
 *   /* slop-check-allow: side-stripe -- printed pull-quote rule *\/
 *   <!-- slop-check-allow: nested-card -- reason -->
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SKIP_DIRS = new Set(['.git', 'node_modules', '.astro', '.next', '.nuxt', '.svelte-kit', '.cache', '.turbo', 'coverage', 'vendor']);
const CSS_EXT = new Set(['.css', '.scss', '.less']);
const MARKUP_EXT = new Set(['.html', '.htm', '.astro', '.vue', '.svelte', '.jsx', '.tsx']);
const MAX_FILES = 5000;
const MAX_BYTES = 1024 * 1024;
const MAX_UI_MS = 300;
const SPACING_LIMIT = 12;

export const RULES = {
  'side-stripe': 'Decorative one-sided accent bar on a box, including a coloured left border or `inset 3px 0` shadow on a rounded card. Use a full hairline border, a tint, or a leading icon or label.',
  'nested-card': 'Card nested inside a card. Flatten: one container, then spacing and type carry the grouping.',
  'ai-gradient': 'Generic violet/purple gradient. Use the brand palette; one accent, placed where the decision lives.',
  'gradient-text': 'Gradient-filled text. Carry emphasis with weight, size or position.',
  'neon-glow': 'Zero-offset coloured glow. Depth comes from offset, soft shadows; emphasis from type and space.',
  'hard-shadow': 'Zero-blur offset block shadow outside a chosen neobrutalist world.',
  'eyebrow': 'Eyebrow or kicker label above a heading. Delete it and let the heading speak.',
  'theme-select': 'Theme picker built as a `<select>`. Use one icon-only button that cycles System, Light and Dark with drawn SVG icons.',
  'glyph-icon': 'Raw Unicode glyph (a moon, sun, half-disc, gear, menu or close character) used as an icon. Draw it as an inline SVG from one consistent icon set.',
  'transition-all': '`transition: all` animates layout and colour by accident. List the exact properties.',
  'ease-in': '`ease-in` on UI motion starts slow and feels dead. Use a strong ease-out, e.g. cubic-bezier(0.23, 1, 0.32, 1).',
  'scale-zero': 'Animating from `scale(0)` pops out of nowhere. Start from scale(0.95) with opacity 0.',
  'slow-motion': `UI motion longer than ${MAX_UI_MS}ms. Keep feedback under ${MAX_UI_MS}ms; allow justified modal or drawer exceptions.`,
  'reduced-motion': 'Motion ships without a `prefers-reduced-motion` alternative.',
  'focus-outline': 'Focus outline removed with no `:focus-visible` replacement anywhere.',
  'button-states': 'A button selector is styled without every interaction state of its own: hover, active (press), disabled, pending and focus-visible. Each selector stands alone: states set on a variant never credit its base class or a sibling variant, and states on the base never cover a variant.',
  'raw-dump': 'Raw JSON or ISO timestamps shown as prose. Render the few fields a reader needs as labelled, formatted values.',
  'img-size': '`<img>` without width and height shifts layout as it loads.',
  'spacing-scale': `More than ${SPACING_LIMIT} distinct raw px or rem spacing values. Calibrate a spacing scale in tokens (type-relative em offsets are exempt).`,
};

const VIOLET_NAMES = /\b(?:purple|violet|indigo|fuchsia|magenta|orchid|blueviolet|darkviolet|mediumpurple|rebeccapurple|plum)\b/i;
/** Gate for rules that may style a button; `buttonKey` decides. A `.btn` class anywhere in a compound counts (`.primary.btn`). */
const BUTTON_SELECTOR = /(?:^|[\s,>+~(])button|\.(?:btn|button)\b|\[type=["']?(?:submit|button)|\[role=["']?button/i;
/** Class names (bare or `is-` prefixed) that mark a button as busy with an action in flight. */
const PENDING_CLASS = '(?:busy|loading|pending|sending|submitting|saving|processing|waiting|in-progress)';
const BUTTON_STATES = [
  [':hover', /:hover/],
  [':active', /:active/],
  ['disabled', /:disabled|\[disabled|\[aria-disabled|\.(?:is-)?disabled(?![\w-])/],
  ['pending', new RegExp(`\\[aria-busy|\\[data-(?:pending|loading)|\\[data-state=["']?(?:pending|loading)|\\.(?:is-)?${PENDING_CLASS}(?![\\w-])|:has\\([^)]*(?:spinner|loading)`)],
];
const VISIBLE_FOCUS = (d) => /^(outline|box-shadow|border)/.test(d.prop) && !/^(none|0)$/.test(d.value);
const MOTION_PROPS = new Set(['transition', 'transition-duration', 'animation', 'animation-duration']);

const lineAt = (text, offset) => text.slice(0, offset).split('\n').length;
const finding = (rule, file, line, detail) => ({ rule, file, line, message: RULES[rule], ...(detail ? { detail } : {}) });

/** Parse CSS (including nested and @-rule blocks) into flat rules with line numbers. */
export function parseCss(text, baseLine = 1) {
  const source = text.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
  const rules = [];
  const stack = [{ prelude: '', parts: [] }];
  let seg = 0;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === '"' || c === "'") {
      const end = source.indexOf(c, i + 1);
      i = end === -1 ? source.length : end;
    } else if (c === '{') {
      const chunk = source.slice(seg, i);
      const semi = chunk.lastIndexOf(';');
      stack.at(-1).parts.push([seg, chunk.slice(0, semi + 1)]);
      stack.push({ prelude: chunk.slice(semi + 1).trim(), parts: [], start: seg + semi + 1 });
      seg = i + 1;
    } else if (c === '}' && stack.length > 1) {
      const block = stack.pop();
      block.parts.push([seg, source.slice(seg, i)]);
      seg = i + 1;
      if (block.prelude.startsWith('@')) continue;
      const ancestors = stack.map((s) => s.prelude).filter(Boolean);
      const selector = [...ancestors.filter((p) => !p.startsWith('@')), block.prelude].join(' ');
      const decls = [];
      for (const [offset, part] of block.parts) {
        let cursor = 0;
        for (const raw of part.split(';')) {
          const colon = raw.indexOf(':');
          if (colon > 0) {
            const prop = raw.slice(0, colon).trim().toLowerCase();
            const value = raw.slice(colon + 1).trim();
            const lead = raw.length - raw.trimStart().length;
            if (/^-?[a-z-]+$/.test(prop)) decls.push({ prop, value, line: baseLine + lineAt(source, offset + cursor + lead) - 1 });
          }
          cursor += raw.length + 1;
        }
      }
      const at = block.start + (source.slice(block.start).length - source.slice(block.start).trimStart().length);
      rules.push({ selector, atRules: ancestors.filter((p) => p.startsWith('@')), decls, line: baseLine + lineAt(source, at) - 1 });
    }
  }
  return rules;
}

/** Split a comma-separated CSS value at top level (ignoring commas inside parentheses). */
function splitTop(value, sep = ',') {
  const out = [];
  let depth = 0;
  let cur = '';
  for (const c of value) {
    if (c === '(') depth++;
    if (c === ')') depth--;
    if (c === sep && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const px = (token) => {
  const m = /^(-?\d*\.?\d+)(px|rem|em)?$/.exec(token);
  if (!m) return null;
  return Number(m[1]) * (m[2] === 'rem' || m[2] === 'em' ? 16 : 1);
};

function hsl(color) {
  let rgb;
  const hex = /^#([0-9a-f]{3,8})$/i.exec(color);
  if (hex) {
    const h = hex[1].length <= 4 ? [...hex[1]].map((x) => x + x).join('') : hex[1];
    rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  } else {
    const fn = /^(rgba?|hsla?)\(([^)]*)\)/i.exec(color);
    if (!fn) return null;
    const parts = fn[2].split(/[\s,/]+/).filter(Boolean);
    const nums = parts.map((n) => parseFloat(n));
    if (/^hsl/i.test(fn[1])) return { h: ((nums[0] % 360) + 360) % 360, s: nums[1] / 100, l: nums[2] / 100 };
    rgb = parts.slice(0, 3).map((n, i) => nums[i] / (n.endsWith('%') ? 100 : 255));
  }
  const [r, g, b] = rgb;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s: d / (1 - Math.abs(2 * l - 1)), l };
}

const COLOR_RE = /#[0-9a-f]{3,8}\b|(?:rgba?|hsla?)\([^)]*\)/gi;
const isViolet = (c) => { const v = hsl(c); return Boolean(v && v.h >= 250 && v.h <= 310 && v.s >= 0.35 && v.l >= 0.2 && v.l <= 0.85); };
const saturated = (c) => { const v = hsl(c); return Boolean(v && v.s >= 0.5 && v.l > 0.15 && v.l < 0.9); };

const SATURATED_NAMES = /\b(?:cyan|aqua|lime|magenta|fuchsia|purple|violet|blue|deeppink|hotpink|springgreen)\b/i;

function shadowLayers(value) {
  return splitTop(value).map((layer) => {
    const colors = layer.match(COLOR_RE) ?? [];
    const lengths = layer.replace(COLOR_RE, ' ').replace(/\b[a-z]+\b/gi, ' ').split(/\s+/).filter(Boolean).map(px).filter((n) => n !== null);
    return { inset: /\binset\b/i.test(layer), lengths, glowing: colors.some(saturated) || SATURATED_NAMES.test(layer.replace(COLOR_RE, ' ')) };
  });
}

function durationsMs(value) {
  return [...value.matchAll(/(?<![\w.-])(\d*\.?\d+)(ms|s)\b/g)].map((m) => Number(m[1]) * (m[2] === 's' ? 1000 : 1));
}

const borderWidth = (value) => value.toLowerCase().split(/\s+/).map((t) => (t === 'medium' ? 3 : t === 'thick' ? 5 : px(t))).find((n) => n !== null && n !== undefined) ?? 0;
const heavySide = (d, sides) => new RegExp(`^border-(?:${sides})(?:-width)?$`).test(d.prop) && !/\b(?:none|hidden)\b/i.test(d.value) && borderWidth(d.value) >= 2;
/** A heavy border on one vertical side; an L or corner shape (a checkmark, a bracket) also sets a horizontal side. */
const sideStripe = (d) => heavySide(d, 'left|right|inline-start|inline-end');
const crossSide = (d) => heavySide(d, 'top|bottom|block-start|block-end');
const ACCENT_VAR = /var\(--[\w-]*(?:accent|primary|brand|highlight|signal|info|success|warning|danger|error)[\w-]*/i;
/** Any visible one-sided vertical border whose colour is an accent (saturated or an accent token). */
const accentSide = (d) => /^border-(?:left|right|inline-start|inline-end)(?:-color)?$/.test(d.prop) && !/\b(?:none|hidden)\b/i.test(d.value)
  && ((d.value.match(COLOR_RE) ?? []).some(saturated) || ACCENT_VAR.test(d.value) || SATURATED_NAMES.test(d.value.replace(COLOR_RE, ' ')));
const rounded = (rule) => rule.decls.some((d) => /^border(?:-(?:top|bottom)-(?:left|right))?-radius$/.test(d.prop) && !/^0(?:px|rem|em|%)?(?:\s|$)/.test(d.value.trim()));
const EYEBROW_CLASS = /(?:^|[^\w-])(?:eyebrow|kicker|overline|pretitle|pre-title|supertitle)(?![\w-])|[-_](?:eyebrow|kicker|overline)(?![\w-])/i;

/** Split a selector into compound selectors at top-level descendant and child/sibling combinators. */
function compounds(selector) {
  const out = [];
  let depth = 0;
  let cur = '';
  for (const c of selector.replace(/\s+&/g, '')) {
    if (c === '(' || c === '[') depth++;
    if (c === ')' || c === ']') depth--;
    if (depth === 0 && /[\s>+~]/.test(c)) { if (cur) out.push(cur); cur = ''; } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
}

/** Classes that put the button they sit on into an interaction state; they never name a different button. */
const STATE_CLASS = new RegExp(`^(?:is-)?(?:${PENDING_CLASS}|disabled|active|hover|hovered|focus|focused|focus-visible|pressed|selected|current|checked|open|expanded)$`);

/**
 * The one button a compound selector styles. It is a button when it carries a `.btn`/`.button`-family
 * class, else the `button` element, else a submit/button type or role attribute. Its key keeps every
 * non-state class on the compound, so `.btn`, `.btn.primary`, `.btn.quiet` and `.btn.btn-primary` are
 * four selectors, while state classes (`.is-busy`, `.is-loading`, `.pending`, `.sending`, …) drop out so
 * `.btn.primary.is-busy` is a state of `.btn.primary`. Contents of `:not()` and `:has()` never name the
 * subject. States never pool across keys.
 */
function buttonKey(compound) {
  const subject = compound.replace(/:(?:not|has)\((?:[^()]|\([^()]*\))*\)/gi, '');
  const classes = [...new Set([...subject.replace(/\[[^\]]*\]/g, '').matchAll(/\.((?:\\.|[\w-])+)/g)].map((m) => m[1].toLowerCase()))]
    .filter((c) => !STATE_CLASS.test(c)).sort();
  const mods = classes.map((c) => `.${c}`).join('');
  if (classes.some((c) => /^(?:btn|button)(?:[-_]|$)/.test(c))) return mods;
  if (/(?:^|[(,])button(?![\w-])/i.test(subject)) return `button${mods}`;
  const attr = /\[(type|role)\s*=\s*["']?(submit|button)["']?\s*\]/i.exec(subject);
  return attr ? `[${attr[1].toLowerCase()}=${attr[2].toLowerCase()}]${mods}` : null;
}

function cssFindings(file, rules, out, project) {
  for (const rule of rules) {
    const sel = rule.selector;
    const props = new Map(rule.decls.map((d) => [d.prop, d]));
    let textClipped = false;
    const visibleFocus = /:focus-visible/.test(sel) && rule.decls.some(VISIBLE_FOCUS);
    if (visibleFocus) project.focusVisible = true;
    if (rule.atRules.some((a) => /^@media\b[\s\S]*prefers-reduced-motion/i.test(a))) project.reducedMotion = true;
    if (BUTTON_SELECTOR.test(` ${sel}`) || /:focus-visible/.test(sel)) {
      for (const part of splitTop(sel)) {
        const parts = compounds(part);
        const last = parts.at(-1) ?? '';
        if (visibleFocus && /^\*?(?::focus-visible|:not\([^)]*\))+$/.test(last)) project.focusVisibleAll = true;
        for (const compound of parts) {
          const key = buttonKey(compound);
          if (!key) continue;
          // A state inside `:not()` is the state the rule excludes, never one it styles.
          const styled = compound.replace(/:not\((?:[^()]|\([^()]*\))*\)/gi, '');
          const entry = project.buttons.get(key) ?? { key, file, line: rule.line, states: new Set() };
          project.buttons.set(key, entry);
          for (const [state, re] of BUTTON_STATES) if (re.test(styled)) entry.states.add(state);
          if (visibleFocus && /:focus-visible/.test(styled)) entry.states.add(':focus-visible');
        }
      }
    }
    for (const d of rule.decls) {
      const v = d.value.toLowerCase();
      if (!/blockquote/i.test(sel) && !rule.decls.some((o) => crossSide(o)) && (sideStripe(d) || (accentSide(d) && rounded(rule)))) out.push(finding('side-stripe', file, d.line, `${d.prop}: ${d.value}`));
      if (d.prop === 'content' && GLYPH_RE.test(d.value)) out.push(finding('glyph-icon', file, d.line, `${sel} { content: ${d.value} }`));
      if (d.prop === 'box-shadow' || d.prop === 'text-shadow') {
        for (const layer of shadowLayers(v)) {
          const [x = 0, y = 0, blur = 0, spread = 0] = layer.lengths;
          if (layer.inset && d.prop === 'box-shadow' && Math.abs(x) >= 2 && y === 0 && blur === 0 && spread === 0) out.push(finding('side-stripe', file, d.line, `${d.prop}: ${d.value}`));
          else if (!layer.inset && x === 0 && y === 0 && blur >= 8 && layer.glowing) out.push(finding('neon-glow', file, d.line, `${d.prop}: ${d.value}`));
          else if (!layer.inset && d.prop === 'box-shadow' && (x !== 0 || y !== 0) && blur === 0 && layer.lengths.length >= 2) out.push(finding('hard-shadow', file, d.line, `${d.prop}: ${d.value}`));
        }
      }
      if (/gradient\(/.test(v) && /^(background|background-image|border-image|mask|color)$/.test(d.prop)) {
        const colors = v.match(COLOR_RE) ?? [];
        if (VIOLET_NAMES.test(v) || colors.some(isViolet)) out.push(finding('ai-gradient', file, d.line, `${d.prop}: ${d.value}`));
      }
      if (/^(-webkit-)?background-clip$/.test(d.prop) && v === 'text' && !textClipped && rule.decls.some((p) => /gradient\(/.test(p.value))) {
        textClipped = true;
        out.push(finding('gradient-text', file, d.line));
      }
      if ((d.prop === 'transition' && splitTop(v).some((t) => /^all\b/.test(t))) || (d.prop === 'transition-property' && /\ball\b/.test(v))) out.push(finding('transition-all', file, d.line, `${d.prop}: ${d.value}`));
      if (/^(transition|animation)(-timing-function)?$/.test(d.prop) && /\bease-in\b(?!-)/.test(v)) out.push(finding('ease-in', file, d.line, `${d.prop}: ${d.value}`));
      if ((d.prop === 'transform' && /\bscale(?:3d)?\(\s*0(?:\.0+)?\s*[,)]/.test(v)) || (d.prop === 'scale' && /^0(?:\.0+)?(\s|$)/.test(v))) out.push(finding('scale-zero', file, d.line, `${d.prop}: ${d.value}`));
      if (MOTION_PROPS.has(d.prop)) {
        const ms = durationsMs(v);
        if (ms.some((n) => n > 0)) project.motion ??= { file, line: d.line };
        const looping = d.prop.startsWith('animation') && (/\binfinite\b/.test(v) || /infinite/.test(props.get('animation-iteration-count')?.value ?? ''));
        const reduced = rule.atRules.some((a) => /prefers-reduced-motion/.test(a));
        const longest = d.prop.endsWith('duration') ? Math.max(...ms) : Math.max(0, ...splitTop(v).map((t) => durationsMs(t)[0] ?? 0));
        if (!looping && !reduced && longest > MAX_UI_MS) out.push(finding('slow-motion', file, d.line, `${d.prop}: ${d.value}`));
      }
      if ((d.prop === 'outline' && /^(none|0)(\s|$)/.test(v)) || (d.prop === 'outline-style' && v === 'none')) project.outlineRemoved.push({ file, line: d.line });
      if (/^(margin|padding|gap|row-gap|column-gap)(-|$)/.test(d.prop) && !/var\(/.test(v)) {
        for (const t of v.split(/\s+/)) {
          if (!/^\d*\.?\d+(px|rem)$/.test(t) || /^(0|1px)$/.test(t)) continue;
          project.spacing.add(t);
          project.spacingAt ??= { file, line: d.line };
        }
      }
    }
    if (EYEBROW_CLASS.test(sel) && rule.decls.length) out.push(finding('eyebrow', file, rule.line, sel));
    if (/::?(before|after)\b/.test(sel)) {
      const w = px(props.get('width')?.value ?? '');
      const tall = (props.get('top')?.value === '0' && props.get('bottom')?.value === '0') || /^100%$/.test(props.get('height')?.value ?? '') || /^0\b/.test(props.get('inset')?.value ?? '');
      const hasFill = [...props.keys()].some((p) => p.startsWith('background'));
      if (w !== null && w >= 2 && w <= 8 && tall && hasFill) out.push(finding('side-stripe', file, props.get('width').line, `${sel} { width: ${props.get('width').value} }`));
    }
  }
}

const CODE_TAGS = new Set(['pre', 'code', 'kbd', 'samp', 'script', 'style', 'textarea', 'template']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const CARD_TOKEN = /^(?:card|[a-z0-9]+[-_]card|[a-z0-9]*Card)$/;

const blank = (m) => m.replace(/[^\n]/g, ' ');
/** Moons, suns, half-discs, hamburger, gear and close glyphs that stand in for drawn icons. */
export const GLYPH_RE = /[\u2600\u2601\u263C\u263D\u263E\u25D0-\u25D3\u2630\u2699\u2715\u2716\u{1F311}-\u{1F31E}]|\\(?:0*2600|0*2601|0*263[cde]|0*25d[0-3]|0*2630|0*2699|0*271[56])\b/iu;
const THEME_ATTR = /\b(?:theme|appearance|colou?r[-_ ]?scheme|dark[-_ ]?mode|light[-_ ]?mode)\b/i;
const HEADING = /^h[1-3]$/;
const KICKER_TAGS = new Set(['p', 'span', 'div', 'small', 'strong', 'b', 'em', 'i']);

function markupFindings(file, source, out) {
  const text = source
    .replace(/^---\r?\n[\s\S]*?\r?\n---/, blank)
    .replace(/(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2>)/gi, (m, open, _tag, body, close) => open + blank(body) + close);
  const stack = [];
  let textStart = 0;
  let lastClosed = null;
  const checkText = (end) => {
    const segment = text.slice(textStart, end);
    if (segment.trim()) lastClosed = null;
    for (const e of stack) e.text += ` ${segment}`;
    if (stack.some((e) => CODE_TAGS.has(e.name))) return;
    const glyph = GLYPH_RE.exec(segment);
    if (glyph && !segment.includes('&')) out.push(finding('glyph-icon', file, lineAt(text, textStart + glyph.index), segment.trim().slice(0, 40)));
    const dump = /\{\s*"[\w-]+"\s*:|\b\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:?\d\d)\b/.exec(segment);
    if (dump) out.push(finding('raw-dump', file, lineAt(text, textStart + dump.index), segment.trim().slice(0, 80)));
  };
  const tagRe = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w.-]*)((?:\s+(?:"[^"]*"|'[^']*'|\{[^}]*\}|[^\s>"'{}])*)*)\s*(\/?)>/g;
  for (const m of text.matchAll(tagRe)) {
    checkText(m.index);
    textStart = m.index + m[0].length;
    if (!m[2]) continue;
    const [, closing, tag, attrs, selfClose] = m;
    const name = tag.toLowerCase();
    if (closing) {
      const idx = stack.findLastIndex((e) => e.name === name);
      if (idx !== -1) {
        const el = stack[idx];
        stack.length = idx;
        if (name === 'select' && !el.themeFlagged && /\blight\b/i.test(el.text) && /\bdark\b/i.test(el.text)) out.push(finding('theme-select', file, el.line, '<select> offering Light and Dark'));
        lastClosed = el;
      }
      continue;
    }
    const line = lineAt(text, m.index);
    const kicker = lastClosed;
    lastClosed = null;
    const classes = (/(?:class|className)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{\s*["'`]([^"'`]*)["'`]\s*\})/.exec(attrs) ?? []).slice(1).find((x) => x !== undefined)?.split(/\s+/).filter(Boolean) ?? [];
    const isCard = classes.some((c) => CARD_TOKEN.test(c));
    if (isCard && stack.some((e) => e.card)) out.push(finding('nested-card', file, line, `<${tag} class="${classes.join(' ')}">`));
    const eyebrowClass = classes.some((c) => EYEBROW_CLASS.test(c));
    if (eyebrowClass) out.push(finding('eyebrow', file, line, `<${tag} class="${classes.join(' ')}">`));
    if (HEADING.test(name) && kicker && !kicker.eyebrow && KICKER_TAGS.has(kicker.name)) {
      const words = kicker.text.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean);
      const letters = kicker.text.match(/\p{L}/gu) ?? [];
      const shouting = letters.length >= 3 && letters.every((ch) => ch === ch.toUpperCase() && ch !== ch.toLowerCase());
      const uppercased = /text-transform\s*:\s*uppercase/i.test(kicker.attrs);
      if (words.length && words.length <= 5 && (shouting || uppercased)) out.push(finding('eyebrow', file, kicker.line, `${words.join(' ')} above <${tag}>`));
    }
    let themeFlagged = false;
    if (name === 'select' && THEME_ATTR.test(attrs)) { themeFlagged = true; out.push(finding('theme-select', file, line, m[0].slice(0, 80))); }
    if (tag === 'img' && !(/\swidth\s*=/.test(attrs) && /\sheight\s*=/.test(attrs))) out.push(finding('img-size', file, line, m[0].slice(0, 80)));
    if (!selfClose && !VOID.has(name)) stack.push({ name, card: isCard, text: '', line, attrs, eyebrow: eyebrowClass, themeFlagged });
  }
  checkText(text.length);
}

function blocks(text) {
  const css = [];
  for (const m of text.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) css.push({ css: m[1], line: lineAt(text, m.index + m[0].indexOf('>') + 1) });
  // Inline `style` attributes, double- or single-quoted; JSX `style={{…}}` objects are out of scope.
  for (const m of text.matchAll(/\sstyle\s*=\s*(?:"([^"{}]*)"|'([^'{}]*)')/gi)) css.push({ css: `[style] { ${m[1] ?? m[2]} }`, line: lineAt(text, m.index) });
  return css;
}

const scannable = (name) => CSS_EXT.has(path.extname(name).toLowerCase()) || MARKUP_EXT.has(path.extname(name).toLowerCase());

function walk(target, files) {
  const st = statSync(target);
  if (st.isFile()) { if (scannable(target)) files.push(target); return; }
  for (const entry of readdirSync(target, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (files.length >= MAX_FILES) throw new Error(`scan exceeded ${MAX_FILES} files; narrow the path`);
    const full = path.join(target, entry.name);
    if (entry.isDirectory()) { if (!SKIP_DIRS.has(entry.name)) walk(full, files); } else if (entry.isFile() && scannable(entry.name)) files.push(full);
  }
}

/** Scan files or directories and return { filesScanned, findings, allowed }. */
export function scan(targets, { cwd = process.cwd() } = {}) {
  const files = [];
  for (const t of targets) walk(path.resolve(cwd, t), files);
  const project = { buttons: new Map(), focusVisible: false, focusVisibleAll: false, motion: null, outlineRemoved: [], spacing: new Set(), spacingAt: null, reducedMotion: false };
  const raw = [];
  const allow = new Map();
  for (const full of files) {
    const st = statSync(full);
    if (st.size > MAX_BYTES) throw new Error(`${full}: larger than ${MAX_BYTES} bytes`);
    const text = readFileSync(full, 'utf8');
    const file = path.relative(cwd, full) || path.basename(full);
    const allowed = new Set([...text.matchAll(/slop-check-allow:\s*([a-z-]+)\s+--\s*\S/g)].map((m) => m[1]));
    allow.set(file, allowed);
    const ext = path.extname(full).toLowerCase();
    if (CSS_EXT.has(ext)) cssFindings(file, parseCss(text), raw, project);
    else {
      markupFindings(file, text, raw);
      // Commented-out markup is dead: blank it (keeping line numbers) before reading `media=` or `<style>` blocks.
      const live = text.replace(/<!--[\s\S]*?-->/g, blank);
      if (/\smedia\s*=\s*["'][^"']*prefers-reduced-motion/i.test(live)) project.reducedMotion = true;
      for (const b of blocks(live)) cssFindings(file, parseCss(b.css, b.line), raw, project);
    }
  }
  if (project.motion && !project.reducedMotion) raw.push(finding('reduced-motion', project.motion.file, project.motion.line));
  if (!project.focusVisible) for (const o of project.outlineRemoved) raw.push(finding('focus-outline', o.file, o.line));
  for (const entry of project.buttons.values()) {
    const missing = [...BUTTON_STATES.map(([n]) => n), ':focus-visible'].filter((n) => !entry.states.has(n) && !(n === ':focus-visible' && project.focusVisibleAll));
    if (missing.length) raw.push(finding('button-states', entry.file, entry.line, `${entry.key} missing ${missing.join(', ')}`));
  }
  if (project.spacing.size > SPACING_LIMIT) raw.push(finding('spacing-scale', project.spacingAt.file, project.spacingAt.line, `${project.spacing.size} values: ${[...project.spacing].sort().join(' ')}`));
  const findings = [];
  const allowedFindings = [];
  for (const f of raw) ((allow.get(f.file)?.has(f.rule)) ? allowedFindings : findings).push(f);
  findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || a.rule.localeCompare(b.rule));
  return { filesScanned: files.length, findings, allowed: allowedFindings };
}

export function format(report) {
  const lines = [];
  const fileCount = new Set(report.findings.map((f) => f.file)).size;
  lines.push(report.findings.length
    ? `slop-check: ${report.findings.length} finding${report.findings.length === 1 ? '' : 's'} in ${fileCount} file${fileCount === 1 ? '' : 's'} (${report.filesScanned} scanned)`
    : `slop-check: clean (${report.filesScanned} file${report.filesScanned === 1 ? '' : 's'} scanned)`);
  for (const f of report.findings) {
    lines.push(`  ${f.rule.padEnd(15)} ${f.file}:${f.line}`);
    lines.push(`    ${f.message}${f.detail ? `\n    > ${f.detail}` : ''}`);
  }
  if (report.allowed.length) lines.push(`  ${report.allowed.length} allowed by slop-check-allow comments`);
  return lines.join('\n');
}

function main(argv) {
  const json = argv.includes('--json');
  const targets = argv.filter((a) => a !== '--json');
  if (targets.some((a) => a.startsWith('-'))) {
    process.stderr.write('Usage: slop-check.mjs [path ...] [--json]\n');
    return 2;
  }
  let report;
  try { report = scan(targets.length ? targets : ['.']); } catch (error) {
    process.stderr.write(`slop-check: ${error.message}\n`);
    return 2;
  }
  process.stdout.write(`${json ? JSON.stringify(report, null, 2) : format(report)}\n`);
  return report.findings.length ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) process.exitCode = main(process.argv.slice(2));
