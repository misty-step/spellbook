import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { RULES, scan } from './slop-check.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const script = path.join(here, 'slop-check.mjs');
const fixture = (name) => path.join(here, 'fixtures', name);
const rulesOf = (report) => [...new Set(report.findings.map((f) => f.rule))].sort();

function scratch(files) {
  const dir = mkdtempSync(path.join(tmpdir(), 'slop-check-'));
  for (const [name, body] of Object.entries(files)) writeFileSync(path.join(dir, name), body);
  return { dir, report: scan([dir], { cwd: dir }), done: () => rmSync(dir, { recursive: true, force: true }) };
}

test('the left-border slop fixture trips every rule, starting with the accent stripe on its card', () => {
  const report = scan([fixture('left-border-slop')], { cwd: here });
  assert.deepEqual(rulesOf(report), Object.keys(RULES).sort());
  const stripe = report.findings.find((f) => f.rule === 'side-stripe');
  assert.equal(stripe.file, path.join('fixtures', 'left-border-slop', 'slop.css'));
  assert.equal(stripe.detail, 'border-left: 4px solid #7c3aed');
});

test('the Calm Editorial fixture is clean, including its blockquote rule and full button states', () => {
  const report = scan([fixture('calm-editorial')], { cwd: here });
  assert.deepEqual(report.findings, []);
  assert.equal(report.filesScanned, 2);
});

test('side stripes are caught as borders, inset shadows and pseudo-element bars, but not checkmarks or full borders', () => {
  const { report, done } = scratch({
    'a.css': `
.note { border-inline-start: 3px solid teal; }
.tab[aria-current] { box-shadow: inset 2px 0 0 var(--primary); }
.item { position: relative; }
.item::before { content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 3px; background: teal; }
.check::before { border-left: 2px solid white; border-bottom: 2px solid white; }
.panel { border: 1px solid #ddd; border-left: 1px solid #ddd; }
.ring:focus-visible { box-shadow: 0 0 0 3px #2563eb; }
`,
  });
  try {
    assert.deepEqual(report.findings.map((f) => [f.rule, f.line]), [['side-stripe', 2], ['side-stripe', 3], ['side-stripe', 5]]);
  } finally { done(); }
});

test('motion rules: ease-in-out, short ease-out, looping spinners and reduced-motion blocks pass', () => {
  const { report, done } = scratch({
    'm.css': `
.a { transition: opacity 180ms ease-in-out, transform 200ms cubic-bezier(0.23, 1, 0.32, 1); }
.spin { animation: spin 900ms linear infinite; }
.pop { transform: scale(0.95); }
.underline { transform: scaleX(0); }
@media (prefers-reduced-motion: reduce) { .a { transition-duration: 1s; } }
`,
  });
  try { assert.deepEqual(report.findings, []); } finally { done(); }
});

test('a justified slop-check-allow comment suppresses one rule in its file; an unjustified one does not', () => {
  const justified = scratch({ 'q.css': '/* slop-check-allow: side-stripe -- printed pull-quote convention */\n.pull { border-left: 4px solid #222; }\n' });
  const bare = scratch({ 'q.css': '/* slop-check-allow: side-stripe */\n.pull { border-left: 4px solid #222; }\n' });
  try {
    assert.equal(justified.report.findings.length, 0);
    assert.equal(justified.report.allowed.length, 1);
    assert.equal(bare.report.findings.length, 1);
  } finally { justified.done(); bare.done(); }
});

test('markup rules read <style> blocks and style attributes and skip code and scripts', () => {
  const { report, done } = scratch({
    'p.html': `<!doctype html><style>.hero { background: linear-gradient(#8b5cf6, #22d3ee); }</style>
<div style="border-right: 4px solid red"></div>
<pre>{"id": 1, "at": "2026-11-28T10:00:00Z"}</pre>
<script>const x = '<div class="card"><div class="card">';</script>
<section class="card"><header class="card-header">Title</header></section>`,
  });
  try {
    assert.deepEqual(report.findings.map((f) => [f.rule, f.line]), [['ai-gradient', 1], ['side-stripe', 2]]);
  } finally { done(); }
});

