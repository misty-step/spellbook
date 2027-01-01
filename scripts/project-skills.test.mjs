import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  isValidProjectSkillPath,
  listUnifiedSkills,
  PROJECT_SKILLS_FILE,
  PROJECT_SKILLS_SCHEMA,
  resolveProjectSkill,
  searchUnifiedSkills,
  validateProjectRegistry,
} from './project-skills.mjs';

const SCRIPT = fileURLToPath(new URL('./compose.mjs', import.meta.url));
const REPO = path.resolve(path.dirname(SCRIPT), '..');
const created = [];

after(() => {
  for (const dir of created) rmSync(dir, { recursive: true, force: true });
});

const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');

function makeTempDir(prefix) {
  const dir = mkdtempSync(path.join(tmpdir(), prefix));
  created.push(dir);
  return dir;
}

function run(args, root, env = {}) {
  const res = spawnSync(
    process.execPath,
    [SCRIPT, ...args, ...(root ? ['--root', root] : [])],
    { encoding: 'utf8', env: { ...process.env, ...env } },
  );
  return { code: res.status, stdout: res.stdout, stderr: res.stderr };
}

function makeWorkspaceFixture() {
  const workspace = makeTempDir('spellbook-registry-ws-');
  const root = path.join(workspace, 'spellbook');
  mkdirSync(path.join(root, 'skills', 'core-alpha'), { recursive: true });
  mkdirSync(path.join(root, 'skills', 'overmind'), { recursive: true });
  writeFileSync(
    path.join(root, 'skills', 'core-alpha', 'SKILL.md'),
    '---\nname: core-alpha\ndescription: Core alpha workflow.\ncategory: method\nmetadata:\n  bucket: procedural-nag\n---\n\n# Core Alpha\n\nBody.\n',
  );
  writeFileSync(
    path.join(root, 'skills', 'overmind', 'SKILL.md'),
    '---\nname: overmind\ndescription: Launch and verify an Overmind run.\ncategory: method\nmetadata:\n  bucket: procedural-nag\n---\n\n# Overmind\n\nBody.\n',
  );
  const writeCatalog = run(['catalog', '--write'], root);
  assert.equal(writeCatalog.code, 0, writeCatalog.stderr);

  const registry = {
    schema: PROJECT_SKILLS_SCHEMA,
    skills: [
      {
        name: 'manaburn',
        repo: 'acme/manaburn',
        path: 'SKILL.md',
        default_branch: 'master',
        status: 'pending',
        description: 'Design tokens and system themes.',
        when_to_mount: 'Mount when editing manaburn.',
      },
      {
        name: 'overmind-project',
        repo: 'acme/overmind',
        path: 'SKILL.md',
        default_branch: 'master',
        status: 'pending',
        description: 'Develop the overmind repository internals.',
        when_to_mount: 'Mount when editing the overmind codebase.',
      },
      {
        name: 'parlor',
        repo: 'acme/parlor',
        path: 'skills/parlor/SKILL.md',
        default_branch: 'master',
        status: 'available',
        description: 'Phone-first multiplayer game primitives.',
        when_to_mount: 'Mount when building multiplayer rooms.',
      },
      {
        name: 'scry',
        repo: 'acme/scry',
        path: 'skills/scry/SKILL.md',
        default_branch: 'master',
        status: 'available',
        description: 'Recall cards and spaced repetition workflows.',
        when_to_mount: 'Mount when working with recall cards.',
      },
    ],
  };
  writeFileSync(path.join(root, PROJECT_SKILLS_FILE), `${JSON.stringify(registry, null, 2)}\n`);
  return { workspace, root, registry };
}

