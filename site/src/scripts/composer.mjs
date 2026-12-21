import { previewComposition } from '../lib/composer.mjs';

const composer = document.querySelector('skill-composer');
if (composer) {
  const choices = [...composer.querySelectorAll('[data-skill]')];
  const skills = new Map(choices.map(({ dataset }) => [dataset.skill, dataset]));
  const command = composer.querySelector('[data-command]');
  const manifest = composer.querySelector('[data-manifest]');
  const manifestLabel = composer.querySelector('[data-manifest-label]');
  const count = composer.querySelector('[data-manifest-count]');
  const copy = composer.querySelector('[data-copy-command]');
  const copyLabel = copy.querySelector('[data-copy-label]');
  const status = composer.querySelector('[data-composer-status]');

  // Selection order is prompt order, so keep it as the user builds it.
  let selected = choices.filter((button) => button.getAttribute('aria-pressed') === 'true').map((button) => button.dataset.skill);
  let copyAttempt = 0;
  let copyTimer;

  function setCopyState(state, label, announcement = '') {
    copy.dataset.state = state;
    copy.setAttribute('aria-busy', String(state === 'pending'));
    copyLabel.textContent = label;
    status.textContent = announcement;
  }

  function render() {
    for (const button of choices) button.setAttribute('aria-pressed', String(selected.includes(button.dataset.skill)));
    const preview = previewComposition(selected, skills);
    const projectCount = selected.filter((name) => skills.get(name)?.sourceKind === 'project').length;
    const coreCount = selected.length - projectCount;
    command.textContent = preview.command || 'Select a skill to compose a command.';
    manifest.textContent = preview.hashes;
    manifest.parentElement.scrollTo(0, 0);
    if (manifestLabel) manifestLabel.textContent = projectCount > 0 ? 'Mount plan' : 'File hashes';
    count.textContent = projectCount > 0
      ? `${coreCount} core · ${projectCount} project`
      : `SHA-256 · ${preview.count} ${preview.count === 1 ? 'file' : 'files'}`;
    copy.disabled = !preview.command;
    copyAttempt++;
    clearTimeout(copyTimer);
    setCopyState('', 'Copy');
  }

  for (const button of choices) {
    button.addEventListener('click', () => {
      const name = button.dataset.skill;
      selected = selected.includes(name) ? selected.filter((item) => item !== name) : [...selected, name];
      render();
    });
  }

  copy.addEventListener('click', async () => {
    const attempt = ++copyAttempt;
    clearTimeout(copyTimer);
    setCopyState('pending', 'Copying…');
    try {
      await navigator.clipboard.writeText(command.textContent);
      if (attempt !== copyAttempt) return;
      setCopyState('copied', 'Copied', 'Command copied to clipboard.');
      copyTimer = setTimeout(() => setCopyState('', 'Copy'), 2200);
    } catch {
      if (attempt !== copyAttempt) return;
      command.parentElement.focus();
      document.getSelection()?.selectAllChildren(command);
      setCopyState('', 'Copy', 'Clipboard unavailable. The command is selected for manual copying.');
    }
  });

  for (const button of composer.querySelectorAll('button:disabled')) button.disabled = false;
}
