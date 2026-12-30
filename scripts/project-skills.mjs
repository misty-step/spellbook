/**
 * Declarative project-skill registry, zero-duplicate validation, canonical source
 * resolution (local sibling checkouts + canonical GitHub metadata), and unified
 * core + project listing/search.
 * Zero external dependencies — Node built-ins only.
 */

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import path from 'node:path';

export const PROJECT_SKILLS_SCHEMA = 'spellbook.project-skills/v1';
export const PROJECT_SKILLS_FILE = 'project-skills.json';
export const SKILLS_LIST_SCHEMA = 'spellbook.skills-list/v1';
export const SKILLS_SEARCH_SCHEMA = 'spellbook.skills-search/v1';
export const REGISTRY_CHECK_SCHEMA = 'spellbook.registry-check/v1';
export const SKILL_RESOLVE_SCHEMA = 'spellbook.skill-resolve/v1';
export const WORKSPACES_ENV = 'SPELLBOOK_WORKSPACES';

export const VALID_STATUSES = Object.freeze(['available', 'pending']);
export const VALID_SCOPES = Object.freeze(['all', 'core', 'library', 'project']);

const SKILL_NAME_RE = /^[a-z0-9][a-z0-9-]*$/;
const REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const BRANCH_RE = /^[A-Za-z0-9._/-]+$/;

const byCodepoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function sha256Hex(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Supports canonical root `SKILL.md` and `skills/<name>/SKILL.md` without path traversal.
 */
export function isValidProjectSkillPath(skillPath) {
  if (!isNonEmptyString(skillPath)) return false;
  if (skillPath.includes('\\') || skillPath.startsWith('/')) return false;
  const parts = skillPath.split('/');
  if (parts.some((part) => !part || part === '.' || part === '..')) return false;
  if (skillPath === 'SKILL.md') return true;
  return parts.length === 3 && parts[0] === 'skills' && SKILL_NAME_RE.test(parts[1]) && parts[2] === 'SKILL.md';
}

export function canonicalUrls(entry) {
  const encodedPath = entry.path.split('/').map(encodeURIComponent).join('/');
  const encodedBranch = entry.default_branch.split('/').map(encodeURIComponent).join('/');
  return {
    source_ref: `${entry.repo}@${entry.path}`,
    raw_url: `https://raw.githubusercontent.com/${entry.repo}/${encodedBranch}/${encodedPath}`,
    blob_url: `https://github.com/${entry.repo}/blob/${encodedBranch}/${encodedPath}`,
    repo_url: `https://github.com/${entry.repo}`,
    mount_path: `.agents/skills/${entry.name}/SKILL.md`,
  };
}

/**
 * Minimal YAML frontmatter scalar extraction for live local sibling SKILL.md inspection.
 */
function parseLocalSkillDocument(text) {
  const source = text.replace(/^\uFEFF/, '');
  const lines = source.split(/\r?\n/);
  if (lines[0]?.trim() !== '---') {
    return { ok: false, reason: 'missing YAML frontmatter' };
  }
  const end = lines.findIndex((line, index) => index > 0 && line.trim() === '---');
  if (end === -1) {
    return { ok: false, reason: 'unterminated YAML frontmatter' };
  }
  const data = {};
  for (let i = 1; i < end; i++) {
    const match = /^([A-Za-z0-9_.-]+)\s*:\s*(.+)$/.exec(lines[i]);
    if (!match) continue;
    const [, key, raw] = match;
    const trimmed = raw.trim();
    if (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) {
      try {
        data[key] = JSON.parse(trimmed);
      } catch {
        data[key] = trimmed.slice(1, -1);
      }
    } else if (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2) {
      data[key] = trimmed.slice(1, -1).replace(/''/g, "'");
    } else if (!/^[|>][+-]?$/.test(trimmed)) {
      data[key] = trimmed;
    }
  }
  const body = lines.slice(end + 1).join('\n').trim();
  if (!isNonEmptyString(data.name)) {
    return { ok: false, reason: 'frontmatter is missing name' };
  }
  if (!isNonEmptyString(data.description)) {
    return { ok: false, reason: 'frontmatter is missing description' };
  }
  if (!body) {
    return { ok: false, reason: 'SKILL.md body is empty' };
  }
  return { ok: true, data, body };
}

function isInside(parentDir, candidatePath) {
  const rel = path.relative(parentDir, candidatePath);
  return rel === '' || (!path.isAbsolute(rel) && rel !== '..' && !rel.startsWith(`..${path.sep}`));
}

export function loadProjectRegistry(root) {
  const file = path.join(root, PROJECT_SKILLS_FILE);
  if (!existsSync(file)) {
    throw new Error(`${PROJECT_SKILLS_FILE} not found under ${root}`);
  }
  let registry;
  try {
    registry = JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    throw new Error(`${PROJECT_SKILLS_FILE} is not valid JSON`);
  }
  if (!registry || typeof registry !== 'object' || Array.isArray(registry)) {
    throw new Error(`${PROJECT_SKILLS_FILE} must be a JSON object`);
  }
  return registry;
}

/**
 * Validate registry schema, zero duplicate names/paths across core + project skills,
 * and zero duplicated SKILL.md copies inside Spellbook's skills/ tree.
 */
export function validateProjectRegistry(root, coreCatalog) {
  const problems = [];
  const file = path.join(root, PROJECT_SKILLS_FILE);
  if (!existsSync(file)) {
    return { ok: false, problems: [`${PROJECT_SKILLS_FILE} is missing`], registry: null };
  }
  let registry;
  try {
    registry = JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return { ok: false, problems: [`${PROJECT_SKILLS_FILE} is not valid JSON`], registry: null };
  }
  if (!registry || typeof registry !== 'object' || Array.isArray(registry)) {
    return { ok: false, problems: [`${PROJECT_SKILLS_FILE} must be a JSON object`], registry: null };
  }
  if (registry.schema !== PROJECT_SKILLS_SCHEMA) {
    problems.push(`schema is ${JSON.stringify(registry.schema)}, expected ${PROJECT_SKILLS_SCHEMA}`);
  }
  if (!Array.isArray(registry.skills)) {
    problems.push('skills must be an array');
    return { ok: false, problems, registry };
  }

  const coreNames = new Set([...(coreCatalog?.skills ?? []), ...(coreCatalog?.library ?? [])].map((skill) => skill?.name).filter(Boolean));
  const seenNames = new Set();
  const seenSources = new Set();
  const namesInOrder = [];

  for (let i = 0; i < registry.skills.length; i++) {
    const entry = registry.skills[i];
    const label = `skills[${i}]${isNonEmptyString(entry?.name) ? ` (${entry.name})` : ''}`;
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      problems.push(`${label}: entry must be an object`);
      continue;
    }
    if (!isNonEmptyString(entry.name) || !SKILL_NAME_RE.test(entry.name)) {
      problems.push(`${label}: name must be a lowercase slug (got ${JSON.stringify(entry.name)})`);
    } else {
      namesInOrder.push(entry.name);
      if (seenNames.has(entry.name)) {
        problems.push(`${label}: duplicate project skill name "${entry.name}"`);
      }
      seenNames.add(entry.name);
      if (coreNames.has(entry.name)) {
        problems.push(`${label}: project skill name "${entry.name}" duplicates a core Spellbook skill`);
      }
      const duplicateLocalCopy = path.join(root, 'skills', entry.name, 'SKILL.md');
      if (existsSync(duplicateLocalCopy)) {
        problems.push(`${label}: duplicated SKILL.md found inside Spellbook at skills/${entry.name}/SKILL.md`);
      }
    }

    if (!isNonEmptyString(entry.repo) || !REPO_RE.test(entry.repo)) {
      problems.push(`${label}: repo must be in "owner/repo" format (got ${JSON.stringify(entry.repo)})`);
    }
    if (!isValidProjectSkillPath(entry.path)) {
      problems.push(`${label}: path must be "SKILL.md" or "skills/<name>/SKILL.md" (got ${JSON.stringify(entry.path)})`);
    }
    if (!isNonEmptyString(entry.default_branch) || !BRANCH_RE.test(entry.default_branch) || entry.default_branch.includes('..')) {
      problems.push(`${label}: default_branch must be a valid branch name (got ${JSON.stringify(entry.default_branch)})`);
    }
    if (!VALID_STATUSES.includes(entry.status)) {
      problems.push(`${label}: status must be one of ${VALID_STATUSES.join(', ')} (got ${JSON.stringify(entry.status)})`);
    }
    if (!isNonEmptyString(entry.description)) {
      problems.push(`${label}: description must be a non-empty string`);
    }
    if (!isNonEmptyString(entry.when_to_mount)) {
      problems.push(`${label}: when_to_mount must be a non-empty string`);
    }

    if (isNonEmptyString(entry.repo) && isNonEmptyString(entry.path)) {
      const sourceRef = `${entry.repo}@${entry.path}`;
      if (seenSources.has(sourceRef)) {
        problems.push(`${label}: duplicate canonical source "${sourceRef}"`);
      }
      seenSources.add(sourceRef);
    }
  }

  const sorted = [...namesInOrder].sort(byCodepoint);
  for (let i = 0; i < namesInOrder.length; i++) {
    if (namesInOrder[i] !== sorted[i]) {
      problems.push(`${PROJECT_SKILLS_FILE}: skills must be sorted alphabetically by name`);
      break;
    }
  }

  return { ok: problems.length === 0, problems, registry };
}

