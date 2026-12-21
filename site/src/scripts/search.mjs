import { matchesSearchQuery } from '../lib/search-filter.mjs';

const form = document.querySelector('[data-search-form]');
const query = form.elements.namedItem('q');
const section = form.elements.namedItem('section');
const status = document.querySelector('[data-search-status]');
const results = document.querySelector('[data-search-results]');
const more = document.querySelector('[data-search-more]');
const params = new URLSearchParams(location.search);
query.value = params.get('q') ?? '';
section.value = params.get('section') ?? '';
let pagefind;
let request = 0;
let documents = [];
let shown = 0;

function renderNextBatch() {
  const batch = documents.slice(shown, shown + 20);
  for (const result of batch) {
    const item = document.createElement('li');
    item.className = 'entry';
    const heading = document.createElement('h2');
    heading.className = 'entry-title';
    const link = document.createElement('a');
    link.href = result.url;
    link.textContent = result.meta.title;
    heading.append(link);
    const excerpt = document.createElement('p');
    excerpt.className = 'entry-body';
    // Pagefind documents its excerpt HTML as escaped text plus safe <mark> tags.
    excerpt.innerHTML = result.excerpt;
    item.append(heading, excerpt);
    const headings = (result.sub_results ?? []).filter((entry) => entry.url.includes('#'));
    if (headings.length) {
      const list = document.createElement('ul');
      for (const entry of headings) {
        const child = document.createElement('li');
        const anchor = document.createElement('a');
        anchor.href = entry.url;
        anchor.textContent = entry.title;
        child.append(anchor);
        list.append(child);
      }
      item.append(list);
    }
    results.append(item);
  }
  shown += batch.length;
  more.hidden = shown >= documents.length;
}

async function search() {
  const current = ++request;
  const term = query.value.trim();
  const params = new URLSearchParams();
  if (term) params.set('q', term);
  if (section.value) params.set('section', section.value);
  history.replaceState(null, '', `${location.pathname}${params.size ? `?${params}` : ''}`);
  results.replaceChildren();
  more.hidden = true;
  if (!term && !section.value) { status.textContent = 'Enter a term or choose a section.'; return; }
  status.textContent = 'Searching this revision…';
  try {
    pagefind ??= import(/* @vite-ignore */ '/pagefind/pagefind.js');
    const api = await pagefind;
    const found = await api.debouncedSearch(term || null, section.value ? { filters: { section: section.value } } : {});
    if (!found || current !== request) return;
    const loaded = await Promise.all(found.results.map((result) => result.data()));
    if (current !== request) return;
    documents = term ? loaded.filter((doc) => matchesSearchQuery(doc, term)) : loaded;
    shown = 0;
    status.textContent = documents.length
      ? `${documents.length} ${documents.length === 1 ? 'page' : 'pages'} found.`
      : 'No results. Try another term or browse the library below.';
    renderNextBatch();
  } catch {
    if (current !== request) return;
    results.replaceChildren();
    status.textContent = 'Search is unavailable. Browse the library or guide below; reading does not depend on search.';
  }
}

form.addEventListener('submit', (event) => { event.preventDefault(); search(); });
query.addEventListener('input', search);
section.addEventListener('change', search);
more.addEventListener('click', () => {
  more.disabled = true;
  try { renderNextBatch(); }
  finally { more.disabled = false; }
});
if (query.value || section.value) search();
