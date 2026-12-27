import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { globSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildCatalog, checkCatalog, parseFrontmatter } from './compose.mjs';

const SCRIPT = fileURLToPath(new URL('./compose.mjs', import.meta.url));
const REPO = path.resolve(path.dirname(SCRIPT), '..');
const created = [];

test('both design entry points deliver six isolated directions to installed prompts', () => {
  for (const name of ['design', 'design-exploration']) {
    const result = run(['compose', '--skills', name], REPO);
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /six independent Boat agents.*parallel/i);
    assert.match(result.stdout, /stitch/i);
    assert.doesNotMatch(result.stdout, /[35][–-]8/);
  }
});

test('visual prompts keep product identity and offer multiple routes without the old intent cues', () => {
  for (const name of ['design', 'design-exploration', 'present', 'overmind,design,design-extract,present']) {
    const { code, stdout, stderr } = run(['compose', '--skills', name], REPO);
    assert.equal(code, 0, stderr);
    assert.doesNotMatch(stdout, /paper book|cream paper|serif type|at the ribbon|#(?:f2ecdc|ece7db)/i);
    for (const cue of [/Marmalade/, /identity/i, /reject generic broadsheets/i, /Generic SaaS/]) {
      assert.match(stdout, cue, name);
    }
    if (name === 'design' || name === 'design-exploration') {
      for (const family of ['Linear Hairline Dark', 'Technical Instrument', 'Stripe Crisp Precision', 'Tactile Arcade']) {
        assert.ok(stdout.includes(family), family);
      }
    }
  }
});

test('rare safeguards stay protected from usage pruning across discovery and composition', () => {
  const safeguards = ['eval-engineering', 'system1-decisions'];
  const names = ['design', ...safeguards];
  for (const args of [['catalog'], ['list', '--scope', 'core'], ['compose', '--skills', names.join(',')]]) {
    const { code, stdout, stderr } = run([...args, '--json'], REPO);
    assert.equal(code, 0, stderr);
    const { skills, prompt_markdown } = JSON.parse(stdout);
    const protectedNames = skills.filter(skill => skill.usage_pruning === 'never').map(skill => skill.name);
    assert.deepEqual(protectedNames, safeguards, args.join(' '));
    if (prompt_markdown) assert.ok(!prompt_markdown.includes('usage_pruning'));
  }
});

after(() => {
  for (const dir of created) rmSync(dir, { recursive: true, force: true });
});

const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');

const SKILLS = {
  zeta: '---\nname: zeta\ndescription: "Last skill, with a quoted: colon and \\"escapes\\"."\ncategory: Design\nmetadata:\n  bucket: positive-craft\n---\n\n# Zeta\n\nZeta body.\n',
  alpha: "---\nname: alpha\ndescription: 'Single-quoted, it''s fine.'\nmetadata:\n  category: research\n  bucket: tool-and-primitive-pointers\n---\n# Alpha\n\nAlpha body.\n",
  mid: '---\nname: mid\ndescription: Plain unquoted scalar — with a dash\ncategory: method\nmetadata:\n  bucket: procedural-nag\n---\n\n# Mid\n\nMid body.\n',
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
    metadata: { bucket: 'positive-craft' },
  });
  assert.equal(parseFrontmatter(SKILLS.alpha).data.description, "Single-quoted, it's fine.");
  assert.deepEqual(parseFrontmatter(SKILLS.alpha).data.metadata, { category: 'research', bucket: 'tool-and-primitive-pointers' });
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
    assert.deepEqual(Object.keys(entry), ['name', 'description', 'path', 'sha256', 'bytes', 'category', 'bucket']);
    assert.equal(entry.path, `skills/${entry.name}/SKILL.md`);
    assert.equal(entry.sha256, sha(raw));
    assert.equal(entry.bytes, raw.length);
  }
  assert.deepEqual(catalog.skills.map((s) => s.category), ['research', 'method', 'design']);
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

  writeSkill(root, 'beta', '---\nname: beta\ndescription: Added later.\ncategory: method\nmetadata:\n  bucket: procedural-nag\n---\n# Beta\n');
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
  assert.deepEqual(manifest.skills.map(s => s.bucket), ['positive-craft', 'tool-and-primitive-pointers']);
  const md = manifest.prompt_markdown;
  assert.doesNotMatch(md, /positive-craft|tool-and-primitive-pointers/);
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

test('a skill without a frontmatter category fails the catalog build', () => {
  const root = makeFixture({ ...SKILLS, bare: '---\nname: bare\ndescription: No category here.\n---\n\n# Bare\n' });
  const result = run(['catalog', '--write'], root);
  assert.equal(result.code, 1);
  assert.match(result.stderr, /skill bare: frontmatter is missing category/);
});