test('committed project-skills.json passes schema, covers all 7 repos, and has zero duplicate names or copied bodies', () => {
  const coreCatalog = JSON.parse(readFileSync(path.join(REPO, 'catalog.json'), 'utf8'));
  const check = validateProjectRegistry(REPO, coreCatalog);
  assert.equal(check.ok, true, check.problems.join('\n'));
  assert.deepEqual(check.problems, []);

  const { skills } = check.registry;
  const repos = skills.map((s) => s.repo).sort();
  assert.deepEqual(repos, [
    'misty-step/cantrip',
    'misty-step/manaburn',
    'misty-step/overmind',
    'misty-step/parlor',
    'misty-step/pitchrail',
    'misty-step/proviso',
    'misty-step/scry',
  ]);

  const byRepo = new Map(skills.map((s) => [s.repo, s]));
  assert.equal(byRepo.get('misty-step/scry').path, 'skills/scry/SKILL.md');
  assert.equal(byRepo.get('misty-step/scry').status, 'available');
  assert.equal(byRepo.get('misty-step/parlor').path, 'skills/parlor/SKILL.md');
  assert.equal(byRepo.get('misty-step/parlor').status, 'available');

  for (const rootRepo of [
    'misty-step/manaburn',
    'misty-step/cantrip',
    'misty-step/proviso',
    'misty-step/pitchrail',
  ]) {
    assert.equal(byRepo.get(rootRepo).path, 'SKILL.md', `${rootRepo} should use root SKILL.md`);
    assert.equal(byRepo.get(rootRepo).status, 'available', `${rootRepo} should be available at source`);
  }

  assert.ok(skills.every((skill) => skill.default_branch === 'master'));
  // Overmind's root SKILL.md lives only on the retired branch. Master ships this one.
  assert.equal(byRepo.get('misty-step/overmind').name, 'kaylee-overmind');
  assert.equal(byRepo.get('misty-step/overmind').path, 'skills/kaylee-overmind/SKILL.md');

  // Zero duplicate copies of scry/parlor or any project skill inside Spellbook's skills/ tree.
  for (const skill of skills) {
    assert.equal(existsSync(path.join(REPO, 'skills', skill.name, 'SKILL.md')), false, `duplicate copy for ${skill.name}`);
  }
  assert.equal(existsSync(path.join(REPO, 'skills', 'scry')), false);
  assert.equal(existsSync(path.join(REPO, 'skills', 'parlor')), false);

  const cliCheck = run(['registry', '--check'], REPO);
  assert.equal(cliCheck.code, 0, cliCheck.stderr);
  assert.match(cliCheck.stdout, /PASS project-skills\.json/);

  const cliCheckJson = run(['registry', '--check', '--json'], REPO);
  assert.equal(cliCheckJson.code, 0, cliCheckJson.stderr);
  assert.deepEqual(JSON.parse(cliCheckJson.stdout), {
    schema: 'spellbook.registry-check/v1',
    ok: true,
    problems: [],
  });
});

test('isValidProjectSkillPath accepts root SKILL.md and skills/<name>/SKILL.md and rejects unsafe paths', () => {
  assert.equal(isValidProjectSkillPath('SKILL.md'), true);
  assert.equal(isValidProjectSkillPath('skills/scry/SKILL.md'), true);
  assert.equal(isValidProjectSkillPath('skills/parlor/SKILL.md'), true);
  for (const bad of ['', '../SKILL.md', '/SKILL.md', 'skills/../SKILL.md', 'skills/a/b/SKILL.md', 'docs/SKILL.md', 'README.md']) {
    assert.equal(isValidProjectSkillPath(bad), false, `should reject ${JSON.stringify(bad)}`);
  }
});

