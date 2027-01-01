import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { handleSkills } from '../src/lib/skills-api.mjs';

const root = new URL('../../', import.meta.url);
const catalog = JSON.parse(readFileSync(new URL('catalog.json', root), 'utf8'));
const projectSkills = JSON.parse(readFileSync(new URL('project-skills.json', root), 'utf8'));
const call = (query = '', method = 'GET') => handleSkills(
  new Request(`https://spellbook.mistystep.io/api/skills${query}`, { method }),
  { catalog, projectSkills },
);

test('/api/skills lists all core and project skills together with zero duplicates', async () => {
  const res = call();
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.schema, 'spellbook.skills-list/v1');
  const core = catalog.skills.length;
  const project = projectSkills.skills.length;
  const total = core + project;
  assert.deepEqual(body.counts, { total, core, project, available: total, pending: 0 });
  assert.equal(new Set(body.skills.map((s) => s.name)).size, total);
  for (const skill of catalog.skills) {
    assert.equal(body.skills.find(s => s.name === skill.name).bucket, skill.bucket, skill.name);
    assert.equal(body.skills.find(s => s.name === skill.name).tier, skill.tier, skill.name);
    assert.equal(body.skills.find(s => s.name === skill.name).usage_pruning, skill.usage_pruning, skill.name);
  }
});

test('/api/skills?skills= resolves ordered core + available project subset and fails closed on unknown names', async () => {
  const res = call('?skills=design-exploration,scry,parlor,manaburn');
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.cli_command, 'spellbook list --skills design-exploration,scry,parlor,manaburn --json');
  assert.deepEqual(body.skills.map((s) => `${s.name}:${s.source_kind}:${s.resolution}:${s.present}`), [
    'design-exploration:core:core:true',
    'scry:project:remote:false',
    'parlor:project:remote:false',
    'manaburn:project:remote:false',
  ]);
  assert.equal(body.skills[1].source_ref, 'misty-step/scry@skills/scry/SKILL.md');
  assert.equal(body.skills[1].local_sibling_path, '../scry/skills/scry/SKILL.md');
  assert.equal(body.skills[3].local_sibling_path, '../manaburn/SKILL.md');

  const bad = call('?skills=design-exploration,nonexistent');
  assert.equal(bad.status, 400);
  assert.deepEqual(await bad.json(), { status: 'error', reason: 'unknown_skill', unknown: ['nonexistent'] });
});

test('/api/skills?q= searches across both core and project skills cleanly', async () => {
  const res = call('?q=overmind');
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.schema, 'spellbook.skills-search/v1');
  assert.deepEqual(body.results.map((r) => r.name), ['kaylee-overmind']);
  assert.equal(body.counts.core, 0);
  assert.equal(body.counts.project, 1);

  const scryRes = await call('?q=scry').json();
  assert.equal(scryRes.results[0].name, 'scry');
  assert.equal(scryRes.results[0].source_ref, 'misty-step/scry@skills/scry/SKILL.md');
});

test('studio tools lead to one core pointer in search', async () => {
  for (const query of [
    'Colab', 'OpenRouter', 'Decision Models', 'Exa', 'Firecrawl', 'Fal', 'Marmalade', 'Blood',
    'Manaburn', 'optimistic', 'R2', 'WebGL2', 'waterfall',
  ]) {
    const { results } = await call('?scope=core&q=' + encodeURIComponent(query)).json();
    assert.deepEqual(results.map(r => [r.name, r.bucket]), [['sci-fi-capabilities', 'tool-and-primitive-pointers']], query);
  }
});

test('/api/skills honors scope, status, HEAD, and 405 Method Not Allowed', async () => {
  const pending = await call('?scope=project&status=pending').json();
  assert.equal(pending.counts.total, 0);
  const fixture = { ...projectSkills, skills: [{ ...projectSkills.skills[0], status: 'pending' }] };
  const result = await handleSkills(new Request('https://example.org/api/skills?status=pending'), { catalog, projectSkills: fixture }).json();
  assert.deepEqual(result.skills.map(s => s.name), [fixture.skills[0].name]);

  const head = call('', 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');

  const post = call('', 'POST');
  assert.equal(post.status, 405);
  assert.equal(post.headers.get('allow'), 'GET, HEAD');
});

test('/api/skills keeps exclusions visible without matching them as triggers', async () => {
  const { results } = await call('?scope=core&q=switchable').json();
  assert.deepEqual(results.map(skill => skill.name), ['design-exploration']);
  assert.match(results[0].description, /Not for:/);
});
