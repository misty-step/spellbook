#!/usr/bin/env node
/**
 * Executable Blinded A/B Skill Gate.
 *
 * Runs paired blinded trials comparing a base SKILL.md against a candidate
 * SKILL.md on a JSONL task suite. Arm labels (A/B) are randomized per task and
 * scored by a blinded judge that sees ONLY finished task outputs (zero knowledge
 * of which skill was used), alongside deterministic token-budget deltas.
 *
 * Promotion rule:
 *   - PASS (outcome-lift): candidate beats base on blinded outcome lift
 *   - PASS (ablation-cut): candidate ties base on outcomes with strictly fewer tokens
 *   - REJECT (zero-lift): candidate adds/keeps tokens without outcome lift
 *   - REJECT (regression): candidate scores worse than base on outcomes
 *
 * Zero external dependencies — Node built-ins only.
 */

import { spawnSync } from 'node:child_process';
import { createHash, randomInt } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter, sha256Hex } from './compose.mjs';

export const EVAL_SCHEMA = 'spellbook.skill-ab-eval/v1';

const JUDGE_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['winner', 'score_a', 'score_b', 'reason'],
  properties: {
    winner: { type: 'string', enum: ['A', 'B', 'TIE'] },
    score_a: { type: 'number', minimum: 0, maximum: 10 },
    score_b: { type: 'number', minimum: 0, maximum: 10 },
    reason: { type: 'string', minLength: 1 },
  },
};

const USAGE = `Usage:
  node scripts/skill-ab-eval.mjs --base <skill.md> --candidate <skill.md> --tasks <tasks.jsonl> [options]

Options:
  --base <file>           Baseline SKILL.md file (required).
  --candidate <file>      Candidate SKILL.md file (required).
  --tasks <file>          JSONL task file: one JSON object per line with { id, prompt, rubric? } (required).
  --runner <name>         Worker runner: auto (default), codex, agy, or mock.
  --judge-runner <name>   Blinded judge runner: auto (default: same as --runner), codex, agy, or mock.
  --model <model>         Optional model override for worker runs.
  --judge-model <model>   Optional model override for judge runs.
  --effort <level>        Reasoning effort for CLI runners (default: low).
  --seed <int>            Optional deterministic integer seed for A/B label randomization.
  --timeout <seconds>     Per-invocation timeout in seconds (default: 120).
  --out <file>            Write full JSON report to <file>.
  --record-status <file>  Record compact gate summary into a JSON status ledger.
  --skill-name <name>     Override skill label used in status ledger (default: frontmatter name or basename).
  --json                  Emit full JSON report to stdout.
  -h, --help              Show this help.

Exit codes:
  0  PASS (outcome-lift or ablation-cut)
  1  REJECT (zero-lift or regression) or runtime failure
  2  Usage error`;

export class UsageError extends Error {}

/** Deterministic approximate token count (chars/4 ceiling) + word and byte metrics. */
export function estimateTokens(text) {
  const clean = String(text ?? '').trim();
  const bytes = Buffer.byteLength(clean, 'utf8');
  const words = clean ? clean.split(/\s+/).length : 0;
  const tokens = clean.length === 0 ? 0 : Math.ceil(clean.length / 4);
  return { bytes, words, tokens };
}

/** Read and hash a SKILL.md file, separating YAML frontmatter from prompt body. */
export function loadSkillFile(filePath) {
  const resolved = path.resolve(filePath);
  if (!existsSync(resolved)) throw new Error(`skill file not found: ${filePath}`);
  const rawBytes = readFileSync(resolved);
  const raw = rawBytes.toString('utf8');
  const { data, body } = parseFrontmatter(raw, filePath);
  const trimmedBody = body.trim();
  const metrics = estimateTokens(trimmedBody);
  const rawMetrics = estimateTokens(raw);
  return {
    path: filePath,
    resolved,
    name: typeof data.name === 'string' && data.name.trim() ? data.name.trim() : path.basename(path.dirname(resolved)),
    sha256: sha256Hex(rawBytes),
    body: trimmedBody,
    bytes: metrics.bytes,
    words: metrics.words,
    tokens: metrics.tokens,
    raw_bytes: rawBytes.length,
    raw_tokens: rawMetrics.tokens,
  };
}

