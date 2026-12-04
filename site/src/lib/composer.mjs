// The CLI can append to a preset. An edited preset with an omission needs an explicit list.
export function previewComposition(role, presetSkills, selected, skills) {
  const included = presetSkills.filter((name) => selected.has(name));
  const extras = [...selected].filter((name) => !presetSkills.includes(name));
  const names = [...included, ...extras];
  const hasPreset = included.length === presetSkills.length;
  const args = hasPreset ? ['--preset', role] : [];
  const explicit = hasPreset ? extras : names;
  if (explicit.length) args.push('--skills', explicit.join(','));
  const fileHashes = Object.fromEntries(names.map((name) => {
    const { path, sha256 } = skills.get(name);
    return [path, sha256];
  }));
  return {
    command: names.length ? ['spellbook', 'compose', ...args, '--json'].join(' ') : '',
    count: names.length,
    hashes: JSON.stringify(fileHashes, null, 2),
  };
}
