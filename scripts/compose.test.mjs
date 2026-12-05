import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildCatalog, checkCatalog, parseFrontmatter } from './compose.mjs';

const SCRIPT = fileURLToPath(new URL('./compose.mjs', import.meta.url));
const REPO = path.resolve(path.dirname(SCRIPT), '..');
const created = [];

after(() => {
  for (const dir of created) rmSync(dir, { recursive: true, force: true });
});

const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');

const SKILLS = {
  zeta: '---\nname: zeta\ndescription: "Last skill, with a quoted: colon and \\"escapes\\"."\ncategory: Design\n---\n\n# Zeta\n\nZeta body.\n',
  alpha: "---\nname: alpha\ndescription: 'Single-quoted, it''s fine.'\nmetadata:\n  category: research\n---\n# Alpha\n\nAlpha body.\n",
  mid: '---\nname: mid\ndescription: Plain unquoted scalar — with a dash\n---\n\n# Mid\n\nMid body.\n',
};

function makeFixture(skills = SKILLS) {
  const dir = mkdtempSync(path.join(tmpdir(), 'spellbook-compose-test-'));
  created.push(dir);
  for (const [name, content] of Object.entries(skills)) {
    mkdirSync(path.join(dir, 'skills', name), { recursive: true });
    writeFileSync(path.join(dir, 'skills', name, 'SKILL.md'), content);
  }
  return dir;
}

function run(args, root) {
  const res = spawnSync(process.execPath, [SCRIPT, ...args, ...(root ? ['--root', root] : [])], { encoding: 'utf8' });
  return { code: res.status, stdout: res.stdout, stderr: res.stderr };
}

function writeSkill(root, name, content) {
  mkdirSync(path.join(root, 'skills', name), { recursive: true });
  writeFileSync(path.join(root, 'skills', name, 'SKILL.md'), content);
}

test('frontmatter parser handles quoted, unquoted and nested scalars', () => {
  assert.deepEqual(parseFrontmatter(SKILLS.zeta).data, {
    name: 'zeta',
    description: 'Last skill, with a quoted: colon and "escapes".',
    category: 'Design',
  });
  assert.equal(parseFrontmatter(SKILLS.alpha).data.description, "Single-quoted, it's fine.");
  assert.deepEqual(parseFrontmatter(SKILLS.alpha).data.metadata, { category: 'research' });
  assert.equal(parseFrontmatter(SKILLS.mid).data.description, 'Plain unquoted scalar — with a dash');
  assert.equal(parseFrontmatter(SKILLS.mid).body, '\n# Mid\n\nMid body.\n');
});

test('catalog --write is deterministic, sorted by name, and hashes raw bytes', () => {
  const root = makeFixture();
  const first = run(['catalog', '--write'], root);
  assert.equal(first.code, 0, first.stderr);
  const bytes1 = readFileSync(path.join(root, 'catalog.json'));
  assert.equal(run(['catalog', '--write'], root).code, 0);
  const bytes2 = readFileSync(path.join(root, 'catalog.json'));
  assert.deepEqual(bytes1, bytes2);
  const text = bytes1.toString('utf8');
  assert.ok(text.endsWith('}\n'));
  assert.equal(text, `${JSON.stringify(JSON.parse(text), null, 2)}\n`);

  const catalog = JSON.parse(text);
  assert.equal(catalog.schema, 'spellbook.catalog/v1');
  assert.deepEqual(catalog.skills.map((s) => s.name), ['alpha', 'mid', 'zeta']);
  for (const entry of catalog.skills) {
    const raw = readFileSync(path.join(root, entry.path));
    assert.deepEqual(Object.keys(entry), ['name', 'description', 'path', 'sha256', 'bytes', 'category']);
    assert.equal(entry.path, `skills/${entry.name}/SKILL.md`);
    assert.equal(entry.sha256, sha(raw));
    assert.equal(entry.bytes, raw.length);
  }
  assert.deepEqual(catalog.skills.map((s) => s.category), ['research', 'general', 'design']);
  assert.deepEqual(buildCatalog(root), catalog);
});

