// The skill finder sends one task to /api/find and shows the ranked reply: the best match with its
// trigger beside the question, the rest below. Every submission ends in exactly one shown state, and a
// newer submission aborts the older request, so a late reply can never overwrite the page. The last
// reply is kept on this device, so coming back to the same task shows it without asking Jev again.
import { rememberTask } from './task.mjs';

const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : null);

export function resultAnchor(name, value, base = location.href, create = (tag) => document.createElement(tag)) {
  const raw = text(value);
  if (!raw) return null;
  try {
    const origin = new URL(base).origin;
    const url = new URL(raw, base);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    const link = create('a');
    link.href = url.href;
    if (url.origin !== origin) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.textContent = name;
    return link;
  } catch {
    return null;
  }
}

// Words worth marking or matching in a trigger: three letters or more, minus the glue.
const STOP = new Set('the and for with that this from into your you are was were how what when use any all can not but our its out has have get let make need want work task some more about them then than before after one whether actually new old just over also like'.split(' '));
export const terms = (value) => [...new Set((value.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}-]{2,}/gu) ?? []).filter((word) => !STOP.has(word)))];

const finder = typeof document !== 'undefined' ? document.querySelector('[data-finder]') : null;
if (finder) {
const form = finder.querySelector('[data-ask]');
const field = form.elements.namedItem('q');
const note = form.querySelector('[data-ask-note]');
const status = finder.querySelector('[data-find-status]');
const elapsed = finder.querySelector('[data-find-elapsed]');
const run = finder.querySelector('[data-find-run]');
const bestSlot = finder.querySelector('[data-best]');
const restTitle = finder.querySelector('[data-rest-title]');
const list = finder.querySelector('[data-matches]');
const more = finder.querySelector('[data-more]');
const recover = finder.querySelector('[data-recover]');
const retry = finder.querySelector('[data-retry]');
const localTitle = finder.querySelector('[data-local-title]');
const local = finder.querySelector('[data-local]');
const announcer = finder.querySelector('[data-find-announce]');
const templates = new Map([...document.querySelectorAll('template[data-t]')].map((node) => [node.dataset.t, node.content.firstElementChild]));
const catalog = new Map(JSON.parse(document.getElementById('reader-skills').textContent).map((skill) => [skill.name, skill]));
const defaultNote = note.textContent;
const asked_ = finder.querySelector('[data-asked]');

// On narrow screens the question scrolls away above the matches; a slim strip keeps the task in view.
new IntersectionObserver(([entry]) => { asked_.hidden = entry.isIntersecting || finder.dataset.state !== 'results'; }).observe(form);

const MAX_QUERY_LENGTH = Number(field.dataset.maxLength);
// The Worker answers or degrades well inside this; past it the page reports an outage instead of waiting on.
const DEADLINE_SECONDS = 100;
const PAGE_SIZE = 6;
const CACHE = 'spellbook.finder';

// Reason codes that change how a reader should take the ranking, in plain words.
// Every code, explained or not, also stays visible verbatim on the run line.
const causes = new Map([
  ['missing_api_key', 'The skill finder is not configured.'],
  ['provider_http_401', 'Jev refused the skill finder’s key.'],
  ['provider_http_429', 'Jev is rate limiting the skill finder.'],
  ['provider_timeout', 'Jev did not answer in time.'],
  ['provider_unavailable', 'Jev is unavailable.'],
  ['invalid_provider_answer', 'Jev returned answers the skill finder could not read.'],
  ['invalid_provider_response', 'Jev returned a reply the skill finder could not read.'],
  ['provider_cost_unavailable', 'Jev did not report the full cost.'],
  ['mixed_served_models', 'Jev served more than one model.'],
  ['rate_limited', 'Too many requests right now. Try again in a minute.'],
  ['rate_limiter_unavailable', 'The skill finder’s rate limit is unavailable.'],
]);

const finite = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : null);
const record = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value : null);
const count = (value) => value.toLocaleString('en-US');
const skills = (value) => `${count(value)} ${value === 1 ? 'skill' : 'skills'}`;
const usd = (value) => new Intl.NumberFormat('en-US', value > 0 && value < 0.01
  ? { style: 'currency', currency: 'USD', maximumSignificantDigits: 2 }
  : { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
const clone = (name) => document.importNode(templates.get(name), true);
const slot = (root, name) => root.querySelector(`[data-slot="${name}"]`);
const adds = () => document.dispatchEvent(new Event('spellbook:adds'));

let pending = null;
let ranked = [];
let shown = 0;
let clock = 0;
let asked = '';
// Focus follows a reader's own submission to the best match, never a page load.
let moveFocus = false;

function parse(raw) {
  try { return JSON.parse(raw); } catch { return null; }
}

function state(name) {
  finder.dataset.state = name;
}

function say(tone, ...parts) {
  if (tone) status.dataset.tone = tone;
  else delete status.dataset.tone;
  status.replaceChildren(...(tone === 'warn' ? [clone('warn'), ' '] : []), ...parts);
}

function reset() {
  clearInterval(clock);
  elapsed.textContent = '';
  ranked = [];
  shown = 0;
  more.hidden = true;
  run.hidden = true;
  restTitle.hidden = true;
  recover.hidden = true;
  bestSlot.removeAttribute('aria-busy');
  bestSlot.replaceChildren();
  list.replaceChildren();
  local.replaceChildren();
  announcer.textContent = '';
  field.removeAttribute('aria-invalid');
  delete note.dataset.tone;
  note.textContent = defaultNote;
}

function flag(message) {
  pending?.controller.abort();
  pending = null;
  reset();
  state('invalid');
  say(null);
  note.dataset.tone = 'error';
  note.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  announcer.textContent = message;
  field.focus();
}

function begin() {
  reset();
  state('pending');
  bestSlot.setAttribute('aria-busy', 'true');
  bestSlot.append(clone('placeholder'));
  say(null, `Ranking ${skills(catalog.size)} against your task…`);
  const started = Date.now();
  clock = setInterval(() => { elapsed.textContent = `${Math.round((Date.now() - started) / 1000)} s`; }, 1000);
}

function read(response, body) {
  const envelope = record(body);
  const results = Array.isArray(envelope?.results) ? envelope.results.filter(record) : null;
  const model = text(envelope?.model);
  const models = model ? [model] : Array.isArray(envelope?.models) ? [...new Set(envelope.models.map(text).filter(Boolean))] : [];
  return {
    status: response.status,
    ok: response.ok,
    readable: results !== null,
    results: results ?? [],
    degraded: envelope?.degraded === true,
    reasons: [...new Set((text(envelope?.reason) ?? '').split(',').map((code) => code.trim()).filter(Boolean))],
    scored: finite(envelope?.scored),
    total: finite(envelope?.total),
    models,
    cost: finite(envelope?.cost),
    knownCost: finite(envelope?.knownCost),
  };
}

async function ask(query, signal) {
  const response = await fetch('/api/find', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query }),
    signal,
  });
  return read(response, parse(await response.text()));
}

