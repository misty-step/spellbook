import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

// The graph resolves the repository root and commit at import, so point both at a fixture first.
const root = mkdtempSync(path.join(tmpdir(), 'spellbook-graph-'));
process.env.STACK_REPO_ROOT = root;
process.env.SITE_COMMIT = 'a'.repeat(40);
const put = (file, text) => {
  mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  writeFileSync(path.join(root, file), text);
};
put('package.json', '{"version":"0.0.0"}');
const { createGraph } = await import('../src/lib/graph.mjs');
after(() => rmSync(root, { recursive: true, force: true }));

const skill = (name, body) => `---\nname: ${name}\ndescription: Help with ${name}.\n---\n\n${body}\n`;
const graphOf = (...ids) => createGraph(ids.map((id) => ({ id })));

test('a skill with a body H1 is titled by it', async () => {
  put('skills/alpha/SKILL.md', skill('alpha', '# Alpha Skill\n\n## Steps\n\nBody.'));
  const [doc] = (await graphOf('skills/alpha/SKILL.md')).documents;
  assert.equal(doc.title, 'Alpha Skill');
  assert.deepEqual(doc.headings.map(({ id, depth }) => [id, depth]), [['alpha-skill', 1], ['steps', 2]]);
  assert.doesNotMatch(doc.html, /<h1/);
});

test('a skill without a body H1 is titled by its frontmatter name', async () => {
  put('skills/upstream/SKILL.md', skill('upstream', '## Upstream\n\nSee [the reference](./notes/REFERENCE.md).\n\n## Steps\n\nBody.'));
  put('skills/upstream/notes/REFERENCE.md', 'Reference.\n');
  const [doc] = (await graphOf('skills/upstream/SKILL.md')).documents;
  assert.equal(doc.title, 'upstream');
  assert.equal(doc.url, '/library/skills/upstream/');
  // The page title takes the first slug, so a section of the same name cannot collide with it.
  assert.deepEqual(doc.headings.map(({ id, depth }) => [id, depth]), [['upstream', 1], ['upstream-1', 2], ['steps', 2]]);
  assert.doesNotMatch(doc.html, /<h1/);
  assert.match(doc.html, /blob\/a{40}\/skills\/upstream\/notes\/REFERENCE\.md/);
});

test('documents other than skills still need an H1', async () => {
  put('docs/philosophy.md', 'No title here.\n');
  await assert.rejects(graphOf('docs/philosophy.md'), /docs\/philosophy\.md: a document needs an H1 title/);
  put('skills/nameless/SKILL.md', '---\ndescription: No name.\n---\n\n## Steps\n');
  await assert.rejects(graphOf('skills/nameless/SKILL.md'), /skills\/nameless\/SKILL\.md: a document needs an H1 title/);
});
