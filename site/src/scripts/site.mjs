import { createTheme } from '../manaburn/theme.mjs';
import './selection.mjs';
import './index-filter.mjs';

// One drawn control cycles System, Light and Dark; System follows live OS changes.
const theme = createTheme();
const order = ['system', 'light', 'dark'];
const names = { system: 'System', light: 'Light', dark: 'Dark' };
const button = document.querySelector('[data-theme-toggle]');
const themeColor = document.querySelector('[data-theme-color]');
function showTheme({ preference, resolved }) {
  const next = order[(order.indexOf(preference) + 1) % order.length];
  button?.setAttribute('aria-label', `Theme is ${names[preference]}. Switch to ${names[next]}.`);
  document.documentElement.dataset.themePreference = preference;
  if (themeColor) themeColor.content = resolved === 'dark' ? '#0E1115' : '#ECE7DB';
}
showTheme(theme);
theme.subscribe(showTheme);
button?.addEventListener('click', () => theme.set(order[(order.indexOf(theme.preference) + 1) % order.length]));

// The phone rail: the library index and selection open in place under the position bar.
const rail = document.querySelector('[data-rail]');
const railToggle = document.querySelector('[data-rail-toggle]');
function setRail(open) {
  if (!rail || !railToggle) return;
  rail.toggleAttribute('data-open', open);
  railToggle.setAttribute('aria-expanded', String(open));
  railToggle.querySelector('span').textContent = open ? 'Close index' : 'Index';
}
railToggle?.addEventListener('click', () => {
  const open = railToggle.getAttribute('aria-expanded') !== 'true';
  setRail(open);
  if (open) rail.querySelector('[aria-current="page"], [aria-current="true"]')?.scrollIntoView({ block: 'nearest' });
});
document.addEventListener('spellbook:open-rail', () => { if (railToggle && getComputedStyle(railToggle).display !== 'none') setRail(true); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && rail?.hasAttribute('data-open')) { setRail(false); railToggle.focus(); }
});

// Plain copy buttons beside install commands.
const copyStatus = document.querySelector('[data-copy-status]');
for (const copy of document.querySelectorAll('[data-copy]')) {
  copy.addEventListener('click', async () => {
    const code = copy.parentElement.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = 'Copied';
      if (copyStatus) copyStatus.textContent = 'Copied to the clipboard.';
    } catch {
      copy.textContent = 'Copy failed';
      code.parentElement.focus();
      getSelection()?.selectAllChildren(code);
      if (copyStatus) copyStatus.textContent = 'The clipboard is blocked here. The command is selected for copying by hand.';
    }
    setTimeout(() => { copy.textContent = 'Copy'; }, 2400);
  });
}

// "On this page" closes after a jump and moves focus to the heading it named.
for (const disclosure of document.querySelectorAll('.toc-inline')) {
  disclosure.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (!link) return;
    disclosure.open = false;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
  });
}

// The moving field lives in the margins of the index and the 404, never under reading text.
const fieldBox = document.querySelector('[data-field]');
if (fieldBox) {
  import('../manaburn/field.mjs').then(({ mountField }) => {
    const calm = () => document.querySelector('[data-calm]');
    const field = mountField(fieldBox, fieldBox.querySelector('canvas'), theme.resolved, calm);
    theme.subscribe(({ resolved }) => {
      const box = button?.getBoundingClientRect();
      field.setTheme(resolved, box ? [box.left + box.width / 2, box.top + box.height / 2] : null);
    });
    addEventListener('pointermove', (event) => { if (event.pointerType === 'mouse') field.pointer(event.clientX, event.clientY); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => field.leave());
    let queued = false;
    addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; field.measureCalm(false); });
    }, { passive: true });
    document.fonts?.ready.then(() => field.measureCalm(true));
  });
}