/** Parse tasks JSONL into validated task objects. */
export function parseTasksJsonl(text, source = 'tasks.jsonl') {
  const lines = String(text ?? '').split(/\r?\n/);
  const tasks = [];
  const seen = new Set();
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#')) continue;
    let obj;
    try {
      obj = JSON.parse(line);
    } catch (err) {
      throw new Error(`${source}:${i + 1}: invalid JSON (${err.message})`);
    }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      throw new Error(`${source}:${i + 1}: task must be a JSON object`);
    }
    const id = typeof obj.id === 'string' && obj.id.trim() ? obj.id.trim() : `task-${tasks.length + 1}`;
    if (seen.has(id)) throw new Error(`${source}:${i + 1}: duplicate task id "${id}"`);
    seen.add(id);
    if (typeof obj.prompt !== 'string' || !obj.prompt.trim()) {
      throw new Error(`${source}:${i + 1}: task "${id}" is missing a non-empty prompt`);
    }
    tasks.push({
      id,
      prompt: obj.prompt.trim(),
      rubric: typeof obj.rubric === 'string' && obj.rubric.trim() ? obj.rubric.trim() : '',
      mock: obj.mock && typeof obj.mock === 'object' ? obj.mock : undefined,
    });
  }
  if (tasks.length === 0) throw new Error(`${source}: contains zero tasks`);
  return tasks;
}

/** Deterministic xorshift32 PRNG when --seed is supplied; crypto.randomInt otherwise. */
export function makeCoin(seed) {
  if (seed === undefined || seed === null) {
    return () => randomInt(0, 2) === 0;
  }
  let state = (Number(seed) >>> 0) || 0x9e3779b9;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return ((state >>> 0) & 1) === 0;
  };
}

/** Build isolated worker prompt containing ONLY the skill body and task prompt. */
export function buildWorkerPrompt(skillBody, task) {
  return [
    'Follow the skill guidance below to complete the user task.',
    'Return ONLY the finished answer for the task. Do not mention or quote the skill instructions.',
    '',
    '<skill_guidance>',
    skillBody,
    '</skill_guidance>',
    '',
    '<task>',
    task.prompt,
    '</task>',
  ].join('\n');
}

/**
 * Build strictly blinded judge prompt.
 * Contains ONLY task prompt, optional rubric, Response A, and Response B.
 * Never includes skill text, file paths, arm identities, or token budgets.
 */
export function buildBlindJudgePrompt(task, responseA, responseB) {
  const sections = [
    'You are a strict, blinded evaluator scoring two finished answers to the same task.',
    'You do not know which system, prompt, or skill produced Response A or Response B.',
    'Judge ONLY the quality, correctness, actionability, and adherence to the task and rubric of the finished outputs.',
    'Penalize verbosity, hand-waving, unverified claims, or missed requirements. Use TIE only when both outputs are genuinely equivalent in outcome quality.',
    '',
    '<task>',
    task.prompt,
    '</task>',
  ];
  if (task.rubric) {
    sections.push('', '<rubric>', task.rubric, '</rubric>');
  }
  sections.push(
    '',
    '<response_a>',
    responseA,
    '</response_a>',
    '',
    '<response_b>',
    responseB,
    '</response_b>',
    '',
    'Return strict JSON matching {"winner":"A"|"B"|"TIE","score_a":0..10,"score_b":0..10,"reason":"concise justification"}.',
  );
  return sections.join('\n');
}

