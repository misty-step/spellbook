// One drawn 16px icon set for the reader. Each icon is decorative; its control carries the label.
const svg = (body, extra = '') => `<svg class="icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${body}</svg>`;

export const icons = {
  search: svg('<circle cx="7" cy="7" r="4.6"/><path d="m10.4 10.4 3.4 3.4"/>'),
  copy: svg('<rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.2V3a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.3"/>'),
  check: svg('<path d="m3.5 8.4 2.9 2.9 6.1-6.6"/>'),
  plus: svg('<path d="M8 3.5v9M3.5 8h9"/>'),
  remove: svg('<path d="m4.5 4.5 7 7m0-7-7 7"/>'),
  chevron: svg('<path d="m5 6 3 3 3-3"/>'),
  warn: svg('<path d="M8 2.2 14.2 13H1.8Z"/><path d="M8 6.4v3"/><circle cx="8" cy="11.1" r=".4" fill="currentColor"/>'),
};

// The theme button's three states, drawn: half disc (System), sun (Light), moon (Dark).
export const themeIcons = [
  ['auto', '<circle cx="8" cy="8" r="5.6"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2Z" fill="currentColor" stroke="none"/>'],
  ['light', '<circle cx="8" cy="8" r="3"/><path d="M8 1v2m0 10v2M1 8h2m10 0h2M3 3l1.4 1.4m7.2 7.2L13 13M3 13l1.4-1.4m7.2-7.2L13 3"/>'],
  ['dark', '<path d="M13.8 9.2A5.2 5.2 0 0 1 6.8 2.2a5.9 5.9 0 1 0 7 7Z"/>'],
].map(([mode, body]) => svg(body, ` data-theme-icon="${mode}"`));
