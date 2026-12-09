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

export const CATALOG_SCHEMA = 'spellbook.catalog/v1';
export const COMPOSE_SCHEMA = 'spellbook.compose/v1';
export const CATALOG_FILE = 'catalog.json';
const PRESETS_FILE = 'presets.json';
export const DEFAULT_CATEGORY = 'general';
export const ROOT_ENV = 'SPELLBOOK_ROOT';

/**
 * Category fallback when a SKILL.md declares no `category` (top-level or under
 * `metadata:`). Keyed by skill name; anything unlisted is DEFAULT_CATEGORY.
 *   method        — the core way of working and how decisions get made
 *   research      — evidence gathering before a design is locked
 *   design        — visual, interaction and motion craft
 *   verification  — independent proof that a change is correct, safe or shipped
 *   reflection    — learning loops over sessions, traces and the harness itself
 *   communication — handing work back to, or teaching, a human reader
 *   git           — repository mechanics
 */
export const CATEGORY_BY_SKILL = Object.freeze({
  'be-delusional': 'method',
  council: 'method',
  'context-designer': 'method',
  'experiment-designer': 'verification',
  'verdict-synthesis': 'design',
  'define-product': 'method',
  foundations: 'method',
  'foundations-lens': 'method',
  misty: 'method',
  'pre-design-research': 'research',
  research: 'research',
  animate: 'design',
  'animation-performance': 'design',
  design: 'design',
  'design-exploration': 'design',
  'design-extract': 'design',
  'anti-median-gate': 'design',
  'emil-design-eng': 'design',
  'find-animation-opportunities': 'design',
  'improve-animations': 'design',
  'interrupt-ui': 'design',
  prototype: 'design',
  'remove-animations': 'design',
  'review-animations': 'design',
  'eval-engineering': 'verification',
  'release-watch': 'verification',
  'security-audit': 'verification',
  verify: 'verification',
  'harness-experiments': 'reflection',
  reflect: 'reflection',
  'session-retro': 'reflection',
  'trace-mining': 'reflection',
  present: 'communication',
  'project-anatomy': 'communication',
  'socratic-tutor': 'communication',
  'resolve-merge-conflicts': 'git',
});

const SKILL_PATH_RE = /^skills\/[^/\\]+\/SKILL\.md$/;
const CATEGORY_RE = /^[a-z0-9][a-z0-9-]*$/;

const USAGE = `Usage:
  node scripts/compose.mjs catalog --json [--out <file>] [--root <dir>]
  node scripts/compose.mjs catalog --write [--json] [--root <dir>]
  node scripts/compose.mjs catalog --check [--json] [--root <dir>]
  node scripts/compose.mjs compose --preset <name> [--skills <a,b,...>] [--json] [--out <file>] [--root <dir>]
  node scripts/compose.mjs compose --skills <a,b,...> [--json] [--out <file>] [--root <dir>]

catalog --write   Regenerate ${CATALOG_FILE} from skills/*/SKILL.md and ${PRESETS_FILE}
                  (sorted skill names, SHA-256 and byte length, no timestamps).
catalog --check   Exit 1 if ${CATALOG_FILE} is missing or stale (skill added, removed,
                  or changed, or preset invalid or changed); exit 0 when in sync.
compose           Resolve skills against ${CATALOG_FILE}, re-hash each SKILL.md, and fail
                  closed on an unknown skill, unknown preset, or digest mismatch. Prints
                  prompt Markdown, or the ${COMPOSE_SCHEMA} manifest with file_hashes.

Options:
  --preset <name>  Start with a curated role from ${CATALOG_FILE}.
  --skills <list>   Comma-separated skill names, in prompt order (no duplicates).
                    With --preset, append skills not already in the preset.
  --json            Print the manifest JSON instead of prompt Markdown.
  --out <file>      Write output to <file> instead of stdout.
  --root <dir>      Repository root (default: $${ROOT_ENV}, else this script's repo).
  -h, --help        Show this help.

Category: frontmatter \`category\` (or \`metadata.category\`) if present, else a fixed
per-skill mapping in this script, else "${DEFAULT_CATEGORY}".

Exit codes: 0 ok, 1 stale catalog or integrity failure, 2 usage error.`;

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
  const category = (declared ?? CATEGORY_BY_SKILL[name] ?? DEFAULT_CATEGORY).trim().toLowerCase();
  if (!CATEGORY_RE.test(category)) throw new Error(`skill ${name}: invalid category "${category}"`);
  return category;
}

const byCodepoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function validatePreset(name, preset, skillNames) {
  const skills = preset?.skills;
  if (!CATEGORY_RE.test(name) || typeof preset?.description !== 'string' || !preset.description.trim()
    || !Array.isArray(skills) || skills.length === 0 || skills.some((skill) => typeof skill !== 'string')
    || new Set(skills).size !== skills.length) {
    throw new Error(`invalid preset "${name}": expected a name, description, and non-empty list of unique skills`);
  }
  const unknown = skills.filter((skill) => !skillNames.has(skill));
  if (unknown.length) throw new Error(`preset "${name}" references unknown skill(s): ${unknown.join(', ')}`);
}

/** Build the catalog object from skills/<dir>/SKILL.md under root. */
export function buildCatalog(root) {
  const skillsDir = path.join(root, 'skills');
  if (!existsSync(skillsDir) || !statSync(skillsDir).isDirectory()) {
    throw new Error(`no skills/ directory under ${root}`);
  }
  const skills = [];
  for (const dir of readdirSync(skillsDir).sort(byCodepoint)) {
    const rel = `skills/${dir}/SKILL.md`;
    const full = path.join(root, rel);
    if (!existsSync(full) || !statSync(full).isFile()) continue;
    const bytes = readFileSync(full);
    const { data } = parseFrontmatter(bytes.toString('utf8'), rel);
    const name = typeof data.name === 'string' ? data.name.trim() : '';
    const description = typeof data.description === 'string' ? data.description.trim() : '';
    if (!name) throw new Error(`${rel}: frontmatter is missing name`);
    if (!description) throw new Error(`${rel}: frontmatter is missing description`);
    if (name !== dir) throw new Error(`${rel}: frontmatter name "${name}" does not match directory "${dir}"`);
    skills.push({ name, description, path: rel, sha256: sha256Hex(bytes), bytes: bytes.length, category: categoryFor(name, data) });
  }
  skills.sort((a, b) => byCodepoint(a.name, b.name));
  const catalog = { schema: CATALOG_SCHEMA, skills };
  const presetsFile = path.join(root, PRESETS_FILE);
  if (existsSync(presetsFile)) {
    const presets = JSON.parse(readFileSync(presetsFile, 'utf8'));
    if (!presets || typeof presets !== 'object' || Array.isArray(presets)) {
      throw new Error(`${PRESETS_FILE} must be an object keyed by preset name`);
    }
    const skillNames = new Set(skills.map((skill) => skill.name));
    for (const [name, preset] of Object.entries(presets)) validatePreset(name, preset, skillNames);
    catalog.presets = presets;
  }
  return catalog;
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
  const listed = new Map((Array.isArray(actual?.skills) ? actual.skills : []).map((s) => [s?.name, s]));
  const current = new Map(expected.skills.map((s) => [s.name, s]));
  for (const [name, entry] of current) {
    const old = listed.get(name);
    if (!old) problems.push(`added: ${entry.path} (not in ${CATALOG_FILE})`);
    else if (old.sha256 !== entry.sha256 || old.bytes !== entry.bytes) problems.push(`changed: ${entry.path} (sha256 ${entry.sha256}, catalog has ${old.sha256})`);
    else if (serialize(old) !== serialize(entry)) problems.push(`metadata differs: ${entry.path}`);
  }
  for (const [name, old] of listed) {
    if (!current.has(name)) problems.push(`removed: ${old?.path ?? name} (still in ${CATALOG_FILE})`);
  }
  if (serialize(actual?.presets) !== serialize(expected.presets)) problems.push(`presets differ from ${PRESETS_FILE}`);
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
  return { catalog, catalogSha256: sha256Hex(bytes) };
}

