// Run in a scratch directory (see SKILL.md). Edit the cues, diagram and Stage copy together.
import { execFileSync, spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { once } from 'node:events';
import { chromium } from 'playwright';

const fps = 30, duration = 35;
const chapters = [
  { start: 0, name: 'Problem', cues: [[0, 'Cast wins.', 'Builds repeat.'], [6, 'Retries', 'drain quota.']] },
  { start: 10, name: 'Fix', cues: [[10, 'First,', 'verify the win.'], [17, 'Then', 'retire the fallback.']] },
  { start: 24, name: 'Payoff', cues: [[24, 'One win.', 'No retry.'], [30, 'Connect first.', 'Then cut.']] },
];

if (duration < 25 || duration > 40 || chapters.length !== 3 || chapters[0].start !== 0)
  throw new Error('Use three chapters starting at zero in a 25–40 second film.');
for (const [i, { start, cues }] of chapters.entries()) {
  const end = chapters[i + 1]?.start ?? duration;
  if (cues[0]?.[0] !== start || cues.some(([t], n) => t >= (cues[n + 1]?.[0] ?? end)))
    throw new Error('Start each chapter on a cue and keep cues in time order.');
}

const asset = path => readFileSync(new URL(import.meta.resolve(path)));
const sans = '@fontsource-variable/ibm-plex-sans', mono = '@fontsource/ibm-plex-mono';
const fonts = `
/* ${asset(sans + '/LICENSE')} ${asset(mono + '/LICENSE')} */
@font-face{font-family:Plex;font-weight:100 700;src:url(data:font/woff2;base64,${asset(sans + '/files/ibm-plex-sans-latin-wght-normal.woff2').toString('base64')})}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${asset(mono + '/files/ibm-plex-mono-latin-500-normal.woff2').toString('base64')})}`;

// No wall clock or accumulated state: even a spring is a function of frame number.
function draw({ t, chapters, duration }) {
  const c = document.querySelector('canvas').getContext('2d');
  const i = chapters.findLastIndex(ch => t >= ch.start);
  const { start, name, cues } = chapters[i];
  const [at, lead, punch] = cues.findLast(([time]) => t >= time);
  const s = t - start;
  const cut = cues[1]?.[0] ?? duration;
  const bg = '#06080c', ink = '#f4f8ff', blue = '#4d9bff', orange = '#ff8a4c', volt = '#dcff00';
  const color = [orange, blue, volt][i];
  const ease = x => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;
  const spring = x => 1 - Math.exp(-9 * x) * Math.cos(13 * x);
  function text(str, x, y, size, fill, align = 'center', mono = false) {
    c.font = mono ? size + 'px Mono' : '600 ' + size + 'px Plex';
    c.letterSpacing = (mono ? 1 : -size * .035) + 'px';
    c.textAlign = align;
    c.fillStyle = fill;
    c.fillText(str, x, y);
    return c.measureText(str).width;
  }
  function disk(x, y, r, fill) {
    c.fillStyle = fill;
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  }
  function stroke(path, fill, width = 10) {
    c.lineWidth = width;
    c.strokeStyle = fill;
    c.stroke(new Path2D(path));
  }
  c.fillStyle = bg;
  c.fillRect(0, 0, 1280, 720);
  c.lineCap = c.lineJoin = 'round';
  text('0' + (i + 1) + '  /  ' + name.toUpperCase(), 72, 81, 31, color, 'left', true);
  chapters.forEach(({ start }, n) => {
    const end = chapters[n + 1]?.start ?? duration;
    const x = 814 + n * 136;
    c.fillStyle = '#303847'; c.fillRect(x, 60, 120, 10);
    c.fillStyle = ink; c.fillRect(x, 60, 120 * Math.min(1, Math.max(0, (t - start) / (end - start))), 10);
  });

  const age = t - at;
  const width = text(lead, 68, 208 + 22 * (1 - ease(age * 3)), 94, ink, 'left');
  c.globalAlpha = ease(age * 3);
  const tail = text(punch, 90 + width, 208 + 46 * (1 - spring(age)), 94, color, 'left');
  if (90 + width + tail > 1220) throw new Error('Shorten the caption at ' + at + 's');
  c.globalAlpha = 1;

  // Anchor the winner; change just the handoff and its consequence.
  const linked = i === 2 || (i === 1 && s >= 2);
  const path = 'M200 376 H1080';
  stroke(path, '#303847', 12);
  stroke(linked ? path : 'M200 376 H533', blue, 12);
  if (!linked) {
    c.setLineDash([14, 24]); stroke('M750 376 H1080', orange, 10); c.setLineDash([]);
  }
  const phase = ((linked && i === 1 ? s - 2 : s) % 3) / 3;
  disk(200 + (linked ? 880 : 340) * (.5 - .5 * Math.cos(Math.PI * phase)), 376, 17, ink);
  if (!linked) {
    stroke('M1156 376 Q1220 376 1220 440 V566 Q1220 620 1166 620 H114 Q60 620 60 566 V440 Q60 376 124 376', orange);
    stroke('M98 352 L124 376 98 400', orange);
  }
  const icons = [
    'M-29 36 V-36 H30 L16 -12 30 12 H-29',
    linked ? 'M-38 0 H38 M14 -24 L38 0 14 24' : 'M-40 0 H-23 M23 0 H40 M12 -35 L-12 35',
    linked ? 'M-35 0 L-10 26 38 -26' : 'M30 -13 A34 34 0 1 0 31 16 M30 -38 V-12 H4',
  ];
  const fills = linked ? [blue, blue, volt] : [blue, orange, orange];
  const labels = linked ? ['Cast wins', 'Verified', 'Closed'] : ['Cast wins', 'No proof', 'Rebuild'];
  for (const [n, x] of [200, 640, 1080].entries()) {
    c.save();
    c.translate(x, 376);
    const pop = spring(Math.max(0, s - n * .12));
    const scale = .84 + .16 * pop;
    c.scale(scale, scale);
    disk(0, 0, 85, fills[n]);
    if (!linked && n === 2) c.rotate(2 * Math.PI * ease(phase));
    stroke(icons[n], bg, 12);
    c.restore();
    text(labels[n], x, 525, 52, ink);
  }
  if (!linked) {
    c.fillStyle = bg; c.fillRect(400, 584, 480, 72);
    text('SPEND QUOTA AGAIN', 640, 633, 40, orange, 'center', true);
  } else if (i === 1 && t < cut + 1) {
    c.globalAlpha = 1 - ease(t - cut);
    stroke('M810 620 H1160 Q1210 620 1210 570 V400 Q1210 376 1165 376', '#a9b6c8', 8);
    text('OLD PATH', 640, 633, 40, '#a9b6c8', 'center', true);
    c.globalAlpha = 1;
  } else {
    text(i === 1 ? 'RECHECK THE WIN' : at === start ? 'QUOTA SAVED' : 'COMBINE BOTH CHANGES', 640, 633, 40, color, 'center', true);
  }
  return c.canvas.toDataURL().split(',')[1];
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(`<style>${fonts}</style><canvas width="1280" height="720"></canvas>`);
  await page.evaluate(() => Promise.all(['600 94px Plex', '31px Mono'].map(f => document.fonts.load(f))));
  async function* frames() {
    for (let frame = 0; frame < duration * fps; frame++) {
      const png = await page.evaluate(draw, { t: frame / fps, chapters, duration });
      yield Buffer.from(png, 'base64');
    }
  }
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps),
    '-i', '-', '-an', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'film.mp4'],
    { stdio: ['pipe', 'ignore', 'inherit'] });
  const [[code]] = await Promise.all([once(ff, 'close'), pipeline(frames(), ff.stdin)]);
  if (code !== 0) throw new Error('Encoding failed');
} finally {
  await browser.close();
}