export function resolveWorkspaceDirs(root, explicitDirs = [], env = process.env) {
  const dirs = [];
  const seen = new Set();
  const push = (candidate) => {
    if (!isNonEmptyString(candidate)) return;
    const resolved = path.resolve(candidate);
    if (!seen.has(resolved)) {
      seen.add(resolved);
      dirs.push(resolved);
    }
  };
  for (const dir of explicitDirs) push(dir);
  const fromEnv = env?.[WORKSPACES_ENV];
  if (isNonEmptyString(fromEnv)) {
    for (const part of fromEnv.split(path.delimiter)) push(part.trim());
  }
  push(path.dirname(path.resolve(root)));
  return dirs;
}

/**
 * Resolve one project skill against live local sibling checkouts when present,
 * or canonical GitHub metadata when absent, honestly reporting pending or missing sources.
 */
export function resolveProjectSkill(entry, { workspaceDirs = [] } = {}) {
  const urls = canonicalUrls(entry);
  const repoName = entry.repo.split('/')[1];
  let matchedRepoDir = null;

  for (const dir of workspaceDirs) {
    const repoDir = path.join(dir, repoName);
    if (!existsSync(repoDir)) continue;
    let repoReal;
    try {
      if (!statSync(repoDir).isDirectory()) continue;
      repoReal = realpathSync(repoDir);
    } catch {
      continue;
    }
    if (!matchedRepoDir) matchedRepoDir = repoReal;

    const candidateFile = path.join(repoReal, entry.path);
    if (!existsSync(candidateFile)) continue;
    let fileReal;
    try {
      fileReal = realpathSync(candidateFile);
      if (!isInside(repoReal, fileReal) || !statSync(fileReal).isFile()) continue;
    } catch {
      continue;
    }

    const bytes = readFileSync(fileReal);
    const invalidResult = (reason) => ({
      name: entry.name,
      source_kind: 'project',
      repo: entry.repo,
      path: entry.path,
      default_branch: entry.default_branch,
      status: entry.status,
      description: entry.description,
      when_to_mount: entry.when_to_mount,
      ...urls,
      resolution: 'invalid_local',
      present: false,
      local_repo_dir: repoReal,
      local_path: fileReal,
      bytes: bytes.length,
      invalid_reason: reason,
      note: `Local sibling file at ${fileReal} is invalid (${reason}); refusing to mount.`,
    });

    if (bytes.length === 0) return invalidResult('file is empty (0 bytes)');
    const parsed = parseLocalSkillDocument(bytes.toString('utf8'));
    if (!parsed.ok) return invalidResult(parsed.reason);

    const declaredName = parsed.data.name.trim();
    const allowedNames = new Set([entry.name, repoName]);
    if (!allowedNames.has(declaredName)) {
      return invalidResult(`frontmatter name "${declaredName}" does not match expected "${entry.name}"`);
    }

    return {
      name: entry.name,
      source_kind: 'project',
      repo: entry.repo,
      path: entry.path,
      default_branch: entry.default_branch,
      status: entry.status,
      description: entry.description,
      when_to_mount: entry.when_to_mount,
      ...urls,
      resolution: 'local',
      present: true,
      local_repo_dir: repoReal,
      local_path: fileReal,
      sha256: sha256Hex(bytes),
      bytes: bytes.length,
      live_name: declaredName,
      live_description: parsed.data.description.trim(),
      note: entry.status === 'pending'
        ? 'Resolved from live local sibling checkout (not yet merged on default branch).'
        : 'Resolved from live local sibling checkout.',
    };
  }

  if (entry.status === 'pending') {
    return {
      name: entry.name,
      source_kind: 'project',
      repo: entry.repo,
      path: entry.path,
      default_branch: entry.default_branch,
      status: entry.status,
      description: entry.description,
      when_to_mount: entry.when_to_mount,
      ...urls,
      resolution: 'pending',
      present: false,
      local_repo_dir: matchedRepoDir,
      local_path: null,
      note: 'Not yet present on the default branch or in local sibling checkouts.',
    };
  }

  if (matchedRepoDir) {
    return {
      name: entry.name,
      source_kind: 'project',
      repo: entry.repo,
      path: entry.path,
      default_branch: entry.default_branch,
      status: entry.status,
      description: entry.description,
      when_to_mount: entry.when_to_mount,
      ...urls,
      resolution: 'missing_local',
      present: false,
      local_repo_dir: matchedRepoDir,
      local_path: null,
      note: `Local sibling checkout at ${matchedRepoDir} does not contain ${entry.path}; canonical GitHub metadata returned.`,
    };
  }

  return {
    name: entry.name,
    source_kind: 'project',
    repo: entry.repo,
    path: entry.path,
    default_branch: entry.default_branch,
    status: entry.status,
    description: entry.description,
    when_to_mount: entry.when_to_mount,
    ...urls,
    resolution: 'remote',
    present: false,
    local_repo_dir: null,
    local_path: null,
    note: 'No local sibling checkout found; fetch directly from canonical GitHub source.',
  };
}

