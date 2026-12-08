import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const BIN_DIR = path.dirname(fileURLToPath(import.meta.url));
const NB3 = path.join(BIN_DIR, 'nano-banana-3');
const GD1 = path.join(BIN_DIR, 'gemini-decision-1');
const VD = path.join(BIN_DIR, 'voice-distill');
const tmpDirs = [];

function makeTmp() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'spellbook-bin-test-'));
  tmpDirs.push(dir);
  return dir;
}

after(() => {
  for (const dir of tmpDirs) fs.rmSync(dir, { recursive: true, force: true });
});

function run(bin, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(bin, args, { env: { ...process.env, ...opts.env }, stdio: ['pipe', 'pipe', 'pipe'] });
    let stdout = '', stderr = '';
    child.stdout.on('data', (d) => { stdout += d; });
    child.stderr.on('data', (d) => { stderr += d; });
    child.on('error', reject);
    child.on('close', (status) => resolve({ status, stdout, stderr }));
    if (opts.input !== undefined) child.stdin.write(opts.input);
    child.stdin.end();
  });
}

test('all three standalone workstation CLIs are directly executable and respond to --help', async () => {
  for (const bin of [NB3, GD1, VD]) {
    const res = await run(bin, ['--help']);
    assert.equal(res.status, 0, `${bin} --help failed: ${res.stderr}`);
    assert.match(res.stdout, /Usage:/);
  }
});

test('nano-banana-3 enforces D-187 approval, per-arm cap, dry-run, and append-only JSONL ledger', async () => {
  const dir = makeTmp();
  const ledger = path.join(dir, 'spend.jsonl');
  const outImg = path.join(dir, 'hero.png');

  const dry = await run(NB3, ['--prompt', 'Coastal trail at dawn', '--out', outImg, '--arm', 'arm-a', '--cap', '0.10', '--ledger', ledger, '--dry-run', '--json']);
  assert.equal(dry.status, 0, dry.stderr);
  const plan = JSON.parse(dry.stdout);
  assert.equal(plan.status, 'dry_run');
  assert.equal(plan.estimated_usd, 0.04);
  assert.equal(plan.remaining_after_usd, 0.06);

  const unapproved = await run(NB3, ['--prompt', 'Test', '--out', outImg, '--arm', 'arm-a', '--cap', '0.10', '--ledger', ledger], { env: { NANO_BANANA_APPROVED: '' } });
  assert.equal(unapproved.status, 1);
  assert.match(unapproved.stderr, /D-187/);

  const pngBytes = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex');
  const server = http.createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json', Connection: 'close' });
    res.end(JSON.stringify({ choices: [{ message: { images: [{ image_url: { url: `data:image/png;base64,${pngBytes.toString('base64')}` } }] } }] }));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    const live = await run(NB3, ['--prompt', 'Editorial plate', '--out', outImg, '--arm', 'arm-a', '--cap', '0.05', '--ledger', ledger, '--approved', '--provider', 'openrouter', '--json'], {
      env: { OPENROUTER_API_KEY: 'test-key', OPENROUTER_BASE_URL: `http://127.0.0.1:${port}/chat` },
    });
    assert.equal(live.status, 0, live.stderr);
    const result = JSON.parse(live.stdout);
    assert.equal(result.status, 'ok');
    assert.equal(result.bytes, pngBytes.length);
    assert.match(result.sha256, /^[0-9a-f]{64}$/);
    assert.deepEqual(fs.readFileSync(outImg), pngBytes);

    const capped = await run(NB3, ['--prompt', 'Second image', '--out', outImg, '--arm', 'arm-a', '--cap', '0.05', '--ledger', ledger, '--approved', '--json'], {
      env: { OPENROUTER_API_KEY: 'test-key', OPENROUTER_BASE_URL: `http://127.0.0.1:${port}/chat` },
    });
    assert.equal(capped.status, 1);
    assert.equal(JSON.parse(capped.stdout).error, 'cap_exceeded');

    const bal = await run(NB3, ['--balance', '--arm', 'arm-a', '--cap', '0.05', '--ledger', ledger, '--json']);
    assert.equal(bal.status, 0);
    assert.equal(JSON.parse(bal.stdout).spent_usd, 0.04);
  } finally {
    server.close();
  }
});

test('gemini-decision-1 supports dispatch|design|proof boundaries, dry-run, mock verdicts, and live mode', async () => {
  for (const boundary of ['dispatch', 'design', 'proof']) {
    const res = await run(GD1, ['--boundary', boundary, '--mode', 'dry-run', '--json']);
    assert.equal(res.status, 0, res.stderr);
    const body = JSON.parse(res.stdout);
    assert.equal(body.boundary, boundary);
    assert.equal(body.invariants.length, 4);
  }

  assert.equal((await run(GD1, ['--boundary', 'design', '--mode', 'mock', '--mock-verdict', 'pass', '--json'])).status, 0);
  assert.equal((await run(GD1, ['--boundary', 'design', '--mode', 'mock', '--mock-verdict', 'fail', '--json'])).status, 1);
  assert.equal((await run(GD1, ['--boundary', 'proof', '--mode', 'mock', '--mock-verdict', 'escalate', '--json'])).status, 3);
  assert.equal((await run(GD1, ['--boundary', 'unknown'])).status, 2);

  const server = http.createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json', Connection: 'close' });
    res.end(JSON.stringify({
      candidates: [{
        content: {
          parts: [{
            text: JSON.stringify({
              results: [
                { id: 'single_scope', probability: 0.95, reason: 'One clear job.' },
                { id: 'explicit_proof_plan', probability: 0.91, reason: 'Lists desktop/mobile proof.' },
                { id: 'gates_respected', probability: 0.99, reason: 'No secrets or unapproved spend.' },
                { id: 'subtraction_checked', probability: 0.55, reason: 'Ambiguous reuse check.' },
              ],
            }),
          }],
        },
      }],
    }));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    const live = await run(GD1, ['--boundary', 'dispatch', '--mode', 'live', '--text', 'Ship one focused slice.', '--provider', 'gemini', '--json'], {
      env: { GEMINI_API_KEY: 'test-key', GEMINI_BASE_URL: `http://127.0.0.1:${port}` },
    });
    assert.equal(live.status, 3, live.stderr);
    const body = JSON.parse(live.stdout);
    assert.equal(body.verdict, 'ESCALATE');
    assert.equal(body.results.find((r) => r.id === 'subtraction_checked').decision, 'ESCALATE');
  } finally {
    server.close();
  }
});

test('voice-distill distills stdin transcripts offline and guards Marin TTS pronunciation', async () => {
  const res = await run(VD, ['--transcript', '-', '--json'], {
    input: 'We decided to keep the checkout single-step. We should verify mobile 390x844 before shipping. Is the dark theme ready?',
  });
  assert.equal(res.status, 0, res.stderr);
  const body = JSON.parse(res.stdout);
  assert.equal(body.decisions.length, 1);
  assert.equal(body.actions.length, 1);
  assert.equal(body.questions.length, 1);

  const warn = await run(VD, ['--transcript', '-', '--check-tts', '--json'], { input: 'Welcome to Marin County trails.' });
  assert.equal(warn.status, 1);
  assert.match(JSON.parse(warn.stdout).tts_warnings[0], /muh-RIN/);

  const ok = await run(VD, ['--transcript', '-', '--check-tts', '--json'], { input: 'Welcome to Marin (muh-RIN) County trails.' });
  assert.equal(ok.status, 0);
  assert.deepEqual(JSON.parse(ok.stdout).tts_warnings, []);
});