test('catalog --check passes in sync and detects modified, added and removed skills', () => {
  const root = makeFixture();
  const missing = run(['catalog', '--check'], root);
  assert.equal(missing.code, 1);
  assert.match(missing.stderr, /catalog\.json is missing/);

  assert.equal(run(['catalog', '--write'], root).code, 0);
  const ok = run(['catalog', '--check'], root);
  assert.equal(ok.code, 0, ok.stderr);
  assert.match(ok.stdout, /PASS/);

  writeFileSync(path.join(root, 'skills/mid/SKILL.md'), `${SKILLS.mid}One more byte.\n`);
  const modified = run(['catalog', '--check'], root);
  assert.equal(modified.code, 1);
  assert.match(modified.stderr, /changed: skills\/mid\/SKILL\.md/);
  assert.equal(run(['catalog', '--write'], root).code, 0);

  writeSkill(root, 'beta', '---\nname: beta\ndescription: Added later.\n---\n# Beta\n');
  const added = run(['catalog', '--check'], root);
  assert.equal(added.code, 1);
  assert.match(added.stderr, /added: skills\/beta\/SKILL\.md/);
  assert.equal(run(['catalog', '--write'], root).code, 0);

  rmSync(path.join(root, 'skills/alpha'), { recursive: true });
  const removed = run(['catalog', '--check'], root);
  assert.equal(removed.code, 1);
  assert.match(removed.stderr, /removed: skills\/alpha\/SKILL\.md/);
  assert.equal(checkCatalog(root).ok, false);
});

test('compose emits a verified manifest with skills in requested order', () => {
  const root = makeFixture();
  assert.equal(run(['catalog', '--write'], root).code, 0);
  const catalogBytes = readFileSync(path.join(root, 'catalog.json'));

  const res = run(['compose', '--skills', 'zeta,alpha', '--json'], root);
  assert.equal(res.code, 0, res.stderr);
  const manifest = JSON.parse(res.stdout);
  assert.equal(manifest.schema, 'spellbook.compose/v1');
  assert.equal(manifest.catalog_sha256, sha(catalogBytes));
  assert.deepEqual(manifest.skills.map((s) => s.name), ['zeta', 'alpha']);
  const expectedHashes = {};
  for (const entry of manifest.skills) {
    const raw = readFileSync(path.join(root, entry.path));
    expectedHashes[entry.path] = sha(raw);
    assert.equal(entry.sha256, expectedHashes[entry.path]);
    assert.equal(entry.bytes, raw.length);
  }
  assert.deepEqual(manifest.file_hashes, expectedHashes);
  assert.deepEqual(manifest.skills.map((s) => s.category), ['design', 'research']);
  const md = manifest.prompt_markdown;
  assert.ok(md.indexOf('## Skill: zeta') < md.indexOf('## Skill: alpha'));
  assert.ok(md.indexOf('Zeta body.') < md.indexOf('Alpha body.'));
  assert.ok(!md.includes('description:'), 'frontmatter must not leak into prompt bodies');
  assert.ok(!md.includes('Mid body.'));

  const plain = run(['compose', '--skills', 'zeta,alpha'], root);
  assert.equal(plain.code, 0);
  assert.equal(plain.stdout, md);

  const out = path.join(root, 'out.json');
  assert.equal(run(['compose', '--skills', 'zeta,alpha', '--json', '--out', out], root).code, 0);
  assert.deepEqual(JSON.parse(readFileSync(out, 'utf8')), manifest);
});

