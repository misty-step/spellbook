#!/usr/bin/env node
/**
 * Deterministic skill catalog and digest-verified skill composition.
 * Zero external dependencies — Node built-ins only.
 *
 * Usage: node scripts/compose.mjs --help
 */

import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, realpathSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  formatResolvedSkill,
  formatSearchResults,
  formatUnifiedList,
  listUnifiedSkills,
  PROJECT_SKILLS_FILE,
  REGISTRY_CHECK_SCHEMA,
  resolveSingleSkill,
  resolveWorkspaceDirs,
  searchUnifiedSkills,
  VALID_SCOPES,
  VALID_STATUSES,
  validateProjectRegistry,
} from './project-skills.mjs';
import { approxTokens, deriveEvalStatus, EVAL_LEDGER_FILE, loadEvalRuns, loadRouting } from './routing.mjs';

export const CATALOG_SCHEMA = 'spellbook.catalog/v1';
export const COMPOSE_SCHEMA = 'spellbook.compose/v1';
export const CATALOG_FILE = 'catalog.json';
export const ROOT_ENV = 'SPELLBOOK_ROOT';

const SKILL_PATH_RE = /^(?:skills|library)\/[^/\\]+\/SKILL\.md$/;
const BUCKETS = ['positive-craft', 'tool-and-primitive-pointers', 'procedural-nag'];
export const TIERS = ['decide', 'ship', 'evolve', 'on-demand-specialist'];
const CATEGORY_RE = /^[a-z0-9][a-z0-9-]*$/;

const USAGE = `Usage:
  node scripts/compose.mjs catalog --json [--out <file>] [--root <dir>]
  node scripts/compose.mjs catalog --write [--json] [--root <dir>]
  node scripts/compose.mjs catalog --check [--json] [--root <dir>]
  node scripts/compose.mjs compose --skills <a,b,...> [--json] [--out <file>] [--root <dir>]
  node scripts/compose.mjs list [--scope all|core|library|project] [--status all|available|pending] [--skills <a,b,...>] [--workspace <dir>] [--json] [--out <file>] [--root <dir>]
  node scripts/compose.mjs search <query> [--scope all|core|library|project] [--status all|available|pending] [--workspace <dir>] [--json] [--out <file>] [--root <dir>]
  node scripts/compose.mjs registry [--check | --json | --resolve <name>] [--workspace <dir>] [--out <file>] [--root <dir>]

catalog --write   Regenerate ${CATALOG_FILE} from skills/*/SKILL.md, library/*/SKILL.md,
                  routing.json and the blinded eval ledger
                  (sorted skill names, SHA-256 and byte length, no timestamps).
catalog --check   Exit 1 if ${CATALOG_FILE} is missing or stale (skill added, removed,
                  or changed); exit 0 when in sync.
compose           Resolve core and library skills against ${CATALOG_FILE}, re-hash each SKILL.md, and fail
                  closed on an unknown skill or digest mismatch. Prints prompt Markdown,
                  or the ${COMPOSE_SCHEMA} manifest with file_hashes.
list              List core skills and registered project skills together with canonical
                  source resolution and .agents/skills/ mount paths.
search            Search across core skills and registered project skills together.
registry          Validate ${PROJECT_SKILLS_FILE} (--check), print the project registry
                  (--json), or resolve one skill (--resolve <name>).

Options:
  --skills <list>     Comma-separated skill names, in prompt/mount order (no duplicates).
  --scope <scope>     Filter list/search: all (default), core, library, or project.
  --status <status>   Filter list/search: all (default), available, or pending.
  --resolve <name>    Resolve one skill against local sibling checkouts or canonical metadata.
  --workspace <dir>   Sibling workspace directory to check for live project checkouts (repeatable).
  --json              Print machine-readable JSON output.
  --out <file>        Write output to <file> instead of stdout.
  --root <dir>        Repository root (default: $${ROOT_ENV}, else this script's repo).
  -h, --help          Show this help.

Category: frontmatter \`category\` (or \`metadata.category\`); a skill without one fails.

Evaluation bucket: required in \`metadata.bucket\` (${BUCKETS.join(', ')}).

Exit codes: 0 ok, 1 stale catalog/registry or integrity failure, 2 usage error.`;

export class UsageError extends Error {}

