// The command and file_hashes the CLI would print for an explicit skill list, in selection order.
export function previewComposition(names, skills) {
  const fileHashes = Object.fromEntries(names.map((name) => {
    const { path, sha256 } = skills.get(name);
    return [path, sha256];
  }));
  return {
    command: names.length ? `spellbook compose --skills ${names.join(',')} --json` : '',
    count: names.length,
    hashes: JSON.stringify(fileHashes, null, 2),
  };
}
