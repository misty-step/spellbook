import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { allSkills, buildCatalog, sha256Hex } from './compose.mjs';
import { deriveEvalStatus, loadMcps, loadRouting, NO_SKILL_SHA256, signTestP } from './routing.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const created = [];
after(() => { for (const dir of created) rmSync(dir, { recursive: true, force: true }); });

const readJson = (root, rel) => JSON.parse(readFileSync(path.join(root, rel), 'utf8'));
const node = (args, options = {}) => spawnSync(process.execPath, args, { encoding: 'utf8', ...options });

/** The files a consumer reads, in a scratch root, so tests can change them. */
function sandbox() {
  const root = mkdtempSync(path.join(tmpdir(), 'spellbook-routing-'));
  created.push(root);
  for (const rel of ['skills', 'library', 'mcps', 'routing.json', 'project-skills.json', 'catalog.json', 'package.json', 'evals/skill-ab-status.json']) {
    cpSync(path.join(REPO, rel), path.join(root, rel), { recursive: true });
  }
  return root;
}

function callTool(root, name, args = {}) {
  const request = { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } };
  const env = { ...process.env };
  delete env.SPELLBOOK_EVAL_STATUS;
  const child = node([path.join(REPO, 'bin/spellbook-mcp'), '--root', root], { input: `${JSON.stringify(request)}\n`, env });
  assert.equal(child.status, 0, child.stderr);
  return JSON.parse(child.stdout).result;
}

test('every skill has complete routing metadata, and no two skills claim the same trigger', () => {
  const catalog = buildCatalog(REPO);
  const owners = new Map();
  for (const skill of allSkills(catalog)) {
    assert.ok(skill.approx_tokens > 0, skill.name);
    assert.ok(['proven', 'candidate', 'flagged_for_pruning'].includes(skill.eval_status), skill.name);
    for (const trigger of skill.triggers) {
      assert.ok(!owners.has(trigger), `"${trigger}" claimed by ${owners.get(trigger)} and ${skill.name}`);
      owners.set(trigger, skill.name);
      assert.ok(!skill.anti_triggers.includes(trigger), `${skill.name} both wants and refuses "${trigger}"`);
    }
  }
});