function cached(query) {
  try {
    const saved = JSON.parse(localStorage.getItem(CACHE) ?? 'null');
    return saved?.query === query && record(saved.reply) ? saved.reply : null;
  } catch { return null; }
}

function keep(query, reply) {
  try { localStorage.setItem(CACHE, JSON.stringify({ query, reply })); } catch { /* Coming back simply asks again. */ }
}

async function find(query, { fresh = false } = {}) {
  if (pending?.query === query) return;
  asked = query;
  rememberTask(query);
  const saved = !fresh && cached(query);
  if (saved) {
    pending?.controller.abort();
    pending = null;
    reset();
    settle(saved, false, true);
    return;
  }
  pending?.controller.abort();
  const request = { query, controller: new AbortController(), timedOut: false };
  pending = request;
  const deadline = setTimeout(() => {
    request.timedOut = true;
    request.controller.abort();
  }, DEADLINE_SECONDS * 1000);
  begin();
  const reply = await ask(query, request.controller.signal).catch(() => null);
  clearTimeout(deadline);
  if (pending !== request) return;
  pending = null;
  if (reply?.ok && reply.results.length && !reply.degraded) keep(query, reply);
  settle(reply, request.timedOut, false);
}

function describe(reply, fromCache) {
  const parts = [];
  if (fromCache) parts.push('Ranked earlier on this device');
  if (reply.models.length) parts.push(reply.models.join(', '));
  if (reply.cost !== null) parts.push(usd(reply.cost));
  else if (reply.knownCost > 0) parts.push(`at least ${usd(reply.knownCost)}`);
  if (!reply.readable) parts.push(`HTTP ${reply.status}`);
  for (const reason of reply.reasons) {
    const code = document.createElement('code');
    code.textContent = reason;
    parts.push(code);
  }
  run.replaceChildren(...parts.flatMap((part, index) => (index ? [' · ', part] : [part])));
  run.hidden = parts.length === 0;
}

