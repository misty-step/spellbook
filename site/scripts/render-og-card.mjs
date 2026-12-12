// Render spellbook's identity rasters from the vendored Manaburn mark and faces:
// the 1200x630 social card and the 16, 32 and 180 px icons. Output is committed; rerun after the mark changes.
// Usage: node scripts/render-og-card.mjs [chrome-binary]   (writes src/assets/og-spellbook.png and favicon PNGs)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('..', import.meta.url));
const manaburn = path.join(site, 'src/manaburn');
const assets = path.join(site, 'src/assets');
const chrome = process.argv[2] ?? process.env.CHROME ?? 'google-chrome';
const mark = readFileSync(path.join(manaburn, 'mark.svg'), 'utf8');
const sized = (size) => mark.replace('<svg ', `<svg width="${size}" height="${size}" `);

const card = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<link rel="stylesheet" href="file://${manaburn}/manaburn.css"><style>
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #ECE7DB; color: #1B1A16; }
  .card { position: relative; box-sizing: border-box; width: 1200px; height: 630px; padding: 72px 80px; }
  .lockup { display: flex; align-items: center; gap: 16px; font: 400 48px/1 'Instrument Serif'; }
  h1 { margin: 112px 0 0; font: 400 104px/.96 'Instrument Serif'; letter-spacing: -.015em; max-width: 760px; }
  h1 em { color: #D23F1E; }
  .rows { position: absolute; right: 80px; top: 196px; display: grid; gap: 14px; font: 400 22px/1 'IBM Plex Mono'; color: #5E5A4F; }
  .rows b { font-weight: 400; color: #1B1A16; }
  .host { position: absolute; left: 80px; bottom: 64px; font: 400 24px/1 'IBM Plex Mono'; color: #5E5A4F; }
</style></head><body><div class="card">
  <div class="lockup">${sized(44)}<span>spellbook</span></div>
  <h1>Skills for coding agents, <em>indexed.</em></h1>
  <div class="rows"><span>01 <b>misty</b></span><span>06 <b>design</b></span><span>11 <b>verify</b></span><span>14 <b>present</b></span></div>
  <div class="host">spellbook.mistystep.io</div>
</div></body></html>`;

// Icons: the mark on paper, full bleed.
const icon = (size) => `<!doctype html><html><head><style>html,body{margin:0;width:${size}px;height:${size}px;overflow:hidden;background:#ECE7DB}
svg{display:block;width:${size}px;height:${size}px}</style></head><body>${mark}</body></html>`;

const work = mkdtempSync(path.join(tmpdir(), 'identity-'));
function shoot(name, html, width, height) {
  const page = path.join(work, `${name}.html`);
  writeFileSync(page, html);
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--window-size=${width},${height}`, '--virtual-time-budget=3000', `--screenshot=${path.join(assets, name)}`, `file://${page}`], { stdio: 'inherit' });
  console.log(`wrote src/assets/${name}`);
}
try {
  shoot('og-spellbook.png', card, 1200, 630);
  for (const [name, size] of [['favicon-16.png', 16], ['favicon-32.png', 32], ['app-180.png', 180]]) shoot(name, icon(size), size, size);
} finally {
  rmSync(work, { recursive: true, force: true });
}
