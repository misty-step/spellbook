import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { normalize, parseStored, skillForUrl, toggle, triggerOf } from '../src/lib/working-set.mjs';

const catalog = JSON.parse(readFileSync(new URL('../../catalog.json', import.meta.url)));
const known = new Set(catalog.skills.map(({ name }) => name));
const skills = catalog.skills.map(({ name }) => ({ name, url: name === 'misty' ? '/library/misty/' : `/library/skills/${name}/` }));

test('stored sets keep known skills once, in order, and survive corrupt storage', () => {
  assert.deepEqual(parseStored('["verify","nope","design","verify"]', known), ['verify', 'design']);
  assert.deepEqual(parseStored('{not json', known), []);
  assert.deepEqual(parseStored(null, known), []);
  assert.deepEqual(normalize('verify', known), []);
});

test('adding appends in selection order and adding again removes', () => {
  assert.deepEqual(toggle(toggle(['misty'], 'verify'), 'design'), ['misty', 'verify', 'design']);
  assert.deepEqual(toggle(['misty', 'verify'], 'misty'), ['verify']);
});

test('every catalog skill has a nonempty trigger clause', () => {
  for (const { name, description } of catalog.skills) {
    const trigger = triggerOf(description);
    assert.ok(trigger.length > 0 && trigger.length <= description.length, name);
    assert.ok(!trigger.endsWith(':'), name);
  }
});

test('skill and reference pages map to the skill they load with', () => {
  assert.equal(skillForUrl('/library/skills/design/', skills), 'design');
  assert.equal(skillForUrl('/library/skills/design/motion/#easing', skills), 'design');
  assert.equal(skillForUrl('/library/misty/', skills), 'misty');
  assert.equal(skillForUrl('/library/skills/misty/council/', skills), 'misty');
  assert.equal(skillForUrl('/library/skills/design-exploration/', skills), 'design-exploration');
  assert.equal(skillForUrl('/philosophy/', skills), null);
});
