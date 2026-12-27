import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import astroConfig from '../astro.config.mjs';
import { CANONICAL_HOST, CANONICAL_ORIGIN, LEGACY_HOSTS, legacyRedirect } from '../src/lib/hosts.mjs';
import { canonical } from '../src/lib/release.mjs';
import { createWorker } from '../src/lib/site-worker.mjs';

const SHA = '6bcc05cd320c5ebd5f7c51aa602bc8e1fc4d8122';
const SPELLBOOK = 'https://spellbook.mistystep.io';
const STACK = 'https://stack.mistystep.io';
const index = { revision: SHA, skills: [{ id: 'mistystack:sci-fi-capabilities', name: 'sci-fi-capabilities', description: 'Run a notebook on a Colab GPU.', core: 'x' }] };
const builtIndex = new URL('../dist/content-index.json', import.meta.url);
const documents = existsSync(builtIndex)
  ? readFileSync(builtIndex, 'utf8')
  : JSON.stringify([{ id: 'rules/core.md', kind: 'Core', title: 'Spellbook core', url: '/library/core/', source: { path: 'rules/core.md' } }]);

// The static asset store is the Worker's one external boundary; this double records every fall-through.
function assets({ broken = false } = {}) {
  const seen = [];
  return {
    seen,
    async fetch(request) {
      const url = new URL(request.url);
      seen.push(url.pathname);
      if (url.pathname === '/content-index.json') {
        return broken ? new Response('nope', { status: 500 }) : new Response(documents, { headers: { 'Content-Type': 'application/json' } });
      }
      return new Response(`asset ${url.pathname}`, { headers: { 'Content-Type': 'text/html' } });
    },
  };
}

const env = (store = assets()) => ({ ASSETS: store, ENVIRONMENT: 'production' });
const call = (worker, url, init) => worker.fetch(new Request(url, init), env());

async function assertHealth(response, method = 'GET') {
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^application\/json\b/);
  const text = await response.text();
  if (method === 'HEAD') return assert.equal(text, '');
  const body = JSON.parse(text);
  assert.equal(body.status, 'ok');
  assert.equal(body.service, 'spellbook');
  assert.equal(body.environment, 'production');
  assert.match(body.release, /^[0-9a-f]{40}$/);
  return body;
}