test('all four catalog presets resolve in curated order and hash the skill bytes', () => {
  const catalog = JSON.parse(readFileSync(path.join(REPO, 'catalog.json'), 'utf8'));
  assert.deepEqual(Object.keys(catalog.presets), ['chief', 'orchestrator', 'ui-builder', 'verifier']);
  for (const [name, preset] of Object.entries(catalog.presets)) {
    const result = run(['compose', '--preset', name, '--json'], REPO);
    assert.equal(result.code, 0, result.stderr);
    const manifest = JSON.parse(result.stdout);
    assert.deepEqual(manifest.skills.map((skill) => skill.name), preset.skills);
    assert.deepEqual(manifest.file_hashes, Object.fromEntries(preset.skills.map((skill) => {
      const file = `skills/${skill}/SKILL.md`;
      return [file, sha(readFileSync(path.join(REPO, file)))];
    })));
  }
});

test('compose appends new skills to a preset in requested order and writes the JSON manifest', () => {
  const root = makeFixture();
  writeFileSync(path.join(root, 'presets.json'), JSON.stringify({
    chief: { description: 'Guide the work.', skills: ['zeta'] },
  }));
  assert.equal(run(['catalog', '--write'], root).code, 0);

  const out = path.join(root, 'out.json');
  const result = run(['compose', '--preset', 'chief', '--skills', 'mid,zeta,alpha', '--json', '--out', out], root);
  assert.equal(result.code, 0, result.stderr);
  assert.equal(result.stdout, '');
  const manifest = JSON.parse(readFileSync(out, 'utf8'));
  assert.equal(manifest.schema, 'spellbook.compose/v1');
  assert.deepEqual(manifest.skills.map((skill) => skill.name), ['zeta', 'mid', 'alpha']);
  assert.equal(run(['compose', '--preset', 'chief', '--skills', 'alpha,alpha'], root).code, 2);
});

test('unknown presets fail closed even with valid extra skills and an output path', () => {
  const root = makeFixture();
  writeFileSync(path.join(root, 'presets.json'), JSON.stringify({
    chief: { description: 'Guide the work.', skills: ['zeta'] },
  }));
  assert.equal(run(['catalog', '--write'], root).code, 0);

  const out = path.join(root, 'out.json');
  writeFileSync(out, 'previous output');
  for (const name of ['ghost', 'constructor', '__proto__', '']) {
    const result = run(['compose', '--preset', name, '--skills', 'alpha', '--json', '--out', out], root);
    assert.equal(result.code, 1, result.stderr);
    assert.match(result.stderr, /unknown preset/);
    assert.equal(result.stdout, '');
    assert.equal(readFileSync(out, 'utf8'), 'previous output');
  }
});

test('catalog --check rejects preset drift and references to unknown skills', () => {
  const root = makeFixture();
  const presetsFile = path.join(root, 'presets.json');
  const presets = { chief: { description: 'Guide the work.', skills: ['alpha'] } };
  writeFileSync(presetsFile, JSON.stringify(presets));
  assert.equal(run(['catalog', '--write'], root).code, 0);
  assert.equal(run(['catalog', '--check'], root).code, 0);

  const catalogFile = path.join(root, 'catalog.json');
  const catalog = JSON.parse(readFileSync(catalogFile, 'utf8'));
  catalog.presets.chief.skills = ['ghost'];
  writeFileSync(catalogFile, JSON.stringify(catalog));
  const stale = run(['catalog', '--check'], root);
  assert.equal(stale.code, 1);
  assert.match(stale.stderr, /presets differ from presets\.json/);
  const compose = run(['compose', '--preset', 'chief'], root);
  assert.equal(compose.code, 1);
  assert.match(compose.stderr, /preset "chief" references unknown skill\(s\): ghost/);

  presets.chief.skills = ['ghost'];
  writeFileSync(presetsFile, JSON.stringify(presets));
  const broken = run(['catalog', '--check'], root);
  assert.equal(broken.code, 1);
  assert.match(broken.stderr, /preset "chief" references unknown skill\(s\): ghost/);
});