test('registry validation rejects duplicate names, core collisions, duplicate repo@path, copied bodies, and bad schema', () => {
  const { root, registry } = makeWorkspaceFixture();
  const coreCatalog = JSON.parse(readFileSync(path.join(root, 'catalog.json'), 'utf8'));
  assert.equal(validateProjectRegistry(root, coreCatalog).ok, true);

  // Duplicate name within project registry
  const dupName = structuredClone(registry);
  dupName.skills.push({ ...dupName.skills[0], repo: 'acme/other', path: 'SKILL.md' });
  writeFileSync(path.join(root, PROJECT_SKILLS_FILE), JSON.stringify(dupName, null, 2));
  let res = validateProjectRegistry(root, coreCatalog);
  assert.equal(res.ok, false);
  assert.ok(res.problems.some((p) => /duplicate project skill name/.test(p)));

  // Collision with core skill name ("overmind")
  const coreCollision = structuredClone(registry);
  coreCollision.skills[1].name = 'overmind';
  writeFileSync(path.join(root, PROJECT_SKILLS_FILE), JSON.stringify(coreCollision, null, 2));
  res = validateProjectRegistry(root, coreCatalog);
  assert.equal(res.ok, false);
  assert.ok(res.problems.some((p) => /duplicates a core Spellbook skill/.test(p)));

  // Duplicate canonical repo@path
  const dupSource = structuredClone(registry);
  dupSource.skills.push({
    name: 'scry-alias',
    repo: 'acme/scry',
    path: 'skills/scry/SKILL.md',
    default_branch: 'master',
    status: 'available',
    description: 'Duplicate pointer.',
    when_to_mount: 'Never.',
  });
  writeFileSync(path.join(root, PROJECT_SKILLS_FILE), JSON.stringify(dupSource, null, 2));
  res = validateProjectRegistry(root, coreCatalog);
  assert.equal(res.ok, false);
  assert.ok(res.problems.some((p) => /duplicate canonical source/.test(p)));

  // Unsorted entries
  const unsorted = structuredClone(registry);
  unsorted.skills.reverse();
  writeFileSync(path.join(root, PROJECT_SKILLS_FILE), JSON.stringify(unsorted, null, 2));
  res = validateProjectRegistry(root, coreCatalog);
  assert.equal(res.ok, false);
  assert.ok(res.problems.some((p) => /sorted alphabetically/.test(p)));

  // Invalid status & bad path
  const badFields = structuredClone(registry);
  badFields.skills[0].status = 'draft';
  badFields.skills[0].path = '../escape/SKILL.md';
  writeFileSync(path.join(root, PROJECT_SKILLS_FILE), JSON.stringify(badFields, null, 2));
  res = validateProjectRegistry(root, coreCatalog);
  assert.equal(res.ok, false);
  assert.ok(res.problems.some((p) => /status must be one of/.test(p)));
  assert.ok(res.problems.some((p) => /path must be/.test(p)));

  // Duplicated SKILL.md body copied inside Spellbook's skills/ tree
  writeFileSync(path.join(root, PROJECT_SKILLS_FILE), JSON.stringify(registry, null, 2));
  mkdirSync(path.join(root, 'skills', 'scry'), { recursive: true });
  writeFileSync(path.join(root, 'skills', 'scry', 'SKILL.md'), '---\nname: scry\ndescription: Copied.\ncategory: method\nmetadata:\n  bucket: procedural-nag\n---\n');
  res = validateProjectRegistry(root, coreCatalog);
  assert.equal(res.ok, false);
  assert.ok(res.problems.some((p) => /duplicated SKILL\.md found inside Spellbook/.test(p)));
});

