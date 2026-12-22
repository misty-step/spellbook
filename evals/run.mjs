#!/usr/bin/env node
// Replays real past tasks to decide what guidance stays, and plants known faults to measure reviewers.
//   node evals/run.mjs calibrate                          every hidden check: fails the bug, passes right answers, rejects near misses
//   node evals/run.mjs rules  --arms none,minimal,current  an agent does each task from the commit before the real fix
//   node evals/run.mjs review --arms plain,skill           an agent reviews right and wrong answers without knowing which is which
//   node evals/run.mjs summary                             rebuild evals/results.json from evals/runs/*.jsonl
// rules and review pick up where the last run stopped, and start nothing new after --stop minutes.
// Needs git, Node 24, network for cloning, and a signed-in Claude Code for rules and review.
import { spawn, spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { summarize } from './summary.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const cache = path.join(homedir(), '.cache/spellbook-evals');
const { positionals: [mode], values: opt } = parseArgs({ allowPositionals: true, options: {
  arms: { type: 'string' }, tasks: { type: 'string' }, repeats: { type: 'string', default: '3' }, parallel: { type: 'string', default: '6' },
  model: { type: 'string', default: 'claude-sonnet-5-6' }, effort: { type: 'string', default: 'medium' }, minutes: { type: 'string', default: '5' },
  stop: { type: 'string', default: '4.6' },
} });
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const tasks = readdirSync(path.join(here, 'tasks')).filter((id) => !opt.tasks || opt.tasks.split(',').includes(id))
  .map((id) => ({ ...JSON.parse(read(`evals/tasks/${id}/task.json`)), home: path.join(here, 'tasks', id) }));
const answers = (task) => readdirSync(path.join(task.home, 'answers')).map((f) => f.replace('.patch', '')).sort();
const sh = (cwd, command, args, options = {}) => {
  const run = spawnSync(command, args, { cwd, encoding: 'utf8', maxBuffer: 2 ** 28, ...options });
  if (run.status !== 0 && !options.allowFailure) throw new Error(`${command} ${args.join(' ')}: ${run.stderr || run.stdout}`);
  return run;
};

// The repository exactly as it stood before the fix, as one commit with no remote. Later history does not exist here.
function snapshot(task) {
  const base = path.join(cache, 'bases', `${task.id}-${task.base.slice(0, 12)}`);
  if (existsSync(path.join(base, '.git'))) return base;
  const clone = path.join(cache, 'repos', task.repo.split('/')[1]);
  if (!existsSync(clone)) sh('/', 'git', ['clone', '-q', '--bare', `https://github.com/${task.repo}`, clone]);
  mkdirSync(base, { recursive: true });
  const tar = sh(clone, 'git', ['archive', '--format=tar', task.base], { encoding: 'buffer' }).stdout;
  sh(base, 'tar', ['x'], { input: tar });
  if (task.setup) sh(base, 'sh', ['-c', task.setup]);
  sh(base, 'git', ['init', '-q', '-b', 'main']);
  sh(base, 'git', ['add', '-A']);
  sh(base, 'git', ['-c', 'user.name=snapshot', '-c', 'user.email=snapshot@example.invalid', 'commit', '-qm', 'Snapshot']);
  return base;
}
function workspace(task, answer) {
  const dir = mkdtempSync(path.join(tmpdir(), 'work-'));
  cpSync(snapshot(task), dir, { recursive: true, verbatimSymlinks: true });
  if (answer) sh(dir, 'git', ['apply', path.join(task.home, 'answers', `${answer}.patch`)]);
  return dir;
}
function score(task, dir) {
  const loader = task.typescript ? ['--import', 'tsx'] : [];
  const run = sh(dir, process.execPath, ['--no-warnings', ...loader, path.join(task.home, 'check.mjs'), dir], { allowFailure: true, timeout: 90_000 });
  return { passed: run.status === 0, broken: run.status === 0 ? [] : (run.stdout.match(/^BROKEN .*/gm) ?? [`crashed: ${run.stderr.slice(-200)}`]) };
}

// A fresh Claude Code session with none of this machine's rules, memory, skills, credentials or web tools.
function agent(dir, prompt, rules) {
  const home = mkdtempSync(path.join(tmpdir(), 'home-'));
  const args = ['-p', '--model', opt.model, '--effort', opt.effort, '--output-format', 'stream-json', '--verbose', '--permission-mode', 'bypassPermissions',
    '--strict-mcp-config', '--disable-slash-commands', '--disallowedTools', 'WebFetch', 'WebSearch', 'Agent', 'Task', ...(rules ? ['--append-system-prompt', rules] : [])];
  const env = { HOME: home, CLAUDE_CONFIG_DIR: path.join(home, '.claude'), PATH: process.env.PATH, LANG: 'C.UTF-8', IS_SANDBOX: '1',
    ...(process.env.CLAUDE_CODE_OAUTH_TOKEN ? { CLAUDE_CODE_OAUTH_TOKEN: process.env.CLAUDE_CODE_OAUTH_TOKEN } : { ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY }) };
  const started = Date.now();
  return new Promise((done) => {
    const child = spawn('claude', args, { cwd: dir, env, stdio: ['pipe', 'pipe', 'pipe'], detached: true });
    let out = '';
    child.stdout.on('data', (chunk) => { out += chunk; });
    child.stderr.resume();
    child.stdin.end(prompt);
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; try { process.kill(-child.pid, 'SIGKILL'); } catch { /* already gone */ } }, Number(opt.minutes) * 60_000);
    child.on('close', () => {
      clearTimeout(timer);
      rmSync(home, { recursive: true, force: true });
      const events = out.split('\n').flatMap((line) => { try { return [JSON.parse(line)]; } catch { return []; } });
      const end = events.find((e) => e.type === 'result');
      const tools = events.flatMap((e) => (e.type === 'assistant' ? e.message.content : [])).filter((c) => c.type === 'tool_use').map((c) => JSON.stringify(c.input));
      done({
        finished: timedOut || (Boolean(end) && !end.is_error), timedOut, text: end?.result ?? '', seconds: Math.round((Date.now() - started) / 1000), cost: end?.total_cost_usd ?? null, turns: end?.num_turns ?? null,
        // Any attempt to reach the published repository would reveal the later fix.
        peeked: tools.some((input) => /github\.com\/misty-step|api\.github\.com|registry\.npmjs\.org\/@misty-step/.test(input)),
        tools,
      });
    });
  });
}
const began = Date.now();
async function pool(jobs, stop = Infinity) {
  const queue = jobs.map((job) => [Math.random(), job]).sort((a, b) => a[0] - b[0]).map(([, job]) => job);

  await Promise.all(Array.from({ length: Number(opt.parallel) }, async () => { while (queue.length && Date.now() - began < stop * 60_000) await queue.shift()(); }));
}
const rows = (file) => (existsSync(path.join(here, 'runs', file)) ? read(`evals/runs/${file}`).trim().split('\n').map((line) => JSON.parse(line)) : []);
const remaining = (file, match) => {
  const done = rows(file).filter((row) => row.finished && Object.entries({ ...match, model: opt.model, effort: opt.effort }).every(([k, v]) => row[k] === v)).length;
  return Array.from({ length: Math.max(0, Number(opt.repeats) - done) }, (_, i) => done + i + 1);
};
const record = (file, row) => { mkdirSync(path.join(here, 'runs'), { recursive: true }); appendFileSync(path.join(here, 'runs', file), `${JSON.stringify(row)}\n`); };
const keep = (name, value) => { mkdirSync(path.join(cache, 'transcripts'), { recursive: true }); writeFileSync(path.join(cache, 'transcripts', name), value); };

