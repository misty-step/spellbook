// One home for the site's public hostnames. spellbook.mistystep.io is canonical; the legacy
// stack.mistystep.io keeps answering health probes and permanently redirects everything else,
// preserving path and query string, so old links, bookmarks and installs never break.

export const CANONICAL_HOST = 'spellbook.mistystep.io';
export const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;
export const LEGACY_HOSTS = Object.freeze(['stack.mistystep.io']);

// Returns the permanent redirect for a request on a legacy host, or null when the host is current.
// GET and HEAD get 301 Moved Permanently. Other methods get 308, the method-preserving permanent
// redirect, because clients turn a 301 POST into a GET and drop the body.
export function legacyRedirect(request) {
  const url = new URL(request.url);
  if (!LEGACY_HOSTS.includes(url.hostname.toLowerCase())) return null;
  const status = request.method === 'GET' || request.method === 'HEAD' ? 301 : 308;
  return new Response(null, {
    status,
    headers: { Location: `${CANONICAL_ORIGIN}${url.pathname}${url.search}`, 'Cache-Control': 'public, max-age=86400' },
  });
}