/** Extract JSON object from model output, tolerating fenced JSON blocks. */
export function parseJudgeJson(rawText) {
  const text = String(rawText ?? '').trim();
  const candidates = [text];
  const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(text);
  if (fence) candidates.push(fence[1].trim());
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    candidates.push(text.slice(firstBrace, lastBrace + 1));
  }
  let parsed = null;
  for (const candidate of candidates) {
    try {
      const val = JSON.parse(candidate);
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        parsed = val;
        break;
      }
    } catch {
      // try next candidate
    }
  }
  if (!parsed) throw new Error(`blinded judge did not return valid JSON: ${text.slice(0, 240)}`);
  const winner = typeof parsed.winner === 'string' ? parsed.winner.trim().toUpperCase() : '';
  if (!['A', 'B', 'TIE'].includes(winner)) {
    throw new Error(`blinded judge returned invalid winner: ${JSON.stringify(parsed.winner)}`);
  }
  const scoreA = Number(parsed.score_a);
  const scoreB = Number(parsed.score_b);
  if (!Number.isFinite(scoreA) || scoreA < 0 || scoreA > 10 || !Number.isFinite(scoreB) || scoreB < 0 || scoreB > 10) {
    throw new Error(`blinded judge returned out-of-range scores: score_a=${parsed.score_a}, score_b=${parsed.score_b}`);
  }
  const reason = typeof parsed.reason === 'string' && parsed.reason.trim() ? parsed.reason.trim() : 'No reason provided.';
  return { winner, score_a: scoreA, score_b: scoreB, reason };
}

/**
 * Enforce the exact blinded A/B skill promotion rule:
 *   - PASS (outcome-lift): candidate improves blinded outcomes without losing head-to-head wins
 *   - PASS (ablation-cut): candidate ties blinded outcomes AND strictly reduces tokens (token_delta < 0)
 *   - REJECT (regression): candidate regresses blinded outcomes or loses head-to-head
 *   - REJECT (zero-lift): candidate adds or keeps tokens (token_delta >= 0) with zero outcome lift
 */
export function evaluateGate(trials, tokenDelta) {
  if (!Array.isArray(trials) || trials.length === 0) {
    throw new Error('cannot evaluate gate on zero trials');
  }
  let baseTotal = 0;
  let candidateTotal = 0;
  let candidateWins = 0;
  let baseWins = 0;
  let ties = 0;

  for (const trial of trials) {
    baseTotal += trial.base_score;
    candidateTotal += trial.candidate_score;
    if (trial.winner === 'candidate') candidateWins++;
    else if (trial.winner === 'base') baseWins++;
    else ties++;
  }

  const n = trials.length;
  const baseMean = Number((baseTotal / n).toFixed(4));
  const candidateMean = Number((candidateTotal / n).toFixed(4));
  const outcomeLift = Number((candidateMean - baseMean).toFixed(4));

  let verdict;
  let reason;
  let summary;

  if (outcomeLift < 0 || candidateWins < baseWins) {
    verdict = 'REJECT';
    reason = 'regression';
    summary = `REJECT (regression): candidate regressed outcomes (lift=${outcomeLift}, wins=${candidateWins}-${baseWins}-${ties}, token_delta=${tokenDelta})`;
  } else if ((outcomeLift > 0 && candidateWins >= baseWins) || (candidateWins > baseWins && outcomeLift >= 0)) {
    verdict = 'PASS';
    reason = 'outcome-lift';
    summary = `PASS (outcome-lift): candidate beat base (lift=${outcomeLift > 0 ? '+' : ''}${outcomeLift}, wins=${candidateWins}-${baseWins}-${ties}, token_delta=${tokenDelta > 0 ? '+' : ''}${tokenDelta})`;
  } else if (tokenDelta < 0) {
    verdict = 'PASS';
    reason = 'ablation-cut';
    summary = `PASS (ablation-cut): candidate tied outcomes (lift=0, wins=${candidateWins}-${baseWins}-${ties}) with strictly fewer tokens (token_delta=${tokenDelta})`;
  } else {
    verdict = 'REJECT';
    reason = 'zero-lift';
    summary = `REJECT (zero-lift): candidate produced zero outcome lift (lift=${outcomeLift}, wins=${candidateWins}-${baseWins}-${ties}) with token_delta=${tokenDelta > 0 ? '+' : ''}${tokenDelta}`;
  }

  return {
    verdict,
    reason,
    passed: verdict === 'PASS',
    summary,
    trials_count: n,
    base_mean_score: baseMean,
    candidate_mean_score: candidateMean,
    outcome_lift: outcomeLift,
    candidate_wins: candidateWins,
    base_wins: baseWins,
    ties,
    token_delta: tokenDelta,
  };
}