test('local sibling checkout resolution handles live local files, root SKILL.md, missing local files, remote metadata, pending skills, and symlink safety', () => {
  const { workspace, root, registry } = makeWorkspaceFixture();

  // 1. Live local sibling checkout for skills/scry/SKILL.md
  const scryBody = '---\nname: scry\ndescription: Live local Scry description.\n---\n\n# Scry\n';
  mkdirSync(path.join(workspace, 'scry', 'skills', 'scry'), { recursive: true });
  const scryFile = path.join(workspace, 'scry', 'skills', 'scry', 'SKILL.md');
  writeFileSync(scryFile, scryBody);

  // 2. Live local sibling checkout for root SKILL.md even when registry status is pending
  const manaburnBody = '---\nname: manaburn\ndescription: Local unmerged Manaburn skill.\n---\n\n# Manaburn\n';
  mkdirSync(path.join(workspace, 'manaburn'), { recursive: true });
  const manaburnFile = path.join(workspace, 'manaburn', 'SKILL.md');
  writeFileSync(manaburnFile, manaburnBody);

  // 3. Sibling checkout exists for parlor, but skills/parlor/SKILL.md is missing locally
  mkdirSync(path.join(workspace, 'parlor'), { recursive: true });

  // 4. No sibling checkout for overmind (pending)

  const byName = new Map(registry.skills.map((s) => [s.name, s]));

  const scryResolved = resolveProjectSkill(byName.get('scry'), { workspaceDirs: [workspace] });
  assert.equal(scryResolved.resolution, 'local');
  assert.equal(scryResolved.present, true);
  assert.equal(scryResolved.sha256, sha(Buffer.from(scryBody)));
  assert.equal(scryResolved.bytes, Buffer.byteLength(scryBody));
  assert.equal(scryResolved.live_description, 'Live local Scry description.');
  assert.equal(scryResolved.source_ref, 'acme/scry@skills/scry/SKILL.md');
  assert.equal(scryResolved.mount_path, '.agents/skills/scry/SKILL.md');

  const manaburnResolved = resolveProjectSkill(byName.get('manaburn'), { workspaceDirs: [workspace] });
  assert.equal(manaburnResolved.resolution, 'local');
  assert.equal(manaburnResolved.present, true);
  assert.equal(manaburnResolved.status, 'pending');
  assert.equal(manaburnResolved.sha256, sha(Buffer.from(manaburnBody)));
  assert.match(manaburnResolved.note, /not yet merged/i);

  const parlorMissingLocal = resolveProjectSkill(byName.get('parlor'), { workspaceDirs: [workspace] });
  assert.equal(parlorMissingLocal.resolution, 'missing_local');
  assert.equal(parlorMissingLocal.present, false);
  assert.equal(parlorMissingLocal.local_path, null);
  assert.equal(parlorMissingLocal.raw_url, 'https://raw.githubusercontent.com/acme/parlor/master/skills/parlor/SKILL.md');

  // Without workspace containing parlor dir -> remote
  const emptyWs = makeTempDir('spellbook-empty-ws-');
  const parlorRemote = resolveProjectSkill(byName.get('parlor'), { workspaceDirs: [emptyWs] });
  assert.equal(parlorRemote.resolution, 'remote');
  assert.equal(parlorRemote.present, false);
  assert.equal(parlorRemote.local_repo_dir, null);

  const overmindPending = resolveProjectSkill(byName.get('overmind-project'), { workspaceDirs: [workspace] });
  assert.equal(overmindPending.resolution, 'pending');
  assert.equal(overmindPending.present, false);
  assert.equal(overmindPending.local_path, null);
  assert.match(overmindPending.note, /Not yet present/i);

  // Symlink escaping sibling repo must never be read
  const outsideFile = path.join(emptyWs, 'secret.md');
  writeFileSync(outsideFile, 'SECRET');
  mkdirSync(path.join(workspace, 'parlor', 'skills', 'parlor'), { recursive: true });
  symlinkSync(outsideFile, path.join(workspace, 'parlor', 'skills', 'parlor', 'SKILL.md'));
  const parlorEscape = resolveProjectSkill(byName.get('parlor'), { workspaceDirs: [workspace] });
  assert.equal(parlorEscape.present, false);
  assert.equal(parlorEscape.resolution, 'missing_local');

  // Empty 0-byte local file must be rejected as invalid_local (present: false)
  const badWs = makeTempDir('spellbook-invalid-local-');
  mkdirSync(path.join(badWs, 'scry', 'skills', 'scry'), { recursive: true });
  writeFileSync(path.join(badWs, 'scry', 'skills', 'scry', 'SKILL.md'), '');
  const emptyLocal = resolveProjectSkill(byName.get('scry'), { workspaceDirs: [badWs] });
  assert.equal(emptyLocal.present, false);
  assert.equal(emptyLocal.resolution, 'invalid_local');
  assert.match(emptyLocal.invalid_reason, /empty/i);

  // Misidentified local file (frontmatter name belongs to another skill) must be rejected
  writeFileSync(
    path.join(badWs, 'scry', 'skills', 'scry', 'SKILL.md'),
    '---\nname: another\ndescription: Different skill.\n---\n\n# Another\n',
  );
  const wrongName = resolveProjectSkill(byName.get('scry'), { workspaceDirs: [badWs] });
  assert.equal(wrongName.present, false);
  assert.equal(wrongName.resolution, 'invalid_local');
  assert.match(wrongName.invalid_reason, /does not match expected "scry"/);

  // Frontmatter without body must be rejected
  writeFileSync(
    path.join(badWs, 'scry', 'skills', 'scry', 'SKILL.md'),
    '---\nname: scry\ndescription: Missing body.\n---\n',
  );
  const noBody = resolveProjectSkill(byName.get('scry'), { workspaceDirs: [badWs] });
  assert.equal(noBody.present, false);
  assert.equal(noBody.resolution, 'invalid_local');
  assert.match(noBody.invalid_reason, /body is empty/i);
});

