import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const BIN = fileURLToPath(new URL('./spellbook-mcp', import.meta.url));
const REPO = path.resolve(path.dirname(BIN), '..');
const created = [];

after(() => {
  for (const dir of created) rmSync(dir, { recursive: true, force: true });
});

function callMcp(messages, args = [], env = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(BIN, ['--root', REPO, ...args], {
      env: { ...process.env, ...env },
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d) => { stdout += d; });
    child.stderr.on('data', (d) => { stderr += d; });
    child.on('error', reject);
    child.on('close', (code) => {
      const responses = stdout
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => JSON.parse(line));
      resolve({ code, responses, stderr });
    });
    for (const msg of messages) {
      child.stdin.write(`${JSON.stringify(msg)}\n`);
    }
    child.stdin.end();
  });
}

test('spellbook-mcp serves MCP 2025-06-18 initialize, tools/list, and all four tools over stdio', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'spellbook-mcp-test-'));
  created.push(dir);
  const statusFile = path.join(dir, 'status.json');
  writeFileSync(statusFile, JSON.stringify({
    schema: 'spellbook.skill-ab-status/v1',
    updated_at: '2026-12-29T00:00:00.000Z',
    runs: [
      { skill: 'design-principles', verdict: 'PASS', reason: 'ablation-cut', passed: true, token_delta: -42, outcome_lift: 0 },
    ],
  }));

  const { code, responses, stderr } = await callMcp([
    {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test-client', version: '1.0' } },
    },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'tools/list' },
    { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'spellbook_list', arguments: {} } },
    { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'spellbook_get', arguments: { name: 'design-principles' } } },
    { jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'spellbook_get', arguments: { name: 'design', reference: 'manaburn.md' } } },
    { jsonrpc: '2.0', id: 6, method: 'tools/call', params: { name: 'spellbook_eval_status', arguments: {} } },
    { jsonrpc: '2.0', id: 7, method: 'tools/call', params: { name: 'spellbook_get', arguments: { name: 'nonexistent-skill' } } },
  ], ['--eval-status', statusFile]);

  assert.equal(code, 0, stderr);
  assert.equal(stderr, '');
  assert.equal(responses.length, 7);

  // 1. initialize
  const init = responses.find((r) => r.id === 1);
  assert.equal(init.result.protocolVersion, '2025-06-18');
  assert.equal(init.result.serverInfo.name, 'spellbook-mcp');
  assert.ok(init.result.capabilities.tools);

  // 2. tools/list
  const listTools = responses.find((r) => r.id === 2);
  assert.deepEqual(
    listTools.result.tools.map((t) => t.name),
    ['spellbook_list', 'spellbook_get', 'spellbook_capabilities', 'spellbook_eval_status'],
  );

  // 3. spellbook_list grouped by tier
  const listed = responses.find((r) => r.id === 3).result.structuredContent;
  assert.equal(listed.schema, 'spellbook.mcp.list/v1');
  assert.deepEqual(Object.keys(listed.tiers), ['decide', 'ship', 'evolve', 'on-demand-specialist']);
  assert.deepEqual(listed.tiers.decide.map((s) => s.name), ['design-principles', 'empirical-research', 'project-goals']);
  assert.deepEqual(listed.tiers.ship.map((s) => s.name), ['code-review', 'perf-analysis']);
  assert.deepEqual(listed.tiers.evolve.map((s) => s.name), ['create-skill']);
  assert.deepEqual(listed.tiers['on-demand-specialist'].map((s) => s.name), [
    'design', 'design-exploration', 'eval-engineering', 'explainer-video', 'factory-self-improve',
    'nano-banana-3', 'sci-fi-capabilities', 'statechart-formal', 'truesight', 'visual-communicator',
  ]);

  // 4. spellbook_get verified core skill
  const got = responses.find((r) => r.id === 4).result.structuredContent;
  assert.equal(got.name, 'design-principles');
  assert.equal(got.tier, 'decide');
  assert.match(got.sha256, /^[0-9a-f]{64}$/);
  assert.match(got.body, /Headless-first/);

  // 5. spellbook_get with Level 3 reference
  const gotRef = responses.find((r) => r.id === 5).result.structuredContent;
  assert.equal(gotRef.name, 'design');
  assert.equal(gotRef.tier, 'on-demand-specialist');
  assert.equal(gotRef.reference.file, 'manaburn.md');
  assert.match(gotRef.reference.content, /@misty-step\/manaburn/);

  // 6. spellbook_eval_status
  const evalStatus = responses.find((r) => r.id === 6).result.structuredContent;
  assert.equal(evalStatus.schema, 'spellbook.mcp.eval-status/v1');
  assert.equal(evalStatus.ledger_present, true);
  assert.equal(evalStatus.summary.total_runs, 1);
  assert.equal(evalStatus.summary.passed, 1);
  assert.equal(evalStatus.latest_by_skill['design-principles'].verdict, 'PASS');

  // 7. Unknown skill fails cleanly with isError: true
  const missing = responses.find((r) => r.id === 7).result;
  assert.equal(missing.isError, true);
  assert.match(missing.content[0].text, /unknown skill/);
});
