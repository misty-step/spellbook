// The working set of skills, kept in selection order (prompt order) across pages, visits and tabs.
// Every [data-add] toggle and the tray read from here; the command is the CLI's own form.
import { previewComposition } from '../lib/composer.mjs';
import { icons } from '../lib/icons.mjs';
import { copyText } from './copy.mjs';

const KEY = 'spellbook.selection';
export const skills = new Map(JSON.parse(document.getElementById('reader-skills').textContent).map((skill) => [skill.name, skill]));

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? [...new Set(saved.filter((name) => skills.has(name)))] : [];
  } catch {
    return [];
  }
}

let names = load();
const tray = document.querySelector('[data-tray]');
const count = tray.querySelector('[data-tray-count]');
const command = tray.querySelector('[data-tray-command]');
const hashes = tray.querySelector('[data-tray-hashes]');
const chips = tray.querySelector('[data-tray-chips]');
const copy = tray.querySelector('[data-tray-copy]');
const status = tray.querySelector('[data-tray-status]');

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(names)); } catch { /* The selection still works on this page. */ }
}

export const selected = (name) => names.includes(name);

export function toggle(name) {
  if (!skills.has(name)) return;
  names = selected(name) ? names.filter((item) => item !== name) : [...names, name];
  save();
  sync();
  status.textContent = selected(name) ? `Added ${name}. ${names.length} selected.` : `Removed ${name}. ${names.length} selected.`;
}

function chip(name) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = skills.get(name).url;
  link.textContent = name;
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'chip-remove';
  remove.dataset.remove = name;
  remove.setAttribute('aria-label', `Remove ${name}`);
  remove.innerHTML = icons.remove;
  item.append(link, remove);
  return item;
}

// Paint every toggle and the tray from the current selection.
export function sync() {
  for (const button of document.querySelectorAll('[data-add]')) {
    const on = selected(button.dataset.add);
    button.hidden = false;
    button.setAttribute('aria-pressed', String(on));
    button.querySelector('[data-label]').textContent = on ? 'Added' : 'Add';
  }
  const preview = previewComposition(names, skills);
  tray.hidden = names.length === 0;
  document.body.toggleAttribute('data-selecting', names.length > 0);
  count.textContent = `${names.length} ${names.length === 1 ? 'skill' : 'skills'}`;
  command.textContent = preview.command;
  hashes.textContent = preview.hashes;
  chips.replaceChildren(...names.map(chip));
}

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const add = event.target.closest('[data-add]');
  if (add) toggle(add.dataset.add);
  const remove = event.target.closest('[data-remove]');
  if (remove) {
    const index = names.indexOf(remove.dataset.remove);
    toggle(remove.dataset.remove);
    // Keep focus in the list: the next chip, the previous one, or the page's own toggle.
    const next = chips.querySelectorAll('[data-remove]')[Math.min(index, names.length - 1)];
    (next ?? document.querySelector(`[data-add="${CSS.escape(remove.dataset.remove)}"]`) ?? document.getElementById('main')).focus();
  }
});

copy.addEventListener('click', () => copyText(copy, command, 'Copy command', 'Command copied. Paste it where the spellbook CLI runs.'));

document.addEventListener('spellbook:adds', sync);

window.addEventListener('storage', (event) => {
  if (event.key !== KEY && event.key !== null) return;
  names = load();
  sync();
});

sync();
