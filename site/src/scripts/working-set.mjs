// The working set follows the reader across pages: every [data-add-skill] toggle on any page
// adds or removes a skill, the rail lists the set in prompt order, and the command and digests
// update as it changes. The set lives in localStorage and syncs across open tabs.
import { previewComposition } from '../lib/composer.mjs';
import { STORAGE_KEY, parseStored, toggle } from '../lib/working-set.mjs';

const rail = document.querySelector('[data-set]');
if (rail) {
  const catalog = JSON.parse(rail.querySelector('[data-set-catalog]').textContent);
  const skills = new Map(catalog.map((skill) => [skill.name, skill]));
  const known = new Set(skills.keys());
  const $ = (name) => rail.querySelector(`[data-set-${name}]`);
  const list = $('list');
  const rowTemplate = $('row').content.firstElementChild;
  const command = $('command');
  const hashes = $('hashes');
  const count = $('count');
  const copy = $('copy');
  const copyLabel = $('copy-label');
  const status = $('status');
  const expand = $('expand');
  const expandLabel = $('expand-label');

  let names = [];
  let copyAttempt = 0;
  let copyTimer;
  try { names = parseStored(localStorage.getItem(STORAGE_KEY), known); } catch { /* Storage is optional; the set lasts for this page. */ }

  const plural = (n) => `${n} ${n === 1 ? 'skill' : 'skills'}`;

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(names)); } catch { /* Keep the set in memory. */ }
  }

  function setCopy(state, label) {
    copy.dataset.state = state;
    copyLabel.textContent = label;
  }

  function row(name) {
    const skill = skills.get(name);
    const item = document.importNode(rowTemplate, true);
    const link = item.querySelector('[data-slot="name"]');
    link.href = skill.url;
    link.textContent = skill.name;
    if (location.pathname === skill.url) link.setAttribute('aria-current', 'page');
    item.querySelector('[data-slot="trigger"]').textContent = skill.trigger;
    const remove = item.querySelector('[data-set-remove]');
    remove.dataset.setRemove = name;
    remove.setAttribute('aria-label', `Remove ${name}`);
    item.dataset.name = name;
    return item;
  }

  function render() {
    const preview = previewComposition(names, skills);
    rail.dataset.state = names.length ? 'filled' : 'empty';
    document.documentElement.toggleAttribute('data-set-filled', names.length > 0);
    // Reuse rows that stay so focus and scroll survive; rebuild only what changed.
    const existing = new Map([...list.children].map((item) => [item.dataset.name, item]));
    list.replaceChildren(...names.map((name) => existing.get(name) ?? row(name)));
    count.textContent = plural(names.length);
    command.textContent = preview.command || 'Add a skill to build the command.';
    hashes.textContent = preview.hashes;
    copy.disabled = !preview.command;
    copyAttempt++;
    clearTimeout(copyTimer);
    setCopy('', 'Copy');
    for (const button of document.querySelectorAll('[data-add-skill]')) {
      button.setAttribute('aria-pressed', String(names.includes(button.dataset.addSkill)));
    }
  }

  function change(next, announcement) {
    names = next;
    save();
    render();
    status.textContent = announcement;
  }

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const add = event.target.closest('[data-add-skill]');
    if (add) {
      const name = add.dataset.addSkill;
      if (!known.has(name)) return;
      const adding = !names.includes(name);
      change(toggle(names, name), adding ? `Added ${name}. ${plural(names.length + 1)} in the working set.` : `Removed ${name}. ${plural(names.length - 1)} in the working set.`);
      return;
    }
    const remove = event.target.closest('[data-set-remove]');
    if (remove) {
      const name = remove.dataset.setRemove;
      const index = names.indexOf(name);
      change(toggle(names, name), `Removed ${name}. ${plural(names.length - 1)} in the working set.`);
      // Keep keyboard focus in the list: the next row's remove, the previous one, or the set itself.
      const target = list.children[index] ?? list.children[index - 1];
      (target?.querySelector('[data-set-remove]') ?? rail.querySelector('#set-title')).focus();
    }
  });

  $('clear').addEventListener('click', () => {
    change([], 'Cleared the working set.');
    rail.querySelector('#set-title').focus();
  });

  rail.querySelector('#set-title').tabIndex = -1;

  expand.addEventListener('click', () => {
    const open = expand.getAttribute('aria-expanded') !== 'true';
    expand.setAttribute('aria-expanded', String(open));
    expandLabel.textContent = open ? 'Hide set' : 'Show set';
  });
  rail.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || expand.getAttribute('aria-expanded') !== 'true' || getComputedStyle(expand).display === 'none') return;
    expand.click();
    expand.focus();
  });

  copy.addEventListener('click', async () => {
    const attempt = ++copyAttempt;
    clearTimeout(copyTimer);
    setCopy('pending', 'Copying');
    try {
      await navigator.clipboard.writeText(command.textContent);
      if (attempt !== copyAttempt) return;
      setCopy('copied', 'Copied');
      status.textContent = `Copied ${command.textContent}`;
      copyTimer = setTimeout(() => setCopy('', 'Copy'), 2200);
    } catch {
      if (attempt !== copyAttempt) return;
      command.parentElement.focus();
      document.getSelection()?.selectAllChildren(command);
      setCopy('failed', 'Select to copy');
      status.textContent = 'The clipboard is unavailable. The command is selected; copy it with your keyboard.';
    }
  });

  addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    names = parseStored(event.newValue, known);
    render();
  });

  // Toggles rendered later (finder and search results) pick up their state here.
  new MutationObserver(() => {
    for (const button of document.querySelectorAll('[data-add-skill]:not([aria-pressed])')) {
      button.setAttribute('aria-pressed', String(names.includes(button.dataset.addSkill)));
    }
  }).observe(document.querySelector('main'), { childList: true, subtree: true });

  render();
  rail.dataset.ready = '';
}