function commandExists(cmd) {
  const res = spawnSync('which', [cmd], { encoding: 'utf8' });
  return res.status === 0 && Boolean(res.stdout.trim());
}

export function resolveRunner(spec) {
  if (!spec || spec === 'auto') {
    if (commandExists('codex')) return 'codex';
    if (commandExists('agy')) return 'agy';
    throw new Error('no supported CLI runner found on PATH (expected codex or agy, or pass --runner mock)');
  }
  if (!['codex', 'agy', 'mock'].includes(spec)) {
    throw new UsageError(`--runner must be auto, codex, agy, or mock (got "${spec}")`);
  }
  return spec;
}

function runCodex(prompt, { model, effort, timeoutSec, jsonSchema }) {
  const scratch = mkdtempSync(path.join(tmpdir(), 'spellbook-ab-codex-'));
  try {
    const outFile = path.join(scratch, 'last-message.txt');
    const args = [
      'exec',
      '--ephemeral',
      '--skip-git-repo-check',
      '--no-read-memories',
      '--ignore-rules',
      '--no-subagents',
      '-s', 'read-only',
      '--color', 'never',
      '-C', scratch,
      '-o', outFile,
    ];
    if (effort) args.push('--effort', effort);
    if (model) args.push('-m', model);
    if (jsonSchema) {
      const schemaFile = path.join(scratch, 'schema.json');
      writeFileSync(schemaFile, JSON.stringify(jsonSchema, null, 2));
      args.push('--output-schema', schemaFile);
    }
    args.push('-');
    const res = spawnSync('codex', args, {
      input: prompt,
      encoding: 'utf8',
      timeout: timeoutSec * 1000,
      maxBuffer: 16 * 1024 * 1024,
    });
    if (res.error) throw new Error(`codex exec failed: ${res.error.message}`);
    if (res.status !== 0) {
      throw new Error(`codex exec exited ${res.status}: ${(res.stderr || res.stdout).trim().slice(0, 400)}`);
    }
    const output = existsSync(outFile) ? readFileSync(outFile, 'utf8').trim() : res.stdout.trim();
    if (!output) throw new Error('codex exec returned empty output');
    return output;
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

function runAgy(prompt, { model, effort, timeoutSec, jsonSchema }) {
  const scratch = mkdtempSync(path.join(tmpdir(), 'spellbook-ab-agy-'));
  try {
    const args = ['--print', '--disable-slash-commands', '--no-server', '--output-format', 'text'];
    if (effort) args.push('--effort', effort);
    if (model) args.push('--model', model);
    if (jsonSchema) {
      const schemaFile = path.join(scratch, 'schema.json');
      writeFileSync(schemaFile, JSON.stringify(jsonSchema, null, 2));
      args.push('--json-schema', schemaFile);
    }
    args.push(prompt);
    const res = spawnSync('agy', args, {
      cwd: scratch,
      encoding: 'utf8',
      timeout: timeoutSec * 1000,
      maxBuffer: 16 * 1024 * 1024,
    });
    if (res.error) throw new Error(`agy --print failed: ${res.error.message}`);
    if (res.status !== 0) {
      throw new Error(`agy --print exited ${res.status}: ${(res.stderr || res.stdout).trim().slice(0, 400)}`);
    }
    const output = res.stdout.trim();
    if (!output) throw new Error('agy --print returned empty output');
    return output;
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

function runMockWorker(skillBody, task, armRole) {
  if (task.mock && typeof task.mock[armRole] === 'string') {
    return task.mock[armRole];
  }
  const hash = createHash('sha256').update(`${skillBody}\n---\n${task.prompt}`).digest('hex').slice(0, 8);
  return `Answer (${hash}) for ${task.id}: ${skillBody.slice(0, 120)}`;
}

function runMockJudge(task, responseA, responseB, mapping) {
  const scores = task.mock?.scores;
  if (scores && typeof scores.base === 'number' && typeof scores.candidate === 'number') {
    const scoreA = mapping.A === 'base' ? scores.base : scores.candidate;
    const scoreB = mapping.B === 'base' ? scores.base : scores.candidate;
    const winner = scoreA > scoreB ? 'A' : scoreB > scoreA ? 'B' : 'TIE';
    return JSON.stringify({
      winner,
      score_a: scoreA,
      score_b: scoreB,
      reason: `Mock blinded score A=${scoreA} vs B=${scoreB}.`,
    });
  }
  // Deterministic fallback based solely on finished response strings (blind to arm identity).
  const score = (text) => Math.min(10, Math.max(1, Math.round(text.trim().length / 20)));
  const scoreA = score(responseA);
  const scoreB = score(responseB);
  const winner = scoreA > scoreB ? 'A' : scoreB > scoreA ? 'B' : 'TIE';
  return JSON.stringify({ winner, score_a: scoreA, score_b: scoreB, reason: 'Mock deterministic response check.' });
}

function invokeLlm(runner, prompt, opts) {
  if (runner === 'codex') return runCodex(prompt, opts);
  if (runner === 'agy') return runAgy(prompt, opts);
  throw new Error(`unsupported runner: ${runner}`);
}

/** Record compact gate summary in a JSON status ledger consumed by spellbook-mcp. */
export function recordEvalStatus(ledgerPath, report, skillName) {
  const resolved = path.resolve(ledgerPath);
  mkdirSync(path.dirname(resolved), { recursive: true });
  let ledger = { schema: 'spellbook.skill-ab-status/v1', updated_at: null, runs: [] };
  if (existsSync(resolved)) {
    try {
      const existing = JSON.parse(readFileSync(resolved, 'utf8'));
      if (existing && typeof existing === 'object' && Array.isArray(existing.runs)) {
        ledger = existing;
      }
    } catch {
      // overwrite malformed ledger cleanly
    }
  }
  const entry = {
    recorded_at: report.timestamp,
    skill: skillName || report.candidate.name,
    verdict: report.gate.verdict,
    reason: report.gate.reason,
    passed: report.gate.passed,
    runner: report.config.runner,
    judge_runner: report.config.judge_runner,
    tasks_count: report.gate.trials_count,
    base_sha256: report.base.sha256,
    candidate_sha256: report.candidate.sha256,
    base_tokens: report.base.tokens,
    candidate_tokens: report.candidate.tokens,
    token_delta: report.gate.token_delta,
    base_mean_score: report.gate.base_mean_score,
    candidate_mean_score: report.gate.candidate_mean_score,
    outcome_lift: report.gate.outcome_lift,
    wins: {
      candidate: report.gate.candidate_wins,
      base: report.gate.base_wins,
      ties: report.gate.ties,
    },
    summary: report.gate.summary,
  };
  ledger.schema = 'spellbook.skill-ab-status/v1';
  ledger.updated_at = report.timestamp;
  ledger.runs.push(entry);
  writeFileSync(resolved, `${JSON.stringify(ledger, null, 2)}\n`);
  return entry;
}

/** Run full blinded paired A/B evaluation. */
export function runSkillAbEval(options) {
  const base = loadSkillFile(options.base);
  const candidate = loadSkillFile(options.candidate);
  const tasksRaw = readFileSync(path.resolve(options.tasks), 'utf8');
  const tasks = parseTasksJsonl(tasksRaw, options.tasks);

  const runner = resolveRunner(options.runner);
  const judgeRunner = options.judgeRunner ? resolveRunner(options.judgeRunner) : runner;
  const effort = options.effort ?? 'low';
  const timeoutSec = options.timeout ?? 120;
  const coin = makeCoin(options.seed);
  const startedAt = Date.now();

  const trials = [];
  for (const task of tasks) {
    const baseIsA = coin();
    const mapping = baseIsA ? { A: 'base', B: 'candidate' } : { A: 'candidate', B: 'base' };

    const baseOutput = runner === 'mock'
      ? runMockWorker(base.body, task, 'base')
      : invokeLlm(runner, buildWorkerPrompt(base.body, task), { model: options.model, effort, timeoutSec });

    const candidateOutput = runner === 'mock'
      ? runMockWorker(candidate.body, task, 'candidate')
      : invokeLlm(runner, buildWorkerPrompt(candidate.body, task), { model: options.model, effort, timeoutSec });

    const responseA = mapping.A === 'base' ? baseOutput : candidateOutput;
    const responseB = mapping.B === 'base' ? baseOutput : candidateOutput;
    const judgePrompt = buildBlindJudgePrompt(task, responseA, responseB);

    const judgeRaw = judgeRunner === 'mock'
      ? runMockJudge(task, responseA, responseB, mapping)
      : invokeLlm(judgeRunner, judgePrompt, {
        model: options.judgeModel ?? options.model,
        effort,
        timeoutSec,
        jsonSchema: JUDGE_SCHEMA,
      });

    const judgment = parseJudgeJson(judgeRaw);
    const unblindedWinner = judgment.winner === 'TIE' ? 'tie' : mapping[judgment.winner];
    const baseScore = mapping.A === 'base' ? judgment.score_a : judgment.score_b;
    const candidateScore = mapping.A === 'candidate' ? judgment.score_a : judgment.score_b;

    trials.push({
      task_id: task.id,
      blind_mapping: mapping,
      blind_verdict: judgment.winner,
      winner: unblindedWinner,
      base_score: baseScore,
      candidate_score: candidateScore,
      reason: judgment.reason,
      outputs: {
        base: baseOutput,
        candidate: candidateOutput,
      },
    });
  }

  const tokenDelta = candidate.tokens - base.tokens;
  const gate = evaluateGate(trials, tokenDelta);
  const report = {
    schema: EVAL_SCHEMA,
    timestamp: new Date().toISOString(),
    duration_ms: Date.now() - startedAt,
    config: {
      runner,
      judge_runner: judgeRunner,
      model: options.model ?? null,
      judge_model: options.judgeModel ?? options.model ?? null,
      effort,
      seed: options.seed ?? null,
      tasks_file: options.tasks,
    },
    base: {
      path: base.path,
      name: base.name,
      sha256: base.sha256,
      bytes: base.bytes,
      words: base.words,
      tokens: base.tokens,
    },
    candidate: {
      path: candidate.path,
      name: candidate.name,
      sha256: candidate.sha256,
      bytes: candidate.bytes,
      words: candidate.words,
      tokens: candidate.tokens,
    },
    token_budget: {
      base_tokens: base.tokens,
      candidate_tokens: candidate.tokens,
      token_delta: tokenDelta,
      byte_delta: candidate.bytes - base.bytes,
      word_delta: candidate.words - base.words,
    },
    gate,
    trials,
  };

  if (options.out) {
    const outResolved = path.resolve(options.out);
    mkdirSync(path.dirname(outResolved), { recursive: true });
    writeFileSync(outResolved, `${JSON.stringify(report, null, 2)}\n`);
  }
  if (options.recordStatus) {
    recordEvalStatus(options.recordStatus, report, options.skillName);
  }
  return report;
}

export function parseArgs(argv) {
  const opts = {
    base: undefined,
    candidate: undefined,
    tasks: undefined,
    runner: 'auto',
    judgeRunner: undefined,
    model: undefined,
    judgeModel: undefined,
    effort: 'low',
    seed: undefined,
    timeout: 120,
    out: undefined,
    recordStatus: undefined,
    skillName: undefined,
    json: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    let arg = argv[i];
    let inline;
    const eq = arg.indexOf('=');
    if (arg.startsWith('--') && eq !== -1) {
      inline = arg.slice(eq + 1);
      arg = arg.slice(0, eq);
    }
    const value = () => {
      if (inline !== undefined) return inline;
      const next = argv[++i];
      if (next === undefined || next.startsWith('--')) throw new UsageError(`${arg} requires a value`);
      return next;
    };
    switch (arg) {
      case '--base': opts.base = value(); break;
      case '--candidate': opts.candidate = value(); break;
      case '--tasks': opts.tasks = value(); break;
      case '--runner': opts.runner = value(); break;
      case '--judge-runner': opts.judgeRunner = value(); break;
      case '--model': opts.model = value(); break;
      case '--judge-model': opts.judgeModel = value(); break;
      case '--effort': opts.effort = value(); break;
      case '--seed': {
        const n = Number(value());
        if (!Number.isInteger(n)) throw new UsageError('--seed must be an integer');
        opts.seed = n;
        break;
      }
      case '--timeout': {
        const n = Number(value());
        if (!Number.isFinite(n) || n <= 0) throw new UsageError('--timeout must be a positive number');
        opts.timeout = n;
        break;
      }
      case '--out': opts.out = value(); break;
      case '--record-status': opts.recordStatus = value(); break;
      case '--skill-name': opts.skillName = value(); break;
      case '--json': opts.json = true; break;
      case '-h':
      case '--help': opts.help = true; break;
      default: throw new UsageError(`unknown argument: ${argv[i]}`);
    }
  }
  return opts;
}

function formatTextReport(report) {
  const { gate, base, candidate, token_budget: tb } = report;
  const lines = [
    gate.summary,
    `  base:      ${base.path} (${base.tokens} tok, ${base.words} words, sha256:${base.sha256.slice(0, 12)})`,
    `  candidate: ${candidate.path} (${candidate.tokens} tok, ${candidate.words} words, sha256:${candidate.sha256.slice(0, 12)})`,
    `  delta:     ${tb.token_delta >= 0 ? '+' : ''}${tb.token_delta} tok (${tb.word_delta >= 0 ? '+' : ''}${tb.word_delta} words, ${tb.byte_delta >= 0 ? '+' : ''}${tb.byte_delta} bytes)`,
    `  scores:    base=${gate.base_mean_score} candidate=${gate.candidate_mean_score} lift=${gate.outcome_lift >= 0 ? '+' : ''}${gate.outcome_lift}`,
    `  record:    candidate_wins=${gate.candidate_wins} base_wins=${gate.base_wins} ties=${gate.ties} (n=${gate.trials_count})`,
    '  trials:',
  ];
  for (const t of report.trials) {
    lines.push(`    - ${t.task_id}: winner=${t.winner} (base=${t.base_score}, candidate=${t.candidate_score}, blind A=${t.blind_mapping.A}, judge=${t.blind_verdict}) — ${t.reason}`);
  }
  return `${lines.join('\n')}\n`;
}

export function main(argv, io = { stdout: process.stdout, stderr: process.stderr }) {
  try {
    const opts = parseArgs(argv);
    if (opts.help) {
      io.stdout.write(`${USAGE}\n`);
      return 0;
    }
    if (!opts.base || !opts.candidate || !opts.tasks) {
      throw new UsageError('--base, --candidate, and --tasks are all required');
    }
    const report = runSkillAbEval(opts);
    io.stdout.write(opts.json ? `${JSON.stringify(report, null, 2)}\n` : formatTextReport(report));
    return report.gate.passed ? 0 : 1;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (err instanceof UsageError) {
      io.stderr.write(`error: ${message}\n\n${USAGE}\n`);
      return 2;
    }
    io.stderr.write(`error: ${message}\n`);
    return 1;
  }
}

function invokedDirectly() {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (invokedDirectly()) {
  process.exitCode = main(process.argv.slice(2));
}
