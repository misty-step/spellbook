// The last task the reader asked the finder, kept across visits on this device.
const KEY = 'spellbook.task';

export function lastTask() {
  try { return localStorage.getItem(KEY)?.trim() || null; } catch { return null; }
}

export function rememberTask(task) {
  try { localStorage.setItem(KEY, task); } catch { /* The finder still works for this page. */ }
}