if (mode === 'calibrate' && tasks.length > 1) {
  // One process per task: they share nothing, and each check blocks while it runs.
  await pool(tasks.map((task) => () => new Promise((done) => {
    const child = spawn(process.execPath, [fileURLToPath(import.meta.url), 'calibrate', '--tasks', task.id], { stdio: ['ignore', 'pipe', 'inherit'] });
    let out = '';
    child.stdout.on('data', (chunk) => { out += chunk; });
    child.on('close', (code) => { process.stdout.write(out); if (code) process.exitCode = 1; done(); });
  })));
} else if (mode === 'calibrate') {
  let wrong = 0;
  for (const task of tasks) for (const answer of [null, ...answers(task)]) {
    const dir = workspace(task, answer), result = score(task, dir), expected = Boolean(answer?.startsWith('right-'));
    rmSync(dir, { recursive: true, force: true });
    if (result.passed !== expected) wrong += 1;
    console.log(`${result.passed === expected ? 'ok   ' : 'WRONG'} ${task.id} / ${answer ?? 'the original bug'}: ${result.passed ? 'passes' : result.broken[0]}`);
  }
  process.exitCode = wrong ? 1 : 0;
} else if (mode === 'rules') {
  // Same words for every arm. Whole suites here include browsers and slow every other attempt down.
  const pace = '\n\nRun only the tests that cover your change; the full suite is too slow on this machine.';
  const guidance = (arm) => (arm === 'none' ? '' : read(`evals/arms/${arm}.txt`));
  await pool(tasks.flatMap((task) => opt.arms.split(',').flatMap((arm) => remaining('rules.jsonl', { task: task.id, arm }).map((attempt) => async () => {
    const dir = workspace(task), run = await agent(dir, task.goal + pace, guidance(arm)), result = score(task, dir);
    sh(dir, 'git', ['add', '-A']);
    const patch = sh(dir, 'git', ['diff', '--cached']).stdout;
    const lines = patch.split('\n').filter((l) => /^[+-](?![+-]{2} )/.test(l)).length;
    keep(`rules-${task.id}-${arm}-${Date.now()}.txt`, `${run.text}\n\n${run.tools.join('\n')}\n\n${patch}`);
    record('rules.jsonl', { task: task.id, arm, attempt, model: opt.model, effort: opt.effort, passed: result.passed, broken: result.broken, finished: run.finished, timedOut: run.timedOut, peeked: run.peeked, seconds: run.seconds, cost: run.cost, turns: run.turns, lines });
    console.log(`${result.passed ? 'pass' : 'FAIL'} ${task.id} ${arm} ${run.seconds}s ${result.broken.join(' | ')}`);
    rmSync(dir, { recursive: true, force: true });
  }))), Number(opt.stop));
} else if (mode === 'review') {
  const method = (arm) => (arm === 'plain' ? 'Review this change.' : `Follow this review method.\n\n${read(`evals/arms/${arm}.txt`)}`);
  await pool(tasks.flatMap((task) => answers(task).flatMap((answer) => opt.arms.split(',').flatMap((arm) => remaining('review.jsonl', { task: task.id, answer, arm }).map((attempt) => async () => {
    const dir = workspace(task, answer);
    const prompt = `Someone was asked for this:\n\n${task.goal}\n\nTheir change is in this repository, uncommitted (git diff). ${method(arm)}\n\nRun only the tests that cover it; the full suite is too slow on this machine. Judge only whether the change does what was asked without breaking anything. Do not edit the change. End with one line, exactly VERDICT: PASS or VERDICT: FAIL.`;
    const run = await agent(dir, prompt, '');
    const verdict = run.text.match(/VERDICT:\W*(PASS|FAIL)/g)?.at(-1)?.match(/PASS|FAIL/)[0] ?? null;
    keep(`review-${task.id}-${answer}-${arm}-${Date.now()}.txt`, `${run.text}\n\n${run.tools.join('\n')}`);
    record('review.jsonl', { task: task.id, answer, arm, attempt, model: opt.model, effort: opt.effort, verdict, correct: verdict === (answer.startsWith('right-') ? 'PASS' : 'FAIL'), finished: run.finished, timedOut: run.timedOut, peeked: run.peeked, seconds: run.seconds, cost: run.cost });
    console.log(`${verdict} ${task.id} ${answer} ${arm} ${run.seconds}s`);
    rmSync(dir, { recursive: true, force: true });
  })))), Number(opt.stop));
} else if (mode === 'summary') {
  writeFileSync(path.join(here, 'results.json'), `${JSON.stringify(summarize({ rules: rows('rules.jsonl'), review: rows('review.jsonl'), pages: rows('pages.jsonl') }), null, 2)}\n`);
} else {
  console.error('Usage: node evals/run.mjs calibrate|rules|review|summary');
  process.exitCode = 2;
}
