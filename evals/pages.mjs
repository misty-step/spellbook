#!/usr/bin/env node
// How often does the page checker (skills/design/scripts/audit.mjs) miss a broken page?
// Serves this site's built pages, plants one realistic fault at a time, and records what the checker says.
//   npm --prefix site run build && node evals/pages.mjs
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, '../site/dist');
const checker = path.resolve(here, '../skills/design/scripts/audit.mjs');
const css = (rule) => ['/planted.css', rule];
const theme = ['--toggle', '[data-theme-toggle]', '--expect', 'html[data-theme="light"]'];

// Each case edits the served HTML; `extra` adds one file. `ask` is the outcome a careful user would request.
const faults = {
  'a stylesheet is missing': { edit: (h) => h.replace(/(href="[^"]+)\.css"/, '$1-gone.css"') },
  'a script file is missing': { edit: (h) => h.replace(/(<script type="module" src="[^"]+)\.js"/, '$1-gone.js"') },
  'an image is missing': { edit: (h) => h.replace('<main', '<img src="/hero-gone.png" alt=""><main') },
  'a script crashes on load': { extra: ['/planted.js', 'document.querySelector("[data-renamed]").focus();'] },
  'a wide block pushes the page sideways': { extra: css('main h1{min-width:620px}') },
  'a long word pushes the phone page sideways': { edit: (h) => h.replace(/<h1([^>]*)>/, '<h1$1><span class="long">spellbook-composer-command-reference-index</span>'), extra: css('.long{display:block;white-space:nowrap;font-size:32px}') },
  'the theme button does nothing': { edit: (h) => h.replace('data-theme-toggle ', 'data-theme-was '), ask: ['--toggle', '.theme-toggle', '--expect', 'html[data-theme="light"]'] },
  'something invisible covers the button': { extra: css('.masthead::after{content:"";position:absolute;inset:0;z-index:9}'), ask: theme },
  'text is too faint to read': { extra: css('main p{color:light-dark(#e6e8ea,#1c232f)!important}') },
  'two lines of text overlap': { extra: css('main h1{height:12px}') },
  'the main content is empty': { edit: (h) => h.replace(/<main([^>]*)>[\s\S]*<\/main>/, '<main$1></main>') },
  'a link goes nowhere': { edit: (h) => h.replaceAll('href="/library/"', 'href="/libary/"') },
};
const clean = {
  'the page as published': {},
  'the page, after using the theme button': { ask: theme },
  'wide content that scrolls inside its own box': { edit: (h) => h.replace('</main>', '<div class="scroll"><p>wide</p></div></main>'), extra: css('.scroll{overflow-x:auto}.scroll p{width:1800px}') },
  'a decoration clipped at the edge': { edit: (h) => h.replace('</main>', '<div class="bleed"><i></i></div></main>'), extra: css('.bleed{overflow:clip}.bleed i{display:block;width:140vw;height:8px;background:currentColor}') },
  'a different layout': { extra: css('main{direction:rtl}main *{direction:ltr}main h1{font-size:2rem}') },
  'a slow script that finishes': { extra: ['/planted.js', 'await new Promise((r)=>setTimeout(r,300));document.documentElement.dataset.ready="";'] },
};
const routes = ['/', '/library/skills/verify/'];
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.woff2': 'font/woff2' };

async function trial(kind, name, { edit = (h) => h, extra, ask = [] }, route) {
  const server = createServer((req, res) => {
    const { pathname } = new URL(req.url, 'http://x');
    if (extra && pathname === extra[0]) return res.writeHead(200, { 'Content-Type': types[path.extname(pathname)] }).end(extra[1]);
    const file = path.join(dist, pathname.endsWith('/') ? `${pathname}index.html` : pathname);
    if (!file.startsWith(dist) || !existsSync(file)) return res.writeHead(404).end();
    let body = readFileSync(file);
    if (file.endsWith('.html')) {
      const before = String(body), tag = extra && (extra[0].endsWith('.css') ? `<link rel="stylesheet" href="${extra[0]}">` : `<script type="module" src="${extra[0]}"></script>`);
      body = edit(before);
      if (kind === 'fault' && body === before && !extra) throw new Error(`${name}: nothing was planted on ${route}`);
      if (tag) body = body.replace('</head>', `${tag}</head>`);
    }
    return res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' }).end(body);
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const child = spawn(process.execPath, [checker, `http://127.0.0.1:${server.address().port}${route}`, '--json', ...ask], { stdio: ['ignore', 'pipe', 'inherit'] });
  let out = '';
  child.stdout.on('data', (chunk) => { out += chunk; });
  await new Promise((done) => child.on('close', done));
  server.closeAllConnections(); server.close();
  const report = JSON.parse(out);
  return { kind, name, route, flagged: !report.ok, why: [...new Set(report.violations.map((v) => v.code))] };
}
const queue = [...Object.entries(faults).map((c) => ['fault', ...c]), ...Object.entries(clean).map((c) => ['clean', ...c])].flatMap((c) => routes.map((route) => [...c, route]));
const results = [];
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) results.push(await trial(...queue.shift())); }));
results.sort((a, b) => `${a.kind}${a.name}${a.route}`.localeCompare(`${b.kind}${b.name}${b.route}`));
writeFileSync(path.join(here, 'runs/pages.jsonl'), results.map((r) => `${JSON.stringify(r)}\n`).join(''));
for (const r of results) console.log(`${r.kind} ${r.flagged ? 'flagged' : 'passed '} ${r.name} (${r.route}) ${r.why.join(' ')}`);
