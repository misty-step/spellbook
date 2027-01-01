import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { previewComposition } from '../src/lib/composer.mjs';

const source = new URL('../../', import.meta.url);
const catalog = JSON.parse(readFileSync(new URL('catalog.json', source)));
const skills = new Map(catalog.skills.map((skill) => [skill.name, skill]));
const cli = (args) => JSON.parse(execFileSync(process.execPath, [fileURLToPath(new URL('scripts/compose.mjs', source)), ...args]));

test('the catalog the composer reads has unique names and no presets', () => {
  assert.equal(catalog.presets, undefined);
  assert.equal(skills.size, catalog.skills.length);
});

test('composer reproduces the CLI manifest for any selection, in selection order', () => {
  const names = catalog.skills.map(({ name }) => name);
  for (const selection of [['design-exploration', 'design'], ['design', 'design-exploration'], names, [...names].reverse().slice(0, 4)]) {
    const preview = previewComposition(selection, skills);
    const [, ...args] = preview.command.split(' ');
    assert.deepEqual(args.slice(0, 2), ['compose', '--skills']);
    const manifest = cli(args);
    assert.deepEqual(manifest.skills.map(({ name }) => name), selection);
    assert.deepEqual(JSON.parse(preview.hashes), manifest.file_hashes);
    assert.equal(preview.count, selection.length);
  }
});

test('an empty selection has no runnable command or hashes', () => {
  assert.deepEqual(previewComposition([], skills), { command: '', count: 0, hashes: '{}' });
});

test('composer supports combined core and project skills with honest available vs pending mount plans', () => {
  const projectRegistry = JSON.parse(readFileSync(new URL('project-skills.json', source)));
  const unified = new Map([
    ...catalog.skills.map((skill) => [skill.name, { ...skill, sourceKind: 'core' }]),
    ...projectRegistry.skills.map((skill) => [skill.name, { ...skill, sourceKind: 'project' }]),
  ]);

  const preview = previewComposition(['design-exploration', 'scry', 'manaburn'], unified);
  assert.equal(preview.command, 'spellbook list --skills design-exploration,scry,manaburn --json');
  assert.equal(preview.count, 3);
  const plan = JSON.parse(preview.hashes);
  assert.equal(plan['.agents/skills/design-exploration/SKILL.md'].source, 'skills/design-exploration/SKILL.md');
  assert.equal(plan['.agents/skills/design-exploration/SKILL.md'].status, 'available');
  assert.equal(plan['.agents/skills/scry/SKILL.md'].source, 'misty-step/scry@skills/scry/SKILL.md');
  assert.equal(plan['.agents/skills/scry/SKILL.md'].status, 'available');
  assert.match(plan['.agents/skills/scry/SKILL.md'].raw_url, /raw\.githubusercontent\.com\/misty-step\/scry\/master\/skills\/scry\/SKILL\.md$/);
  assert.equal(plan['.agents/skills/manaburn/SKILL.md'].source, 'misty-step/manaburn@SKILL.md');
  assert.equal(plan['.agents/skills/manaburn/SKILL.md'].status, 'available');
  unified.get('manaburn').status = 'pending';
  const pending = JSON.parse(previewComposition(['manaburn'], unified).hashes);
  assert.match(pending['.agents/skills/manaburn/SKILL.md'].note, /Not yet present on master/i);

  // Verify the generated CLI command actually executes and returns the matching skills in order.
  const [, ...args] = preview.command.split(' ');
  const resolved = cli(args);
  assert.deepEqual(resolved.skills.map((s) => s.name), ['design-exploration', 'scry', 'manaburn']);
});
