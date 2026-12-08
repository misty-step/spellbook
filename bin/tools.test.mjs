import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const BIN_DIR = path.dirname(fileURLToPath(new URL('./nano-banana-3', import.meta.url)));
const NANO = path.join(BIN_DIR, 'nano-banana-3');
const DECIDE = path.join(BIN_DIR, 'gemini-decision-1');
const VOICE = path.join(BIN_DIR, 'voice-distill');

const tempDirs = [];
after(() => {
  for (const dir of tempDirs) rmSync(dir, { recursive: true, force: true });
});

function scratchDir() {
  const dir = mkdtempSync(path.join(tmpdir(), 'spellbook-bin-test-'));
  tempDirs.push(dir);
  return dir;
}

function runBin(binPath, args, env = {}) {
  const cleanEnv = { ...process.env };
  delete cleanEnv.OPENROUTER_API_KEY;
  delete cleanEnv.GEMINI_API_KEY;
  delete cleanEnv.NANO_BANANA_AUTHORIZED;
  delete cleanEnv.NANO_BANANA_CAP_USD;
  delete cleanEnv.NANO_BANANA_LEDGER;
  delete cleanEnv.NANO_BANANA_ARM;
  return spawnSync(binPath, args, {
    encoding: 'utf8',
    env: { ...cleanEnv, ...env },
  });
}

test('all three standalone workstation CLIs are directly executable and print crisp --help', () => {
  for (const bin of [NANO, DECIDE, VOICE]) {
    assert.ok((statSync(bin).mode & 0o111) !== 0, `${path.basename(bin)} must be executable (+x)`);
    const help = runBin(bin, ['--help']);
    assert.equal(help.status, 0, help.stderr);
    assert.match(help.stdout, /Usage:/);
  }
});

test('nano-banana-3 enforces D-187 authorization, per-arm spend cap, and append-only JSONL ledger', () => {
  const dir = scratchDir();
  const ledger = path.join(dir, 'ledger.jsonl');

  const emptyBal = runBin(NANO, ['--balance', '--arm', 'arm-b', '--cap-usd', '0.10', '--ledger', ledger, '--json']);
  assert.equal(emptyBal.status, 0, emptyBal.stderr);
  const bal = JSON.parse(emptyBal.stdout);
  assert.equal(bal.spent_usd, 0);
  assert.equal(bal.remaining_usd, 0.1);

  const dry = runBin(NANO, [
    '--prompt', 'Editorial studio ceramic teapot on linen',
    '--out', path.join(dir, 'out.png'),
    '--size', '1K',
    '--arm', 'arm-b',
    '--cap-usd', '0.10',
    '--ledger', ledger,
    '--dry-run',
    '--json',
  ]);
  assert.equal(dry.status, 0, dry.stderr);
  const dryJson = JSON.parse(dry.stdout);
  assert.equal(dryJson.ok, true);
  assert.equal(dryJson.estimated_cost_usd, 0.04);
  assert.equal(dryJson.remaining_after_usd, 0.06);

  // Live call without D-187 --authorized fails closed
  const unauth = runBin(NANO, [
    '--prompt', 'Test',
    '--arm', 'arm-b',
    '--cap-usd', '0.10',
    '--ledger', ledger,
    '--json',
  ]);
  assert.equal(unauth.status, 1);
  assert.equal(JSON.parse(unauth.stdout).error, 'authorization_required');

  // Seed ledger entries for arm-b ($0.08) and another arm ($5.00 isolated!)
  writeFileSync(ledger, [
    JSON.stringify({ arm: 'arm-a', status: 'ok', actual_cost_usd: 5.0 }),
    JSON.stringify({ arm: 'arm-b', status: 'ok', actual_cost_usd: 0.08 }),
  ].join('\n') + '\n');

  // arm-b only has $0.02 left, so a 1K ($0.04) call must block fail-closed even in dry-run
  const capped = runBin(NANO, [
    '--prompt', 'Over budget image',
    '--size', '1K',
    '--arm', 'arm-b',
    '--cap-usd', '0.10',
    '--ledger', ledger,
    '--dry-run',
    '--json',
  ]);
  assert.equal(capped.status, 1);
  const capJson = JSON.parse(capped.stdout);
  assert.equal(capJson.error, 'cap_exceeded');
  assert.equal(capJson.spent_usd, 0.08);
  assert.equal(capJson.remaining_usd, 0.02);

  // Corrupted ledger fails closed
  writeFileSync(ledger, '{not-valid-json\n');
  const corrupt = runBin(NANO, ['--balance', '--arm', 'arm-b', '--ledger', ledger, '--json']);
  assert.equal(corrupt.status, 1);
  assert.match(corrupt.stdout, /corrupted ledger line/);
});

