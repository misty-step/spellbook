import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { playwrightEntries } from './resolve-playwright.mjs';

const skip = playwrightEntries().length ? false : 'Playwright unavailable';
const cli = fileURLToPath(new URL('./check-mobile-fold.mjs', import.meta.url));
const documentStart = '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1">';
const title = '<h1>Skip empty saves and speed up searches</h1>';
const list = `<ol>
  <li>Skip saves when nothing changed.</li>
  <li>Keep machines ready so work can start sooner.</li>
  <li>Review 6,347 lines for removal.</li>
</ol>`;
const chart = top => `<svg style="position:absolute;top:${top}px;left:8px" width="300" height="70">
  <rect width="258" height="30"/><text y="54">86% of saves wrote nothing</text></svg>`;

async function check(t, pages, expectedExit = 1) {
  const dir = await mkdtemp(join(tmpdir(), 'phone reports '));
  t.after(() => rm(dir, { force: true, recursive: true }));
  const files = [];
  for (const [index, html] of pages.entries()) {
    const file = join(dir, index + '.html');
    await writeFile(file, documentStart + html);
    files.push(file);
  }
  const { stdout, stderr, code = 0 } = await promisify(execFile)(
    process.execPath, [cli, '--json', ...files], { timeout: 30000 },
  ).catch(error => error);
  assert.equal(code, expectedExit, stderr || stdout);
  assert.ok(stdout.trim(), stderr || 'Expected a JSON report');
  const reports = stdout.trim().split('\n').map(line => JSON.parse(line));
  assert.equal(reports.length, pages.length, stderr);
  return reports;
}

// Reduced replay of the Overmind audit. Keep live identifiers and traces out of fixtures.
test('five badges and a long audit become one proposal with the same findings', { skip }, async t => {
  const evidence = 'We found five delays that could cost workers a combined 20–26 hours a day. ' +
    'This is an estimate, and nothing has changed yet.';
  const [before, after] = await check(t, [
    `<header><span class="kind-pill">FYI</span></header>
     <section class="hero"><div class="hero-badges">
       <span class="badge">Proposals</span><span class="badge">Read only</span>
       <span class="badge">HEAD abcdef1</span><span class="badge">Tonight</span></div>
       <h1>Overmind 10x Wins &amp; Adversarial Slop Audit</h1>
       <p>Mining <b>10,000 events</b> identified 86% empty saves and 6,347 lines to review for removal.
       ${evidence} The complete technical methodology and recommendations follow.</p>
       <div class="hero-meta">job-123abc</div></section>${chart(688)}`,
    `<span data-status>PROPOSAL</span>${title}<p>${evidence}</p>
     <figure data-visual>86% of saves wrote nothing.<meter value=".86"></meter></figure>
     ${list}<details><summary>Read the audit</summary>job-123abc, HEAD abcdef1, 10,000 events</details>`,
  ]);
  assert.equal(before.badges, 5);
  assert.ok(before.chars > 240);
  for (const reason of ['status badge', '220 characters', 'job ID', 'commit SHA', 'raw counts', 'y=520']) {
    assert.match(before.errors.join(' '), new RegExp(reason));
  }
  assert.equal(after.badges, 1);
  assert.equal(after.chars, evidence.length);
  assert.ok(after.ok, after.errors.join(' '));
});

test('enforces exact limits in the mobile layout and returns zero on success', { skip }, async t => {
  const nine = '<h1>Fix five waits and review six thousand unused lines</h1>';
  const copy = 'A '.repeat(107) + '<b>trial</b>.';
  const [atLimit, plain] = await check(t, [
    `<style>@media(max-width:390px){.desktop{display:none}}</style>
     <span class="badge">FYI</span><div class="desktop"><span class="badge">job-123</span></div>
     ${nine}<p>${copy}</p>${chart(519)}
     <p style="position:absolute;top:844px;margin:0">See src/main.js at abc1234.</p>`,
    title + '<p>We saved 2.5 hours. Try it today.</p>' + list,
  ], 0);
  assert.equal(atLimit.words, 9);
  assert.equal(atLimit.chars, 220);
  assert.equal(atLimit.y, 519);
  assert.equal(plain.sentences, 2);
  assert.equal(plain.badges, 0);
});