function mapLocalSkill(root, entry, kind) {
  const mapped = {
    name: entry.name,
    source_kind: kind,
    category: entry.category,
    bucket: entry.bucket,
    usage_pruning: entry.usage_pruning,
    path: entry.path,
    status: 'available',
    description: entry.description,
    mount_path: `.agents/skills/${entry.name}/SKILL.md`,
    resolution: kind,
    present: existsSync(path.join(root, entry.path)),
    local_path: path.join(root, entry.path),
    sha256: entry.sha256,
    bytes: entry.bytes,
  };
  if (entry.tier !== undefined) mapped.tier = entry.tier;
  if (entry.eval_status !== undefined) mapped.eval_status = entry.eval_status;
  return mapped;
}

/**
 * Return unified core + project skills, optionally filtered by scope, status, or explicit skill subset.
 */
export function listUnifiedSkills(root, coreCatalog, options = {}) {
  const {
    scope = 'all',
    status = 'all',
    skills: requestedSkills,
    workspaceDirs = resolveWorkspaceDirs(root),
  } = options;

  const check = validateProjectRegistry(root, coreCatalog);
  if (!check.ok) {
    throw new Error(`${PROJECT_SKILLS_FILE} is invalid:\n${check.problems.map((p) => `  - ${p}`).join('\n')}`);
  }

  const coreEntries = coreCatalog.skills.map((skill) => mapLocalSkill(root, skill, 'core'));
  const libraryEntries = (coreCatalog.library ?? []).map((skill) => mapLocalSkill(root, skill, 'library'));
  const projectEntries = check.registry.skills.map((skill) => resolveProjectSkill(skill, { workspaceDirs }));
  const combined = [...coreEntries, ...libraryEntries, ...projectEntries].sort((a, b) => byCodepoint(a.name, b.name));

  let filtered = combined;
  if (requestedSkills) {
    const byName = new Map(combined.map((entry) => [entry.name, entry]));
    const unknown = requestedSkills.filter((name) => !byName.has(name));
    if (unknown.length > 0) {
      throw new Error(`unknown skill(s): ${unknown.join(', ')}`);
    }
    filtered = requestedSkills.map((name) => byName.get(name));
  }
  if (scope !== 'all') {
    filtered = filtered.filter((entry) => entry.source_kind === scope);
  }
  if (status !== 'all') {
    filtered = filtered.filter((entry) => entry.status === status);
  }

  return {
    schema: SKILLS_LIST_SCHEMA,
    counts: {
      total: filtered.length,
      core: filtered.filter((entry) => entry.source_kind === 'core').length,
      library: filtered.filter((entry) => entry.source_kind === 'library').length,
      project: filtered.filter((entry) => entry.source_kind === 'project').length,
      available: filtered.filter((entry) => entry.status === 'available').length,
      pending: filtered.filter((entry) => entry.status === 'pending').length,
    },
    skills: filtered,
  };
}

function scoreEntry(entry, rawQuery, tokens) {
  const q = rawQuery.toLowerCase();
  const name = entry.name.toLowerCase();
  const repo = (entry.repo ?? '').toLowerCase();
  const repoShort = repo.includes('/') ? repo.split('/')[1] : repo;
  const sourceRef = (entry.source_ref ?? '').toLowerCase();
  const category = (entry.category ?? '').toLowerCase();
  // Keep exclusions visible in results without indexing them as triggers.
  const description = (entry.description ?? '').split('Not for:', 1)[0].toLowerCase();
  const when = (entry.when_to_mount ?? '').toLowerCase();
  const haystack = [name, repo, sourceRef, category, description, when].join(' ');

  let score = 0;
  if (name === q || repoShort === q || repo === q) score += 100;
  else if (name.startsWith(q) || repoShort.startsWith(q)) score += 60;
  else if (name.includes(q) || repo.includes(q) || sourceRef.includes(q)) score += 40;
  else if (haystack.includes(q)) score += 20;

  let matchedTokens = 0;
  for (const token of tokens) {
    if (name === token || repoShort === token) {
      score += 35;
      matchedTokens++;
    } else if (name.includes(token) || repo.includes(token)) {
      score += 20;
      matchedTokens++;
    } else if (category === token) {
      score += 15;
      matchedTokens++;
    } else if (description.includes(token) || when.includes(token)) {
      score += 10;
      matchedTokens++;
    }
  }

  if (tokens.length > 0 && matchedTokens === tokens.length) score += 25;
  if (matchedTokens === 0 && score === 0) return 0;
  return score;
}

