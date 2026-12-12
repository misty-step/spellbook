// The working set: an ordered list of catalog skill names the reader is assembling.
// Pure functions shared by the build (initial markup) and the browser (state).

export const STORAGE_KEY = 'spellbook.working-set';

// The trigger's when-clause: the description up to its first colon or sentence end.
export function triggerOf(description) {
  const text = String(description ?? '').trim();
  const cut = text.search(/:\s|\.\s|\.$/);
  return cut > 0 ? text.slice(0, cut) : text;
}

// Keep known names once each, in the order given. Anything else in storage is dropped.
export function normalize(value, known) {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  return value.filter((name) => typeof name === 'string' && known.has(name) && !seen.has(name) && seen.add(name));
}

export function parseStored(raw, known) {
  try { return normalize(JSON.parse(raw), known); } catch { return []; }
}

// Adding appends, so selection order is prompt order; adding again removes.
export function toggle(names, name) {
  return names.includes(name) ? names.filter((item) => item !== name) : [...names, name];
}

// The skill a library URL belongs to: its own page or one of its references.
export function skillForUrl(url, skills) {
  let pathname;
  try { pathname = new URL(url, 'https://spellbook.invalid').pathname; } catch { return null; }
  for (const skill of skills) {
    if (pathname === skill.url || (skill.url.startsWith('/library/skills/') && pathname.startsWith(skill.url))) return skill.name;
    if (skill.name === 'misty' && pathname.startsWith('/library/skills/misty/')) return skill.name;
  }
  return null;
}
