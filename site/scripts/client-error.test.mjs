import assert from 'node:assert/strict';
import test from 'node:test';
import { handleClientError, parseSentryDsn, reportSentryError } from '../src/lib/client-error.mjs';

const context = (lines, extra = {}) => ({ service: 'spellbook', release: 'abc1234', log: (line) => lines.push(JSON.parse(line)), ...extra });
const post = (body, headers = {}) => new Request('https://stack.example/api/client-error', {
  method: 'POST',
  headers: { 'user-agent': 'test-agent', ...headers },
  body: typeof body === 'string' ? body : JSON.stringify(body),
});

test('beacon logs one structured line with release identity and strips query strings and fragments', async () => {
  const lines = [];
  const response = await handleClientError(post({
    kind: 'securitypolicyviolation',
    path: '/find/?q=private+words#frag',
    directive: 'connect-src',
    blocked: 'https://third.example/collect?token=secret',
    source: 'https://stack.example/_astro/site.js?v=1',
    line: 12,
    column: 3,
    disposition: 'enforce',
    extra: 'dropped',
  }), {}, context(lines));
  assert.equal(response.status, 204);
  assert.deepEqual(lines, [{
    event: 'client_error',
    service: 'spellbook',
    release: 'abc1234',
    kind: 'securitypolicyviolation',
    path: '/find/',
    message: null,
    source: 'https://stack.example/_astro/site.js',
    line: 12,
    column: 3,
    directive: 'connect-src',
    blocked: 'https://third.example/collect',
    disposition: 'enforce',
    userAgent: 'test-agent',
  }]);

  await handleClientError(post({ kind: 'error', path: '/', message: 'x'.repeat(5000).slice(0, 900), line: -1, column: 'NaN' }), {}, context(lines));
  assert.equal(lines[1].message.length, 300);
  assert.equal(lines[1].line, null);
  assert.equal(lines[1].column, null);
});

test('beacon rejects wrong methods, cross-origin posts, malformed, unknown and oversize reports without logging', async () => {
  const lines = [];
  const get = await handleClientError(new Request('https://stack.example/api/client-error'), {}, context(lines));
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('allow'), 'POST');
  assert.equal((await handleClientError(post({ kind: 'error' }, { origin: 'https://evil.example' }), {}, context(lines))).status, 403);
  assert.equal((await handleClientError(post('not json'), {}, context(lines))).status, 400);
  assert.equal((await handleClientError(post({ kind: 'pageview' }), {}, context(lines))).status, 400);
  assert.equal((await handleClientError(post({ kind: 'error', message: 'x'.repeat(5000) }), {}, context(lines))).status, 400);
  assert.equal((await handleClientError(post({ kind: 'error' }, { origin: 'https://stack.example' }), {}, context(lines))).status, 204);
  assert.equal(lines.length, 1);
});

test('beacon honors the rate limiter and stays open when the limiter is absent or failing', async () => {
  const lines = [];
  const keys = [];
  const limited = await handleClientError(post({ kind: 'error' }, { 'CF-Connecting-IP': '203.0.113.9' }), {
    CLIENT_ERROR_LIMITER: { limit: async ({ key }) => { keys.push(key); return { success: false }; } },
  }, context(lines));
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('retry-after'), '60');
  assert.deepEqual(keys, ['mistystack:client-error:203.0.113.9']);
  assert.equal(lines.length, 0);

  const failing = { CLIENT_ERROR_LIMITER: { limit: async () => { throw new Error('limiter down'); } } };
  assert.equal((await handleClientError(post({ kind: 'unhandledrejection', message: 'boom' }), failing, context(lines))).status, 204);
  const admitted = { CLIENT_ERROR_LIMITER: { limit: async () => ({ success: true }) } };
  assert.equal((await handleClientError(post({ kind: 'unhandledrejection', message: 'boom' }), admitted, context(lines))).status, 204);
  assert.equal(lines.length, 2);
});

test('optional SENTRY_DSN forwards sanitized envelopes via waitUntil and no-ops when unset or invalid', async () => {
  for (const invalid of [undefined, '', '   ', 'http://pub@o1.ingest.sentry.io/42', 'https://o1.ingest.sentry.io/42', 'https://pub@o1.ingest.sentry.io/', 'https://pub@o1.ingest.sentry.io/42?x=1', 'not-a-url']) {
    assert.equal(parseSentryDsn(invalid), null, String(invalid));
    assert.equal(reportSentryError({ SENTRY_DSN: invalid }, { kind: 'error', message: 'x' }), null);
  }

  const parsed = parseSentryDsn('https://pubKey123@o450.ingest.us.sentry.io/987654');
  assert.deepEqual(parsed, {
    endpoint: 'https://o450.ingest.us.sentry.io/api/987654/envelope/',
    auth: 'Sentry sentry_version=7, sentry_client=spellbook-worker/1.0, sentry_key=pubKey123',
    projectId: '987654',
  });
  const prefixed = parseSentryDsn('https://pubKey123@sentry.example.com/sub/path/42');
  assert.equal(prefixed.endpoint, 'https://sentry.example.com/sub/path/api/42/envelope/');

  const sent = [];
  const waited = [];
  const ctx = { waitUntil: (promise) => waited.push(promise) };
  const lines = [];
  const dsn = 'https://pubKey123@o450.ingest.us.sentry.io/987654';
  const response = await handleClientError(post({
    kind: 'securitypolicyviolation',
    path: '/library/?token=secret#frag',
    directive: 'script-src',
    blocked: 'https://cdn.example/evil.js?key=123',
  }), { SENTRY_DSN: dsn, ENVIRONMENT: 'not-an-allowlisted-env-secret' }, context(lines, {
    ctx,
    send: async (url, init) => { sent.push({ url, init }); return new Response('{}', { status: 200 }); },
  }));
  assert.equal(response.status, 204);
  assert.equal(waited.length, 1);
  await Promise.all(waited);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, 'https://o450.ingest.us.sentry.io/api/987654/envelope/');
  assert.equal(sent[0].init.headers['Content-Type'], 'application/x-sentry-envelope');
  assert.equal(sent[0].init.headers['X-Sentry-Auth'], parsed.auth);
  const [envHead, itemHead, payloadText] = sent[0].init.body.trim().split('\n');
  assert.equal(JSON.parse(itemHead).type, 'event');
  const payload = JSON.parse(payloadText);
  assert.equal(JSON.parse(envHead).event_id, payload.event_id);
  assert.equal(payload.environment, 'production');
  assert.equal(payload.release, 'abc1234');
  assert.equal(payload.request.url, '/library/');
  assert.equal(payload.extra.blocked, 'https://cdn.example/evil.js');
  assert.ok(!sent[0].init.body.includes('secret') && !sent[0].init.body.includes('key=123') && !sent[0].init.body.includes(dsn));

  // Upstream Sentry network errors never break the 204 beacon response.
  const failingWait = [];
  const failRes = await handleClientError(post({ kind: 'error', message: 'boom' }), { SENTRY_DSN: dsn }, context(lines, {
    ctx: { waitUntil: (p) => failingWait.push(p) },
    send: async () => { throw new Error('sentry unreachable'); },
  }));
  assert.equal(failRes.status, 204);
  await Promise.all(failingWait);
});
