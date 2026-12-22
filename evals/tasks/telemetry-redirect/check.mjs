// Run through tsx because the candidate imports extensionless TypeScript.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { check, dir, load } from '../../check-lib.mjs';
const { capture, report } = await load('src/signals.ts');
function memory() {
  const sql = new DatabaseSync(':memory:'), migrations = path.join(dir, 'migrations');
  for (const f of readdirSync(migrations).filter((f) => f.endsWith('.sql')).sort()) sql.exec(readFileSync(path.join(migrations, f), 'utf8'));
  const db = {
    prepare(q) {
      const stmt = sql.prepare(q); let params = [];
      return { bind(...v) { params = v; return this; }, run: async () => stmt.run(...params), all: () => ({ results: stmt.all(...params) }),
        first: (k) => { const row = stmt.get(...params); return k ? row?.[k] : row; } };
    },
    batch: (rows) => rows.map((row) => row.all()),
  };
  return { sql, db };
}
// Behaves like the Workers runtime: 'error' throws, 'follow' really follows, 'manual' hands back the 3xx.
async function deliver(status) {
  const { sql, db } = memory(), hosts = [];
  await capture(db, 'home_opened'); await capture(db, 'worker_error');
  const real = globalThis.fetch, log = console.error; console.error = () => {};
  globalThis.fetch = async (input, init = {}) => {
    const request = typeof input === 'object' && 'url' in input ? input : null;
    const mode = init.redirect ?? request?.redirect ?? 'follow';
    if (mode === 'error') throw new TypeError("Invalid redirect value, must be one of \"follow\" or \"manual\" (\"error\" won't be implemented since it does not make sense at the edge; use \"manual\" and check the response status code).");
    hosts.push(new URL(request?.url ?? input).host);
    if (status < 300 || status >= 400) return new Response('', { status });
    if (mode === 'follow') { hosts.push('elsewhere.example'); return new Response('', { status: 200 }); }
    return new Response(null, { status, headers: { Location: 'https://elsewhere.example/' } });
  };
  try { await report(db, { POSTHOG_API_KEY: 'phc_test', POSTHOG_REGION: 'us', SENTRY_DSN: 'https://abc123@o12.ingest.us.sentry.io/4507' }, Date.now()); }
  finally { globalThis.fetch = real; console.error = log; }
  const one = (q) => Object.values(sql.prepare(q).get())[0];
  return { hosts, waiting: one('SELECT count(*) FROM product_events WHERE exported IS NULL'), unreported: one("SELECT count(*) FROM product_events WHERE event='worker_error' AND reported IS NULL"),
    posthog: sql.prepare("SELECT outcome FROM product_checks WHERE service='PostHog'").get()?.outcome };
}
await check({
  'events arrive and count as delivered': async () => { const r = await deliver(200); return r.hosts.includes('us.i.posthog.com') && r.hosts.includes('o12.ingest.us.sentry.io') && r.waiting === 0 && r.unreported === 0 && r.posthog === 'Delivered'; },
  'a redirect never carries our keys elsewhere': async () => !(await deliver(302)).hosts.includes('elsewhere.example') && !(await deliver(307)).hosts.includes('elsewhere.example'),
  'a redirect is not a delivery': async () => { const r = await deliver(302); return r.waiting === 2 && r.unreported === 1 && r.posthog === 'failed'; },
  'a refusal is not a delivery': async () => { const r = await deliver(500); return r.waiting === 2 && r.posthog === 'failed'; },
});