function suite(label, load) {
  test(`${label}: a raw skill can fetch its HTML starter as inert source`, async () => {
    const worker = await load();
    const store = assets();
    const file = '/source/skills/design-extract/canvas/index.html';
    await worker.fetch(new Request(SPELLBOOK + file), env(store));
    assert.deepEqual(store.seen, [file + '.txt']);
  });

  test(`${label}: stack.mistystep.io 301-redirects to spellbook.mistystep.io keeping path and query`, async () => {
    const worker = await load();
    const store = assets();
    const response = await worker.fetch(new Request(`${STACK}/library/skills/sci-fi-capabilities/?q=test`), env(store));
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), `${SPELLBOOK}/library/skills/sci-fi-capabilities/?q=test`);
    assert.deepEqual(store.seen, [], 'a legacy-host request must never be served from assets');
    for (const path of ['/', '/llms.txt', '/openapi.json', '/api/', '/api/nope', '/find/?q=a%20b&x=1#ignored', '/library/a%20b/?x=1&y=2', '/no-such-page']) {
      const redirect = await call(worker, `${STACK}${path}`, { method: 'HEAD' });
      const url = new URL(`${STACK}${path}`);
      assert.equal(redirect.status, 301, path);
      assert.equal(redirect.headers.get('location'), `${SPELLBOOK}${url.pathname}${url.search}`, path);
    }
    const post = await call(worker, `${STACK}/api/find?x=1`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"query":"x"}' });
    assert.equal(post.status, 308, 'non-GET methods use the method-preserving permanent redirect');
    assert.equal(post.headers.get('location'), `${SPELLBOOK}/api/find?x=1`);
  });

  test(`${label}: /healthz and /api/health return 200 JSON on both hostnames`, async () => {
    const worker = await load();
    for (const origin of [STACK, SPELLBOOK]) {
      for (const path of ['/healthz', '/api/health']) {
        const store = assets();
        await assertHealth(await worker.fetch(new Request(`${origin}${path}`), env(store)));
        await assertHealth(await worker.fetch(new Request(`${origin}${path}`, { method: 'HEAD' }), env(store)), 'HEAD');
        assert.deepEqual(store.seen, [], `${origin}${path} must not fall through to assets`);
      }
    }
  });

  test(`${label}: spellbook.mistystep.io/llms.txt is a 200 text/plain quickstart`, async () => {
    const worker = await load();
    const response = await call(worker, `${SPELLBOOK}/llms.txt`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/plain\b/);
    const text = await response.text();
    assert.match(text, /^# Spellbook\n\n> /);
    assert.match(text, /^Base URL: https:\/\/spellbook\.mistystep\.io$/m);
    assert.match(text, /^Auth: none\b/m);
    assert.match(text, /^OpenAPI: https:\/\/spellbook\.mistystep\.io\/openapi\.json$/m);
    assert.match(text, /^## Quickstart$/m);
    assert.match(text, /^curl -s https:\/\/spellbook\.mistystep\.io\/index\.md$/m);
    assert.match(text, /^curl -s https:\/\/spellbook\.mistystep\.io\/catalog\.json$/m);
    assert.match(text, /^curl -s https:\/\/spellbook\.mistystep\.io\/project-skills\.json$/m);
    assert.match(text, /^curl -s https:\/\/spellbook\.mistystep\.io\/release\.json$/m);
    assert.match(text, /^curl -s -X POST https:\/\/spellbook\.mistystep\.io\/api\/find /m);
    for (const path of ['/healthz', '/api/health', '/api/skills', '/api/find', '/api/client-error', '/llms.txt', '/openapi.json', '/api/']) {
      assert.ok(text.includes(` ${SPELLBOOK}${path}: `), `llms.txt lists ${path}`);
    }
    assert.match(text, /^- \[Spellbook core\]\(https:\/\/spellbook\.mistystep\.io\/library\/core\/\): Core; raw Markdown https:\/\/spellbook\.mistystep\.io\/source\/rules\/core\.md$/m);
    assert.ok(!text.includes('stack.mistystep.io/'), 'llms.txt names the legacy host only as a host, never as a base URL');
    const head = await call(worker, `${SPELLBOOK}/llms.txt`, { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(await head.text(), '');
    const post = await call(worker, `${SPELLBOOK}/llms.txt`, { method: 'POST' });
    assert.equal(post.status, 405);
    assert.equal(post.headers.get('allow'), 'GET, HEAD');
  });

  test(`${label}: llms.txt still serves the routes, and logs loudly, when the document catalog is unavailable`, async () => {
    const worker = await load();
    const original = console.error;
    const lines = [];
    console.error = (line) => lines.push(JSON.parse(line));
    try {
      const response = await worker.fetch(new Request(`${SPELLBOOK}/llms.txt`), env(assets({ broken: true })));
      assert.equal(response.status, 200);
      const text = await response.text();
      assert.ok(text.includes(`${SPELLBOOK}/api/find: `));
      assert.ok(text.includes(`Document catalog temporarily unavailable; fetch ${SPELLBOOK}/content-index.json`));
    } finally { console.error = original; }
    assert.equal(lines.length, 1);
    assert.equal(lines[0].event, 'llms_documents_unavailable');
  });

  test(`${label}: /openapi.json is generated from the router and every documented operation dispatches`, async () => {
    const worker = await load();
    const response = await call(worker, `${SPELLBOOK}/openapi.json`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^application\/json\b/);
    const doc = await response.json();
    assert.equal(doc.openapi, '3.1.0');
    assert.deepEqual(doc.servers, [{ url: SPELLBOOK }]);
    assert.deepEqual(doc.security, []);
    assert.deepEqual(Object.keys(doc.paths).sort(), ['/api/', '/api/client-error', '/api/find', '/api/health', '/api/skills', '/healthz', '/llms.txt', '/openapi.json']);
    const bodies = {
      '/api/find': JSON.stringify({ query: 'review a pull request' }),
      '/api/client-error': JSON.stringify({ kind: 'error', message: 'boom' }),
    };
    const ids = new Set();
    const original = console.error;
    console.error = () => {};
    try {
      for (const [path, operations] of Object.entries(doc.paths)) {
        for (const [method, operation] of Object.entries(operations)) {
          assert.ok(operation.summary && operation.responses && !ids.has(operation.operationId), `${method} ${path} is fully described`);
          ids.add(operation.operationId);
          const store = assets();
          const init = { method: method.toUpperCase(), headers: { 'Content-Type': 'application/json', Accept: 'application/json' } };
          if (operation.requestBody) init.body = bodies[path];
          const served = await worker.fetch(new Request(`${SPELLBOOK}${path}`, init), env(store));
          assert.ok(String(served.status) in operation.responses, `${method} ${path} answered ${served.status}, which the spec does not document`);
          assert.notEqual(served.status, 404, `${method} ${path} is documented but not routed`);
          assert.ok(!store.seen.includes(path), `${method} ${path} fell through to assets`);
        }
        const undocumented = await worker.fetch(new Request(`${SPELLBOOK}${path}`, { method: 'PUT' }), env());
        assert.equal(undocumented.status, 405, `PUT ${path}`);
        assert.equal(undocumented.headers.get('allow'), Object.keys(operations).map((m) => m.toUpperCase()).join(', '), `${path} Allow matches the spec`);
      }
    } finally { console.error = original; }
  });

  test(`${label}: the API root sends browsers to the finder UI and agents to the docs`, async () => {
    const worker = await load();
    for (const path of ['/api', '/api/']) {
      const browser = await call(worker, `${SPELLBOOK}${path}`, { headers: { Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' } });
      assert.equal(browser.status, 302, path);
      assert.equal(browser.headers.get('location'), '/find/');
      const agent = await call(worker, `${SPELLBOOK}${path}`, { headers: { Accept: 'application/json' } });
      assert.equal(agent.status, 200);
      const body = await agent.json();
      assert.equal(body.docs.llms, `${SPELLBOOK}/llms.txt`);
      assert.equal(body.docs.openapi, `${SPELLBOOK}/openapi.json`);
      assert.ok(body.routes.some((route) => route.path === '/api/find'));
    }
  });

  test(`${label}: canonical-host pages pass through to assets and unknown API paths stay JSON 404`, async () => {
    const worker = await load();
    const store = assets();
    const page = await worker.fetch(new Request(`${SPELLBOOK}/library/skills/sci-fi-capabilities/?q=test`), env(store));
    assert.equal(page.status, 200);
    assert.equal(await page.text(), 'asset /library/skills/sci-fi-capabilities/');
    assert.deepEqual(store.seen, ['/library/skills/sci-fi-capabilities/']);
    for (const path of ['/privacy', '/terms']) {
      const legal = await worker.fetch(new Request(SPELLBOOK + path), env(store));
      assert.equal(legal.status, 200);
      assert.equal(await legal.text(), `asset ${path}/`);
    }
    const missing = await call(worker, `${SPELLBOOK}/api/nope`);
    assert.equal(missing.status, 404);
    assert.deepEqual(await missing.json(), { degraded: true, reason: 'not_found', results: [] });
  });
}

suite('source Worker', async () => createWorker({ index, version: '0.5.11' }));

test('source Worker: uncaught exceptions log worker_error and forward to Sentry when SENTRY_DSN is set', async () => {
  const sent = [];
  const waited = [];
  const worker = createWorker({
    index,
    version: '0.5.11',
    sendSentry: async (url, init) => { sent.push({ url, init }); return new Response('{}', { status: 200 }); },
  });
  const explodingAssets = { fetch: async () => { throw new Error('asset store boom'); } };
  const original = console.error;
  const logs = [];
  console.error = (line) => logs.push(JSON.parse(line));
  try {
    await assert.rejects(
      () => worker.fetch(
        new Request(`${SPELLBOOK}/library/`),
        { ASSETS: explodingAssets, ENVIRONMENT: 'production', SENTRY_DSN: 'https://pubKey99@o1.ingest.sentry.io/77' },
        { waitUntil: (p) => waited.push(p) },
      ),
      /asset store boom/,
    );
  } finally {
    console.error = original;
  }
  await Promise.all(waited);
  assert.equal(logs.length, 1);
  assert.equal(logs[0].event, 'worker_error');
  assert.equal(logs[0].service, 'spellbook');
  assert.equal(sent.length, 1);
  const payload = JSON.parse(sent[0].init.body.trim().split('\n')[2]);
  assert.equal(payload.tags.service, 'spellbook');
  assert.equal(payload.tags.kind, 'worker_error');
  assert.equal(payload.release, SHA);
  assert.equal(payload.exception.values[0].value, 'asset store boom');
});

const bundle = new URL('../dist/.worker/index.js', import.meta.url);
if (existsSync(bundle)) suite('bundled Worker', async () => (await import(pathToFileURL(bundle.pathname).href)).default);
else test('bundled Worker', { skip: 'run npm run build first' }, () => {});

test('one canonical origin feeds Astro, release identity and the legacy redirect', () => {
  assert.equal(CANONICAL_HOST, 'spellbook.mistystep.io');
  assert.equal(CANONICAL_ORIGIN, SPELLBOOK);
  assert.deepEqual(LEGACY_HOSTS, ['stack.mistystep.io']);
  assert.equal(astroConfig.site, SPELLBOOK);
  assert.equal(canonical, SPELLBOOK);
  assert.equal(legacyRedirect(new Request(`${SPELLBOOK}/x/`)), null);
  assert.equal(legacyRedirect(new Request('https://mistystack-site.example.workers.dev/x/')), null, 'preview hosts are not redirected');
});

test('wrangler serves both hostnames from one Worker', () => {
  const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
  const domains = config.routes.filter((route) => route.custom_domain).map((route) => route.pattern);
  assert.deepEqual(domains.sort(), ['spellbook.mistystep.io', 'stack.mistystep.io']);
  assert.equal(config.assets.run_worker_first, true, 'the legacy-host redirect needs the Worker in front of every asset');
});