test('editorial datelines and ruled columns pass while image, focus and motion defects still fail', () => {
  const markup = `<article class="broadsheet">
<p class="dateline"><time datetime="2026-12-03">December 3, 2026</time> · Vol. IV, No. 12 · Morning Edition</p>
<div class="story"><p>Field notes from the coast.</p><p>Observations from the harbor.</p></div>
<img src="harbor.jpg" alt="Fishing boats at the harbor" width="640" height="480">
<a href="/archive">Read the archive</a>
</article>`;
  const styles = `.story { columns: 2 16rem; column-rule: 1px solid #ccc; }
a { outline: none; transition: opacity 160ms ease-out; }`;
  const editorial = scratch({
    'editorial.html': markup,
    'editorial.css': `${styles}
a:focus-visible { outline: 2px solid #222; }
@media (prefers-reduced-motion: reduce) { a { transition: none; } }`,
  });
  const defects = scratch({
    'editorial.html': markup.replace(' width="640" height="480"', ''),
    'editorial.css': styles,
  });
  try {
    assert.deepEqual(editorial.report.findings, []);
    assert.deepEqual(defects.report.findings.map(({ file, line, rule }) => [file, line, rule]), [
      ['editorial.css', 2, 'focus-outline'],
      ['editorial.css', 2, 'reduced-motion'],
      ['editorial.html', 4, 'img-size'],
    ]);
  } finally { editorial.done(); defects.done(); }
});

