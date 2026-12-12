/* Load as a classic, parser-blocking external script in <head>, before CSS.
   This small entry mirrors theme.mjs's storage key and accepted preferences. */
(() => {
  try {
    const preference = localStorage.getItem('manaburn.theme')
    if (preference === 'light' || preference === 'dark') {
      document.documentElement.dataset.mbTheme = preference
      const scheme = document.querySelector('meta[name="color-scheme"]')
      if (scheme) scheme.content = preference
    }
  } catch {
    // If storage is unavailable, the stylesheet still follows the OS.
  }
})()
