// Same-origin browser error beacon and optional zero-dependency Sentry forwarding.
// No client SDK and no third-party browser origin, so the strict connect-src 'self'
// policy holds. Reports land in production logs (Workers observability) as one
// structured line carrying the release identity, and when SENTRY_DSN is set as a
// Worker secret, are forwarded server-side to Sentry's Envelope API. They never
// carry query strings, fragments, credentials or unbounded text.
import { healthEnvironment, releaseIdentifier } from './health.mjs';

const MAX_BYTES = 4096;
const KINDS = new Set(['error', 'unhandledrejection', 'securitypolicyviolation']);
const KEY_RE = /^[A-Za-z0-9_.-]+$/;
const PROJECT_RE = /^[0-9A-Za-z_-]+$/;
const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };

const reply = (status, extra = {}) => new Response(null, { status, headers: { ...headers, ...extra } });
const text = (value, max) => (typeof value === 'string' && value ? value.slice(0, max) : null);
const count = (value) => (Number.isInteger(value) && value >= 0 ? value : null);
/** Query strings and fragments can hold private text; keep the location only. */
const place = (value) => text(typeof value === 'string' ? value.split(/[?#]/, 1)[0] : null, 300);

/** Parse an optional HTTPS Sentry DSN into its Envelope endpoint and X-Sentry-Auth header. */
export function parseSentryDsn(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  let url;
  try { url = new URL(raw.trim()); } catch { return null; }
  if (url.protocol !== 'https:' || !url.host || !KEY_RE.test(url.username) || url.search || url.hash) return null;
  const segments = url.pathname.split('/').filter(Boolean);
  if (segments.length === 0) return null;
  const projectId = segments.at(-1);
  if (!PROJECT_RE.test(projectId)) return null;
  const prefix = segments.slice(0, -1).map(encodeURIComponent).join('/');
  return {
    endpoint: `https://${url.host}${prefix ? `/${prefix}` : ''}/api/${encodeURIComponent(projectId)}/envelope/`,
    auth: `Sentry sentry_version=7, sentry_client=spellbook-worker/1.0, sentry_key=${url.username}`,
    projectId,
  };
}

/** Best-effort server-side Sentry envelope dispatch when env.SENTRY_DSN is configured. */
export function reportSentryError(env, detail = {}, ctx = undefined, send = fetch) {
  const target = parseSentryDsn(env?.SENTRY_DSN);
  if (!target) return null;
  const eventId = crypto.randomUUID().replaceAll('-', '');
  const sentAt = new Date().toISOString();
  const service = text(detail.service, 80) ?? 'spellbook';
  const kind = text(detail.kind, 80) ?? 'error';
  const cleanPath = place(detail.path);
  const envelopeHeader = JSON.stringify({ event_id: eventId, sent_at: sentAt });
  const itemHeader = JSON.stringify({ type: 'event', content_type: 'application/json' });
  const eventBody = JSON.stringify({
    event_id: eventId,
    timestamp: sentAt,
    platform: 'javascript',
    level: 'error',
    logger: service,
    environment: healthEnvironment(env),
    release: releaseIdentifier(detail.release) ?? 'unknown',
    tags: {
      service,
      kind,
      ...(detail.directive ? { directive: text(detail.directive, 80) } : {}),
    },
    ...(cleanPath ? { request: { url: cleanPath, ...(detail.method ? { method: text(detail.method, 16) } : {}) } } : {}),
    ...(detail.error
      ? {
          exception: {
            values: [{
              type: text(detail.error?.name, 80) ?? 'Error',
              value: text(String(detail.error?.message ?? detail.error), 300) ?? 'Worker error',
            }],
          },
        }
      : {
          message: text(detail.message ?? detail.blocked ?? kind, 300) ?? 'client_error',
        }),
    extra: {
      source: place(detail.source),
      line: count(detail.line),
      column: count(detail.column),
      blocked: place(detail.blocked),
      disposition: text(detail.disposition, 20),
    },
  });
  const task = Promise.resolve()
    .then(() => send(target.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-sentry-envelope',
        'X-Sentry-Auth': target.auth,
      },
      body: `${envelopeHeader}\n${itemHeader}\n${eventBody}\n`,
      signal: AbortSignal.timeout(2000),
    }))
    .catch(() => {});
  if (typeof ctx?.waitUntil === 'function') ctx.waitUntil(task);
  return task;
}

async function readReport(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks = [];
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  try {
    const body = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    return body && typeof body === 'object' && KINDS.has(body.kind) ? body : null;
  } catch { return null; }
}

export async function handleClientError(request, env, { service, release, ctx, send = fetch, log = console.error }) {
  if (request.method !== 'POST') return reply(405, { Allow: 'POST' });
  if (request.headers.has('origin') && request.headers.get('origin') !== new URL(request.url).origin) return reply(403);
  try {
    // Admission is best effort: a missing limiter must not silence real failures.
    const client = request.headers.get('CF-Connecting-IP') ?? 'local-development';
    const admission = await env.CLIENT_ERROR_LIMITER?.limit({ key: `mistystack:client-error:${client}` });
    if (admission && !admission.success) return reply(429, { 'Retry-After': '60' });
  } catch { /* Accept the bounded report. */ }
  const report = await readReport(request);
  if (!report) return reply(400);
  const entry = {
    event: 'client_error',
    service,
    release,
    kind: report.kind,
    path: place(report.path),
    message: text(report.message, 300),
    source: place(report.source),
    line: count(report.line),
    column: count(report.column),
    directive: text(report.directive, 80),
    blocked: place(report.blocked),
    disposition: text(report.disposition, 20),
    userAgent: text(request.headers.get('user-agent'), 200),
  };
  log(JSON.stringify(entry));
  reportSentryError(env, entry, ctx, send);
  return reply(204);
}