test('--preset is gone: compose and catalog reject it as an unknown argument', () => {
  const root = makeFixture();
  assert.equal(run(['catalog', '--write'], root).code, 0);
  for (const args of [['compose', '--preset', 'chief'], ['compose', '--preset', 'chief', '--skills', 'alpha'], ['catalog', '--check', '--preset', 'x']]) {
    const result = run(args, root);
    assert.equal(result.code, 2, args.join(' '));
    assert.match(result.stderr, /unknown argument: --preset/);
  }
  assert.equal(JSON.parse(readFileSync(path.join(root, 'catalog.json'), 'utf8')).presets, undefined);
});

test('the repository catalog lists exactly the 23 domain skills, each with a category and lean SKILL.md', () => {
  const catalog = JSON.parse(readFileSync(path.join(REPO, 'catalog.json'), 'utf8'));
  assert.deepEqual(catalog.skills.map((s) => s.name), [
    'animation-direction', 'animation-review', 'cf-edge-media', 'design', 'design-exploration', 'design-extract', 'eval-engineering', 'google-colab-cli', 'i-have-adhd', 'live-feel-probe', 'misty', 'nano-banana-3', 'optimistic-action',
    'overmind', 'present', 'reflect', 'research', 'sci-fi-capabilities-codex', 'socratic-tutor', 'studio-capabilities', 'studio-tools', 'system1-decisions', 'video-craft',
  ]);
  assert.deepEqual(Object.keys(catalog), ['schema', 'skills']);
  for (const skill of catalog.skills) {
    const lines = readFileSync(path.join(REPO, skill.path), 'utf8').split('\n').length;
    assert.ok(lines < 300, `${skill.path} has ${lines} lines`);
    assert.match(skill.category, /^(?:method|research|design|verification|reflection|communication)$/);
  }
});

test('the npm package ships the references and attribution needed after composition', () => {
  const pack = spawnSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: REPO, encoding: 'utf8' });
  assert.equal(pack.status, 0, pack.stderr);
  const shipped = new Set(JSON.parse(pack.stdout)[0].files.map(file => file.path));
  for (const file of ['ATTRIBUTION.md', ...globSync('skills/*/references/*.md', { cwd: REPO })]) {
    assert.ok(shipped.has(file), `missing from npm package: ${file}`);
  }
});

test('the quickstart composes simplification and interface design from the shipped skills', () => {
  const result = run(['compose', '--skills', 'misty,design', '--json'], REPO);
  assert.equal(result.code, 0, result.stderr);
  const { skills, prompt_markdown } = JSON.parse(result.stdout);
  assert.deepEqual(skills.map(s => s.name), ['misty', 'design']);
  for (const skill of skills) {
    const body = readFileSync(path.join(REPO, skill.path), 'utf8').split('---\n').at(-1).trim();
    assert.ok(prompt_markdown.includes(body), skill.path);
  }
  assert.match(prompt_markdown, /Replay the journey/i);
  assert.match(prompt_markdown, /Stable layout/i);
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

test('catalog, composer, and the fully composed library carry zero private data', () => {
  const banned = [
    ['misty', 'step'].join('-'),
    ['misty', 'step'].join(''),
    ['super', 'cortex'].join(''),
    ['perse', 'phone'].join(''),
    ['seren', 'ity'].join(''),
    ['kay', 'lee'].join(''),
    ['phae', 'drus'].join(''),
    ['sc', 'ry'].join(''),
    ['r', '90'].join(''),
    ['day', 'book'].join(''),
    ['business', 'ops'].join(':'),
  ];
  const email = /[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}/i;
  const publicInputs = ['catalog.json', 'scripts/compose.mjs'];
  const texts = publicInputs.map((rel) => [rel, readFileSync(path.join(REPO, rel), 'utf8')]);
  const names = JSON.parse(texts[0][1]).skills.map((skill) => skill.name);
  const result = run(['compose', '--skills', names.join(','), '--json'], REPO);
  assert.equal(result.code, 0, result.stderr);
  texts.push(['composed library', result.stdout]);
  for (const [source, content] of texts) {
    const text = content.toLowerCase();
    for (const term of banned) assert.ok(!text.includes(term), `${source} contains a banned private term`);
    assert.ok(!email.test(text), `${source} contains an email address`);
  }
});

test('every skill that drives a browser or a desktop stops anywhere but a Boat box', () => {
  const read = (name) => readFileSync(path.join(REPO, 'skills', name, 'SKILL.md'), 'utf8');
  assert.ok(read('design-exploration').includes('only on a Boat box made for the job'));
  for (const name of ['animation-direction', 'animation-review', 'design', 'design-extract', 'misty', 'nano-banana-3', 'overmind', 'present', 'video-craft']) {
    assert.match(read(name), /only on a Boat box made for the job, never on the owner’s own computer\. Anywhere else, stop/, name);
  }
});

test('Overmind and the core rules set the real-intelligence standard: fake AI heuristics block', () => {
  const read = (file) => readFileSync(path.join(REPO, file), 'utf8');
  const overmind = read('skills/overmind/SKILL.md');
  assert.match(overmind, /Real intelligence, never fake AI/);
  assert.match(overmind, /System 1 decision models\]\(\.\.\/system1-decisions\/SKILL\.md\)/);
  assert.match(overmind, /treat fake intelligence as a blocker/);
  assert.match(read('rules/core.md'), /Promised intelligence must be real/);
});

test('missing, unknown and duplicate bucket labels fail before writing a catalog', () => {
  for (const bad of ['', 'bucket: nice', 'bucket: positive-craft\n  bucket: procedural-nag']) {
    const root = makeFixture({ mid: SKILLS.mid.replace('bucket: procedural-nag', bad) });
    assert.throws(() => buildCatalog(root), /bucket/);
    assert.equal(run(['catalog', '--write'], root).code, 1);
  }
});

test('relabeling a skill in the manifest alone cannot change an experiment', () => {
  const root = makeFixture();
  const catalog = buildCatalog(root);
  for (const bucket of ['positive-craft', 'invalid', undefined]) {
    const entry = catalog.skills.find(s => s.name === 'mid');
    entry.bucket = bucket;
    writeFileSync(path.join(root, 'catalog.json'), JSON.stringify(catalog));
    assert.equal(checkCatalog(root).ok, false);
    const result = run(['compose', '--skills', entry.name, '--json'], root);
    assert.equal(result.code, 1);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /bucket/);
  }
});

