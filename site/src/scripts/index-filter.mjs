// Filter the typeset index in place: by purpose, and by words that must all appear in a skill's
// name, trigger or reference titles. A match outside the visible trigger head is shown with the
// real text that matched, so the reader sees why the skill is still listed.
const root = document.querySelector('[data-index]');
if (root) {
  const form = root.querySelector('[data-index-filter]');
  const field = form.elements.namedItem('q');
  const chips = [...form.querySelectorAll('[data-purpose]')];
  const status = form.querySelector('[data-index-status]');
  const groups = [...root.querySelectorAll('[data-purpose-group]')];
  const entries = [...root.querySelectorAll('[data-entry]')];
  const empty = root.querySelector('[data-index-empty]');
  const words = (text) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  let purpose = '';

  // Plain and matched runs, so hits are marked without building markup from strings.
  function marked(text, terms) {
    const out = document.createDocumentFragment();
    for (const [part] of text.matchAll(/[\p{L}\p{N}]+|[^\p{L}\p{N}]+/gu)) {
      const term = terms.find((t) => part.toLowerCase().startsWith(t));
      if (!term) { out.append(part); continue; }
      const mark = document.createElement('mark');
      mark.textContent = part.slice(0, term.length);
      out.append(mark, part.slice(term.length));
    }
    return out;
  }

  // The smallest real passage that explains a match the head does not show.
  function explain(entry, terms) {
    const box = entry.querySelector('[data-entry-match]');
    box.replaceChildren();
    box.hidden = true;
    if (!terms.length) return;
    const head = words(entry.querySelector('.entry-trigger').textContent + ' ' + entry.querySelector('.entry-name').textContent);
    const missing = terms.filter((term) => !head.some((word) => word.startsWith(term)));
    if (!missing.length) return;
    const detail = entry.dataset.detail;
    const refs = JSON.parse(entry.dataset.refs);
    const inDetail = missing.filter((term) => words(detail).some((word) => word.startsWith(term)));
    const ref = refs.find(([name, title]) => missing.some((term) => words(`${name} ${title}`).some((word) => word.startsWith(term))));
    if (inDetail.length) {
      const sentences = detail.split(/(?<=[,;)])\s+/);
      const hit = sentences.findIndex((part) => inDetail.some((term) => words(part).some((word) => word.startsWith(term))));
      const passage = sentences.slice(Math.max(0, hit), hit + 2).join(' ');
      box.append(hit > 0 ? '…' : '', marked(passage, terms), hit + 2 < sentences.length ? '…' : '');
    }
    if (ref) {
      if (inDetail.length) box.append(' ');
      const link = document.createElement('a');
      link.href = ref[2];
      link.append(marked(`references/${ref[0]}`, terms));
      box.append('In ', link, `: ${ref[1]}`);
    }
    box.hidden = !box.childNodes.length;
  }

  function apply(updateUrl = true) {
    const query = field.value.trim();
    const terms = words(query);
    let shown = 0;
    for (const entry of entries) {
      const text = entry.dataset.search;
      const hit = (!purpose || entry.dataset.purpose === purpose) && terms.every((term) => words(text).some((word) => word.startsWith(term)));
      entry.hidden = !hit;
      explain(entry, hit ? terms : []);
      if (hit) shown++;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-entry]:not([hidden])');
    for (const chip of chips) chip.setAttribute('aria-pressed', String(chip.dataset.purpose === purpose));
    const label = chips.find((chip) => chip.dataset.purpose === purpose)?.firstChild.textContent.trim();
    status.textContent = shown === entries.length ? `${shown} skills` : `${shown} of ${entries.length} skills${purpose ? ` in ${label}` : ''}${query ? ` matching “${query}”` : ''}`;
    empty.hidden = shown > 0;
    if (!shown) {
      const term = query || label || '';
      empty.querySelector('[data-index-term]').textContent = term;
      const find = new URL('/find/', location.href);
      const search = new URL('/search/', location.href);
      if (query) { find.searchParams.set('q', query); search.searchParams.set('q', query); }
      empty.querySelector('[data-index-find]').href = find.pathname + find.search;
      empty.querySelector('[data-index-search]').href = search.pathname + search.search;
    }
    if (updateUrl) {
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (purpose) params.set('purpose', purpose);
      history.replaceState(history.state, '', `${location.pathname}${params.size ? `?${params}` : ''}${location.hash}`);
    }
  }

  const initial = new URLSearchParams(location.search);
  field.value = initial.get('q') ?? '';
  purpose = chips.some((chip) => chip.dataset.purpose === initial.get('purpose')) ? initial.get('purpose') : '';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply();
    root.querySelector('[data-entry]:not([hidden]) .entry-name a')?.focus();
  });
  field.addEventListener('input', () => apply());
  field.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && field.value) { event.preventDefault(); field.value = ''; apply(); }
  });
  for (const chip of chips) chip.addEventListener('click', () => { purpose = chip.dataset.purpose; apply(); });
  root.querySelector('[data-index-clear]').addEventListener('click', () => {
    field.value = '';
    purpose = '';
    apply();
    field.focus();
  });
  // "/" jumps to the filter from anywhere on the page that is not already a text field.
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    field.focus();
    field.select();
  });
  if (field.value || purpose) apply(false);
}