function settle(reply, timedOut, fromCache) {
  reset();
  if (!reply) {
    fail(timedOut ? `The skill finder did not answer within ${DEADLINE_SECONDS} seconds.` : 'The skill finder could not be reached.');
    return;
  }
  describe(reply, fromCache);
  const why = reply.reasons.filter((code) => causes.has(code)).map((code) => causes.get(code)).join(' ');
  if (reply.status === 400) flag(why ? `The skill finder could not accept this task. ${why}` : 'The skill finder could not accept this task.');
  else if (reply.results.length) show(reply, why, fromCache);
  else if (reply.status === 429) fail(why || causes.get('rate_limited'));
  else if (reply.ok && reply.readable && !reply.degraded) fail('No skills were ranked.');
  else fail(`${reply.readable ? 'The skill finder is unavailable.' : 'The skill finder sent an unreadable reply.'}${why ? ` ${why}` : ''}`);
}

// A failed ranking still leaves the reader somewhere to go: retry, the library, and every
// skill whose name or trigger shares a word with the task.
function fail(message) {
  state('failed');
  say('warn', message);
  recover.hidden = false;
  const words = terms(asked);
  const matches = [...catalog.values()]
    .map((skill) => ({ skill, score: words.filter((word) => `${skill.name} ${skill.description}`.toLowerCase().includes(word)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.skill.name.localeCompare(b.skill.name));
  localTitle.hidden = matches.length === 0;
  local.append(...matches.map(({ skill }) => row({ name: skill.name, description: skill.description }, null)));
  adds();
  announcer.textContent = `${message} ${matches.length ? `${skills(matches.length)} share words with your task.` : ''}`;
}

// Only scored < total makes a partial ranking. Degraded model or cost metadata alone does not mean skills are missing.
function show(reply, why, fromCache) {
  ranked = reply.results;
  state('results');
  asked_.querySelector('[data-asked-text]').textContent = asked;
  bestSlot.append(best(ranked[0]));
  shown = 1;
  restTitle.hidden = ranked.length < 2;
  page();
  adds();
  const scored = reply.scored ?? ranked.length;
  const partial = reply.total !== null && scored < reply.total;
  const tally = partial ? `${count(scored)} of ${skills(reply.total)} ranked.` : `${reply.total !== null ? `All ${skills(reply.total)}` : skills(scored)} ranked.`;
  say(partial || why || !reply.ok ? 'warn' : null, why ? `${tally} ${why}` : tally);
  const top = text(ranked[0].name) ?? 'a skill';
  announcer.textContent = `${tally} Best match: ${top}.`;
  if (moveFocus) bestSlot.querySelector('h2 a')?.focus({ preventScroll: true });
}

function page() {
  const batch = ranked.slice(shown, shown + PAGE_SIZE);
  list.append(...batch.map((result) => row(result, finite(result.closeness))));
  shown += batch.length;
  more.hidden = shown >= ranked.length;
}

// Mark the task's own words where the trigger uses them, so the match explains itself.
function marked(value) {
  const words = terms(asked);
  if (!words.length) return [value];
  // Whole words only, allowing a short ending (page, pages), so "less" never lights up "headless".
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])((?:${words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\p{L}{0,3})(?![\\p{L}\\p{N}])`, 'giu');
  return value.split(pattern).map((part, index) => {
    if (index % 2 === 0) return part;
    const mark = document.createElement('mark');
    mark.textContent = part;
    return mark;
  });
}

function nameLink(result) {
  const name = text(result.name) ?? text(result.id) ?? '';
  const known = catalog.get(name);
  return { name, known, link: known ? resultAnchor(name, known.url) : resultAnchor(name, result.url) };
}

function addButton(name) {
  const button = clone('add');
  button.dataset.add = name;
  slot(button, 'what').textContent = ` ${name}`;
  return button;
}

const percent = (closeness) => (closeness === null ? 'Not scored' : `${Math.round(closeness * 100)}% fit`);

function best(result) {
  const card = clone('best');
  const { name, known, link } = nameLink(result);
  const title = slot(card, 'name');
  if (link) title.append(link); else title.textContent = name;
  const closeness = finite(result.closeness);
  slot(card, 'percent').textContent = percent(closeness);
  if (closeness === null) slot(card, 'bar').remove();
  else slot(card, 'bar').value = Math.min(Math.max(closeness, 0), 1);
  slot(card, 'trigger').append(...marked(text(result.description) ?? known?.description ?? ''));
  const refs = known?.refs ?? [];
  if (refs.length) {
    slot(card, 'refs').append(...refs.map((ref) => {
      const item = document.createElement('li');
      const anchor = document.createElement('a');
      anchor.href = ref.url;
      anchor.textContent = ref.title;
      item.append(anchor);
      return item;
    }));
  } else {
    slot(card, 'refs-row').remove();
  }
  const actions = slot(card, 'actions');
  if (known) {
    actions.append(addButton(name));
    const read = document.createElement('a');
    read.className = 'mb-pill mb-pill-secondary';
    read.href = known.url;
    read.textContent = 'Read the skill';
    actions.append(read);
  } else {
    actions.remove();
  }
  return card;
}

function row(result, closeness) {
  const item = clone('row');
  const { name, known, link } = nameLink(result);
  const title = slot(item, 'name');
  if (link) title.append(link); else title.textContent = name;
  if (closeness === null) slot(item, 'percent').remove();
  else slot(item, 'percent').textContent = percent(closeness);
  // Runners-up show the trigger's condition, the clause before its colon; the best match shows it whole.
  const description = text(result.description) ?? known?.description;
  const clause = description?.includes(': ') ? `${description.slice(0, description.indexOf(': '))}.` : description;
  if (description) slot(item, 'trigger').append(...marked(clause));
  else slot(item, 'trigger').remove();
  if (known) slot(item, 'actions').append(addButton(name));
  else slot(item, 'actions').remove();
  return item;
}

more.addEventListener('click', () => {
  const first = shown - 1;
  page();
  adds();
  list.children[first]?.querySelector('a')?.focus();
});

retry.addEventListener('click', () => find(asked, { fresh: true }));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  moveFocus = event.submitter !== null;
  const query = field.value.trim();
  if (!query) flag('Describe the task first.');
  else if (query.length > MAX_QUERY_LENGTH) flag(`Shorten the task to ${count(MAX_QUERY_LENGTH)} characters or fewer. It has ${count(query.length)}.`);
  else {
    history.replaceState(null, '', `${location.pathname}?${new URLSearchParams({ q: query })}`);
    find(query);
  }
});

const initial = new URLSearchParams(location.search).get('q');
if (initial?.trim()) {
  field.value = initial;
  field.dispatchEvent(new Event('input'));
  form.requestSubmit();
}
}
