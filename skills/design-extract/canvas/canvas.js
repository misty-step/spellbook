class TasteCanvas extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.append(document.querySelector('#taste-sheet').content.cloneNode(true));
    this.sheet = root.querySelector('.sheet');

    const palette = root.querySelector('.palette');
    for (const entry of root.querySelectorAll('.legend [data-share]')) {
      const { color, share } = entry.dataset;
      const swatch = document.createElement('span');
      swatch.style.backgroundColor = color || 'var(--taste-ink-soft)';
      swatch.style.flexGrow = share;
      palette.append(swatch);
      entry.append(`${color ? ` ${color}` : ''} · ${share}%`);
    }

    const motion = root.querySelector('#motion');
    motion?.addEventListener('click', () => {
      const playing = motion.getAttribute('aria-pressed') !== 'true';
      motion.setAttribute('aria-pressed', String(playing));
      motion.closest('.motion-track').dataset.playing = String(playing);
      motion.textContent = playing ? 'Pause loop' : 'Play loop';
    });
  }

  set theme(value) {
    this.sheet.dataset.theme = value;
  }

  set zoom(value) {
    this.sheet.style.width = value === 'fit' ? '' : `${this.clientWidth}px`;
    this.sheet.style.zoom = value === 'fit' ? '' : value;
  }

  tokens() {
    const declarations = document.querySelector('#taste-tokens').sheet.cssRules[0].style;
    const computed = getComputedStyle(this.sheet);
    const lines = [...declarations].filter(name => name.startsWith('--taste-'))
      .map(name => `  ${name}: ${computed.getPropertyValue(name).trim()};`);
    return `:root {\n${lines.join('\n')}\n}`;
  }
}

customElements.define('taste-canvas', TasteCanvas);
const canvas = document.querySelector('taste-canvas');
const theme = document.querySelector('#theme');
const zoom = document.querySelector('#zoom');
const status = document.querySelector('#status');
const resize = new ResizeObserver(() => { canvas.zoom = zoom.value; });
resize.observe(canvas);
zoom.addEventListener('change', () => { canvas.zoom = zoom.value; });
theme.addEventListener('click', () => {
  const dark = theme.getAttribute('aria-pressed') !== 'true';
  theme.setAttribute('aria-pressed', String(dark));
  canvas.theme = dark ? 'dark' : 'light';
});
let statusTimer;
const copy = document.querySelector('#copy');
copy.addEventListener('click', async () => {
  if (copy.getAttribute('aria-busy') === 'true') return;
  copy.setAttribute('aria-busy', 'true');
  try {
    await navigator.clipboard.writeText(canvas.tokens());
    status.textContent = 'Tokens copied';
  } catch {
    // Serve over localhost if clipboard access is unavailable.
    status.textContent = 'Clipboard unavailable. Open the canvas on localhost.';
  } finally {
    copy.removeAttribute('aria-busy');
  }
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { status.textContent = ''; }, 4000);
});
