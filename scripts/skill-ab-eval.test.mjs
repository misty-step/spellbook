import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  buildBlindJudgePrompt,
  estimateTokens,
  evaluateGate,
  parseJudgeJson,
  parseTasksJsonl,
  runSkillAbEval,
} from './skill-ab-eval.mjs';

const SCRIPT = fileURLToPath(new URL('./skill-ab-eval.mjs', import.meta.url));
const created = [];

after(() => {
  for (const dir of created) rmSync(dir, { recursive: true, force: true });
});

function makeTmp() {
  const dir = mkdtempSync(path.join(tmpdir(), 'spellbook-ab-test-'));
  created.push(dir);
  return dir;
}

test('buildBlindJudgePrompt never leaks skill text, filenames, or arm identities', () => {
  const prompt = buildBlindJudgePrompt(
    { id: 't1', prompt: 'Design the storage boundary.', rubric: 'Check headless separation.' },
    'Output alpha',
    'Output beta',
  );
  assert.match(prompt, /<response_a>\nOutput alpha\n<\/response_a>/);
  assert.match(prompt, /<response_b>\nOutput beta\n<\/response_b>/);
  assert.match(prompt, /<rubric>\nCheck headless separation\.\n<\/rubric>/);
  assert.doesNotMatch(prompt, /candidate|baseline|SKILL\.md|token/i);
});

test('evaluateGate enforces outcome-lift, ablation-cut, zero-lift, and regression rules', () => {
  const lift = evaluateGate(
    [
      { base_score: 6, candidate_score: 9, winner: 'candidate' },
      { base_score: 7, candidate_score: 8, winner: 'candidate' },
    ],
    +40,
  );
  assert.equal(lift.verdict, 'PASS');
  assert.equal(lift.reason, 'outcome-lift');
  assert.equal(lift.passed, true);

  const ablation = evaluateGate(
    [
      { base_score: 8, candidate_score: 8, winner: 'tie' },
      { base_score: 9, candidate_score: 9, winner: 'tie' },
    ],
    -120,
  );
  assert.equal(ablation.verdict, 'PASS');
  assert.equal(ablation.reason, 'ablation-cut');
  assert.equal(ablation.passed, true);

  const zeroLift = evaluateGate(
    [
      { base_score: 8, candidate_score: 8, winner: 'tie' },
      { base_score: 8, candidate_score: 8, winner: 'tie' },
    ],
    +85,
  );
  assert.equal(zeroLift.verdict, 'REJECT');
  assert.equal(zeroLift.reason, 'zero-lift');
  assert.equal(zeroLift.passed, false);
  assert.match(zeroLift.summary, /REJECT \(zero-lift\)/);

  const regression = evaluateGate(
    [
      { base_score: 9, candidate_score: 6, winner: 'base' },
      { base_score: 8, candidate_score: 8, winner: 'tie' },
    ],
    -50,
  );
  assert.equal(regression.verdict, 'REJECT');
  assert.equal(regression.reason, 'regression');
  assert.equal(regression.passed, false);
});

test('CLI runs paired blinded trials, records status ledger, and exits 0 on PASS / 1 on REJECT', () => {
  const dir = makeTmp();
  const baseFile = path.join(dir, 'base.md');
  const bloatedFile = path.join(dir, 'bloated.md');
  const ablatedFile = path.join(dir, 'ablated.md');
  const tasksFile = path.join(dir, 'tasks.jsonl');
  const statusFile = path.join(dir, 'status.json');

  writeFileSync(baseFile, '---\nname: sample\ndescription: "Sample. Not for: noise."\n---\n# Sample\n\nKeep modules headless and fail closed on invalid input. Check edge cases carefully and document constraints.\n');
  writeFileSync(bloatedFile, '---\nname: sample\ndescription: "Sample. Not for: noise."\n---\n# Sample\n\nKeep modules headless and fail closed on invalid input. Check edge cases carefully and document constraints.\n\nAlways be very polite, write long preambles, repeat the question twice, and include unnecessary filler paragraphs.\n');
  writeFileSync(ablatedFile, '---\nname: sample\ndescription: "Sample. Not for: noise."\n---\n# Sample\n\nHeadless core; fail closed.\n');

  const tasks = [
    { id: 't1', prompt: 'Validate API token parsing.', mock: { base: 'Reject empty token.', candidate: 'Reject empty token.', scores: { base: 8, candidate: 8 } } },
    { id: 't2', prompt: 'Handle stale catalog hash.', mock: { base: 'Fail closed with exit 1.', candidate: 'Fail closed with exit 1.', scores: { base: 9, candidate: 9 } } },
  ];
  writeFileSync(tasksFile, `${tasks.map((t) => JSON.stringify(t)).join('\n')}\n`);

  // 1. Bloated zero-lift candidate MUST REJECT with exit 1
  const rejectRes = spawnSync(
    process.execPath,
    [SCRIPT, '--base', baseFile, '--candidate', bloatedFile, '--tasks', tasksFile, '--runner', 'mock', '--seed', '42', '--record-status', statusFile, '--json'],
    { encoding: 'utf8' },
  );
  assert.equal(rejectRes.status, 1, rejectRes.stderr);
  const rejectReport = JSON.parse(rejectRes.stdout);
  assert.equal(rejectReport.gate.verdict, 'REJECT');
  assert.equal(rejectReport.gate.reason, 'zero-lift');
  assert.ok(rejectReport.token_budget.token_delta > 0);
  // Seed 42 randomizes mapping across tasks
  assert.equal(rejectReport.trials.length, 2);

  // 2. Ablation cut candidate (tied outcomes, strictly fewer tokens) MUST PASS with exit 0
  const passRes = spawnSync(
    process.execPath,
    [SCRIPT, '--base', baseFile, '--candidate', ablatedFile, '--tasks', tasksFile, '--runner', 'mock', '--seed', '42', '--record-status', statusFile, '--json'],
    { encoding: 'utf8' },
  );
  assert.equal(passRes.status, 0, passRes.stderr);
  const passReport = JSON.parse(passRes.stdout);
  assert.equal(passReport.gate.verdict, 'PASS');
  assert.equal(passReport.gate.reason, 'ablation-cut');
  assert.ok(passReport.token_budget.token_delta < 0);

  const ledger = JSON.parse(readFileSync(statusFile, 'utf8'));
  assert.equal(ledger.schema, 'spellbook.skill-ab-status/v1');
  assert.equal(ledger.runs.length, 2);
  assert.deepEqual(ledger.runs.map((r) => [r.verdict, r.reason]), [['REJECT', 'zero-lift'], ['PASS', 'ablation-cut']]);
});

test('helpers validate judge JSON, JSONL tasks, and token estimates', () => {
  assert.deepEqual(parseJudgeJson('```json\n{"winner":"b","score_a":6,"score_b":9,"reason":"Sharper repro."}\n```'), {
    winner: 'B',
    score_a: 6,
    score_b: 9,
    reason: 'Sharper repro.',
  });
  assert.throws(() => parseJudgeJson('not json'), /valid JSON/);
  assert.throws(() => parseTasksJsonl(''), /zero tasks/);
  assert.equal(estimateTokens('abcd1234').tokens, 2);
  assert.equal(typeof runSkillAbEval, 'function');
});
