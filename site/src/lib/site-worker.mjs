// The site Worker: one route table drives dispatch, /llms.txt and /openapi.json, so the
// discovery docs are generated from the router and cannot drift from what it serves.
import { handleClientError, reportSentryError } from './client-error.mjs';
import { discoveryResponse, llmsText, openapiDocument } from './discovery.mjs';
import { handleFind } from './find-api.mjs';
import { HEALTH_PATHS, handleHealth } from './health.mjs';
import { legacyRedirect } from './hosts.mjs';
import { MAX_QUERY_LENGTH } from './skill-search.mjs';
import { handleSkills } from './skills-api.mjs';

const SERVICE = 'spellbook';
const NAME = 'Spellbook';
const SUMMARY = 'Portable agent craft and philosophy for coding agents: the Spellbook core rules, skills in Agent Skills format, a method handbook, and a semantic skill finder.';
const JSON_TYPE = 'application/json';
const ERROR = { type: 'object', properties: { status: { const: 'error' }, reason: { type: 'string' } } };
const LIMITED = { description: 'Rate limited per client', headers: { 'Retry-After': { schema: { type: 'integer' } } } };

const healthSchema = {
  type: 'object',
  required: ['status', 'ok', 'service', 'environment', 'release', 'revision'],
  properties: {
    status: { const: 'ok' },
    ok: { const: true },
    service: { type: 'string' },
    environment: { enum: ['production', 'preview', 'staging', 'development', 'test', 'local'] },
    release: { type: 'string', description: 'Deployed Git SHA, else package semver, else "unknown"' },
    revision: { type: ['string', 'null'], description: 'Deployed Git SHA' },
    skills: { type: 'integer', minimum: 0, description: 'Skills in the bundled finder index' },
  },
};

const findResultSchema = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    description: { type: 'string' },
    closeness: { type: 'number', minimum: 0, maximum: 1 },
    confidence: { type: 'number' },
    url: { type: 'string', format: 'uri' },
    invoke: { type: 'object' },
    source: { type: 'object' },
  },
};

const findSchema = {
  type: 'object',
  required: ['results', 'degraded', 'reason', 'scored', 'total'],
  properties: {
    query: { type: ['string', 'null'] },
    results: { type: 'array', items: findResultSchema },
    model: { type: ['string', 'null'] },
    requestedModel: { type: 'string' },
    questionVersion: { type: 'string' },
    cost: { type: ['number', 'null'] },
    degraded: { type: 'boolean' },
    reason: { type: ['string', 'null'] },
    scored: { type: 'integer' },
    total: { type: 'integer' },
  },
};

const health = (path, context) => ({
  path,
  methods: ['GET', 'HEAD'],
  tag: 'operations',
  summary: 'Liveness and deployed release identity (answers on spellbook.mistystep.io and the legacy stack.mistystep.io).',
  responses: { 200: { description: 'Healthy', contentType: JSON_TYPE, schema: healthSchema }, 405: { description: 'Method not allowed', contentType: JSON_TYPE, schema: ERROR } },
  handle: (request, env) => handleHealth(request, env, context.identity),
});