test('allows everyday slash pairs and counts in the opening', { skip }, async t => {
  const lines = [
    'Save 2 hours/day.',
    'Compare before/after photos.',
    'Compare <b>before</b>/after photos.',
    'Give a yes/no answer.',
    'Finish in 3 steps.',
    'The team handles 4 calls per hour.',
    'We can ship today/tomorrow.',
  ];
  await check(t, lines.map(line => title + '<p>' + line + '</p>' + list), 0);
});

test('no padding, hidden list, icon or off-screen item can stand in for the takeaway', { skip }, async t => {
  const failures = [
    [title + chart(520), /y=520/],
    [title + '<figure><figcaption>Chart</figcaption>' + chart(650) + '</figure>', /y=520/],
    [title + '<details><summary>More</summary>' + list + '</details>', /Missing/],
    [title + '<div style="opacity:0">' + list + '</div>', /Missing/],
    [title + '<div style="height:0;overflow:hidden">' + list + '</div>', /Missing/],
    [title + '<figure><figcaption>Chart pending</figcaption></figure>', /Missing/],
    [title + '<ul><li>one</li><li>two</li></ul>', /Missing/],
    [title + '<svg width="20" height="20"><circle r="8"/></svg><div data-visual></div>', /Missing/],
    [title + '<style>li:last-child{margin-top:844px}</style>' + list, /all three/],
    [title + '<style>ol{padding-top:530px}</style>' + list, /y=520/],
  ];
  const results = await check(t, failures.map(([html]) => html));
  results.forEach((result, i) => assert.match(result.errors.join(' '), failures[i][1]));
});

test('rejects split prose, wrapped tags and exposed technical text anywhere on screen', { skip }, async t => {
  const failures = [
    ['<h1>One two three four five six seven eight nine ten</h1>' + list, /headline/],
    [title + '<p>' + 'a '.repeat(75) + '</p><p>' + 'b '.repeat(35) + 'c</p>' + list, /221/],
    [title + chart(340) + '<p class="lede">' + 'a '.repeat(121) + '</p>', /241/],
    [title + '<p>One. Two.</p><div>Three.</div>' + list, /two sentences/],
    ['<span class=chip>FYI<br>Today</span>' + title + list, /one visible line/],
    ['<span class=pill>FYI</span><span class=chip>Today</span>' + title + list, /status badge/],
    [title + '<p>Read misty-step/spellbook</p>' + list, /repo path/],
    [title + '<p>Read the repository owner/project</p>' + list, /repo path/],
    [title + '<p>See src/main.js</p>' + list, /repo path/],
    [title + '<p>See /tmp/report</p>' + list, /repo path/],
    [title + '<p>See ../output</p>' + list, /repo path/],
    [title + '<p>See C:\\work\\report</p>' + list, /repo path/],
    [title + '<p>See project/build/output</p>' + list, /repo path/],
    [title + '<p>See src/components</p>' + list, /repo path/],
    [title + '<p>See <code>README.md</code></p>' + list, /repo path/],
    [title + '<p>job-<strong>abc123</strong></p>' + list, /job ID/],
    [title + '<p>SELECT COUNT(*) FROM runs</p>' + list, /SQL/],
    [title + list + '<details><summary>job-123abc</summary>Info</details>', /job ID/],
    [title + list + '<details open><summary>Info</summary>f00ba47</details>', /commit SHA/],
    [title + list + '<div>Events: 100,000</div>', /raw counts/],
    [title + '<p>We counted 3 trace steps.</p>' + list, /raw counts/],
    [title + '<p>We made 2.5k tool calls.</p>' + list, /raw counts/],
    [title + '<p>We reviewed 4 traces.</p>' + list, /raw counts/],
    [title + list + '<div class=methodology>Study design</div>', /methods/],
  ];
  const results = await check(t, failures.map(([html]) => html));
  results.forEach((result, i) => assert.match(result.errors.join(' '), failures[i][1]));
});
