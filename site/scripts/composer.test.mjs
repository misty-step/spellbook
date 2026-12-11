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

test('the catalog the composer reads has no presets', () => {
  assert.equal(catalog.presets, undefined);
  assert.equal(catalog.skills.length, 15);
});

test('composer reproduces the CLI manifest for any selection, in selection order', () => {
  const names = catalog.skills.map(({ name }) => name);
  for (const selection of [['misty', 'verify'], ['verify', 'misty'], names, [...names].reverse().slice(0, 4)]) {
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
