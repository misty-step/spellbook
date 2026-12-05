import { previewComposition } from '../lib/composer.mjs';

const composer = document.querySelector('skill-composer');
if (composer) {
  const picker = composer.querySelector('.preset-picker');
  const presets = [...picker.querySelectorAll('[data-preset]')];
  const description = composer.querySelector('[data-preset-description]');
  const activeSkills = composer.querySelector('[data-active-skills]');
  const skillPicker = composer.querySelector('.skill-picker');
  const choices = [...skillPicker.querySelectorAll('[data-skill]')];
  const skills = new Map(choices.map(({ dataset }) => [dataset.skill, dataset]));
  const command = composer.querySelector('[data-command]');
  const manifest = composer.querySelector('[data-manifest]');
  const count = composer.querySelector('[data-manifest-count]');
  const copy = composer.querySelector('[data-copy-command]');
  const copyLabel = copy.querySelector('[data-copy-label]');
  const status = composer.querySelector('[data-composer-status]');

  let preset = presets[0];
  let presetSkills = preset.dataset.skills.split(',');
  let selected = new Set(presetSkills);
  let copyAttempt = 0;
  let copyTimer;

  function setCopyState(state, label, announcement = '') {
    copy.dataset.state = state;
    copy.setAttribute('aria-busy', String(state === 'pending'));
    copyLabel.textContent = label;
    status.textContent = announcement;
  }

  function render() {
    for (const button of composer.querySelectorAll('[data-skill]')) {
      button.setAttribute('aria-pressed', String(selected.has(button.dataset.skill)));
    }
    const preview = previewComposition(preset.dataset.preset, presetSkills, selected, skills);
    command.textContent = preview.command || 'Select a skill to compose a command.';
    manifest.textContent = preview.hashes;
    manifest.parentElement.scrollTo(0, 0);
    count.textContent = `SHA-256 · ${preview.count} ${preview.count === 1 ? 'file' : 'files'}`;
    copy.disabled = !preview.command;
    copyAttempt++;
    clearTimeout(copyTimer);
    setCopyState('', 'Copy Command');
  }

  function addSkillButton(name) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.skill = name;
    button.textContent = name;
    activeSkills.append(button);
  }

  for (const [index, button] of presets.entries()) {
    button.addEventListener('click', () => {
      if (preset === button) return;
      preset.setAttribute('aria-pressed', 'false');
      preset = button;
      preset.setAttribute('aria-pressed', 'true');
      picker.dataset.presetIndex = String(index);
      presetSkills = preset.dataset.skills.split(',');
      selected = new Set(presetSkills);
      description.textContent = preset.dataset.description;
      activeSkills.replaceChildren();
      presetSkills.forEach(addSkillButton);
      render();
    });
  }

  composer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-skill]');
    if (!button) return;
    const name = button.dataset.skill;
    if (selected.has(name)) {
      selected.delete(name);
    } else {
      selected.add(name);
      if (!activeSkills.querySelector(`[data-skill="${name}"]`)) addSkillButton(name);
    }
    render();
  });

  skillPicker.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !skillPicker.open) return;
    skillPicker.open = false;
    skillPicker.querySelector('summary').focus();
  });

  copy.addEventListener('click', async () => {
    const attempt = ++copyAttempt;
    clearTimeout(copyTimer);
    setCopyState('pending', 'Copying…');
    try {
      await navigator.clipboard.writeText(command.textContent);
      if (attempt !== copyAttempt) return;
      setCopyState('copied', 'Copied', 'Command copied to clipboard.');
      copyTimer = setTimeout(() => setCopyState('', 'Copy Command'), 2200);
    } catch {
      if (attempt !== copyAttempt) return;
      command.parentElement.focus();
      document.getSelection()?.selectAllChildren(command);
      setCopyState('', 'Copy Command', 'Clipboard unavailable. The command is selected for manual copying.');
    }
  });

  for (const button of composer.querySelectorAll('button:disabled')) button.disabled = false;
}
