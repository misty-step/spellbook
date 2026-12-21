// Guard Pagefind results against spurious short-prefix fallbacks (e.g. "nosuchskillxyz" matching "No").
// Keeps exact matches, substring matches, and standard English word-stem matches (length >= 4).

function tokenize(query) {
  return String(query ?? '')
    .toLowerCase()
    .split(/[^a-z0-9@/_-]+/i)
    .map((token) => token.trim())
    .filter(Boolean);
}

function stemOf(token) {
  if (token.length < 5) return null;
  const stem = token.replace(/(?:ies|ing|ed|es|s)$/, '');
  return stem.length >= 4 && stem !== token ? stem : null;
}

export function matchesSearchQuery(document, query) {
  const tokens = tokenize(query);
  if (tokens.length === 0) return true;
  const haystack = [
    document?.meta?.title ?? '',
    document?.url ?? '',
    document?.raw_content ?? '',
    document?.content ?? '',
  ].join(' ').toLowerCase();

  return tokens.every((token) => {
    if (haystack.includes(token)) return true;
    const stem = stemOf(token);
    return stem ? haystack.includes(stem) : false;
  });
}