export function searchUnifiedSkills(root, coreCatalog, query, options = {}) {
  const cleanQuery = typeof query === 'string' ? query.trim() : '';
  if (!cleanQuery) {
    throw new Error('search requires a non-empty query');
  }
  const listing = listUnifiedSkills(root, coreCatalog, options);
  const tokens = cleanQuery.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = listing.skills
    .map((entry) => ({ entry, score: scoreEntry(entry, cleanQuery, tokens) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || byCodepoint(a.entry.name, b.entry.name))
    .map(({ entry }) => entry);

  return {
    schema: SKILLS_SEARCH_SCHEMA,
    query: cleanQuery,
    counts: {
      total: matches.length,
      core: matches.filter((entry) => entry.source_kind === 'core').length,
      library: matches.filter((entry) => entry.source_kind === 'library').length,
      project: matches.filter((entry) => entry.source_kind === 'project').length,
    },
    results: matches,
  };
}

export function resolveSingleSkill(root, coreCatalog, name, options = {}) {
  const listing = listUnifiedSkills(root, coreCatalog, { ...options, skills: [name] });
  return {
    schema: SKILL_RESOLVE_SCHEMA,
    skill: listing.skills[0],
  };
}

export function formatUnifiedList(result) {
  const lines = [
    `Skills: ${result.counts.total} (${result.counts.core} core, ${result.counts.library} library, ${result.counts.project} project; ${result.counts.available} available, ${result.counts.pending} pending)`,
  ];
  for (const skill of result.skills) {
    const source = skill.source_kind === 'project' ? skill.source_ref : skill.path;
    const tag = skill.source_kind === 'project'
      ? `project/${skill.resolution}`
      : `${skill.source_kind}/${skill.category}`;
    lines.push(`- ${skill.name} [${tag}] ${source} -> ${skill.mount_path}`);
    lines.push(`  ${skill.description}`);
  }
  return `${lines.join('\n')}\n`;
}

export function formatSearchResults(result) {
  if (result.results.length === 0) {
    return `No skills matched "${result.query}".\n`;
  }
  const lines = [
    `Matches for "${result.query}": ${result.counts.total} (${result.counts.core} core, ${result.counts.library} library, ${result.counts.project} project)`,
  ];
  for (const skill of result.results) {
    const source = skill.source_kind === 'project' ? skill.source_ref : skill.path;
    const tag = skill.source_kind === 'project'
      ? `project/${skill.resolution}`
      : `${skill.source_kind}/${skill.category}`;
    lines.push(`- ${skill.name} [${tag}] ${source} -> ${skill.mount_path}`);
    lines.push(`  ${skill.description}`);
  }
  return `${lines.join('\n')}\n`;
}

export function formatResolvedSkill(result) {
  const { skill } = result;
  const lines = [
    `name: ${skill.name}`,
    `source_kind: ${skill.source_kind}`,
    `status: ${skill.status}`,
    `resolution: ${skill.resolution}`,
    `present: ${skill.present}`,
    `mount_path: ${skill.mount_path}`,
  ];
  if (skill.source_kind === 'project') {
    lines.push(`source_ref: ${skill.source_ref}`);
    lines.push(`default_branch: ${skill.default_branch}`);
    lines.push(`raw_url: ${skill.raw_url}`);
    lines.push(`blob_url: ${skill.blob_url}`);
    if (skill.local_path) lines.push(`local_path: ${skill.local_path}`);
    if (skill.sha256) lines.push(`sha256: ${skill.sha256}`);
    if (skill.invalid_reason) lines.push(`invalid_reason: ${skill.invalid_reason}`);
    lines.push(`when_to_mount: ${skill.when_to_mount}`);
    if (skill.note) lines.push(`note: ${skill.note}`);
  } else {
    lines.push(`path: ${skill.path}`);
    lines.push(`category: ${skill.category}`);
    lines.push(`sha256: ${skill.sha256}`);
    lines.push(`bytes: ${skill.bytes}`);
  }
  lines.push(`description: ${skill.description}`);
  return `${lines.join('\n')}\n`;
}
