// Run before first paint so a stored preference also applies on direct visits.
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const meta = document.querySelector('meta[name="theme-color"]');
  const storageKey = 'misty-step-theme';
  const modes = ['auto', 'light', 'dark'];
  const labels = ['Auto (system)', 'Light', 'Dark'];
  let mode = 'auto';
  let button;

  try {
    const saved = localStorage.getItem(storageKey);
    if (modes.includes(saved)) mode = saved;
  } catch { /* The preference still works for this page. */ }

  function apply() {
    root.dataset.theme = mode;
    const dark = mode === 'dark' || (mode === 'auto' && system.matches);
    meta.content = dark ? '#10141C' : '#F4F5F6';
    const index = modes.indexOf(mode);
    button?.setAttribute('aria-label', `Theme is ${labels[index]}. Switch to ${labels[(index + 1) % modes.length]}.`);
  }

  apply();
  system.addEventListener('change', apply);
  root.dataset.js = '';

  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('[data-theme-toggle]');
    if (!button) return;
    apply();
    button.addEventListener('click', () => {
      mode = modes[(modes.indexOf(mode) + 1) % modes.length];
      try { localStorage.setItem(storageKey, mode); } catch { /* Storage is optional. */ }
      apply();
    });
  });
})();
