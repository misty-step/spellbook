import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { previewComposition } from '../src/lib/composer.mjs';

const source = new URL('../../', import.meta.url);
const catalog = JSON.parse(readFileSync(new URL('catalog.json', source)));
const skills = new Map(catalog.skills.map((skill) => [skill.name, skill]));

for (const [role, preset] of Object.entries(catalog.presets)) {
  test(`composer reproduces the CLI manifest for ${role} and its edits`, () => {
    const extra = catalog.skills.find(({ name }) => !preset.skills.includes(name)).name;
    for (const names of [preset.skills, [...preset.skills, extra], [...preset.skills.slice(1), extra]]) {
      const preview = previewComposition(role, preset.skills, new Set(names), skills);
      const [, ...args] = preview.command.split(' ');
      const cli = JSON.parse(execFileSync(process.execPath, [fileURLToPath(new URL('scripts/compose.mjs', source)), ...args]));
      assert.deepEqual(cli.skills.map(({ name }) => name), names);
      assert.deepEqual(JSON.parse(preview.hashes), cli.file_hashes);
      assert.equal(preview.count, names.length);
    }
  });
}

test('an empty selection has no runnable command or hashes', () => {
  assert.deepEqual(previewComposition('verifier', ['verify'], new Set(), skills), {
    command: '', count: 0, hashes: '{}',
  });
});
