import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { json } from 'node:stream/consumers';

function boat(...args) {
  return new Promise((resolve, reject) => {
    const child = spawn('boat', args, { stdio: ['ignore', 'inherit', 'inherit'] });
    child.on('error', reject);
    child.on('close', code => code === 0 ? resolve() : reject(new Error(`boat ${args[0]} failed for ${args.find(a => a.startsWith('bx_'))}`)));
  });
}

const filled = value => typeof value === 'string' && value.trim();
export async function studio({ goal, data, directions }, run = boat, root = '.') {
  if (!filled(goal) || !filled(data) || !/^\/(?!\/)[^\s\\]+$/.test(data)) throw Error('Expected a goal and a live API path, e.g. /api/trips');
  if (!Array.isArray(directions) || directions.length !== 6) throw Error('Expected six directions');
  for (const key of ['boat', 'anchor', 'material', 'type', 'layout']) {
    const values = directions.map(d => d[key]);
    if (!values.every(filled) || new Set(values.map(v => v.toLowerCase().trim().replace(/\s+/g, ' '))).size !== 6) {
      throw Error(`Expected six distinct values for ${key}`);
    }
  }
  if (directions.some(d => !/^bx_[a-z0-9]+$/.test(d.boat))) throw Error('Use explicit Boat sandbox IDs');

  const dir = await mkdtemp(join(root, 'studio-'));
  const output = `/home/user/${basename(dir)}.html`;
  await Promise.all(directions.map(({ boat: id, anchor, material, type, layout }) =>
    run('prompt', id, '--new', `Build one interactive direction for this task: ${goal}
Marmalade anchor: ${anchor}
Surface: ${material}
Typography: ${type}
Layout: ${layout}
Every visualization must explain real data or system structure. No decorative WebGL blobs.
Use await parent.loadData() for live JSON from ${data}. Preserve real actions and saved state.
The host supplies navigation. Build a self-contained HTML page with a descriptive title.
When finished, move the completed file to ${output} in one atomic rename.`)));

  await Promise.all(directions.map(async ({ boat: id }, i) => {
    const file = join(dir, `${i + 1}.html`);
    // A queued prompt can return before its build is ready.
    await run('exec', id, '--timeout', '1800', `until test -s ${output}; do sleep 2; done`);
    await run('files', 'get', id, output, file);
    if (!(await readFile(file, 'utf8')).trim()) throw Error(`Empty build from ${id}`);
  }));
  await writeFile(join(dir, 'index.html'), gallery(data));
  return dir;
}

function gallery(data) {
  return `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Design studio</title>
<style>
body{margin:0;display:grid;grid-template-rows:auto minmax(0,1fr);height:100dvh;background:#171819;color:white;font:14px system-ui}
nav{display:flex;align-items:center;gap:4px;padding:6px;overflow:auto}
a{display:grid;place-items:center;min-width:40px;height:40px;border-radius:8px;color:inherit;text-decoration:none}
a:hover{background:#393b3e}a[aria-current]{background:white;color:#171819}
span{margin-inline:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}iframe{width:100%;height:100%;border:0;background:white}
</style>
<nav aria-label="Directions"></nav>
<script>
async function loadData() {
  const response = await fetch(${JSON.stringify(data).replaceAll('<', '\\u003c')})
  if (!response.ok) throw Error('Live data: ' + response.status)
  return response.json()
}
const nav = document.querySelector('nav')
const title = document.createElement('span')
const views = Array.from({length:6}, (_, i) => {
  const link = document.createElement('a')
  link.href = '#' + (i + 1)
  link.textContent = i + 1
  nav.append(link)
  const frame = document.createElement('iframe')
  frame.title = 'Direction ' + (i + 1)
  frame.onload = () => {
    link.title = frame.contentDocument?.title || frame.title
    if (!frame.hidden) title.textContent = link.title
  }
  return {link, frame}
})
nav.append(title)
function switchView() {
  const active = views.find(v => v.link.hash === location.hash) || views[0]
  for (const view of views) {
    view.frame.hidden = view !== active
    view.link.removeAttribute('aria-current')
  }
  const {link, frame} = active
  link.setAttribute('aria-current', 'page')
  title.textContent = link.title || frame.title
  if (!frame.isConnected) {
    frame.src = link.textContent + '.html'
    document.body.append(frame)
  }
}
onhashchange = switchView
switchView()
</script></html>`;
}

if (import.meta.main) console.log(await studio(await json(process.stdin)));