const poster = execFileSync('ffmpeg', ['-loglevel', 'error', '-ss', '5', '-i', 'film.mp4',
  '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-']);

// A single, offline Stage handoff. Selections are local until a trusted host is wired in.
writeFileSync('stage.html', `<!doctype html>
<html lang="en" class="mb" data-register="instrument" data-manaburn-register="hardware-instrument">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Stop the quota loop · Overmind</title>
<style>${fonts}
:root{color-scheme:light dark;--ink:light-dark(#05080c,#f4f8ff);--muted:light-dark(#3a4452,#a9b6c8);
 --line:1px solid light-dark(#b0b4b9,#3a3d41);--accent:light-dark(#0047d6,#4d9bff);--on:light-dark(white,#05080c)}
*{box-sizing:border-box}
body{margin:auto;width:min(1200px,91vw);padding:clamp(24px,6vh,72px) 0;color:var(--ink);
 background:light-dark(#f7f9fb,#0e131b);font:16px/1.5 Plex,sans-serif}
header,strong,nav,button,summary,.label{display:flex;align-items:center;gap:10px}
header{gap:16px;border-bottom:var(--line);margin-bottom:40px;padding-bottom:24px;color:var(--muted)}
strong{font-size:21px;letter-spacing:-.04em;color:var(--ink);font-weight:600}
header:after{content:"";margin-left:auto;width:96px;height:24px;color:var(--ink);
 background:repeating-conic-gradient(currentColor 0 25%,transparent 0 50%) 0 0/16px 16px;transform:skewX(-18deg)}
section{display:grid;grid-template-columns:minmax(0,2.4fr) minmax(320px,1fr);gap:clamp(32px,3.5vw,56px)}
.screen{position:relative;overflow:hidden;border-radius:3px}
video{display:block;width:100%;aspect-ratio:16/9}
button,summary{font:500 16px Plex;cursor:pointer}
button{color:inherit;background:none;border:var(--line);border-radius:2px;min-height:44px;padding:0 16px}
button:hover{background:color-mix(in srgb,currentColor 8%,transparent)}
button:active{transform:scale(.98)}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
#start{position:absolute;inset:0;width:100%;border:0;padding:4.7%;align-items:end;gap:16px;
 background:linear-gradient(transparent 70%,#06080c75);color:#f8f9ec;font:17px Mono;outline-offset:-5px}
#start[hidden]{display:none}
#start b,#start span{display:grid;place-items:center;height:clamp(44px,5vw,72px)}
#start span{background:#06080c;padding:0 6px;margin-left:-6px;clip-path:inset(22% 0)}
#start b{aspect-ratio:1;border-radius:50%;background:#f8f9ec;color:#0a0a0c}
#start:hover b{background:#dcff00}
nav{margin-top:18px}
nav button{font-size:15px;border-radius:32px;gap:8px}
nav small,time,.label{font:13px Mono}
time,.label,p{color:var(--muted)}
time,output{margin-left:auto}
.label{letter-spacing:.07em}
h1{font:600 clamp(34px,2.8vw,42px)/1.07 Plex;letter-spacing:-.05em;margin:14px 0}
p{margin:0}
aside p{font-size:18px;line-height:1.45;letter-spacing:-.01em}
.choices{margin-top:24px;padding-top:22px;border-top:var(--line);display:grid;gap:10px}
.choices button{min-height:48px;gap:14px}
.choices button:after{content:"→";margin-left:auto;font-size:20px}
.choices button:last-child{border-color:transparent;color:var(--muted)}
[aria-current=true],.choices button:first-of-type{background:var(--accent);color:var(--on);border-color:transparent}
.choices button[aria-pressed=true]{background:#dcff00;color:#0a0a0c;border-color:transparent}
.choices button[aria-pressed=true]:after{content:"✓"}
details{margin-top:32px;border-block:var(--line)}
summary{min-height:64px;list-style:none}
summary::-webkit-details-marker{display:none}
summary:after{content:"";width:8px;height:8px;border:solid;border-width:0 2px 2px 0;transform:rotate(45deg);margin:0 6px 0 auto}
details[open] summary:after{transform:rotate(225deg)}
article{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;padding:8px 0 32px}
h2{font:600 17px Plex;margin:0 0 8px}
@media(max-width:940px){
 body{max-width:740px;padding:24px 0}section,article{grid-template-columns:100%;gap:24px}
 header{margin-bottom:24px;padding-bottom:18px}.choices{grid-template-columns:1fr 1fr}.choices .label{grid-column:1/-1}}
@media(max-width:600px){
 #start{padding-bottom:6px;gap:10px;font-size:14px}
 header{gap:10px;font-size:14px}strong{font-size:18px;gap:6px}header:after{width:36px;height:18px;background-size:12px 12px}
 nav{gap:6px;margin-top:12px}nav button{flex:auto;justify-content:center;gap:5px;font-size:14px;padding:0 5px}
 time,.choices button:after{display:none}aside p{font-size:16px}h1{font-size:32px;margin:6px 0 10px}
 .choices{margin-top:18px;padding-top:16px;gap:8px}.choices button{padding:0 6px;font-size:14px;justify-content:center;gap:8px}
 details{margin-top:20px}}
</style>
<main>
<header><strong><svg width="32" height="24" fill="currentColor"><path d="M0 22 9 2h6L6 22zm9 0L18 2h6l-9 20zm9 0L27 2h5l-9 20z"/></svg>Overmind</strong> / &nbsp; Architecture proposal</header>
<section><div>
<div class="screen">
<video controls playsinline preload="metadata" aria-label="Why a Cast win triggers another build, and how to stop it"
 poster="data:image/png;base64,${poster.toString('base64')}" src="data:video/mp4;base64,${readFileSync('film.mp4','base64')}"></video>
<button id="start" aria-label="Play ${duration}-second explainer"><b><svg width="26" height="26" fill="currentColor"><path d="M5 1L25 13 5 25Z"/></svg></b><span>0:${duration}</span></button>
</div>
<nav aria-label="Jump to chapter">
${chapters.map(({ start, name }, n) => `<button data-at="${start}"><small>${n+1}.</small> ${name}</button>`).join('')}
<time></time></nav></div>
<aside>
<div class="label"><svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8">
<circle cx="5" cy="15" r="2.5"/><circle cx="15" cy="5" r="2.5"/><path d="M5 1V13M7 14Q15 14 15 8"/></svg> DIFF SMELL</div>
<h1>Stop the quota loop</h1>
<p>To stop retries from draining quota, make Automation recognize Cast wins before retiring the old engine.</p>
<div class="choices"><div class="label">DECISION <output aria-live="polite"></output></div>
${['Combine both','Take Builder A','Take Builder B','Change nothing'].map((choice,n) =>
  `<button data-stage-decide="${choice}" aria-pressed="false"><svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
  <path d="${['M10 19V2M5 7L10 2 15 7M10 15L2 7M10 15L18 7','M3 18L10 2 17 18M6 12H14','M5 10H11A4 4 0 0 0 11 2H5V18H12A4 4 0 0 0 12 10','M3 10H17'][n]}"/></svg>${choice}</button>`).join('')}
</div></aside></section>
<details><summary>&lt;/&gt; &nbsp; Technical details</summary>
<article>
<div><h2>Why builds repeat</h2><p>Only the old engine sends proof that Automation recognizes. A Cast win leaves the feature open, so Automation schedules another race.</p></div>
<div><h2>1. Verify the handoff</h2><p>Feed Cast wins into the same check. A verified win closes only the matching feature without scheduling another build. A failed race leaves it open.</p></div>
<div><h2>2. Remove the fallback</h2><p>Deleting the old engine first would remove the only working path. Once the Cast test passes, remove the legacy race code and rerun it.</p></div>
</article></details></main>
<script>
const video = document.querySelector('video'), start = document.querySelector('#start');
const jumps = [...document.querySelectorAll('nav button')];
function sync() {
  const t = video.currentTime;
  const active = jumps.findLast(b => t >= Number(b.dataset.at));
  jumps.forEach(b => b.setAttribute('aria-current', b === active));
  document.querySelector('time').textContent = '0:' + String(Math.floor(t)).padStart(2,'0') + ' / 0:${duration}';
}
video.controls = false;
function play(t) {
  video.currentTime = t;
  video.controls = true;
  video.play().catch(() => { start.hidden = false; });
}
video.onplay = () => { start.hidden = true; };
start.onclick = () => play(0);
jumps.forEach(b => b.onclick = () => play(Number(b.dataset.at)));
video.ontimeupdate = sync;
sync();
const stageOrigin = ''; // Set to the trusted Stage parent origin when embedding.
const choices = document.querySelectorAll('[data-stage-decide]');
choices.forEach(b => b.onclick = () => {
  choices.forEach(el => el.setAttribute('aria-pressed', el === b));
  document.querySelector('output').textContent = 'Selected';
  if (stageOrigin && parent !== window) parent.postMessage({type:'stage-decide',decision:b.dataset.stageDecide}, stageOrigin);
});
</script></html>`);
