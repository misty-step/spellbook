/**
 * Routing metadata for skills and MCP servers, and the eval status earned by evidence.
 * Nobody writes a skill's eval_status by hand: it comes from the blinded A/B ledger.
 * Zero external dependencies — Node built-ins only.
 */

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

export const ROUTING_FILE = 'routing.json';
export const ROUTING_SCHEMA = 'spellbook.routing/v1';
export const MCPS_FILE = 'mcps/catalog.json';
const MCP_REGISTRY = 'mcps/registry.json';
export const MCPS_SCHEMA = 'spellbook.mcps/v1';
export const EVAL_LEDGER_FILE = 'evals/skill-ab-status.json';
export const EVAL_STATUSES = Object.freeze(['proven', 'candidate', 'flagged_for_pruning']);
export const HARNESSES = Object.freeze(['claude', 'codex', 'antigravity']);
const AUTH_TYPES = ['none', 'api-key', 'oauth', 'trusted-network'];

// SHA-256 of an empty file: the "no skill" arm. See evals/no-skill.md.
export const NO_SKILL_SHA256 = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
export const PROVEN_MAX_P = 0.05;

const filled = (value) => typeof value === 'string' && value.trim().length > 0;
const isCount = (value) => Number.isInteger(value) && value >= 0;

export function approxTokens(text) {
  return Math.ceil(String(text ?? '').trim().length / 4);
}

function readJson(root, rel) {
  try {
    return JSON.parse(readFileSync(path.join(root, rel), 'utf8'));
  } catch (error) {
    throw new Error(`${rel} is not valid JSON (${error.message})`);
  }
}

function routeProblems(label, route, domains) {
  const problems = [];
  for (const key of ['domains', 'triggers', 'anti_triggers', 'harnesses']) {
    const list = route?.[key];
    if (!Array.isArray(list) || list.length === 0 || !list.every(filled)) problems.push(`${label}: ${key} must be a non-empty list of strings`);
    else if (new Set(list).size !== list.length) problems.push(`${label}: ${key} has duplicates`);
  }
  if (problems.length > 0) return problems;
  for (const domain of route.domains) if (!Object.hasOwn(domains, domain)) problems.push(`${label}: unknown domain "${domain}"`);
  for (const harness of route.harnesses) if (!HARNESSES.includes(harness)) problems.push(`${label}: unknown harness "${harness}"`);
  return problems;
}

/** Read routing.json and require exactly one entry per indexed skill. Null when a root has none. */
export function loadRouting(root, names) {
  if (!existsSync(path.join(root, ROUTING_FILE))) return null;
  const routing = readJson(root, ROUTING_FILE);
  if (routing?.schema !== ROUTING_SCHEMA || !routing.domains || !routing.skills) throw new Error(`${ROUTING_FILE} is not ${ROUTING_SCHEMA}`);
  const problems = [];
  for (const name of names) {
    if (!Object.hasOwn(routing.skills, name)) problems.push(`${name}: no entry in ${ROUTING_FILE}`);
    else problems.push(...routeProblems(name, routing.skills[name], routing.domains));
  }
  for (const [name, route] of Object.entries(routing.skills)) {
    if (!names.includes(name)) problems.push(`${name}: listed in ${ROUTING_FILE} but there is no such skill`);
    if ('eval_status' in route) problems.push(`${name}: eval_status is earned from ${EVAL_LEDGER_FILE}, not declared`);
  }
  if (problems.length > 0) throw new Error(`${ROUTING_FILE} is invalid:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  return routing;
}

// Closed launch shapes: no inline environment, arbitrary flags or authenticated URLs.
function validLaunch(name, server) {
  if (!server || !/^[a-z][a-z0-9-]*$/.test(name)) return false;
  const { transport, repo, command, args, url, credential_scopes: scopes, ...extra } = server;
  if (Object.keys(extra).length || !Array.isArray(scopes)) return false;
  if (transport === 'http') {
    return repo === undefined && command === undefined && args === undefined &&
      typeof url === 'string' && /^https:\/\/[a-z0-9.-]+\/mcp$/.test(url) &&
      scopes.length === 1 && scopes[0] === name;
  }
  if (transport !== 'stdio' || url !== undefined || scopes.length || !Array.isArray(args)) return false;
  if (repo !== undefined) {
    return repo === `misty-step/${name}` && command === `bin/${name}-mcp` && args.length === 0;
  }
  return command === 'npx' && args.length === 3 && args[0] === '-y' && args[2] === '--headless' &&
    typeof args[1] === 'string' && /^(@[a-z0-9-]+\/)?[a-z0-9-]+@\d+\.\d+\.\d+$/.test(args[1]);
}

function resolveAgentLaunches(root, entries) {
  const registry = readJson(root, MCP_REGISTRY);
  const servers = registry?.servers;
  if (registry?.schema !== 'spellbook.mcp-registry/v1' || !servers || typeof servers !== 'object' ||
      Array.isArray(servers) || Object.keys(registry).length !== 2) throw new Error(`Invalid ${MCP_REGISTRY}`);

  for (const [name, server] of Object.entries(servers)) {
    const route = entries.find((entry) => entry?.name === name);
    if (route?.kind !== 'mcp' || route.connect?.registry !== name || Object.keys(route.connect).length !== 1) {
      throw new Error(`${MCP_REGISTRY}: ${name} needs a matching catalog pointer`);
    }
    if (!validLaunch(name, server)) throw new Error(`${MCP_REGISTRY}: invalid launch or credential scopes for ${name}`);
    route.connect = server;
    if (server.repo) route.source = `https://github.com/${server.repo}`;
  }
}

