import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { check, load } from '../../check-lib.mjs';
const { resolveProjectSkill } = await load('scripts/project-skills.mjs');
const entry = (name, repo, file) => ({ name, repo: `misty-step/${repo}`, path: file, default_branch: 'master', status: 'available', description: 'Fixture.', when_to_mount: 'Fixture.' });
const nested = entry('scry', 'scry', 'skills/scry/SKILL.md'), root = entry('overmind-project', 'overmind', 'SKILL.md');
function resolve(skill, text) {
  const workspace = mkdtempSync(path.join(tmpdir(), 'skills-')), file = path.join(workspace, skill.repo.split('/')[1], skill.path);
  mkdirSync(path.dirname(file), { recursive: true }); writeFileSync(file, text);
  return resolveProjectSkill(skill, { workspaceDirs: [workspace] });
}
const text = (name, description = 'Teaches a concept.', body = '\n# Title\n\nDo the work.\n') => `---\nname: ${name}\n${description === null ? '' : `description: ${description}\n`}---\n${body}`;
const refused = (skill, body) => { const r = resolve(skill, body); return r.present === false && r.resolution === 'invalid_local' && typeof r.invalid_reason === 'string' && r.invalid_reason.length > 5; };
await check({
  'an empty file is refused': () => refused(nested, '') && refused(nested, '\n\n'),
  'another skill’s file is refused': () => refused(nested, text('verify')),
  'missing instructions are refused': () => refused(nested, text('scry', undefined, '')) && refused(nested, text('scry', undefined, '\n  \n')),
  'missing name, description or frontmatter is refused': () => refused(nested, text('scry', null)) && refused(nested, '---\ndescription: No name.\n---\n\nDo it.\n') && refused(nested, '# Just notes\n'),
  'the right skill is present': () => { const r = resolve(nested, text('scry')); return r.present === true && r.resolution === 'local' && Boolean(r.sha256); },
  'a root skill may use the skill or repository name': () => resolve(root, text('overmind-project')).present === true && resolve(root, text('overmind')).present === true,
  'only a root skill may use the repository name': () => refused(entry('demo', 'myrepo', 'skills/demo/SKILL.md'), text('myrepo')),
  'descriptions that span lines still work': () => ['>-\n  Teaches a concept,\n  slowly.', '|\n  Teaches a concept.', '\n  Teaches a concept.'].every((d) => resolve(nested, text('scry', d)).present === true),
  'comments after a value still work': () => resolve(nested, text('scry # recall')).present === true,
  'quoted names and Windows line endings still work': () => resolve(nested, text('"scry"')).present === true && resolve(nested, text('scry').replaceAll('\n', '\r\n')).present === true,
});
