import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { studio } from './studio.mjs';

const plan = {
  goal: 'Pick a departure.', data: '/api/trips',
  directions: Array.from({ length: 6 }, (_, i) => ({
    boat: 'bx_test' + i, anchor: 'ref' + i, material: 'finish' + i, type: 'pair' + i, layout: 'grid' + i,
  })),
};

test('invalid plans fail before a single Boat call', async () => {
  let calls = 0;
  const run = () => calls++;
  await assert.rejects(studio({ ...plan, directions: plan.directions.slice(1) }, run), /six directions/);
  for (const key of Object.keys(plan.directions[0])) {
    const copy = structuredClone(plan);
    copy.directions[5][key] = ' ' + copy.directions[0][key].toUpperCase();
    await assert.rejects(studio(copy, run), new RegExp(key));
  }
  assert.equal(calls, 0);
});

async function scratch(t) {
  const root = await mkdtemp(join(tmpdir(), 'exploration-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

test('six concurrent private briefs produce a gallery only after six builds', async t => {
  const root = await scratch(t);
  const prompts = new Map();
  const dir = await studio(plan, async (command, ...args) => {
    if (command === 'prompt') {
      const [id, flag, prompt] = args;
      assert.equal(flag, '--new');
      prompts.set(id, prompt);
      await Promise.resolve();
      assert.equal(prompts.size, 6);
      return;
    }
    if (command === 'exec') {
      assert.ok(args.at(-1).includes(prompts.get(args[0]).match(/\/home\/user\/studio-\w+\.html/)[0]));
      return;
    }
    const [get, id, remote, file] = args;
    assert.deepEqual([command, get], ['files', 'get']);
    assert.ok(prompts.get(id).includes(remote));
    await writeFile(file, id);
  }, root);
  for (const [id, prompt] of prompts) {
    for (const { boat, ...brief } of plan.directions) {
      for (const field of Object.values(brief)) assert.equal(prompt.includes(field), boat === id);
    }
  }
  assert.equal((await readdir(dir)).length, 7);
  for (const [i, d] of plan.directions.entries()) {
    assert.equal(await readFile(join(dir, `${i + 1}.html`), 'utf8'), d.boat);
  }
});

test('a missing build leaves no partial gallery', async t => {
  const root = await scratch(t);
  await assert.rejects(studio(plan, async () => {}, root), /ENOENT/);
  const [dir] = await readdir(root);
  assert.ok(!existsSync(join(root, dir, 'index.html')));
});

test('gallery deep links load live data and preserve each direction’s state', async t => {
  const { chromium } = await import('playwright').catch(error => {
    if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
    return {};
  });
  if (!chromium) return t.skip('Playwright unavailable');
  const root = await scratch(t);
  const dir = await studio(plan, async (command, get, id, remote, file) => {
    if (command === 'files') await writeFile(file, `<title>${id}</title><input>
      <script>parent.loadData().then(trip => document.querySelector('input').value = trip.time)</script>`);
  }, root);
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined) });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 360, height: 720 } });
  page.setDefaultTimeout(3000);
  let requests = 0;
  await page.route('https://studio.test/**', route => {
    const path = new URL(route.request().url()).pathname;
    return path === plan.data
      ? route.fulfill({ json: { time: '10:0' + ++requests } })
      : route.fulfill({ path: join(dir, path) });
  });
  await page.goto('https://studio.test/index.html#4');
  const input = page.frameLocator('iframe:visible').locator('input');
  const loaded = () => page.waitForFunction(() =>
    document.querySelector('iframe:not([hidden])')?.contentDocument?.querySelector('input')?.value);
  await loaded();
  assert.equal(await input.inputValue(), '10:01');
  await input.fill('saved');
  await page.getByRole('link', { name: '6' }).click();
  await page.getByText('bx_test5').waitFor();
  await loaded();
  assert.equal(await input.inputValue(), '10:02');
  await page.goBack();
  await page.getByText('bx_test3').waitFor();
  assert.equal(await input.inputValue(), 'saved');
  assert.equal(requests, 2);
});
