// Shared health contract for GET/HEAD /healthz and /api/health (Observability by Default).
// Every reported value is either a fixed allowlisted label or a strictly validated identifier,
// so no raw environment string can leak through the public health body.

export const HEALTH_PATHS = Object.freeze(['/healthz', '/api/health']);

const ENVIRONMENTS = new Set(['production', 'preview', 'staging', 'development', 'test', 'local']);
const ENVIRONMENT_ALIASES = new Map([['prod', 'production'], ['dev', 'development']]);
const SHA = /^[0-9a-fA-F]{7,40}$/;
const SEMVER = /^v?[0-9]+\.[0-9]+\.[0-9]+([+-][0-9A-Za-z.-]+)?$/;
const FALLBACK_ENVIRONMENT = 'production';
const FALLBACK_RELEASE = 'unknown';
const HEADERS = Object.freeze({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });

// Returns an allowlisted environment label; anything else (unset, arbitrary, token-like) is the fallback.
export function healthEnvironment(env = {}) {
  const raw = env?.APP_ENV ?? env?.ENVIRONMENT;
  if (typeof raw !== 'string') return FALLBACK_ENVIRONMENT;
  const label = raw.trim().toLowerCase();
  const mapped = ENVIRONMENT_ALIASES.get(label) ?? label;
  return ENVIRONMENTS.has(mapped) ? mapped : FALLBACK_ENVIRONMENT;
}

// Returns a lowercased Git SHA or a clean semver string, or null for anything else.
export function releaseIdentifier(value) {
  if (typeof value !== 'string') return null;
  if (SHA.test(value)) return value.toLowerCase();
  if (SEMVER.test(value)) return value;
  return null;
}

export function healthBody(env, { service, revision, version, skills } = {}) {
  const commit = releaseIdentifier(revision);
  const body = {
    status: 'ok',
    ok: true,
    service,
    environment: healthEnvironment(env),
    release: commit ?? releaseIdentifier(version) ?? FALLBACK_RELEASE,
    revision: commit,
  };
  if (Number.isInteger(skills) && skills >= 0) body.skills = skills;
  return body;
}

export function handleHealth(request, env, identity) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(JSON.stringify({ status: 'error', reason: 'method_not_allowed' }), {
      status: 405,
      headers: { ...HEADERS, Allow: 'GET, HEAD' },
    });
  }
  const body = request.method === 'HEAD' ? null : JSON.stringify(healthBody(env, identity));
  return new Response(body, { status: 200, headers: HEADERS });
}