test('CLI list, search, and registry commands cleanly surface core and project skills together', () => {
  const { workspace, root } = makeWorkspaceFixture();
  mkdirSync(path.join(workspace, 'scry', 'skills', 'scry'), { recursive: true });
  writeFileSync(path.join(workspace, 'scry', 'skills', 'scry', 'SKILL.md'), '---\nname: scry\ndescription: Live.\n---\n# Scry\n');

  // Combined list (--json)
  const listRes = run(['list', '--json'], root);
  assert.equal(listRes.code, 0, listRes.stderr);
  const listed = JSON.parse(listRes.stdout);
  assert.equal(listed.schema, 'spellbook.skills-list/v1');
  assert.deepEqual(listed.counts, { total: 6, core: 2, library: 0, project: 4, available: 4, pending: 2 });
  assert.deepEqual(
    listed.skills.map((s) => `${s.name}:${s.source_kind}:${s.resolution}`),
    [
      'core-alpha:core:core',
      'manaburn:project:pending',
      'overmind:core:core',
      'overmind-project:project:pending',
      'parlor:project:remote',
      'scry:project:local',
    ],
  );

  // Subset selection for Boat dynamic composer (preserves requested order!)
  const subsetRes = run(['list', '--skills', 'scry,core-alpha,manaburn', '--json'], root);
  assert.equal(subsetRes.code, 0, subsetRes.stderr);
  const subset = JSON.parse(subsetRes.stdout);
  assert.deepEqual(subset.skills.map((s) => s.name), ['scry', 'core-alpha', 'manaburn']);
  assert.deepEqual(subset.skills.map((s) => s.mount_path), [
    '.agents/skills/scry/SKILL.md',
    '.agents/skills/core-alpha/SKILL.md',
    '.agents/skills/manaburn/SKILL.md',
  ]);
  assert.equal(subset.skills[0].present, true);
  assert.equal(subset.skills[1].present, true);
  assert.equal(subset.skills[2].present, false);

  // Search returns BOTH core and project skills cleanly
  const searchOvermind = run(['search', 'overmind', '--json'], root);
  assert.equal(searchOvermind.code, 0, searchOvermind.stderr);
  const overmindHits = JSON.parse(searchOvermind.stdout);
  assert.equal(overmindHits.schema, 'spellbook.skills-search/v1');
  assert.deepEqual(overmindHits.results.map((r) => r.name), ['overmind', 'overmind-project']);
  assert.equal(overmindHits.counts.core, 1);
  assert.equal(overmindHits.counts.project, 1);

  // Scope and status filters
  const pendingOnly = run(['list', '--scope', 'project', '--status', 'pending', '--json'], root);
  assert.equal(pendingOnly.code, 0, pendingOnly.stderr);
  assert.deepEqual(JSON.parse(pendingOnly.stdout).skills.map((s) => s.name), ['manaburn', 'overmind-project']);

  // Single skill resolution via registry --resolve
  const resolveScry = run(['registry', '--resolve', 'scry', '--json'], root);
  assert.equal(resolveScry.code, 0, resolveScry.stderr);
  const scryPayload = JSON.parse(resolveScry.stdout);
  assert.equal(scryPayload.schema, 'spellbook.skill-resolve/v1');
  assert.equal(scryPayload.skill.resolution, 'local');
  assert.equal(scryPayload.skill.present, true);

  // Human-readable text outputs
  const textList = run(['list'], root);
  assert.equal(textList.code, 0, textList.stderr);
  assert.match(textList.stdout, /Skills: 6 \(2 core, 0 library, 4 project/);
  assert.match(textList.stdout, /scry \[project\/local\] acme\/scry@skills\/scry\/SKILL\.md -> \.agents\/skills\/scry\/SKILL\.md/);

  const textSearch = run(['search', 'multiplayer'], root);
  assert.equal(textSearch.code, 0, textSearch.stderr);
  assert.match(textSearch.stdout, /parlor \[project\/remote\]/);

  // Combined listing must account for every catalog entry exactly once.
  const repoCatalog = JSON.parse(readFileSync(path.join(REPO, 'catalog.json'), 'utf8'));
  const repoList = listUnifiedSkills(REPO, repoCatalog, { workspaceDirs: [makeTempDir('no-siblings-')] });
  assert.equal(repoList.counts.core, repoCatalog.skills.length);
  assert.equal(repoList.counts.library, repoCatalog.library.length);
  assert.equal(repoList.counts.project, 7);
  const total = repoCatalog.skills.length + repoCatalog.library.length + repoList.counts.project;
  assert.equal(repoList.counts.total, total);
  assert.equal(new Set(repoList.skills.map((s) => s.name)).size, total);

  const repoSearch = searchUnifiedSkills(REPO, repoCatalog, 'parlor', { workspaceDirs: [makeTempDir('no-siblings-2-')] });
  assert.equal(repoSearch.results[0].name, 'parlor');
  assert.equal(repoSearch.results[0].source_ref, 'misty-step/parlor@skills/parlor/SKILL.md');
});

test('search never treats an exclusion as a trigger', () => {
  const catalog = JSON.parse(readFileSync(path.join(REPO, 'catalog.json'), 'utf8'));
  const { results } = searchUnifiedSkills(REPO, catalog, 'switchable', { scope: 'core' });
  assert.deepEqual(results.map(skill => skill.name), ['design-exploration']);
  assert.match(results[0].description, /Not for:/);
});
