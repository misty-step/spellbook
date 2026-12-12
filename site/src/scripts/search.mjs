const form = document.querySelector('[data-search-form]');
const query = form.elements.namedItem('q');
const section = form.elements.namedItem('section');
const chips = [...form.querySelectorAll('[data-section]')];
const showSection = () => { for (const chip of chips) chip.setAttribute('aria-pressed', String(chip.dataset.section === section.value)); };
const status = document.querySelector('[data-search-status]');
const results = document.querySelector('[data-search-results]');
const more = document.querySelector('[data-search-more]');
const params = new URLSearchParams(location.search);
query.value = params.get('q') ?? '';
section.value = chips.some((chip) => chip.dataset.section === params.get('section')) ? params.get('section') : '';
showSection();
let pagefind;
let request = 0;
let matches = [];
let shown = 0;

async function appendResults(current) {
  const batch = matches.slice(shown, shown + 20);
  const documents = await Promise.all(batch.map((result) => result.data()));
  if (current !== request) return;
  for (const result of documents) {
    const item = document.createElement('li');
    item.className = 'result';
    const heading = document.createElement('h2');
    heading.className = 'result-title';
    const link = document.createElement('a');
    link.href = result.url;
    link.textContent = result.meta.title;
    heading.append(link);
    const excerpt = document.createElement('p');
    excerpt.className = 'result-excerpt';
    // Pagefind documents its excerpt HTML as escaped text plus safe <mark> tags.
    excerpt.innerHTML = result.excerpt;
    item.append(heading, excerpt);
    const headings = (result.sub_results ?? []).filter((entry) => entry.url.includes('#'));
    if (headings.length) {
      const list = document.createElement('ul');
      list.className = 'result-headings';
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
  more.hidden = shown >= matches.length;
}

// The index filter and the finder are the two ways on when full text finds nothing.
function recovery(term) {
  const wrap = document.createDocumentFragment();
  const index = document.createElement('a');
  index.href = term ? `/?${new URLSearchParams({ q: term })}` : '/';
  index.textContent = 'filter the index';
  const find = document.createElement('a');
  find.href = term ? `/find/?${new URLSearchParams({ q: term })}` : '/find/';
  find.textContent = 'describe the task to the finder';
  wrap.append(index, ' or ', find, '.');
  return wrap;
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
  if (!term && !section.value) { status.textContent = 'Type a word or choose a section.'; return; }
  status.textContent = 'Searching this revision…';
  try {
    pagefind ??= import(/* @vite-ignore */ '/pagefind/pagefind.js');
    const api = await pagefind;
    const found = await api.debouncedSearch(term || null, section.value ? { filters: { section: section.value } } : {});
    if (!found || current !== request) return;
    matches = found.results;
    shown = 0;
    status.replaceChildren(matches.length ? `${matches.length} ${matches.length === 1 ? 'page' : 'pages'} found.` : 'No page uses those words. ', ...(matches.length ? [] : [recovery(term)]));
    await appendResults(current);
  } catch {
    if (current !== request) return;
    results.replaceChildren();
    status.replaceChildren('Search is unavailable right now. Reading never depends on it: ', recovery(term));
  }
}
form.addEventListener('submit', (event) => { event.preventDefault(); search(); });
query.addEventListener('input', search);
for (const chip of chips) chip.addEventListener('click', () => { section.value = chip.dataset.section; showSection(); search(); });
more.addEventListener('click', async () => {
  more.disabled = true;
  try { await appendResults(request); }
  catch { status.textContent = 'More results could not load. Search again, or browse the index.'; }
  finally { more.disabled = false; }
});
if (query.value || section.value) search();
