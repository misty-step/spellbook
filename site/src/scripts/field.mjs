// Manaburn's moving field, kept to the breathing room around the home page's opening.
// It follows the theme toggle and the OS, keeps the headline and task field calm,
// pauses once the opening scrolls away, and renders one still frame under reduced motion.
import { mountField } from '@misty-step/manaburn/field.mjs';

const box = document.querySelector('[data-field]');
const band = document.querySelector('[data-field-band]');
if (box && band) {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const resolved = () => (root.dataset.theme === 'dark' || (root.dataset.theme === 'auto' && system.matches) ? 'dark' : 'light');
  // The field maps viewport coordinates onto a fixed, full-viewport box. Here it fills the
  // opening band instead, so pointer and calm rectangles are given relative to that box.
  const calm = document.querySelector('[data-field-calm]');
  const local = (x, y) => {
    const origin = box.getBoundingClientRect();
    return [x - origin.left, y - origin.top];
  };
  const calmBox = {
    getBoundingClientRect() {
      const origin = box.getBoundingClientRect();
      const r = calm.getBoundingClientRect();
      return { left: r.left - origin.left, right: r.right - origin.left, top: r.top - origin.top, bottom: r.bottom - origin.top };
    },
  };
  const field = mountField(box, box.querySelector('canvas'), resolved(), () => calmBox);
  let theme = resolved();
  const sync = () => {
    const next = resolved();
    if (next === theme) return;
    theme = next;
    field.setTheme(next);
  };
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  system.addEventListener('change', sync);
  band.addEventListener('pointermove', (event) => field.pointer(...local(event.clientX, event.clientY)), { passive: true });
  band.addEventListener('pointerleave', () => field.leave());
  band.addEventListener('pointerdown', (event) => {
    if (event.target === band) field.poke(...local(event.clientX, event.clientY));
  });
  new ResizeObserver(() => field.measureCalm(true)).observe(calm);
  document.fonts?.ready.then(() => field.measureCalm(true));
  new IntersectionObserver(([entry]) => {
    field.pause(!entry.isIntersecting);
    box.toggleAttribute('data-away', !entry.isIntersecting);
  }).observe(band);
}