test('gemini-decision-1 supports dispatch|design|proof boundaries, dry-run, and PASS/ESCALATE/FAIL mock routing', () => {
  const dir = scratchDir();
  const brief = path.join(dir, 'brief.md');
  writeFileSync(brief, '# Brief\nOne clear goal: render the schedule screen at 1440x900 and 390x844.\n');

  for (const boundary of ['dispatch', 'design', 'proof']) {
    const dry = runBin(DECIDE, ['--boundary', boundary, '--mode', 'dry-run', '--input', brief, '--json']);
    assert.equal(dry.status, 0, dry.stderr);
    const parsed = JSON.parse(dry.stdout);
    assert.equal(parsed.boundary, boundary);
    assert.ok(parsed.invariants.length >= 3);
  }

  // Mock PASS (exit 0)
  const pass = runBin(DECIDE, [
    '--boundary', 'design',
    '--mode', 'mock',
    '--input', brief,
    '--mock-probs', '0.95',
    '--json',
  ]);
  assert.equal(pass.status, 0, pass.stderr);
  assert.equal(JSON.parse(pass.stdout).verdict, 'PASS');

  // Mock ESCALATE (exit 3) on mid-band probability or missing evidence
  const esc = runBin(DECIDE, [
    '--boundary', 'proof',
    '--mode', 'mock',
    '--input', brief,
    '--mock-probs', '0.95,0.55,0.90,0.91',
    '--json',
  ]);
  assert.equal(esc.status, 3);
  const escJson = JSON.parse(esc.stdout);
  assert.equal(escJson.verdict, 'ESCALATE');
  assert.equal(escJson.escalate_to_human_eyes, true);

  // Mock FAIL (exit 1) when any invariant <= fail-threshold
  const fail = runBin(DECIDE, [
    '--boundary', 'dispatch',
    '--mode', 'mock',
    '--input', brief,
    '--question', 'Are there zero raw FFmpeg zoompan calls?',
    '--mock-probs', '0.95,0.90,0.92,0.05',
    '--json',
  ]);
  assert.equal(fail.status, 1);
  assert.equal(JSON.parse(fail.stdout).verdict, 'FAIL');

  // Invalid boundary -> usage exit 2
  const bad = runBin(DECIDE, ['--boundary', 'unknown', '--mode', 'dry-run']);
  assert.equal(bad.status, 2);
});

test('voice-distill runs dry-run, offline local distillation, and enforces Marin County pronunciation rules', () => {
  const dir = scratchDir();
  const transcript = path.join(dir, 'memo.txt');
  const outFile = path.join(dir, 'summary.md');
  writeFileSync(
    transcript,
    'Um, we decided to ship the Marin County homeowner tour next week. Need to check mobile contrast at 390px. Should we record a fresh walkthrough video?',
  );

  const dry = runBin(VOICE, ['--input', transcript, '--mode', 'dry-run', '--json']);
  assert.equal(dry.status, 0, dry.stderr);
  const dryJson = JSON.parse(dry.stdout);
  assert.equal(dryJson.input_kind, 'text');
  assert.match(dryJson.pronunciation_rule, /muh-RIN/);

  const local = runBin(VOICE, ['--input', transcript, '--mode', 'local', '--json']);
  assert.equal(local.status, 0, local.stderr);
  const distilled = JSON.parse(local.stdout);
  assert.equal(distilled.decisions.length, 1);
  assert.equal(distilled.actions.length, 1);
  assert.equal(distilled.open_questions.length, 1);
  assert.ok(distilled.pronunciation_notes.some((n) => n.includes('muh-RIN')));

  // Markdown output file
  const mdRun = runBin(VOICE, ['--input', transcript, '--mode', 'local', '--out', outFile]);
  assert.equal(mdRun.status, 0, mdRun.stderr);
  const md = readFileSync(outFile, 'utf8');
  assert.match(md, /# Voice Memo Summary/);
  assert.match(md, /muh-RIN/);

  // Strict pronunciation check rejects forbidden MAR-in / MARE-in hints
  const badScript = path.join(dir, 'bad-tts.txt');
  writeFileSync(badScript, 'Pronounce Marin County as MAR-in in the intro.\n');
  const strict = runBin(VOICE, ['--input', badScript, '--mode', 'local', '--strict-pronunciation', '--json']);
  assert.equal(strict.status, 1);
  assert.ok(JSON.parse(strict.stdout).pronunciation_hazards.length > 0);
});