/** Resolve and re-verify skills; throws on unknown names or digest mismatch. */
export function compose(root, names, presetName) {
  const { catalog, catalogSha256 } = loadCatalog(root);
  const index = new Map(catalog.skills.map((s) => [s?.name, s]));
  if (presetName !== undefined) {
    if (!catalog.presets || !Object.hasOwn(catalog.presets, presetName)) {
      throw new Error(`unknown preset "${presetName}" not in ${CATALOG_FILE}`);
    }
    const preset = catalog.presets[presetName];
    validatePreset(presetName, preset, index);
    names = [...new Set([...preset.skills, ...names])];
  }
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
    skills.push({ name, path: entry.path, sha256: digest, bytes: bytes.length, category: entry.category });
    const { body } = parseFrontmatter(bytes.toString('utf8'), entry.path);
    sections.push(`## Skill: ${name}\n\n<!-- source: ${entry.path} sha256: ${digest} -->\n\n${body.trim()}\n`);
  }
  const header = `# Composed skills\n\n<!-- ${COMPOSE_SCHEMA} catalog_sha256: ${catalogSha256} -->\n\nSkills in order: ${names.join(', ')}.\n`;
  const prompt_markdown = [header, ...sections].join('\n---\n\n');
  const file_hashes = Object.fromEntries(skills.map((skill) => [skill.path, skill.sha256]));
  return { schema: COMPOSE_SCHEMA, catalog_sha256: catalogSha256, skills, file_hashes, prompt_markdown };
}

export function parseArgs(argv) {
  const [command, ...rest] = argv;
  const opts = { command, write: false, check: false, json: false, help: false, preset: undefined, skills: undefined, out: undefined, root: undefined };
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
    switch (arg) {
      case '--write': opts.write = true; break;
      case '--check': opts.check = true; break;
      case '--json': opts.json = true; break;
      case '--preset': opts.preset = value(); break;
      case '--skills': opts.skills = value(); break;
      case '--out': opts.out = value(); break;
      case '--root': opts.root = value(); break;
      case '-h':
      case '--help': opts.help = true; break;
      default: throw new UsageError(`unknown argument: ${rest[i]}`);
    }
  }
  if (command === '-h' || command === '--help') opts.help = true;
  return opts;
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
      if (opts.write && opts.check) throw new UsageError('catalog accepts at most one of --write or --check');
      if (opts.preset !== undefined || opts.skills !== undefined) throw new UsageError('catalog does not accept --preset or --skills');
      if ((opts.write || opts.check) && opts.out !== undefined) throw new UsageError('catalog --write and --check do not accept --out');
      if (opts.write) {
        const catalog = writeCatalog(root);
        io.stdout.write(opts.json
          ? serialize({ schema: 'spellbook.catalog-write/v1', ok: true, file: CATALOG_FILE, skills: catalog.skills.length })
          : `wrote ${CATALOG_FILE}: ${catalog.skills.length} skills\n`);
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
        io.stdout.write(`PASS ${CATALOG_FILE} in sync with skills and presets\n`);
        return 0;
      }
      if (!opts.json) throw new UsageError('catalog requires --write, --check, or --json');
      const { catalog } = loadCatalog(root);
      const output = serialize(catalog);
      if (opts.out !== undefined) {
        writeFileSync(path.resolve(opts.out), output);
        io.stderr.write(`wrote ${opts.out}\n`);
      } else {
        io.stdout.write(output);
      }
      return 0;
    }
    if (opts.command === 'compose') {
      if (opts.write || opts.check) throw new UsageError('compose does not accept --write or --check');
      if (opts.preset === undefined && opts.skills === undefined) throw new UsageError('compose requires --preset or --skills');
      const names = opts.skills === undefined ? [] : parseSkillList(opts.skills);
      const manifest = compose(root, names, opts.preset);
      const output = opts.json ? serialize(manifest) : manifest.prompt_markdown;
      if (opts.out !== undefined) {
        writeFileSync(path.resolve(opts.out), output);
        io.stderr.write(`wrote ${opts.out}\n`);
      } else {
        io.stdout.write(output);
      }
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