test('library skills stay small, public and out of the installed tree', () => {
  const { skills, library } = buildCatalog(REPO);
  assert.ok(library.length >= 8);
  for (const skill of library) {
    assert.match(skill.path, /^library\//);
    assert.ok(skill.approx_tokens <= 600, `${skill.name} costs ${skill.approx_tokens} tokens`);
    assert.match(skill.description, /Not for: /, skill.name);
    assert.equal(skill.tier, 'on-demand-specialist');
  }
  // Harnesses and Overmind mount all of skills/. A library skill there would load everywhere.
  assert.equal(readJson(REPO, '.claude-plugin/plugin.json').skills, './skills');
  assert.deepEqual(readJson(REPO, '.agents/skills.json').entries, [{ path: 'skills' }]);
  assert.ok(skills.every((skill) => skill.path.startsWith('skills/')));

  const files = spawnSync('git', ['ls-files', '-co', '--exclude-standard', 'library', 'mcps', 'routing.json'], { cwd: REPO, encoding: 'utf8' }).stdout.trim().split('\n');
  assert.ok(files.length > library.length);
  for (const file of files) {
    const text = readFileSync(path.join(REPO, file), 'utf8');
    assert.doesNotMatch(text, /supercortex|phaedrus|persephone|serenity|\/home\/|\b(?:sk|ghp|gho|fc)[-_][A-Za-z0-9]{16,}/i, file);
  }
});

test('routing rejects missing, stray, unknown-domain and self-awarded entries', () => {
  const root = sandbox();
  const names = allSkills(buildCatalog(root)).map((skill) => skill.name);
  const original = readJson(root, 'routing.json');
  const breaks = [
    [(r) => { delete r.skills['ui-microcopy']; }, /ui-microcopy: no entry/],
    [(r) => { r.skills.ghost = r.skills.design; }, /ghost: .*no such skill/],
    [(r) => { r.skills.design.domains = ['vibes']; }, /unknown domain "vibes"/],
    [(r) => { r.skills.design.triggers = []; }, /design: triggers must be/],
    [(r) => { r.skills.design.eval_status = 'proven'; }, /earned from .*not declared/],
  ];
  for (const [change, message] of breaks) {
    const routing = structuredClone(original);
    change(routing);
    writeFileSync(path.join(root, 'routing.json'), JSON.stringify(routing));
    assert.throws(() => loadRouting(root, names), message);
  }
});

test('the MCP registry validates and cannot claim proof, plain-http endpoints or literal keys', () => {
  const root = sandbox();
  const { entries } = loadMcps(root);
  assert.ok(entries.length >= 10);
  const launches = readJson(root, 'mcps/registry.json');
  for (const name of ['chrome-devtools', 'exa', 'manaburn', 'marmalade', 'playwright']) {
    assert.deepEqual(entries.find(e => e.name === name).connect, launches.servers[name]);
  }
  const original = readJson(root, 'mcps/catalog.json');
  const breaks = [
    [(e) => { e.eval_status = 'proven'; }, /eval_status must be candidate/],
    [(e) => { e.connect = { transport: 'http', url: 'http://example.com/mcp' }; }, /https url/],
    [(e) => { e.auth = { type: 'api-key', env: ['sk-not-a-variable-name'] }; }, /names of its environment variables/],
    [(e) => { e.token_overhead.approx_tokens = 'small'; }, /counts or null/],
  ];
  for (const [change, message] of breaks) {
    const registry = structuredClone(original);
    change(registry.entries[0]);
    writeFileSync(path.join(root, 'mcps/catalog.json'), JSON.stringify(registry));
    assert.throws(() => loadMcps(root), message);
  }
  writeFileSync(path.join(root, 'mcps/catalog.json'), JSON.stringify(original));
  launches.servers.exa.headers = { Authorization: 'not-a-scope' };
  writeFileSync(path.join(root, 'mcps/registry.json'), JSON.stringify(launches));
  assert.throws(() => loadMcps(root), /invalid launch .*exa/);
});

test('the sign test needs five clean wins', () => {
  assert.equal(signTestP(2, 0), 0.25);
  assert.equal(signTestP(4, 0), 0.0625);
  assert.equal(signTestP(5, 0), 0.03125);
  assert.ok(signTestP(8, 1) < 0.05 && signTestP(7, 2) > 0.05);
  assert.equal(signTestP(0, 0), 1);
});

test('one skill earns, loses and regains its status as evidence arrives', () => {
  const root = sandbox();
  const name = 'ui-microcopy';
  const skillFile = path.join(root, 'library', name, 'SKILL.md');
  const ledgerFile = path.join(root, 'evals/skill-ab-status.json');
  const original = readFileSync(skillFile, 'utf8');
  const compose = (...args) => node([path.join(REPO, 'scripts/compose.mjs'), ...args, '--root', root]);

  const record = (fields) => {
    const ledger = JSON.parse(readFileSync(ledgerFile, 'utf8'));
    ledger.runs.push({
      skill: name, verdict: 'PASS', reason: 'outcome-lift', passed: true, runner: 'codex', judge_runner: 'codex',
      base_sha256: NO_SKILL_SHA256, candidate_sha256: sha256Hex(readFileSync(skillFile)), wins: { candidate: 8, base: 0, ties: 0 }, ...fields,
    });
    writeFileSync(ledgerFile, JSON.stringify(ledger));
    return `evals/skill-ab-status.json#/runs/${ledger.runs.length - 1}`;
  };
  const expectStatus = (status, ref, reason) => {
    // The running server and a freshly generated catalog must agree at every step.
    const live = callTool(root, 'spellbook_capabilities', { kind: 'library' }).structuredContent.entries.find((entry) => entry.name === name);
    assert.equal(compose('catalog', '--write').status, 0);
    const saved = readJson(root, 'catalog.json').library.find((entry) => entry.name === name);
    for (const entry of [live, saved]) {
      assert.deepEqual([entry.eval_status, entry.eval_evidence_ref], [status, ref]);
      assert.match(entry.eval_reason, reason);
    }
  };

  expectStatus('candidate', null, /No blinded run/);

  record({ runner: 'mock', judge_runner: 'mock' });
  expectStatus('candidate', null, /No blinded run/);

  expectStatus('candidate', record({ wins: { candidate: 2, base: 0, ties: 0 } }), /2–0, which could still be chance/);
  expectStatus('candidate', record({ base_sha256: 'a'.repeat(64) }), /Not yet compared with no skill/);

  const proof = record({});
  assert.equal(compose('catalog', '--check').status, 1, 'new evidence makes the committed catalog stale');
  expectStatus('proven', proof, /8–0/);

  // An edit drops the claim. Restoring the tested bytes restores it.
  writeFileSync(skillFile, `${original}\nOne more rule.\n`);
  assert.match(callTool(root, 'spellbook_get', { name }).content[0].text, /digest mismatch/);
  assert.equal(compose('catalog', '--write').status, 0);
  expectStatus('candidate', null, /changed since/);
  writeFileSync(skillFile, original);
  assert.equal(compose('catalog', '--write').status, 0);
  expectStatus('proven', proof, /8–0/);

  // Failure. Older proof does not survive a later rejection of the same bytes.
  expectStatus('flagged_for_pruning', record({ verdict: 'REJECT', reason: 'regression', passed: false }), /regression/);
  expectStatus('candidate', record({ wins: { candidate: 3, base: 0, ties: 0 } }), /could still be chance/);
  expectStatus('proven', record({}), /8–0/);

  // An unreadable ledger is an error, never "no evidence", and nothing overwrites it.
  const good = readFileSync(ledgerFile, 'utf8');
  writeFileSync(ledgerFile, good.slice(0, -5));
  const broken = callTool(root, 'spellbook_capabilities');
  assert.equal(broken.isError, true);
  assert.match(broken.content[0].text, /not valid JSON/);
  assert.equal(compose('catalog', '--write').status, 1);
  writeFileSync(ledgerFile, good);
  assert.equal(compose('catalog', '--check').status, 0);
});

test('the real gate compares a skill with no skill, and refuses to overwrite a broken ledger', () => {
  const root = sandbox();
  const tasks = path.join(root, 'tasks.jsonl');
  const ledger = path.join(root, 'ledger.json');
  const candidate = path.join(root, 'library/ui-microcopy/SKILL.md');
  writeFileSync(tasks, `${JSON.stringify({ id: 't', prompt: 'Name the button.', mock: { base: 'OK', candidate: 'Send invoice', scores: { base: 3, candidate: 9 } } })}\n`);
  const gate = () => node([path.join(REPO, 'scripts/skill-ab-eval.mjs'), '--base', path.join(REPO, 'evals/no-skill.md'), '--candidate', candidate, '--tasks', tasks, '--runner', 'mock', '--judge-runner', 'mock', '--record-status', ledger]);
  const first = gate();
  assert.equal(first.status, 0, first.stderr);
  const { runs } = JSON.parse(readFileSync(ledger, 'utf8'));
  assert.equal(runs[0].base_sha256, NO_SKILL_SHA256);
  assert.equal(deriveEvalStatus({ name: 'ui-microcopy', sha256: runs[0].candidate_sha256 }, runs).eval_status, 'candidate');

  writeFileSync(ledger, '{"runs": [');
  assert.notEqual(gate().status, 0);
  assert.equal(readFileSync(ledger, 'utf8'), '{"runs": [');
});

test('capabilities filters by kind, domain and status, and rejects unknown values', () => {
  const all = callTool(REPO, 'spellbook_capabilities').structuredContent;
  assert.equal(all.schema, 'spellbook.mcp.capabilities/v1');
  assert.ok(Object.values(all.counts.by_kind).every((n) => n > 0));
  for (const entry of all.entries) {
    for (const key of ['domains', 'triggers', 'anti_triggers', 'harnesses']) assert.ok(entry[key].length > 0, `${entry.name} ${key}`);
    assert.ok('approx_tokens' in entry && 'eval_evidence_ref' in entry && entry.eval_status, entry.name);
    assert.ok(!('body' in entry));
  }
  const motion = callTool(REPO, 'spellbook_capabilities', { kind: 'library', domain: 'motion' }).structuredContent;
  assert.deepEqual(motion.entries.map((entry) => entry.name), ['functional-motion']);
  for (const bad of [{ kind: 'x' }, { domain: 'x' }, { eval_status: 'x' }]) assert.equal(callTool(REPO, 'spellbook_capabilities', bad).isError, true);

  const got = callTool(REPO, 'spellbook_get', { name: 'ui-microcopy', reference: 'diffs.md' }).structuredContent;
  assert.equal(got.reference.path, 'library/ui-microcopy/references/diffs.md');
  assert.equal(got.reference.content.match(/^\| \d\d \|/gm).length, 40);
});

test('env/smoke exits 78 on a broken box and passes again once repaired', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'spellbook-smoke-'));
  created.push(root);
  mkdirSync(path.join(root, 'bin'));
  const tools = ['sh', 'dirname', 'git', 'node', 'bun', 'python3', 'jq'];
  const link = (tool) => symlinkSync(spawnSync('which', [tool], { encoding: 'utf8' }).stdout.trim(), path.join(root, 'bin', tool));
  for (const tool of tools) if (tool !== 'jq') link(tool);
  const smoke = () => spawnSync(path.join(REPO, 'env/smoke'), { encoding: 'utf8', env: { ...process.env, PATH: path.join(root, 'bin') }, cwd: root });
  const missing = smoke();
  assert.equal(missing.status, 78);
  assert.match(missing.stderr, /INFRA_BROKEN: missing jq/);
  link('jq');
  assert.equal(smoke().status, 0);

  rmSync(path.join(root, 'bin/node'));
  writeFileSync(path.join(root, 'bin/node'), '#!/bin/sh\n[ "$1" = -v ] && echo v18.0.0\nexit 1\n');
  chmodSync(path.join(root, 'bin/node'), 0o755);
  const old = smoke();
  assert.equal(old.status, 78);
  assert.match(old.stderr, /node 22 or newer is required, found v18/);
  assert.match(readFileSync(path.join(REPO, 'mise.toml'), 'utf8'), /NODE_ENV/);
});
