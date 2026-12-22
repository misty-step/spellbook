import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { tested } from '../src/copy/home.mjs';
import { statusFor } from '../src/lib/evidence.mjs';

test('the home page names exactly the skills with a measured part', () => {
  const { skills } = JSON.parse(readFileSync(new URL('../../catalog.json', import.meta.url), 'utf8'));
  const measured = skills.filter((skill) => statusFor(skill).measured).map(({ name }) => name).sort();
  const named = [...tested.matchAll(/(\w+)’s/g)].map(([, name]) => name.toLowerCase()).sort();
  assert.deepEqual(measured, ['design', 'verify']);
  assert.deepEqual(named, measured);
});
