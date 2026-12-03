import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { HEALTH_PATHS, handleHealth, healthBody, healthEnvironment, releaseIdentifier } from '../src/lib/health.mjs';

const SHA = '3a171bcead3225a5a9b8500cda6657eb9dbde94f';
const identity = { service: 'mistystack-site', revision: SHA, version: '0.5.11', skills: 15 };
const request = (path, method = 'GET') => new Request(`https://stack.example${path}`, { method });
const FIXTURE_PASSWORD = 'ghp_SuperSecretToken123';
const CREDENTIAL_URL = new URL('https://github.com/misty-step/spellbook.git');
CREDENTIAL_URL.username = 'deploy-bot';
CREDENTIAL_URL.password = FIXTURE_PASSWORD;
const TOKEN_ENV = 'sk9f3TokenLikeValue0042Zq';

async function assertContract(response, method) {
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^application\/json\b/);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const text = await response.text();
  if (method === 'HEAD') {
    assert.equal(text, '');
    return null;
  }
  return JSON.parse(text);
}

test('/healthz and /api/health share one contract for GET and HEAD', async () => {
  assert.deepEqual(HEALTH_PATHS, ['/healthz', '/api/health']);
  for (const path of HEALTH_PATHS) {
    const body = await assertContract(handleHealth(request(path), { ENVIRONMENT: 'production' }, identity), 'GET');
    assert.deepEqual(body, {
      status: 'ok',
      ok: true,
      service: 'mistystack-site',
      environment: 'production',
      release: SHA,
      revision: SHA,
      skills: 15,
    });
    await assertContract(handleHealth(request(path, 'HEAD'), { ENVIRONMENT: 'production' }, identity), 'HEAD');
  }
});

test('health rejects other methods with 405 and an Allow header', async () => {
  const response = handleHealth(request('/healthz', 'POST'), {}, identity);
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'GET, HEAD');
  assert.equal(response.headers.get('cache-control'), 'no-store');
});

test('environment is an allowlisted label with aliases and a safe fallback', () => {
  for (const label of ['production', 'preview', 'staging', 'development', 'test', 'local']) {
    assert.equal(healthEnvironment({ ENVIRONMENT: label }), label);
    assert.equal(healthEnvironment({ APP_ENV: label.toUpperCase() }), label);
  }
  assert.equal(healthEnvironment({ APP_ENV: 'prod' }), 'production');
  assert.equal(healthEnvironment({ ENVIRONMENT: ' dev ' }), 'development');
  assert.equal(healthEnvironment({ APP_ENV: 'staging', ENVIRONMENT: 'production' }), 'staging');
  for (const env of [undefined, {}, { ENVIRONMENT: '' }, { ENVIRONMENT: 42 }, { APP_ENV: TOKEN_ENV }, { ENVIRONMENT: 'production; rm -rf /' }, { ENVIRONMENT: 'qa' }]) {
    assert.equal(healthEnvironment(env), 'production');
  }
});

test('release accepts only a Git SHA (lowercased) or clean semver', () => {
  assert.equal(releaseIdentifier(SHA.toUpperCase()), SHA);
  assert.equal(releaseIdentifier('ABC1234'), 'abc1234');
  assert.equal(releaseIdentifier('0.5.11'), '0.5.11');
  assert.equal(releaseIdentifier('v1.2.3-rc.1'), 'v1.2.3-rc.1');
  assert.equal(releaseIdentifier('1.2.3+build.7'), '1.2.3+build.7');
  for (const bad of [undefined, null, 7, '', 'abc12', 'g'.repeat(40), 'a'.repeat(41), CREDENTIAL_URL.href, `${SHA}\n`, '1.2', '1.2.3 ; x', 'v1.2.3/../../etc', TOKEN_ENV]) {
    assert.equal(releaseIdentifier(bad), null, String(bad));
  }
});

test('malformed revision and token-like environment are never reflected', async () => {
  for (const path of HEALTH_PATHS) {
    for (const env of [{ APP_ENV: TOKEN_ENV }, { ENVIRONMENT: TOKEN_ENV }, { APP_ENV: CREDENTIAL_URL.href }]) {
      const response = handleHealth(request(path), env, { ...identity, revision: CREDENTIAL_URL.href });
      const text = await response.clone().text();
      const body = await assertContract(response, 'GET');
      for (const secret of [CREDENTIAL_URL.href, TOKEN_ENV, FIXTURE_PASSWORD, 'deploy-bot', 'github.com']) {
        assert.ok(!text.includes(secret), `${path} reflected ${secret}`);
      }
      assert.equal(body.status, 'ok');
      assert.equal(body.environment, 'production');
      assert.equal(body.release, '0.5.11', 'falls back to the package version');
      assert.equal(body.revision, null);
      await assertContract(handleHealth(request(path, 'HEAD'), env, { ...identity, revision: CREDENTIAL_URL.href }), 'HEAD');
    }
  }
  const unidentified = healthBody({}, { service: 'mistystack-site', revision: CREDENTIAL_URL.href, version: CREDENTIAL_URL.href });
  assert.equal(unidentified.release, 'unknown');
  assert.ok(!JSON.stringify(unidentified).includes('ghp_'));
});

test('wrangler config keeps observability on and runs the Worker first for both health routes', () => {
  const config = JSON.parse(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
  assert.equal(config.observability?.enabled, true);
  // Every path reaches the Worker first: health on both hosts and the legacy-host redirect depend on it.
  assert.equal(config.assets.run_worker_first, true);
  assert.equal(healthEnvironment(config.vars), 'production');
});

const bundle = new URL('../dist/.worker/index.js', import.meta.url);
test('bundled Worker serves the contract on both routes', { skip: !existsSync(bundle) && 'run npm run build first' }, async () => {
  const { default: worker } = await import(pathToFileURL(bundle.pathname).href);
  const assets = { fetch: () => { throw new Error('health must not fall through to assets'); } };
  for (const path of HEALTH_PATHS) {
    const env = { ASSETS: assets, ENVIRONMENT: TOKEN_ENV };
    const response = await worker.fetch(request(path), env);
    const text = await response.clone().text();
    const body = await assertContract(response, 'GET');
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'mistystack-site');
    assert.equal(body.environment, 'production');
    assert.match(body.release, /^[0-9a-f]{40}$/);
    assert.equal(body.revision, body.release);
    assert.ok(Number.isInteger(body.skills) && body.skills > 0);
    assert.ok(!text.includes(TOKEN_ENV));
    await assertContract(await worker.fetch(request(path, 'HEAD'), env), 'HEAD');
  }
});