export function siteRoutes(context) {
  return [
    {
      path: '/llms.txt',
      methods: ['GET', 'HEAD'],
      tag: 'discovery',
      summary: 'This plain-text quickstart for agents and humans.',
      responses: { 200: { description: 'Discovery quickstart', contentType: 'text/plain' } },
      handle: async (request, env) => discoveryResponse(request, request.method === 'GET' ? await context.llms(request, env) : null, 'text'),
    },
    {
      path: '/openapi.json',
      methods: ['GET', 'HEAD'],
      tag: 'discovery',
      summary: 'OpenAPI 3.1 description generated from the Worker route table.',
      responses: { 200: { description: 'OpenAPI document', contentType: JSON_TYPE } },
      handle: (request) => discoveryResponse(request, JSON.stringify(context.openapi(request), null, 2), 'json'),
    },
    {
      path: '/api/',
      aliases: ['/api'],
      methods: ['GET', 'HEAD'],
      tag: 'discovery',
      summary: 'API root: JSON pointers to these docs; browsers asking for HTML are redirected to the skill finder UI at /find/.',
      responses: { 200: { description: 'API index', contentType: JSON_TYPE }, 302: { description: 'Browser HTML visit redirected to /find/' } },
      handle: (request) => context.apiRoot(request),
    },
    ...HEALTH_PATHS.map((path) => health(path, context)),
    {
      path: '/api/skills',
      methods: ['GET', 'HEAD'],
      tag: 'discovery',
      summary: 'List, search, or resolve core Spellbook skills and registered project-owned skills together (?scope=, ?status=, ?q=, ?skills=).',
      responses: {
        200: { description: 'Unified core and project skills', contentType: JSON_TYPE },
        400: { description: 'Invalid filter or unknown skill name', contentType: JSON_TYPE, schema: ERROR },
        405: { description: 'Method not allowed', contentType: JSON_TYPE, schema: ERROR },
      },
      handle: (request) => handleSkills(request, { catalog: context.catalog, projectSkills: context.projectSkills }),
    },
    {
      path: '/api/find',
      methods: ['POST'],
      tag: 'search',
      summary: `Rank Spellbook skills for a task: POST {"query": "..."} (1-${MAX_QUERY_LENGTH} characters).`,
      description: 'Same-origin browsers and non-browser clients only (a foreign Origin header is rejected with 403). Rate limited per client.',
      request: {
        contentType: JSON_TYPE,
        schema: { type: 'object', required: ['query'], properties: { query: { type: 'string', minLength: 1, maxLength: MAX_QUERY_LENGTH } } },
        example: { query: 'review a pull request for security issues' },
      },
      responses: {
        200: { description: 'Ranked skills', contentType: JSON_TYPE, schema: findSchema },
        400: { description: 'Invalid request', contentType: JSON_TYPE, schema: findSchema },
        403: { description: 'Cross-origin request', contentType: JSON_TYPE, schema: findSchema },
        405: { description: 'Method not allowed', contentType: JSON_TYPE, schema: findSchema },
        413: { description: 'Request too large', contentType: JSON_TYPE, schema: findSchema },
        429: LIMITED,
        503: { description: 'Ranking unavailable or degraded', contentType: JSON_TYPE, schema: findSchema },
      },
      handle: (request, env) => handleFind(request, env, context.index.skills),
    },
    {
      path: '/api/client-error',
      methods: ['POST'],
      tag: 'operations',
      summary: 'Same-origin browser error and CSP-violation beacon used by the site itself.',
      request: {
        contentType: JSON_TYPE,
        schema: {
          type: 'object',
          required: ['kind'],
          properties: {
            kind: { enum: ['error', 'unhandledrejection', 'securitypolicyviolation'] },
            path: { type: 'string' }, message: { type: 'string' }, source: { type: 'string' },
            line: { type: 'integer' }, column: { type: 'integer' }, directive: { type: 'string' },
            blocked: { type: 'string' }, disposition: { type: 'string' },
          },
        },
      },
      responses: { 204: { description: 'Accepted' }, 400: { description: 'Invalid report' }, 403: { description: 'Cross-origin request' }, 405: { description: 'Method not allowed' }, 429: LIMITED },
      handle: (request, env, ctx) => handleClientError(request, env, { service: SERVICE, release: context.index.revision, ctx, send: context.sendSentry }),
    },
  ];
}

const QUICKSTART = [
  'curl -s {origin}/healthz',
  'curl -s {origin}/index.md',
  'curl -s {origin}/catalog.json',
  'curl -s {origin}/project-skills.json',
  'curl -s "{origin}/api/skills?skills=misty,verify,scry"',
  'curl -s {origin}/release.json',
  `curl -s -X POST {origin}/api/find -H 'Content-Type: application/json' -d '{"query":"review a pull request for security issues"}'`,
  'curl -s {origin}/content-index.json',
  'curl -s {origin}/source/scripts/compose.mjs',
  'curl -s {origin}/source/scripts/project-skills.mjs',
  'curl -s {origin}/source/IDENTITY.md',
  'curl -s {origin}/source/CONSTITUTION.md',
  'curl -s {origin}/source/skills/reflect/references/taste.md',
  'curl -s {origin}/source/skills/misty/SKILL.md',
];

const NOTES = [
  'Home twin: {origin}/index.md serves the Markdown twin of the home page; every document has its raw Markdown at /source/<repository path> and is listed in /content-index.json.',
  'Catalog & release: {origin}/catalog.json lists core skills with category, evaluation bucket and SHA-256 digests; {origin}/project-skills.json indexes project-owned skills in their canonical repositories with zero duplicated SKILL.md bodies; {origin}/api/skills lists, searches, and resolves core and project skills together; {origin}/release.json reports the deployed Git commit and package version. Fetch only the desired files at {origin}/source/<path>. References live at /source/skills/<name>/references/<file>.md. To run the zero-dependency CLI locally against sibling checkouts without cloning, download {origin}/catalog.json, {origin}/project-skills.json, {origin}/source/scripts/compose.mjs, and {origin}/source/scripts/project-skills.mjs (into scripts/), then run `node scripts/compose.mjs list --workspace <dir> --json` or `node scripts/compose.mjs registry --resolve scry --workspace <dir> --json`.',
  'Errors: JSON bodies carry a machine-readable "reason"; 429 responses carry Retry-After. Optional SENTRY_DSN Worker secret forwards server and same-origin client/CSP errors without loosening CSP.',
  'Legacy host: stack.mistystep.io permanently redirects to this host (301 for GET and HEAD, 308 otherwise; path and query kept); only /healthz and /api/health answer there directly.',
  'Source: https://github.com/misty-step/spellbook',
];