test('compose fails closed on unknown, duplicate or empty skill lists', () => {
  const root = makeFixture();
  assert.equal(run(['catalog', '--write'], root).code, 0);

  const unknown = run(['compose', '--skills', 'alpha,ghost'], root);
  assert.notEqual(unknown.code, 0);
  assert.match(unknown.stderr, /unknown skill\(s\).*ghost/);
  assert.equal(unknown.stdout, '');

  const dup = run(['compose', '--skills', 'alpha,alpha'], root);
  assert.notEqual(dup.code, 0);
  assert.match(dup.stderr, /more than once/);

  for (const spec of ['', ' ', 'alpha,,mid']) {
    const empty = run(['compose', '--skills', spec], root);
    assert.notEqual(empty.code, 0, `accepted ${JSON.stringify(spec)}`);
  }
  assert.notEqual(run(['compose'], root).code, 0);
});

test('compose fails closed when a skill digest does not match the catalog', () => {
  const root = makeFixture();
  assert.equal(run(['catalog', '--write'], root).code, 0);
  writeFileSync(path.join(root, 'skills/alpha/SKILL.md'), SKILLS.alpha.replace('Alpha body.', 'Alpha b0dy.'));
  const res = run(['compose', '--skills', 'mid,alpha', '--json'], root);
  assert.notEqual(res.code, 0);
  assert.match(res.stderr, /skill alpha: digest mismatch/);
  assert.equal(res.stdout, '');

  const tamperedCatalog = makeFixture();
  assert.equal(run(['catalog', '--write'], tamperedCatalog).code, 0);
  const file = path.join(tamperedCatalog, 'catalog.json');
  const catalog = JSON.parse(readFileSync(file, 'utf8'));
  catalog.skills[0].sha256 = '0'.repeat(64);
  writeFileSync(file, `${JSON.stringify(catalog, null, 2)}\n`);
  const forged = run(['compose', '--skills', 'alpha'], tamperedCatalog);
  assert.notEqual(forged.code, 0);
  assert.match(forged.stderr, /digest mismatch/);
});

test('the committed repository catalog is in sync with skills/*/SKILL.md', () => {
  const res = run(['catalog', '--check'], REPO);
  assert.equal(res.code, 0, res.stderr);
  const checkJson = run(['catalog', '--check', '--json'], REPO);
  assert.equal(checkJson.code, 0, checkJson.stderr);
  assert.deepEqual(JSON.parse(checkJson.stdout), { schema: 'spellbook.catalog-check/v1', ok: true, problems: [] });
  const listJson = run(['catalog', '--json'], REPO);
  assert.equal(listJson.code, 0, listJson.stderr);
  assert.equal(JSON.parse(listJson.stdout).schema, 'spellbook.catalog/v1');
  assert.equal(run(['catalog'], REPO).code, 2);
});

test('catalog, presets, composer, and composed roles carry zero private data', () => {
  const banned = [
    ['misty', 'step'].join('-'),
    ['misty', 'step'].join(''),
    ['super', 'cortex'].join(''),
    ['perse', 'phone'].join(''),
    ['seren', 'ity'].join(''),
    ['kay', 'lee'].join(''),
    ['phae', 'drus'].join(''),
    ['over', 'mind'].join(''),
    ['sc', 'ry'].join(''),
    ['r', '90'].join(''),
    ['day', 'book'].join(''),
    ['business', 'ops'].join(':'),
  ];
  const email = /[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}/i;
  const publicInputs = ['catalog.json', 'presets.json', 'scripts/compose.mjs'];
  const texts = publicInputs.map((rel) => [rel, readFileSync(path.join(REPO, rel), 'utf8')]);
  const { presets } = JSON.parse(texts[0][1]);
  for (const name of Object.keys(presets)) {
    const result = run(['compose', '--preset', name, '--json'], REPO);
    assert.equal(result.code, 0, result.stderr);
    texts.push([name, result.stdout]);
  }
  for (const [source, content] of texts) {
    const text = content.toLowerCase();
    for (const term of banned) assert.ok(!text.includes(term), `${source} contains a banned private term`);
    assert.ok(!email.test(text), `${source} contains an email address`);
  }
});
