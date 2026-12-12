// The library filter: every word must appear in a skill's name, shelf or trigger. With nothing
// left, the empty state offers to clear the filter or hand the words to the finder.
const form = document.querySelector('[data-catalog-controls]');
const query = form.elements.namedItem('q');
const rows = [...document.querySelectorAll('[data-skill-row]')];
const shelves = [...document.querySelectorAll('[data-catalog-shelf]')];
const status = document.querySelector('[data-catalog-status]');
const empty = document.querySelector('[data-catalog-empty]');
query.value = new URLSearchParams(location.search).get('q') ?? '';

function filter(updateUrl = true) {
  const term = query.value.trim();
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const row of rows) {
    row.hidden = !words.every((word) => row.dataset.search.includes(word));
    if (!row.hidden) shown++;
  }
  for (const shelf of shelves) shelf.hidden = !shelf.querySelector('[data-skill-row]:not([hidden])');
  status.textContent = `${shown} ${shown === 1 ? 'entry' : 'entries'}${term ? ` mention “${term}”` : ''}`;
  empty.hidden = shown > 0;
  empty.querySelector('[data-catalog-term]').textContent = term;
  empty.querySelector('[data-catalog-ask]').href = `/find/?${new URLSearchParams({ q: term })}`;
  if (updateUrl) history.replaceState(null, '', `${location.pathname}${term ? `?${new URLSearchParams({ q: term })}` : ''}`);
}

form.addEventListener('submit', (event) => { event.preventDefault(); filter(); });
query.addEventListener('input', () => filter());
document.querySelector('[data-catalog-clear]').addEventListener('click', () => { query.value = ''; filter(); query.focus(); });
filter(false);
