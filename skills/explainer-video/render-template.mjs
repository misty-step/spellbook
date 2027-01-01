// Run in a scratch directory. Keep stage.html beside this file.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { spawn, execFileSync } from 'node:child_process';
import { pipeline } from 'node:stream/promises';
import { once } from 'node:events';

const fps = 30, seconds = 35;
if (!Number.isInteger(seconds) || seconds < 25 || seconds > 40)
  throw Error('Choose a whole duration from 25 to 40 seconds');
const cuts = [0, Math.round(seconds * 10/35), Math.round(seconds * 24/35)];
const base64 = path => readFileSync(path).toString('base64');
const font = name => base64(new URL(import.meta.resolve(name)));
const fonts = `
@font-face{font-family:Plex;font-weight:100 700;src:url(data:font/woff2;base64,${font('@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2')})}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2')})}`;

// Pure frame clock. The same three stations carry the story through each cut.
function draw({ t, cuts, seconds }) {
  const canvas = document.querySelector('canvas'), c = canvas.getContext('2d');
  const beat = cuts.findLastIndex(start => start <= t), age = t - cuts[beat];
  const ink = '#F4F8FF', black = '#06080C', blue = '#4D9BFF', volt = '#DCFF00';
  const accent = ['#FF8A4C', blue, volt][beat];
  const ease = x => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;
  const spring = x => 1 - Math.exp(-7*x) * Math.cos(11*x);
  function type(text, x, y, size, color = ink, mono = false) {
    c.fillStyle = color;
    c.font = mono ? size+'px Mono' : '700 '+size+'px Plex';
    c.letterSpacing = mono ? '1px' : -size*.035+'px';
    c.fillText(text, x, y);
  }
  c.fillStyle = black;
  c.fillRect(0, 0, 1280, 720);
  c.textAlign = 'left';
  type(['01 / PROBLEM','02 / FIX','03 / PAYOFF'][beat], 66, 78, 30, accent, true);
  cuts.forEach((_, i) => {
    c.fillStyle = i === beat ? accent : '#364152';
    c.fillRect(922+i*102, 54, 88, 14);
    if (i === beat) {
      c.fillStyle = ink;
      c.fillRect(922+i*102,54,88*age/((cuts[i+1] ?? seconds)-cuts[i]),14);
    }
  });
  const switchAt = Math.round(((cuts[beat+1] ?? seconds) - cuts[beat]) * .56);
  const late = age >= switchAt;
  const caption = [
    ['A win goes unseen.', 'Another build burns quota.'],
    ['Verify the win first.', 'Then retire the fallback.'],
    ['One win. No retry.', 'Ship both, in order.']
  ][beat][Number(late)];
  const reveal = ease(((late ? age-switchAt : age)+.04)/.48);
  c.globalAlpha = reveal;
  type(caption, 60, 211+42*(1-reveal), 94);
  c.globalAlpha = 1;

  const nodes = [
    ['Cast wins','No proof','Retry'],
    ['Cast wins','1. Verify', late ? '2. Retire' : 'Close'],
    ['Cast wins','Verified','Done']
  ][beat];
  c.textAlign = 'center';
  for (let i=0; i<3; i++) {
    const x = 225+415*i, entry = Math.max(0, age-i*.4);
    if (i) {
      c.fillStyle = accent;
      c.fillRect(x-255, 390, 88*ease(entry/.6), 8);
      type('›', x-176, 413, 72, accent);
    }
    c.save();
    c.translate(x, 394);
    const lit = i === (beat === 1 && !late ? 1 : 2);
    const scale = .9+.1*spring(lit && late ? age-switchAt : entry);
    c.scale(scale, scale);
    c.fillStyle = lit ? accent : '#1D293A';
    c.fillRect(-155,-77,310,154);
    type(nodes[i],0,18,54,lit ? black : ink);
    c.restore();
  }
  if (!beat) {
    // Walk the return wire; length is measured on the very path we paint.
    const wire = document.querySelector('path');
    c.strokeStyle = accent;
    c.lineWidth = 9;
    c.stroke(new Path2D(wire.getAttribute('d')));
    const p = wire.getPointAtLength(wire.getTotalLength()*(age%3)/3);
    c.fillStyle = ink;
    c.beginPath(); c.arc(p.x,p.y,16,0,Math.PI*2); c.fill();
    type('REBUILD',640,561,34,accent,true);
  } else {
    type(beat === 1 ? (late ? 'ONLY AFTER THE CHECK PASSES' : 'KEEP THE FALLBACK') :
      (late ? 'VERIFY  /  THEN RETIRE' : 'QUOTA SAVED'),640,573,38,accent,true);
  }
  return canvas.toDataURL().split(',')[1];
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(`<style>${fonts}</style><canvas width="1280" height="720"></canvas>
    <svg><path d="M1055 471 V548 Q1055 595 1008 595 H272 Q225 595 225 548 V471"/></svg>`);
  await page.evaluate(() => Promise.all(['700 94px Plex','30px Mono'].map(f => document.fonts.load(f))));
  async function* frames() {
    for (let i=0; i<fps*seconds; i++)
      yield Buffer.from(await page.evaluate(draw, { t:i/fps, cuts, seconds }), 'base64');
  }
  const ff = spawn('ffmpeg', ['-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),
    '-i','pipe:0','-an','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',
    '-movflags','+faststart','film.mp4'], { stdio:['pipe','ignore','inherit'] });
  const [[code]] = await Promise.all([once(ff,'close'), pipeline(frames(), ff.stdin)]);
  if (code !== 0) throw Error('Encoding failed: '+code);
} finally {
  await browser.close();
}
for (const t of [5,15,Math.min(28,seconds-1)])
  execFileSync('ffmpeg',['-loglevel','error','-y','-ss',String(t),'-i','film.mp4','-frames:v','1',t+'.png']);
const stage = readFileSync(new URL('stage.html',import.meta.url),'utf8');
writeFileSync('index.html',stage.replace('/*fonts*/',fonts).replace('CUTS',JSON.stringify(cuts))
  .replaceAll('DURATION',seconds).replace('POSTER',base64('5.png')).replace('FILM',base64('film.mp4')));
