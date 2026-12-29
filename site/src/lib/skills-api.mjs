// Unified read-only API for core Spellbook skills + declarative project-owned skills.
// Mirrors scripts/project-skills.mjs contracts over HTTPS with zero duplicated SKILL.md bodies.

const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const VALID_SCOPES = new Set(['all', 'core', 'project']);
const VALID_STATUSES = new Set(['all', 'available', 'pending']);
const byCodepoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function json(body, status = 200, extra = {}) {
  return new Response(body === null ? null : `${JSON.stringify(body, null, 2)}\n`, {
    status,
    headers: { ...JSON_HEADERS, ...extra },
  });
}

function projectEntry(skill) {
  const encodedPath = skill.path.split('/').map(encodeURIComponent).join('/');
  const encodedBranch = skill.default_branch.split('/').map(encodeURIComponent).join('/');
  const repoShort = skill.repo.split('/')[1] ?? skill.name;
  const available = skill.status === 'available';
  return {
    name: skill.name,
    source_kind: 'project',
    repo: skill.repo,
    path: skill.path,
    default_branch: skill.default_branch,
    status: skill.status,
    description: skill.description,
    when_to_mount: skill.when_to_mount,
    source_ref: `${skill.repo}@${skill.path}`,
    raw_url: `https://raw.githubusercontent.com/${skill.repo}/${encodedBranch}/${encodedPath}`,
    blob_url: `https://github.com/${skill.repo}/blob/${encodedBranch}/${encodedPath}`,
    repo_url: `https://github.com/${skill.repo}`,
    mount_path: `.agents/skills/${skill.name}/SKILL.md`,
    local_sibling_path: `../${repoShort}/${skill.path}`,
    resolution: available ? 'remote' : 'pending',
    present: false,
    note: available
      ? 'Available in canonical repository; resolve locally from sibling checkout when present or fetch raw_url.'
      : `Not yet present on ${skill.default_branch}; check local sibling checkout or wait until merged upstream.`,
    cli_command: `spellbook registry --resolve ${skill.name} --json`,
  };
}

function coreEntry(skill) {
  const entry = {
    name: skill.name,
    source_kind: 'core',
    category: skill.category,
    bucket: skill.bucket,
    usage_pruning: skill.usage_pruning,
    path: skill.path,
    status: 'available',
    description: skill.description,
    mount_path: `.agents/skills/${skill.name}/SKILL.md`,
    resolution: 'core',
    present: true,
    sha256: skill.sha256,
    bytes: skill.bytes,
    cli_command: `spellbook compose --skills ${skill.name} --json`,
  };
  if (skill.tier !== undefined) entry.tier = skill.tier;
  return entry;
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
    if (name === token || repoShort === token) { score += 35; matchedTokens++; }
    else if (name.includes(token) || repo.includes(token)) { score += 20; matchedTokens++; }
    else if (category === token) { score += 15; matchedTokens++; }
    else if (description.includes(token) || when.includes(token)) { score += 10; matchedTokens++; }
  }
  if (tokens.length > 0 && matchedTokens === tokens.length) score += 25;
  return matchedTokens === 0 && score === 0 ? 0 : score;
}

export function unifiedSkills({ catalog, projectSkills }) {
  const core = (catalog?.skills ?? []).map(coreEntry);
  const project = (projectSkills?.skills ?? []).map(projectEntry);
  return [...core, ...project].sort((a, b) => byCodepoint(a.name, b.name));
}

export function handleSkills(request, { catalog, projectSkills }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return json({ status: 'error', reason: 'method_not_allowed' }, 405, { Allow: 'GET, HEAD' });
  }
  const url = new URL(request.url);
  const scope = (url.searchParams.get('scope') ?? 'all').trim().toLowerCase();
  const status = (url.searchParams.get('status') ?? 'all').trim().toLowerCase();
  const query = (url.searchParams.get('q') ?? '').trim();
  const skillsParam = url.searchParams.get('skills');

  if (!VALID_SCOPES.has(scope)) {
    return json({ status: 'error', reason: 'invalid_scope' }, 400);
  }
  if (!VALID_STATUSES.has(status)) {
    return json({ status: 'error', reason: 'invalid_status' }, 400);
  }

  const all = unifiedSkills({ catalog, projectSkills });
  let list = all;
  let requested = null;

  if (skillsParam !== null) {
    const names = skillsParam.split(',').map((s) => s.trim());
    if (!skillsParam.trim() || names.some((n) => !n)) {
      return json({ status: 'error', reason: 'invalid_skills' }, 400);
    }
    const seen = new Set();
    for (const name of names) {
      if (seen.has(name)) return json({ status: 'error', reason: 'duplicate_skill', skill: name }, 400);
      seen.add(name);
    }
    const byName = new Map(all.map((entry) => [entry.name, entry]));
    const unknown = names.filter((name) => !byName.has(name));
    if (unknown.length > 0) {
      return json({ status: 'error', reason: 'unknown_skill', unknown }, 400);
    }
    requested = names;
    list = names.map((name) => byName.get(name));
  }

  if (scope !== 'all') list = list.filter((entry) => entry.source_kind === scope);
  if (status !== 'all') list = list.filter((entry) => entry.status === status);

  if (query) {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    const results = list
      .map((entry) => ({ entry, score: scoreEntry(entry, query, tokens) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score || byCodepoint(a.entry.name, b.entry.name))
      .map(({ entry }) => entry);
    const body = {
      schema: 'spellbook.skills-search/v1',
      query,
      counts: {
        total: results.length,
        core: results.filter((e) => e.source_kind === 'core').length,
        project: results.filter((e) => e.source_kind === 'project').length,
      },
      results,
    };
    return request.method === 'HEAD' ? json(null, 200) : json(body, 200);
  }

  const hasProject = list.some((e) => e.source_kind === 'project');
  const cliCommand = requested
    ? (hasProject
      ? `spellbook list --skills ${requested.join(',')} --json`
      : `spellbook compose --skills ${requested.join(',')} --json`)
    : 'spellbook list --json';

  const body = {
    schema: 'spellbook.skills-list/v1',
    cli_command: cliCommand,
    counts: {
      total: list.length,
      core: list.filter((e) => e.source_kind === 'core').length,
      project: list.filter((e) => e.source_kind === 'project').length,
      available: list.filter((e) => e.status === 'available').length,
      pending: list.filter((e) => e.status === 'pending').length,
    },
    skills: list,
  };
  return request.method === 'HEAD' ? json(null, 200) : json(body, 200);
}
