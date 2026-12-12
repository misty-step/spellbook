// The working set, shared by every page: skills in the order chosen, kept in localStorage so a
// selection survives navigation, reloads and other tabs. Panels, toggles and the dock all render
// from this one list; the command text comes from previewComposition, the same contract the CLI prints.
import { previewComposition } from '../lib/composer.mjs';

const KEY = 'spellbook.selection';
// Importable without a DOM (the finder's unit tests load this module through find.mjs).
const page = typeof document !== 'undefined';
const data = page ? document.querySelector('[data-skill-data]') : null;
const catalog = new Map((data ? JSON.parse(data.textContent) : []).map((skill) => [skill.name, skill]));
const panels = page ? [...document.querySelectorAll('[data-selection]')] : [];
const dock = page ? document.querySelector('[data-selection-dock]') : null;
let memory = [];
let stored = true;

function read() {
  if (!page) return [];
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(raw) ? [...new Set(raw.filter((name) => catalog.has(name)))] : [];
  } catch {
    stored = false;
    return memory;
  }
}

let selected = read();

function write(next) {
  selected = next;
  memory = next;
  try {
    if (next.length) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {
    stored = false;
  }
  render();
}

export const isSelected = (name) => selected.includes(name);
export const knownSkill = (name) => catalog.get(name) ?? null;

export function toggle(name) {
  if (!catalog.has(name)) return;
  write(isSelected(name) ? selected.filter((item) => item !== name) : [...selected, name]);
}

export function syncToggles(root = document) {
  for (const button of root.querySelectorAll('[data-select-skill]')) {
    const on = isSelected(button.dataset.selectSkill);
    button.setAttribute('aria-pressed', String(on));
    const label = button.querySelector('.add-label');
    if (label) label.textContent = button.classList.contains('add-pill')
      ? `${on ? 'Added' : 'Add'} ${button.dataset.selectSkill}`
      : on ? 'Added' : 'Add';
  }
}

const plural = (n) => `${n} ${n === 1 ? 'skill' : 'skills'}`;

function renderPanel(panel, preview) {
  const has = selected.length > 0;
  panel.querySelector('[data-selection-count]').textContent = has ? plural(selected.length) : 'No skills';
  panel.querySelector('[data-selection-empty]').hidden = has;
  panel.querySelector('[data-selection-clear]').hidden = !has;
  panel.querySelector('[data-selection-command-row]').hidden = !has;
  panel.querySelector('[data-selection-digests]').hidden = !has;
  panel.querySelector('[data-selection-command]').textContent = preview.command;
  panel.querySelector('[data-selection-hashes]').textContent = preview.hashes;
  const list = panel.querySelector('[data-selection-list]');
  list.replaceChildren(...selected.map((name, index) => {
    const skill = catalog.get(name);
    const item = document.createElement('li');
    item.className = 'chip';
    const link = document.createElement('a');
    link.href = skill.url;
    link.textContent = name;
    const order = document.createElement('span');
    order.className = 'no';
    order.textContent = String(index + 1);
    order.setAttribute('aria-hidden', 'true');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'chip-remove';
    remove.dataset.selectionRemove = name;
    remove.setAttribute('aria-label', `Remove ${name}`);
    remove.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
    item.append(order, link, remove);
    return item;
  }));
}

let panelInView = false;
function renderDock() {
  if (!dock) return;
  dock.querySelector('[data-dock-names]').textContent = selected.join(', ');
  dock.hidden = !selected.length || panelInView;
  document.documentElement.toggleAttribute('data-docked', !dock.hidden);
}

function render() {
  const preview = previewComposition(selected, catalog);
  for (const panel of panels) renderPanel(panel, preview);
  syncToggles();
  renderDock();
}

function say(root, message) {
  const status = root.querySelector('[data-selection-status]');
  if (status) status.textContent = message;
}

const timers = new WeakMap();
async function copy(button) {
  const root = button.closest('[data-selection], [data-selection-dock]');
  const command = previewComposition(selected, catalog).command;
  if (!command) return;
  clearTimeout(timers.get(button));
  try {
    await navigator.clipboard.writeText(command);
    button.textContent = 'Copied';
    button.dataset.state = 'copied';
    say(root, `Copied: ${command}`);
  } catch {
    button.textContent = 'Copy failed';
    button.dataset.state = 'failed';
    const text = root.querySelector('[data-selection-command]');
    if (text) {
      text.parentElement.focus();
      getSelection()?.selectAllChildren(text);
      say(root, 'The clipboard is blocked here. The command is selected: press Ctrl+C or Command+C.');
    } else {
      say(root, `The clipboard is blocked here. Copy it by hand: ${command}`);
    }
  }
  timers.set(button, setTimeout(() => { button.textContent = 'Copy command'; delete button.dataset.state; }, 2400));
}

if (page) {
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const toggleButton = event.target.closest('[data-select-skill]');
  if (toggleButton) {
    const name = toggleButton.dataset.selectSkill;
    toggle(name);
    const message = `${isSelected(name) ? 'Added' : 'Removed'} ${name}. ${selected.length ? `${plural(selected.length)} selected.` : 'Selection is empty.'}`;
    for (const root of [...panels, dock].filter(Boolean)) say(root, message);
    return;
  }
  const remove = event.target.closest('[data-selection-remove]');
  if (remove) {
    const panel = remove.closest('[data-selection]');
    const name = remove.dataset.selectionRemove;
    const index = selected.indexOf(name);
    toggle(name);
    say(panel, `Removed ${name}. ${selected.length ? `${plural(selected.length)} selected.` : 'Selection is empty.'}`);
    const next = panel.querySelectorAll('[data-selection-remove]')[Math.min(index, selected.length - 1)];
    (next ?? panel.querySelector('.selection-title')).focus?.();
    return;
  }
  if (event.target.closest('[data-selection-clear]')) {
    const panel = event.target.closest('[data-selection]');
    write([]);
    say(panel, 'Selection cleared.');
    return;
  }
  const copyButton = event.target.closest('[data-selection-copy]');
  if (copyButton) copy(copyButton);
});

// Another tab changed the selection: follow it.
addEventListener('storage', (event) => {
  if (event.key !== KEY && event.key !== null) return;
  selected = read();
  render();
});
// Back/forward cache restores an old page: re-read the shared list.
addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  selected = read();
  render();
});

if (dock && panels.length && 'IntersectionObserver' in window) {
  const visible = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target);
    panelInView = visible.size > 0;
    renderDock();
  });
  for (const panel of panels) observer.observe(panel);
}
// The dock's Edit goes to this page's own panel when it has one, opening the phone rail first.
dock?.querySelector('[data-dock-edit]')?.addEventListener('click', (event) => {
  const panel = panels.find((item) => item.getClientRects().length);
  if (!panel) return;
  event.preventDefault();
  document.dispatchEvent(new CustomEvent('spellbook:open-rail'));
  panel.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  panel.querySelector('.selection-title').tabIndex = -1;
  panel.querySelector('.selection-title').focus({ preventScroll: true });
});

}
if (page) {
  if (!stored) for (const panel of panels) say(panel, 'This browser blocks storage, so the selection lasts only while this page is open.');
  render();
}