test('CLI exits 1 with findings, 0 when clean, 2 on bad usage, and emits parseable --json', () => {
  const slop = spawnSync(process.execPath, [script, fixture('left-border-slop'), '--json'], { encoding: 'utf8' });
  assert.equal(slop.status, 1);
  assert.ok(JSON.parse(slop.stdout).findings.some((f) => f.rule === 'side-stripe'));
  const clean = spawnSync(process.execPath, [script, fixture('calm-editorial')], { encoding: 'utf8' });
  assert.equal(clean.status, 0);
  assert.match(clean.stdout, /^slop-check: clean \(2 files scanned\)/);
  assert.equal(spawnSync(process.execPath, [script, '--strict'], { encoding: 'utf8' }).status, 2);
  const dir = mkdtempSync(path.join(tmpdir(), 'slop-check-'));
  try {
    writeFileSync(path.join(dir, 'release.json'), '{"at": "2026-11-28T10:00:00Z"}');
    const named = spawnSync(process.execPath, [script, path.join(dir, 'release.json')], { encoding: 'utf8' });
    assert.equal(named.status, 0, 'an explicitly named non-CSS, non-markup file is not scanned');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

const FULL_BTN = `
.btn { transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1); }
.btn:hover { background: #222; }
.btn:active { transform: scale(0.97); }
.btn:focus-visible { outline: 2px solid #222; }
.btn:disabled { opacity: 0.5; }
.btn[aria-busy="true"] { cursor: progress; }
@media (prefers-reduced-motion: reduce) { .btn { transition: none; } }
`;

test('button states are checked per button selector: an incomplete second button class fails', () => {
  const { report, done } = scratch({ 'b.css': `${FULL_BTN}.button { background: #222; color: white; }\n` });
  try {
    assert.deepEqual(report.findings.map((f) => [f.rule, f.line, f.detail]), [
      ['button-states', 9, '.button missing :hover, :active, disabled, pending, :focus-visible'],
    ]);
  } finally { done(); }
});

test('button states: complete per-selector states pass, a selector list credits each listed selector, the button element stands alone', () => {
  const complete = scratch({ 'b.css': `${FULL_BTN}.btn .icon { width: 1em; }\n` });
  const sameSelectorList = scratch({
    'b.css': `
.btn, .button { color: white; }
.btn:hover, .button:hover { color: #eee; }
.btn:active, .button:active { transform: scale(0.97); }
.btn:focus-visible, .button:focus-visible { outline: 2px solid #222; }
.btn:disabled, .button[aria-disabled="true"] { opacity: 0.5; }
.btn[aria-busy], .button.is-loading { cursor: progress; }
`,
  });
  const strayElement = scratch({ 'b.css': `${FULL_BTN}form button { margin: 0; }\n:focus-visible { outline: 2px solid #222; }\n` });
  try {
    assert.deepEqual(complete.report.findings, []);
    assert.deepEqual(sameSelectorList.report.findings, []);
    assert.deepEqual(strayElement.report.findings.map((f) => f.detail), ['button missing :hover, :active, disabled, pending'],
      'a global :focus-visible ring covers every button, but `.btn` states never cover the `button` element');
  } finally { complete.done(); sameSelectorList.done(); strayElement.done(); }
});

test('reduced motion needs a real @media rule: a commented-out prefers-reduced-motion fails', () => {
  const motion = '.fade { transition: opacity 200ms cubic-bezier(0.23, 1, 0.32, 1); }\n';
  const commented = scratch({ 'm.css': `/* TODO: add prefers-reduced-motion */\n${motion}` });
  const htmlComment = scratch({ 'm.html': `<!-- prefers-reduced-motion later --><style>${motion}</style>` });
  const real = scratch({ 'm.css': `${motion}@media (prefers-reduced-motion: reduce) { .fade { transition: none; } }\n` });
  const inStyleBlock = scratch({ 'm.css': motion, 'm.html': '<style>@media (prefers-reduced-motion: reduce) { .fade { transition: none; } }</style>' });
  try {
    assert.deepEqual(commented.report.findings.map((f) => [f.rule, f.line]), [['reduced-motion', 2]]);
    assert.deepEqual(htmlComment.report.findings.map((f) => f.rule), ['reduced-motion']);
    assert.deepEqual(real.report.findings, []);
    assert.deepEqual(inStyleBlock.report.findings, []);
  } finally { commented.done(); htmlComment.done(); real.done(); inStyleBlock.done(); }
});

test('button variants never pool: only .btn-primary has states, so .btn and .btn-quiet fail (CLI exits 1)', () => {
  const states = (sel) => `
${sel}:hover { background: #222; }
${sel}:active { transform: scale(0.97); }
${sel}:focus-visible { outline: 2px solid #222; }
${sel}:disabled { opacity: 0.5; }
${sel}[aria-busy="true"] { cursor: progress; }
`;
  const html = '<button class="btn">Plain</button>\n<button class="btn btn-primary">Save</button>\n<button class="btn btn-quiet">Cancel</button>\n';
  const suffix = scratch({ 'b.css': `.btn { color: white; }\n.btn-primary { background: #111; }\n.btn-quiet { background: transparent; }\n${states('.btn-primary')}`, 'index.html': html });
  const compound = scratch({ 'b.css': `.btn { color: white; }\n.btn.btn-primary { background: #111; }\n.btn.btn-quiet { background: transparent; }\n${states('.btn.btn-primary')}`, 'index.html': html });
  const list = scratch({ 'b.css': `.btn, .btn-quiet:hover { color: white; }\n${states('.btn-primary')}` });
  try {
    const all = ':hover, :active, disabled, pending, :focus-visible';
    assert.deepEqual(suffix.report.findings.map((f) => f.detail), [`.btn missing ${all}`, `.btn-quiet missing ${all}`]);
    assert.deepEqual(compound.report.findings.map((f) => f.detail), [`.btn missing ${all}`, `.btn.btn-quiet missing ${all}`]);
    assert.deepEqual(list.report.findings.map((f) => f.detail), [`.btn missing ${all}`, '.btn-quiet missing :active, disabled, pending, :focus-visible'],
      'a selector list applies to each listed selector; `.btn-primary` states never credit `.btn` or `.btn-quiet`');
    for (const { dir } of [suffix, compound]) {
      const cli = spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });
      assert.equal(cli.status, 1, cli.stdout);
      assert.match(cli.stdout, /button-states/);
    }
  } finally { suffix.done(); compound.done(); list.done(); }
});

test('an HTML-commented <style> block is dead: its prefers-reduced-motion never counts (CLI exits 1)', () => {
  const motion = '.fade { transition: opacity 200ms cubic-bezier(0.23, 1, 0.32, 1); }\n';
  const dead = scratch({
    'm.css': motion,
    'm.html': '<!--\n<style>@media (prefers-reduced-motion: reduce) { .fade { transition: none; } }</style>\n-->\n<p>Hi</p>\n',
  });
  const live = scratch({ 'm.css': motion, 'm.html': '<!-- note -->\n<style>@media (prefers-reduced-motion: reduce) { .fade { transition: none; } }</style>\n' });
  const lines = scratch({ 'm.html': '<!--\n\n-->\n<style>\n.x { transition: all 100ms ease-out; }\n</style>\n' });
  try {
    assert.deepEqual(dead.report.findings.map((f) => [f.rule, f.file]), [['reduced-motion', 'm.css']]);
    const cli = spawnSync(process.execPath, [script, dead.dir], { encoding: 'utf8' });
    assert.equal(cli.status, 1, cli.stdout);
    assert.match(cli.stdout, /reduced-motion/);
    assert.deepEqual(live.report.findings, [], 'a live <style> after an unrelated comment still counts');
    assert.deepEqual(lines.report.findings.filter((f) => f.rule === 'transition-all').map((f) => f.line), [5], 'blanking comments keeps line numbers');
  } finally { dead.done(); live.done(); lines.done(); }
});

test('every non-state class keys its own button: only .btn.primary has states, so .btn and .btn.quiet fail (CLI exits 1)', () => {
  const states = (sel, pending) => `
${sel}:hover { background: #222; }
${sel}:active { transform: scale(0.97); }
${sel}:focus-visible { outline: 2px solid #222; }
${sel}:disabled { opacity: 0.5; }
${sel}${pending} { cursor: progress; }
`;
  const base = '.btn { color: white; }\n.btn.primary { background: #111; }\n.btn.quiet { background: transparent; }\n';
  const html = '<button class="btn">Plain</button>\n<button class="btn primary">Save</button>\n<button class="btn quiet">Cancel</button>\n';
  const all = ':hover, :active, disabled, pending, :focus-visible';
  const onlyPrimary = scratch({ 'b.css': `${base}${states('.btn.primary', '[aria-busy="true"]')}`, 'index.html': html });
  const stateClasses = ['.is-busy', '.is-loading', '.pending', '.sending'].map((cls) => scratch({ 'b.css': `${base}${states('.btn.primary', cls)}` }));
  const everyButton = scratch({ 'b.css': `${base}${states('.btn', '.is-loading')}${states('.btn.primary', '.sending')}${states('.quiet.btn', '.is-busy')}` });
  const excluded = scratch({ 'b.css': '.btn.primary:not(.is-busy):not(:disabled):hover { background: #222; }\n' });
  try {
    assert.deepEqual(onlyPrimary.report.findings.map((f) => [f.rule, f.line, f.detail]), [
      ['button-states', 1, `.btn missing ${all}`],
      ['button-states', 3, `.btn.quiet missing ${all}`],
    ]);
    const cli = spawnSync(process.execPath, [script, onlyPrimary.dir], { encoding: 'utf8' });
    assert.equal(cli.status, 1, cli.stdout);
    assert.match(cli.stdout, /\.btn\.quiet missing/);
    for (const { report } of stateClasses) {
      assert.deepEqual(report.findings.map((f) => f.detail), [`.btn missing ${all}`, `.btn.quiet missing ${all}`],
        'a state class on the same compound credits pending to .btn.primary and never mints its own button');
    }
    assert.deepEqual(everyButton.report.findings, [], 'class order never matters: .quiet.btn is .btn.quiet');
    assert.deepEqual(excluded.report.findings.map((f) => f.detail), ['.btn.primary missing :active, disabled, pending, :focus-visible'],
      'a state inside :not() is excluded, never styled');
  } finally { [onlyPrimary, ...stateClasses, everyButton, excluded].forEach((s) => s.done()); }
});

test('inline style attributes are read whether double- or single-quoted (CLI exits 1 with transition-all on both)', () => {
  const page = (attr) => `<!doctype html>\n<main>\n<a href="/" ${attr}>Home</a>\n</main>\n`;
  const double = scratch({ 'index.html': page('style="transition: all 180ms ease-out"') });
  const single = scratch({ 'index.html': page("style='transition: all 180ms ease-out'") });
  const calm = scratch({ 'index.html': page("style='color: #222'") });
  try {
    for (const { dir } of [double, single]) {
      const cli = spawnSync(process.execPath, [script, dir], { encoding: 'utf8' });
      assert.equal(cli.status, 1, cli.stdout);
      assert.match(cli.stdout, /transition-all/);
    }
    const at = ({ report }) => report.findings.filter((f) => f.rule === 'transition-all').map((f) => [f.line, f.detail]);
    assert.deepEqual(at(single), [[3, 'transition: all 180ms ease-out']]);
    assert.deepEqual(at(single), at(double), 'quote style never changes what is reported');
    assert.equal(spawnSync(process.execPath, [script, calm.dir], { encoding: 'utf8' }).status, 0, 'a calm single-quoted style is clean');
  } finally { [double, single, calm].forEach((s) => s.done()); }
});