export function sha256Hex(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function unquote(raw, file, key) {
  const value = raw.trim();
  if (value.startsWith('"')) {
    if (value.length < 2 || !value.endsWith('"')) throw new Error(`${file}: unterminated double-quoted ${key}`);
    try {
      return JSON.parse(value);
    } catch {
      throw new Error(`${file}: invalid double-quoted ${key}`);
    }
  }
  if (value.startsWith("'")) {
    if (value.length < 2 || !value.endsWith("'")) throw new Error(`${file}: unterminated single-quoted ${key}`);
    return value.slice(1, -1).replace(/''/g, "'");
  }
  return value.replace(/\s+#.*$/, '');
}

/**
 * Minimal YAML frontmatter reader: top-level `key: scalar` pairs (plain, single- or
 * double-quoted, or `|`/`>` block scalars) and one level of nested mapping, which is
 * returned as an object of scalars. Anything richer is ignored, not guessed at.
 */
export function parseFrontmatter(text, file = 'SKILL.md') {
  const source = text.replace(/^﻿/, '');
  const lines = source.split(/\r?\n/);
  if (lines[0].trim() !== '---') return { data: {}, body: source };
  const end = lines.findIndex((line, index) => index > 0 && line.trim() === '---');
  if (end === -1) throw new Error(`${file}: unterminated frontmatter`);
  const data = {};
  let parent = null;
  for (let i = 1; i < end; i++) {
    const line = lines[i];
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const indented = /^\s/.test(line);
    const match = /^\s*([A-Za-z0-9_.-]+)\s*:(?:\s+(.*))?$/.exec(line);
    if (!match) continue;
    const [, key, rest = ''] = match;
    if (indented && !parent) continue;
    if (!indented) parent = null;
    const target = indented ? parent : data;
    if (Object.hasOwn(target, key)) throw new Error(`${file}: duplicate frontmatter key ${key}`);
    if (/^[|>][+-]?$/.test(rest.trim())) {
      const folded = rest.trim().startsWith('>');
      const block = [];
      while (i + 1 < end && (lines[i + 1].trim() === '' || /^\s/.test(lines[i + 1]))) {
        block.push(lines[++i].trim());
      }
      target[key] = folded ? block.filter(Boolean).join(' ') : block.join('\n').replace(/\n+$/, '');
    } else if (rest.trim() === '' && !indented) {
      parent = {};
      data[key] = parent;
    } else {
      target[key] = unquote(rest, file, key);
    }
  }
  return { data, body: lines.slice(end + 1).join('\n') };
}

export function categoryFor(name, data) {
  const declared = typeof data.category === 'string' ? data.category
    : data.metadata && typeof data.metadata === 'object' && typeof data.metadata.category === 'string'
      ? data.metadata.category
      : undefined;
  if (declared === undefined) throw new Error(`skill ${name}: frontmatter is missing category`);
  const category = declared.trim().toLowerCase();
  if (!CATEGORY_RE.test(category)) throw new Error(`skill ${name}: invalid category "${category}"`);
  return category;
}

function requireBucket(name, bucket) {
  if (!BUCKETS.includes(bucket)) {
    throw new Error(`skill ${name}: metadata.bucket must be one of ${BUCKETS.join(', ')}`);
  }
  return bucket;
}

export function tierFor(name, data) {
  const declared = typeof data.tier === 'string' ? data.tier
    : data.metadata && typeof data.metadata === 'object' && typeof data.metadata.tier === 'string'
      ? data.metadata.tier
      : undefined;
  if (declared === undefined) return undefined;
  const tier = declared.trim().toLowerCase();
  if (!TIERS.includes(tier)) throw new Error(`skill ${name}: tier must be one of ${TIERS.join(', ')}`);
  return tier;
}

const byCodepoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

/** Index <tree>/<dir>/SKILL.md, sorted by name. */
function indexTree(root, tree) {
  const treeDir = path.join(root, tree);
  if (!existsSync(treeDir) || !statSync(treeDir).isDirectory()) return null;
  const skills = [];
  for (const dir of readdirSync(treeDir).sort(byCodepoint)) {
    const rel = `${tree}/${dir}/SKILL.md`;
    const full = path.join(root, rel);
    if (!existsSync(full) || !statSync(full).isFile()) continue;
    const bytes = readFileSync(full);
    const { data, body } = parseFrontmatter(bytes.toString('utf8'), rel);
    const name = typeof data.name === 'string' ? data.name.trim() : '';
    const description = typeof data.description === 'string' ? data.description.trim() : '';
    if (!name) throw new Error(`${rel}: frontmatter is missing name`);
    if (!description) throw new Error(`${rel}: frontmatter is missing description`);
    if (name !== dir) throw new Error(`${rel}: frontmatter name "${name}" does not match directory "${dir}"`);
    const entry = {
      name, description, path: rel, sha256: sha256Hex(bytes), bytes: bytes.length,
      category: categoryFor(name, data), bucket: requireBucket(name, data.metadata?.bucket),
    };
    const tier = tierFor(name, data);
    if (tier !== undefined) entry.tier = tier;
    if (data.metadata?.usage_pruning === 'never') entry.usage_pruning = 'never';
    skills.push({ entry, tokens: approxTokens(body) });
  }
  return skills;
}

/**
 * Build the catalog under root. `skills` are installed everywhere; `library` skills are
 * indexed and composable but never installed, so a router can load one without the rest
 * costing context. Routing metadata appears when the root has a routing.json.
 */
export function buildCatalog(root) {
  const core = indexTree(root, 'skills');
  if (core === null) throw new Error(`no skills/ directory under ${root}`);
  const library = indexTree(root, 'library') ?? [];
  const coreNames = new Set(core.map(({ entry }) => entry.name));
  for (const { entry } of library) {
    if (coreNames.has(entry.name)) throw new Error(`skill ${entry.name} is in both skills/ and library/`);
  }
  const routing = loadRouting(root, [...core, ...library].map(({ entry }) => entry.name));
  const runs = routing && loadEvalRuns(path.join(root, EVAL_LEDGER_FILE));
  const finish = ({ entry, tokens }) => {
    if (!routing) return entry;
    const { domains, triggers, anti_triggers, harnesses } = routing.skills[entry.name];
    return { ...entry, domains, triggers, anti_triggers, approx_tokens: tokens, harnesses, ...deriveEvalStatus(entry, runs) };
  };
  const catalog = { schema: CATALOG_SCHEMA, skills: core.map(finish) };
  if (library.length > 0) catalog.library = library.map(finish);
  return catalog;
}

/** Core and library entries together. */
export function allSkills(catalog) {
  return [...catalog.skills, ...(catalog.library ?? [])];
}

export function serialize(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

export function writeCatalog(root) {
  const catalog = buildCatalog(root);
  writeFileSync(path.join(root, CATALOG_FILE), serialize(catalog));
  return catalog;
}

/** Compare catalog.json with the skills tree; returns human-readable drift lines. */
export function checkCatalog(root) {
  const expected = buildCatalog(root);
  const file = path.join(root, CATALOG_FILE);
  if (!existsSync(file)) return { ok: false, problems: [`${CATALOG_FILE} is missing`] };
  const raw = readFileSync(file, 'utf8');
  if (raw === serialize(expected)) return { ok: true, problems: [] };
  let actual;
  try {
    actual = JSON.parse(raw);
  } catch {
    return { ok: false, problems: [`${CATALOG_FILE} is not valid JSON`] };
  }
  const problems = [];
  if (actual?.schema !== CATALOG_SCHEMA) problems.push(`schema is ${JSON.stringify(actual?.schema)}, expected ${CATALOG_SCHEMA}`);
  const listed = new Map(['skills', 'library'].flatMap((key) => (Array.isArray(actual?.[key]) ? actual[key] : [])).map((s) => [s?.name, s]));
  const current = new Map(allSkills(expected).map((s) => [s.name, s]));
  for (const [name, entry] of current) {
    const old = listed.get(name);
    if (!old) problems.push(`added: ${entry.path} (not in ${CATALOG_FILE})`);
    else if (old.sha256 !== entry.sha256 || old.bytes !== entry.bytes) problems.push(`changed: ${entry.path} (sha256 ${entry.sha256}, catalog has ${old.sha256})`);
    else if (serialize(old) !== serialize(entry)) problems.push(`metadata differs: ${entry.path}`);
  }
  for (const [name, old] of listed) {
    if (!current.has(name)) problems.push(`removed: ${old?.path ?? name} (still in ${CATALOG_FILE})`);
  }
  if (problems.length === 0) problems.push(`${CATALOG_FILE} formatting or ordering differs from generated output`);
  return { ok: false, problems };
}

export function parseSkillList(spec) {
  if (spec === undefined || spec.trim() === '') throw new UsageError('--skills requires a non-empty comma-separated list');
  const names = spec.split(',').map((s) => s.trim());
  if (names.some((n) => n === '')) throw new UsageError(`--skills contains an empty name: "${spec}"`);
  const seen = new Set();
  for (const name of names) {
    if (seen.has(name)) throw new UsageError(`--skills lists "${name}" more than once`);
    seen.add(name);
  }
  return names;
}

function loadCatalog(root) {
  const file = path.join(root, CATALOG_FILE);
  if (!existsSync(file)) throw new Error(`${CATALOG_FILE} not found under ${root} (run: node scripts/compose.mjs catalog --write)`);
  const bytes = readFileSync(file);
  let catalog;
  try {
    catalog = JSON.parse(bytes.toString('utf8'));
  } catch {
    throw new Error(`${CATALOG_FILE} is not valid JSON`);
  }
  if (catalog?.schema !== CATALOG_SCHEMA || !Array.isArray(catalog.skills)) {
    throw new Error(`${CATALOG_FILE} is not a ${CATALOG_SCHEMA} catalog`);
  }
  for (const skill of allSkills(catalog)) requireBucket(skill.name, skill.bucket);
  return { catalog, catalogSha256: sha256Hex(bytes) };
}

/** Resolve and re-verify skills; throws on unknown names or digest mismatch. */
export function compose(root, names) {
  const { catalog, catalogSha256 } = loadCatalog(root);
  const index = new Map(allSkills(catalog).map((s) => [s?.name, s]));
  const unknown = names.filter((n) => !index.has(n));
  if (unknown.length > 0) throw new Error(`unknown skill(s) not in ${CATALOG_FILE}: ${unknown.join(', ')}`);
  const skills = [];
  const sections = [];
  for (const name of names) {
    const entry = index.get(name);
    if (typeof entry.path !== 'string' || !SKILL_PATH_RE.test(entry.path)) {
      throw new Error(`${CATALOG_FILE}: skill ${name} has an invalid path ${JSON.stringify(entry.path)}`);
    }
    const full = path.join(root, entry.path);
    if (!existsSync(full)) throw new Error(`skill ${name}: ${entry.path} is missing`);
    const bytes = readFileSync(full);
    const digest = sha256Hex(bytes);
    if (digest !== entry.sha256 || bytes.length !== entry.bytes) {
      throw new Error(
        `skill ${name}: digest mismatch for ${entry.path} (catalog sha256 ${entry.sha256}, ${entry.bytes} bytes; ` +
          `file sha256 ${digest}, ${bytes.length} bytes)`,
      );
    }
    const { data, body } = parseFrontmatter(bytes.toString('utf8'), entry.path);
    if (data.metadata?.bucket !== entry.bucket) throw new Error(`skill ${name}: bucket mismatch for ${entry.path}`);
    const parsedTier = tierFor(name, data);
    if (parsedTier !== entry.tier) throw new Error(`skill ${name}: tier mismatch for ${entry.path}`);
    const skillInfo = {
      name, path: entry.path, sha256: digest, bytes: bytes.length,
      category: entry.category, bucket: entry.bucket, usage_pruning: entry.usage_pruning,
    };
    if (entry.tier !== undefined) skillInfo.tier = entry.tier;
    skills.push(skillInfo);
    sections.push(`## Skill: ${name}\n\n<!-- source: ${entry.path} sha256: ${digest} -->\n\n${body.trim()}\n`);
  }
  const header = `# Composed skills\n\n<!-- ${COMPOSE_SCHEMA} catalog_sha256: ${catalogSha256} -->\n\nSkills in order: ${names.join(', ')}.\n`;
  const prompt_markdown = [header, ...sections].join('\n---\n\n');
  const file_hashes = Object.fromEntries(skills.map((skill) => [skill.path, skill.sha256]));
  return { schema: COMPOSE_SCHEMA, catalog_sha256: catalogSha256, skills, file_hashes, prompt_markdown };
}

export function parseArgs(argv) {
  const [command, ...rest] = argv;
  const opts = {
    command,
    write: false,
    check: false,
    json: false,
    help: false,
    skills: undefined,
    out: undefined,
    root: undefined,
    scope: 'all',
    status: 'all',
    resolve: undefined,
    workspaces: [],
    positionals: [],
  };
  for (let i = 0; i < rest.length; i++) {
    let arg = rest[i];
    let inline;
    const eq = arg.indexOf('=');
    if (arg.startsWith('--') && eq !== -1) {
      inline = arg.slice(eq + 1);
      arg = arg.slice(0, eq);
    }
    const value = () => {
      if (inline !== undefined) return inline;
      const next = rest[++i];
      if (next === undefined || next.startsWith('--')) throw new UsageError(`${arg} requires a value`);
      return next;
    };
    if (!arg.startsWith('-')) {
      opts.positionals.push(arg);
      continue;
    }
    switch (arg) {
      case '--write': opts.write = true; break;
      case '--check': opts.check = true; break;
      case '--json': opts.json = true; break;
      case '--skills': opts.skills = value(); break;
      case '--out': opts.out = value(); break;
      case '--root': opts.root = value(); break;
      case '--scope': opts.scope = value(); break;
      case '--status': opts.status = value(); break;
      case '--resolve': opts.resolve = value(); break;
      case '--workspace': opts.workspaces.push(value()); break;
      case '-h':
      case '--help': opts.help = true; break;
      default: throw new UsageError(`unknown argument: ${rest[i]}`);
    }
  }
  if (command === '-h' || command === '--help') opts.help = true;
  return opts;
}

function writeOutput(output, outFile, io) {
  if (outFile !== undefined) {
    writeFileSync(path.resolve(outFile), output);
    io.stderr.write(`wrote ${outFile}\n`);
  } else {
    io.stdout.write(output);
  }
}

function defaultRoot() {
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
}

export function main(argv, io = { stdout: process.stdout, stderr: process.stderr, env: process.env }) {
  let opts;
  try {
    opts = parseArgs(argv);
    if (opts.help || opts.command === undefined) {
      (opts.help ? io.stdout : io.stderr).write(`${USAGE}\n`);
      return opts.help ? 0 : 2;
    }
    const root = path.resolve(opts.root ?? io.env[ROOT_ENV] ?? defaultRoot());
    if (opts.command === 'catalog') {
      if (opts.positionals.length > 0) throw new UsageError(`unexpected argument: ${opts.positionals[0]}`);
      if (opts.write && opts.check) throw new UsageError('catalog accepts at most one of --write or --check');
      if (opts.skills !== undefined) throw new UsageError('catalog does not accept --skills');
      if ((opts.write || opts.check) && opts.out !== undefined) throw new UsageError('catalog --write and --check do not accept --out');
      if (opts.write) {
        const catalog = writeCatalog(root);
        io.stdout.write(opts.json
          ? serialize({ schema: 'spellbook.catalog-write/v1', ok: true, file: CATALOG_FILE, skills: catalog.skills.length })
          : `wrote ${CATALOG_FILE}: ${catalog.skills.length} skills${catalog.library ? `, ${catalog.library.length} library skills` : ''}\n`);
        return 0;
      }
      if (opts.check) {
        const result = checkCatalog(root);
        if (opts.json) {
          io.stdout.write(serialize({ schema: 'spellbook.catalog-check/v1', ok: result.ok, problems: result.problems }));
          return result.ok ? 0 : 1;
        }
        if (!result.ok) {
          io.stderr.write(`FAIL ${CATALOG_FILE} is stale:\n${result.problems.map((p) => `  - ${p}`).join('\n')}\n`);
          io.stderr.write('Regenerate with: node scripts/compose.mjs catalog --write\n');
          return 1;
        }
        io.stdout.write(`PASS ${CATALOG_FILE} in sync with skills\n`);
        return 0;
      }
      if (!opts.json) throw new UsageError('catalog requires --write, --check, or --json');
      const { catalog } = loadCatalog(root);
      writeOutput(serialize(catalog), opts.out, io);
      return 0;
    }
    if (opts.command === 'compose') {
      if (opts.positionals.length > 0) throw new UsageError(`unexpected argument: ${opts.positionals[0]}`);
      if (opts.write || opts.check) throw new UsageError('compose does not accept --write or --check');
      if (opts.skills === undefined) throw new UsageError('compose requires --skills');
      const manifest = compose(root, parseSkillList(opts.skills));
      writeOutput(opts.json ? serialize(manifest) : manifest.prompt_markdown, opts.out, io);
      return 0;
    }
    if (opts.command === 'list') {
      if (opts.positionals.length > 0) throw new UsageError(`unexpected argument: ${opts.positionals[0]}`);
      if (opts.write || opts.check) throw new UsageError('list does not accept --write or --check');
      if (!VALID_SCOPES.includes(opts.scope)) throw new UsageError(`--scope must be one of ${VALID_SCOPES.join(', ')}`);
      if (!['all', ...VALID_STATUSES].includes(opts.status)) throw new UsageError(`--status must be one of all, ${VALID_STATUSES.join(', ')}`);
      const { catalog } = loadCatalog(root);
      const result = listUnifiedSkills(root, catalog, {
        scope: opts.scope,
        status: opts.status,
        skills: opts.skills !== undefined ? parseSkillList(opts.skills) : undefined,
        workspaceDirs: resolveWorkspaceDirs(root, opts.workspaces, io.env),
      });
      writeOutput(opts.json ? serialize(result) : formatUnifiedList(result), opts.out, io);
      return 0;
    }
    if (opts.command === 'search') {
      if (opts.write || opts.check) throw new UsageError('search does not accept --write or --check');
      if (opts.skills !== undefined) throw new UsageError('search does not accept --skills');
      if (!VALID_SCOPES.includes(opts.scope)) throw new UsageError(`--scope must be one of ${VALID_SCOPES.join(', ')}`);
      if (!['all', ...VALID_STATUSES].includes(opts.status)) throw new UsageError(`--status must be one of all, ${VALID_STATUSES.join(', ')}`);
      const query = opts.positionals.join(' ').trim();
      if (!query) throw new UsageError('search requires a query');
      const { catalog } = loadCatalog(root);
      const result = searchUnifiedSkills(root, catalog, query, {
        scope: opts.scope,
        status: opts.status,
        workspaceDirs: resolveWorkspaceDirs(root, opts.workspaces, io.env),
      });
      writeOutput(opts.json ? serialize(result) : formatSearchResults(result), opts.out, io);
      return 0;
    }
    if (opts.command === 'registry') {
      if (opts.positionals.length > 0) throw new UsageError(`unexpected argument: ${opts.positionals[0]}`);
      if (opts.write) throw new UsageError('registry is declarative and does not accept --write');
      if (opts.check && opts.resolve !== undefined) throw new UsageError('registry accepts at most one of --check or --resolve');
      const { catalog } = loadCatalog(root);
      if (opts.check) {
        if (opts.out !== undefined) throw new UsageError('registry --check does not accept --out');
        const result = validateProjectRegistry(root, catalog);
        if (opts.json) {
          io.stdout.write(serialize({ schema: REGISTRY_CHECK_SCHEMA, ok: result.ok, problems: result.problems }));
          return result.ok ? 0 : 1;
        }
        if (!result.ok) {
          io.stderr.write(`FAIL ${PROJECT_SKILLS_FILE} is invalid:\n${result.problems.map((p) => `  - ${p}`).join('\n')}\n`);
          return 1;
        }
        io.stdout.write(`PASS ${PROJECT_SKILLS_FILE}: ${result.registry.skills.length} project skills valid, zero duplicates\n`);
        return 0;
      }
      if (opts.resolve !== undefined) {
        const result = resolveSingleSkill(root, catalog, opts.resolve.trim(), {
          workspaceDirs: resolveWorkspaceDirs(root, opts.workspaces, io.env),
        });
        writeOutput(opts.json ? serialize(result) : formatResolvedSkill(result), opts.out, io);
        return 0;
      }
      const result = listUnifiedSkills(root, catalog, {
        scope: 'project',
        workspaceDirs: resolveWorkspaceDirs(root, opts.workspaces, io.env),
      });
      writeOutput(opts.json ? serialize(result) : formatUnifiedList(result), opts.out, io);
      return 0;
    }
    throw new UsageError(`unknown command: ${opts.command}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (error instanceof UsageError) {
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
