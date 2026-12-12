// Copy a code block's text from its button, with inline feedback. When the clipboard is refused,
// select the text so a long-press or Ctrl+C still works, and say so.
const timers = new WeakMap();

export async function copyText(button, code, label, done = 'Copied.') {
  const text = button.querySelector('[data-label]');
  const status = document.querySelector('[data-tray-status]');
  clearTimeout(timers.get(button));
  let copied = true;
  try {
    await navigator.clipboard.writeText(code.textContent);
  } catch {
    copied = false;
    code.parentElement.focus();
    getSelection()?.selectAllChildren(code);
  }
  button.dataset.state = copied ? 'copied' : 'failed';
  text.textContent = copied ? 'Copied' : 'Copy failed';
  status.textContent = copied ? done : 'The clipboard is unavailable. The text is selected; copy it with your keyboard or a long press.';
  timers.set(button, setTimeout(() => {
    delete button.dataset.state;
    text.textContent = label;
  }, 2400));
}
