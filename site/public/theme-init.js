/* Manaburn theme bootstrap (misty-step/manaburn src/theme-init.js @ 7b9a239), loaded as a
   classic, parser-blocking script before CSS so a stored choice paints with no flash.
   Spellbook adds two lines: it carries a choice stored under the reader's earlier key,
   and marks the document as scripted so JS-only controls appear. */
(() => {
  const root = document.documentElement
  root.dataset.js = ''
  try {
    const legacy = localStorage.getItem('misty-step-theme')
    if (legacy !== null) {
      if ((legacy === 'light' || legacy === 'dark') && localStorage.getItem('manaburn.theme') === null) localStorage.setItem('manaburn.theme', legacy)
      localStorage.removeItem('misty-step-theme')
    }
    const preference = localStorage.getItem('manaburn.theme')
    if (preference === 'light' || preference === 'dark') {
      root.dataset.mbTheme = preference
      const scheme = document.querySelector('meta[name="color-scheme"]')
      if (scheme) scheme.content = preference
    }
  } catch {
    // If storage is unavailable, the stylesheet still follows the OS.
  }
})()