test('the Ledger can select craft plus tools and replay the full catalog at the same revision', () => {
  const { skills } = buildCatalog(REPO);
  const buckets = Object.groupBy(skills, skill => skill.bucket);
  assert.deepEqual(Object.keys(buckets).sort(), ['positive-craft', 'procedural-nag', 'tool-and-primitive-pointers']);
  const list = JSON.parse(run(['list', '--scope', 'core', '--json'], REPO).stdout);
  const labels = entries => entries.map(({ name, bucket }) => [name, bucket]);
  assert.deepEqual(labels(list.skills), labels(skills));

  function replay(entries) {
    const result = run(['compose', '--skills', entries.map(s => s.name).join(','), '--json'], REPO);
    assert.equal(result.code, 0, result.stderr);
    const manifest = JSON.parse(result.stdout);
    assert.deepEqual(labels(manifest.skills), labels(entries));
    assert.deepEqual(manifest.file_hashes, Object.fromEntries(entries.map(s => [s.path, s.sha256])));
    return manifest;
  }

  const full = replay(skills);
  const selected = replay(skills.filter(s => s.bucket !== 'procedural-nag'));
  assert.equal(selected.catalog_sha256, full.catalog_sha256);
  for (const { name } of buckets['procedural-nag']) {
    assert.ok(full.prompt_markdown.includes('## Skill: ' + name + '\n'));
    assert.ok(!selected.prompt_markdown.includes('## Skill: ' + name + '\n'));
  }
  assert.ok(buckets['positive-craft'].some(s => s.name === 'design'));
  const pointers = replay(buckets['tool-and-primitive-pointers']);
  assert.doesNotMatch(pointers.prompt_markdown, /live-feel-probe\.mjs\s+--help/);
  assert.match(pointers.prompt_markdown, /live-feel-probe\.mjs https:\/\/\S+ --selector /);
  assert.ok(pointers.prompt_markdown.includes('./canvas-viz.mjs'));
  assert.ok(pointers.prompt_markdown.includes('mountCanvasViz'));
  assert.ok(pointers.skills.some(skill => skill.name === 'studio-capabilities'));
  const colab = pointers.skills.find(skill => skill.name === 'google-colab-cli');
  assert.ok(colab);
  const { body } = parseFrontmatter(readFileSync(path.join(REPO, colab.path), 'utf8'));
  assert.equal(body.trim().split('\n').length, 4);
  for (const term of ['uv tool install google-colab-cli', 'colab run --gpu L4', 'A100', 'colab exec', 'https://colaboratory.googleapis.com/mcp']) {
    assert.ok(body.includes(term), term);
  }
  for (const name of ['live-feel-probe', 'cf-edge-media', 'optimistic-action']) {
    const entry = pointers.skills.find(skill => skill.name === name);
    assert.ok(entry, name);
    const { body } = parseFrontmatter(readFileSync(path.join(REPO, entry.path), 'utf8'));
    assert.ok(body.trim().split('\n').length <= 5, name);
    if (name === 'live-feel-probe') {
      assert.ok(body.includes('scripts/live-feel-probe.mjs'), name);
    } else {
      assert.ok(body.includes(`src/primitives/${name}.mjs`), name);
      assert.ok(body.includes(`./${name}.mjs`), name);
    }
  }
  for (const tool of ['Overmind', 'Marmalade', 'Exa', 'Firecrawl', 'Radar', 'Decision Models', 'System 1 batteries']) {
    assert.ok(pointers.prompt_markdown.includes(tool), tool);
  }
});
