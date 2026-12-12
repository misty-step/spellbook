export const THEME_KEY = 'manaburn.theme'
export const THEME_MODES = Object.freeze(['system', 'light', 'dark'])

const normalize = (value) => THEME_MODES.includes(value) ? value : 'system'

/** One document-wide controller. Modules can subscribe without providing UI. */
export function createTheme(env = window) {
  const root = env.document.documentElement
  const meta = env.document.querySelector('meta[name="color-scheme"]')
  const media = env.matchMedia('(prefers-color-scheme: dark)')
  const listeners = new Set()
  let storage
  let preference = 'system'
  try {
    storage = env.localStorage
    preference = normalize(storage?.getItem(THEME_KEY))
  } catch {
    // Sandboxed documents may have no storage; the current tab still works.
  }
  let resolved
  function sync() {
    if (preference === 'system') delete root.dataset.mbTheme
    else root.dataset.mbTheme = preference
    if (meta) meta.content = preference === 'system' ? 'light dark' : preference
    resolved = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference
  }
  function notify() {
    sync()
    listeners.forEach((listener) => listener({ preference, resolved }))
  }
  const onSystem = () => {
    if (preference === 'system') notify()
  }
  const onStorage = ({ key, newValue, storageArea }) => {
    if (storage !== storageArea || (key !== THEME_KEY && key !== null)) return
    const next = normalize(newValue)
    if (next === preference) return
    preference = next
    notify()
  }
  sync()
  media.addEventListener('change', onSystem)
  env.addEventListener('storage', onStorage)
  return {
    get preference() { return preference },
    get resolved() { return resolved },
    set(next) {
      if (!THEME_MODES.includes(next)) throw new RangeError('Unknown Manaburn theme')
      if (next === preference) return
      preference = next
      try {
        if (next === 'system') storage?.removeItem(THEME_KEY)
        else storage?.setItem(THEME_KEY, next)
      } catch {
        // Keep the explicit selection in memory if persistence is denied.
      }
      notify()
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    destroy() {
      media.removeEventListener('change', onSystem)
      env.removeEventListener('storage', onStorage)
      listeners.clear()
    },
  }
}
