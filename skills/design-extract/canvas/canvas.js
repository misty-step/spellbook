(() => {
  const root = document.documentElement;
  const board = document.querySelector('#pieces');
  const workspace = document.querySelector('#workspace');
  const baseStyles = document.querySelector('#piece-styles').content;
  const rules = document.querySelector('.rules');
  const narrow = matchMedia('(max-width: 600px)');
  rules.open = !narrow.matches;
  narrow.addEventListener('change', (event) => { rules.open = !event.matches; });

  for (const template of document.querySelectorAll('template[data-piece]')) {
    const figure = document.createElement('figure');
    figure.className = template.hasAttribute('data-wide') ? 'piece wide' : 'piece';
    figure.id = template.id ? template.id + '-piece' : '';
    const caption = document.createElement('figcaption');
    caption.textContent = template.dataset.piece;
    const specimen = document.createElement('div');
    specimen.className = 'specimen';
    const shadow = specimen.attachShadow({ mode: 'open' });
    shadow.append(baseStyles.cloneNode(true), template.content.cloneNode(true));
    figure.append(caption, specimen);
    board.append(figure);

    const motion = shadow.querySelector('[data-toggle-motion]');
    motion?.addEventListener('click', () => {
      const paused = specimen.toggleAttribute('data-paused');
      motion.textContent = paused ? 'Play loop' : 'Pause loop';
    });
  }

  const theme = document.querySelector('#theme');
  theme.addEventListener('click', () => {
    const dark = root.dataset.viewerTheme !== 'dark';
    root.dataset.viewerTheme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
  });

  const fit = document.querySelector('#fit');
  const zoomIn = document.querySelector('#zoom-in');
  const zoomOut = document.querySelector('#zoom-out');
  let zoom = 100;
  const setZoom = (value) => {
    zoom = value;
    board.style.zoom = zoom / 100;
    board.style.width = zoom === 100 ? '' : workspace.clientWidth + 'px';
    fit.textContent = zoom === 100 ? 'Fit' : zoom + '%';
    fit.setAttribute('aria-pressed', String(zoom === 100));
    zoomIn.disabled = zoom >= 175;
    zoomOut.disabled = zoom <= 75;
    if (zoom === 100) workspace.scrollLeft = 0;
  };
  fit.addEventListener('click', () => setZoom(100));
  zoomIn.addEventListener('click', () => setZoom(Math.min(175, zoom + 25)));
  zoomOut.addEventListener('click', () => setZoom(Math.max(75, zoom - 25)));
  new ResizeObserver(() => setZoom(zoom)).observe(workspace);

  const copy = document.querySelector('#copy');
  const dialog = document.querySelector('#tokens-dialog');
  const textarea = document.querySelector('#token-text');
  let reset;
  copy.addEventListener('click', async () => {
    if (copy.getAttribute('aria-busy') === 'true') return;
    const styles = getComputedStyle(root);
    const properties = Array.from(document.querySelector('#taste-tokens').sheet.cssRules)
      .find((rule) => rule.selectorText === ':root').style;
    const lines = Array.from(properties).filter((name) => name.startsWith('--taste-'))
      .map((name) => '  ' + name + ': ' + styles.getPropertyValue(name).trim() + ';');
    const tokens = ':root {\n' + lines.join('\n') + '\n}';
    copy.setAttribute('aria-busy', 'true');
    try {
      await navigator.clipboard.writeText(tokens);
      clearTimeout(reset);
      copy.textContent = 'Copied';
      reset = setTimeout(() => { copy.textContent = 'Copy tokens'; }, 1800);
    } catch {
      textarea.value = tokens;
      dialog.showModal();
      textarea.select();
    } finally {
      copy.removeAttribute('aria-busy');
    }
  });
})();
