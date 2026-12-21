// The command and manifest the CLI would print for an explicit skill list, in selection order.
// Core-only selections emit the exact digest-verified `spellbook compose` command and file_hashes.
// Selections containing project-owned skills emit `spellbook list --skills ... --json` with canonical
// source coordinates and .agents/skills/ mount paths (never duplicating SKILL.md bodies).
export function previewComposition(names, skills) {
  const entries = names.map((name) => ({ name, entry: skills.get(name) }));
  const hasProject = entries.some(({ entry }) => entry?.sourceKind === 'project' || Boolean(entry?.repo));

  if (!hasProject) {
    const fileHashes = Object.fromEntries(entries.map(({ entry }) => [entry.path, entry.sha256]));
    return {
      command: names.length ? `spellbook compose --skills ${names.join(',')} --json` : '',
      count: names.length,
      hashes: JSON.stringify(fileHashes, null, 2),
    };
  }

  const mountPlan = Object.fromEntries(entries.map(({ name, entry }) => {
    const mountPath = `.agents/skills/${name}/SKILL.md`;
    if (entry.sourceKind === 'project' || entry.repo) {
      const repoShort = entry.repo.split('/')[1] ?? name;
      const sourceRef = `${entry.repo}@${entry.path}`;
      if (entry.status === 'pending') {
        return [mountPath, {
          source: sourceRef,
          status: 'pending',
          local_sibling: `../${repoShort}/${entry.path}`,
          note: `Not yet present on ${entry.defaultBranch ?? entry.default_branch ?? 'master'}`,
        }];
      }
      const branch = entry.defaultBranch ?? entry.default_branch ?? 'master';
      return [mountPath, {
        source: sourceRef,
        status: 'available',
        local_sibling: `../${repoShort}/${entry.path}`,
        raw_url: `https://raw.githubusercontent.com/${entry.repo}/${branch}/${entry.path}`,
      }];
    }
    return [mountPath, {
      source: entry.path,
      status: 'available',
      sha256: entry.sha256,
    }];
  }));

  return {
    command: `spellbook list --skills ${names.join(',')} --json`,
    count: names.length,
    hashes: JSON.stringify(mountPlan, null, 2),
  };
}