/** Validate and return the MCP registry. MCP entries have no eval harness yet, so none may claim proof. */
export function loadMcps(root) {
  const registry = readJson(root, MCPS_FILE);
  if (registry?.schema !== MCPS_SCHEMA || !Array.isArray(registry.entries)) throw new Error(`${MCPS_FILE} is not ${MCPS_SCHEMA}`);
  resolveAgentLaunches(root, registry.entries);
  const { domains } = readJson(root, ROUTING_FILE);
  const problems = [];
  const names = registry.entries.map((entry) => entry?.name);
  if (new Set(names).size !== names.length) problems.push('duplicate names');
  if (names.join() !== [...names].sort().join()) problems.push('entries must be sorted by name');
  for (const entry of registry.entries) {
    const label = entry?.name ?? '(unnamed)';
    problems.push(...routeProblems(label, entry, domains));
    if (!filled(entry.description)) problems.push(`${label}: description is required`);
    if (!['mcp', 'http-api'].includes(entry.kind)) problems.push(`${label}: kind must be mcp or http-api`);
    const { connect, auth, token_overhead: overhead } = entry;
    if (connect?.transport === 'http' ? !/^https:\/\//.test(connect.url ?? '') : connect?.transport !== 'stdio') problems.push(`${label}: connect needs stdio, or http with an https url`);
    if (!AUTH_TYPES.includes(auth?.type) || !Array.isArray(auth.env) || !auth.env.every((key) => /^[A-Z][A-Z0-9_]*$/.test(key))) problems.push(`${label}: auth needs a type and the names of its environment variables`);
    if (!filled(overhead?.method) || ![overhead.tools, overhead.approx_tokens].every((n) => n === null || isCount(n))) problems.push(`${label}: token_overhead needs counts or null, and how they were measured`);
    if (entry.eval_status !== 'candidate' || entry.eval_evidence_ref !== null) problems.push(`${label}: no MCP evidence format exists yet, so eval_status must be candidate`);
  }
  if (problems.length > 0) throw new Error(`${MCPS_FILE} is invalid:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  return registry;
}

/** Ledger runs in file order. A missing ledger is null; a broken one is an error, never "no evidence". */
export function loadEvalRuns(file) {
  if (!existsSync(file)) return null;
  let ledger;
  try {
    ledger = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`eval ledger ${file} is not valid JSON (${error.message})`);
  }
  if (!Array.isArray(ledger?.runs)) throw new Error(`eval ledger ${file} has no runs array`);
  return ledger.runs;
}

/** One-sided exact sign test: the chance of at least this many wins if the skill did nothing. Ties drop out. */
export function signTestP(wins, losses) {
  const n = wins + losses;
  let term = 0.5 ** n;
  let below = 0;
  for (let k = 0; k < wins; k++) {
    below += term;
    term *= (n - k) / (k + 1);
  }
  return Math.max(0, 1 - below);
}

/**
 * What the ledger supports for the exact bytes of one skill.
 *   proven               beat no skill at all in a real blinded run, sign test p <= 0.05
 *   flagged_for_pruning  the latest real run rejected it; a later pass clears the flag
 *   candidate            everything else, including any edit since the evidence
 * Mock runs exercise the gate, not the skill, so they never count.
 */
export function deriveEvalStatus(skill, runs) {
  const result = (eval_status, index, eval_reason) => ({
    eval_status,
    eval_evidence_ref: index === null ? null : `${EVAL_LEDGER_FILE}#/runs/${index}`,
    eval_reason,
  });
  const real = (runs ?? [])
    .map((run, index) => ({ run, index }))
    .filter(({ run }) => run?.skill === skill.name && filled(run.runner) && filled(run.judge_runner) && run.runner !== 'mock' && run.judge_runner !== 'mock');
  const current = real.filter(({ run }) => run.candidate_sha256 === skill.sha256);
  if (current.length === 0) {
    return result('candidate', null, real.length > 0 ? 'The file changed since its last blinded run.' : 'No blinded run yet.');
  }
  const latest = current.at(-1);
  if (latest.run.verdict !== 'PASS') return result('flagged_for_pruning', latest.index, `The latest blinded run rejected it (${latest.run.reason}).`);

  const lastReject = current.findLastIndex(({ run }) => run.verdict !== 'PASS');
  for (const { run, index } of current.slice(lastReject + 1).reverse()) {
    const { candidate: wins, base: losses } = run.wins ?? {};
    if (run.base_sha256 !== NO_SKILL_SHA256 || run.reason !== 'outcome-lift' || !isCount(wins) || !isCount(losses)) continue;
    const p = signTestP(wins, losses);
    if (p <= PROVEN_MAX_P) return result('proven', index, `Beat no skill ${wins}–${losses} (sign test p=${p.toFixed(3)}).`);
  }
  const { wins, base_sha256: base } = latest.run;
  const score = isCount(wins?.candidate) && isCount(wins?.base) ? `${wins.candidate}–${wins.base}` : 'without a recorded score';
  return result('candidate', latest.index, base === NO_SKILL_SHA256
    ? `Beat no skill ${score}, which could still be chance.`
    : `Beat an earlier version ${score}. Not yet compared with no skill.`);
}
