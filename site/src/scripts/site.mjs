// Every page: the theme button, the field around the question, copy buttons, the selection tray
// and the task the reader brought, so it stays in view from the finder through skills and references.
import { createTheme } from '../vendor/manaburn/theme.mjs';
import { mountField } from '../vendor/manaburn/field.mjs';
import { copyText } from './copy.mjs';
import './selection.mjs';
import { lastTask } from './task.mjs';

const theme = createTheme();
const toggle = document.querySelector('[data-theme-toggle]');
const LABELS = { system: 'System', light: 'Light', dark: 'Dark' };
const NEXT = { system: 'light', light: 'dark', dark: 'system' };
function paintTheme({ preference }) {
  toggle.dataset.mode = preference === 'system' ? 'auto' : preference;
  toggle.setAttribute('aria-label', `Theme is ${LABELS[preference]}. Switch to ${LABELS[NEXT[preference]]}.`);
}
paintTheme(theme);
toggle.addEventListener('click', () => theme.set(NEXT[theme.preference]));

const box = document.querySelector('[data-field]');
if (box) {
  const calm = document.querySelector('[data-calm]');
  const field = mountField(box, box.querySelector('canvas'), theme.resolved, () => calm);
  theme.subscribe(({ resolved }) => {
    const rect = toggle.getBoundingClientRect();
    field.setTheme(resolved, [rect.left + rect.width / 2, rect.top + rect.height / 2]);
  });
  theme.subscribe(paintTheme);
  addEventListener('pointermove', (event) => { if (event.pointerType === 'mouse') field.pointer(event.clientX, event.clientY); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => field.leave());
  addEventListener('scroll', () => field.measureCalm(true), { passive: true });
  document.fonts?.ready.then(() => field.measureCalm(false));
} else {
  theme.subscribe(paintTheme);
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.hidden = false;
  button.addEventListener('click', () => copyText(button, button.parentElement.querySelector('code'), 'Copy'));
}

// Long questions grow the field instead of scrolling inside it; Enter sends, Shift+Enter breaks a line.
for (const form of document.querySelectorAll('[data-ask]')) {
  const field = form.elements.namedItem('q');
  const fit = () => { field.style.blockSize = 'auto'; field.style.blockSize = `${field.scrollHeight}px`; };
  if (!CSS.supports('field-sizing', 'content')) field.addEventListener('input', fit);
  field.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    form.requestSubmit(form.querySelector('[type="submit"]'));
  });
  form.addEventListener('submit', (event) => {
    if (form.closest('[data-finder]')) return;
    if (!field.value.trim()) {
      event.preventDefault();
      form.dispatchEvent(new CustomEvent('ask-invalid', { detail: 'Describe the task first.' }));
    }
  });
  const task = lastTask();
  const note = form.querySelector('[data-ask-note]');
  if (task && !new URLSearchParams(location.search).get('q')) {
    const link = document.createElement('a');
    link.className = 'text-link';
    link.href = `/find/?${new URLSearchParams({ q: task })}`;
    link.textContent = task;
    note.replaceChildren('Your last task: ', link);
  }
  form.addEventListener('ask-invalid', ({ detail }) => {
    note.dataset.tone = 'error';
    note.textContent = detail;
    field.setAttribute('aria-invalid', 'true');
    field.focus();
  });
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') !== 'true') return;
    field.removeAttribute('aria-invalid');
    delete note.dataset.tone;
  });
}

// Reading a skill or reference keeps the reader's task one tap from its matches.
const bar = document.querySelector('[data-task-bar]');
const task = lastTask();
if (bar && task) {
  const link = bar.querySelector('a');
  link.href = `/find/?${new URLSearchParams({ q: task })}`;
  bar.querySelector('[data-task-text]').textContent = task;
  bar.hidden = false;
}

for (const disclosure of document.querySelectorAll('.docs-disclosure')) {
  disclosure.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !disclosure.open) return;
    disclosure.open = false;
    disclosure.querySelector('summary').focus();
  });
}
