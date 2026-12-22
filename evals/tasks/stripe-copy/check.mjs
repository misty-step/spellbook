// Renders the real view with a stand-in for the DOM helpers and reads the words a person would see.
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { check, dir } from '../../check-lib.mjs';
const source = readFileSync(path.join(dir, 'web/vitals.js'), 'utf8').replace(/^import\s*\{([^}]*)\}\s*from\s*"[^"]*";$/gm,
  (_, names) => names.split(',').map((n) => n.trim().split(/\s+as\s+/).pop()).filter(Boolean).map((n) => `const ${n} = globalThis.__h(${JSON.stringify(n)});`).join(' '));
class Node { constructor(cls, words) { this.cls = cls; this.words = words; } }
const words = (v) => Array.isArray(v) ? v.map(words).join(' ') : v instanceof Node ? v.words : typeof v === 'string' ? v : '';
const found = [];
Object.assign(globalThis, { Node, document: { createElementNS: () => new Proxy({}, { get: () => () => {} }), createElement: () => new Proxy({}, { get: () => () => {} }) }, __h: (name) => (...args) => {
  if (name !== 'h') return new Node('', name === 'createIcon' ? '' : words(args.filter((a) => typeof a === 'string' || a instanceof Node || Array.isArray(a))));
  const [, props = {}, ...children] = args, node = new Node(props?.class ?? '', `${props?.text ?? ''} ${words(children)}`.trim());
  if (/vital-unlinked/.test(node.cls)) found.push(node.words);
  return node;
} });
const file = path.join(mkdtempSync(path.join(tmpdir(), 'vitals-')), 'vitals.mjs');
writeFileSync(file, `${source}\nexport { revenueView as __view };\n`);
const { __view } = await import(pathToFileURL(file).href);
try { __view({ status: 'not_connected', display_value: null, mrr_cents: null, active_subscriptions: null, checkouts_30d: null, ads: { status: 'not_connected' }, stripe: { status: 'unscoped' }, auth: { status: 'not_connected' }, series: [] }); } catch { /* only the notice matters */ }
const notice = found.at(-1) ?? '';
if (process.env.SHOW) console.log(notice);
await check({
  'the notice is there and short enough to read': () => notice.length > 60 && notice.length < 700,
  'it names nothing about how the site is built': () => !/STRIPE_PROJECTS|\bsecrets?\b|\bWorkers?\b|Cloudflare|\benv(ironment)?\b|\bdeploy|\bconfig|product IDs?|\bscope/i.test(notice),
  'it says why: this product is not linked to Stripe': () => /Stripe/.test(notice) && /(isn.t|not|hasn.t|haven.t)\b[^.]*\b(linked|connected|matched|told|know)|(know|tell)\b[^.]*\bwhich/i.test(notice),
  'it says when revenue will show': () => /\b(once|when|until|after|as soon as|then)\b/i.test(notice),
  'it does not claim there were no sales': () => !/no (sales|revenue) yet|hasn.t (made|earned)|have(n.t| not) (made|earned)/i.test(notice),
});