async function documents(request, env) {
  try {
    const response = await env.ASSETS.fetch(new Request(new URL('/content-index.json', request.url)));
    if (!response.ok) throw new Error(`content-index.json status ${response.status}`);
    const index = await response.json();
    if (!Array.isArray(index)) throw new Error('content-index.json is not an array');
    return index;
  } catch (error) {
    // Serve the route docs anyway, and say loudly that the document list is missing.
    console.error(JSON.stringify({ event: 'llms_documents_unavailable', service: SERVICE, message: String(error?.message ?? error).slice(0, 300) }));
    return null;
  }
}

const wantsHTML = (request) => /\btext\/html\b/i.test(request.headers.get('accept') ?? '');

export function createWorker({ index, version, catalog = { skills: [] }, projectSkills = { skills: [] }, sendSentry = fetch }) {
  const context = { index, catalog, projectSkills, sendSentry, identity: { service: SERVICE, revision: index.revision, version, skills: index.skills.length } };
  const routes = siteRoutes(context);
  const byPath = new Map(routes.flatMap((route) => [route.path, ...(route.aliases ?? [])].map((path) => [path, route])));
  const described = routes.map(({ path, methods, summary }) => ({ path, methods, summary }));
  context.openapi = (request) => openapiDocument(routes, { origin: new URL(request.url).origin, title: NAME, version, description: SUMMARY });
  context.llms = async (request, env) => {
    const origin = new URL(request.url).origin;
    return llmsText(routes, { origin, name: NAME, summary: SUMMARY, notes: NOTES.map((note) => note.replaceAll('{origin}', origin)), quickstart: QUICKSTART, documents: await documents(request, env) });
  };
  context.apiRoot = (request) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') return discoveryResponse(request, null, 'json');
    if (wantsHTML(request)) return new Response(null, { status: 302, headers: { Location: '/find/', 'Cache-Control': 'no-store', Vary: 'Accept' } });
    const origin = new URL(request.url).origin;
    const body = JSON.stringify({ service: NAME, docs: { llms: `${origin}/llms.txt`, openapi: `${origin}/openapi.json` }, ui: `${origin}/find/`, routes: described }, null, 2);
    const response = discoveryResponse(request, body, 'json');
    response.headers.set('Vary', 'Accept');
    return response;
  };

  function route(request, env, ctx) {
    const { pathname } = new URL(request.url);
    // Health answers on every host so existing probes on the legacy host never break.
    if (HEALTH_PATHS.includes(pathname)) return byPath.get(pathname).handle(request, env, ctx);
    const redirect = legacyRedirect(request);
    if (redirect) return redirect;
    const match = byPath.get(pathname);
    if (match) return match.handle(request, env, ctx);
    if (pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ degraded: true, reason: 'not_found', results: [] }), {
        status: 404,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      });
    }
    // Serve the published short URLs directly despite force-trailing-slash on assets.
    if (pathname === '/privacy' || pathname === '/terms') {
      const url = new URL(request.url);
      url.pathname += '/';
      return env.ASSETS.fetch(new Request(url, request));
    }
    // Relative links in raw Markdown use the repository name. Serve the HTML template as text.
    if (pathname === '/source/skills/design-extract/canvas/index.html') {
      return env.ASSETS.fetch(new Request(new URL(pathname + '.txt', request.url), request));
    }
    return env.ASSETS.fetch(request);
  }

  return {
    routes,
    async fetch(request, env, ctx) {
      try {
        return await route(request, env, ctx);
      } catch (error) {
        const path = new URL(request.url).pathname;
        // One structured line with release identity, optional Sentry forward, then fail loudly.
        console.error(JSON.stringify({
          event: 'worker_error',
          service: SERVICE,
          release: index.revision,
          path,
          message: String(error?.message ?? error).slice(0, 300),
        }));
        reportSentryError(env, { service: SERVICE, release: index.revision, kind: 'worker_error', path, method: request.method, error }, ctx, sendSentry);
        throw error;
      }
    },
  };
}
