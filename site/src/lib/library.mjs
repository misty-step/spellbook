import { readFileSync } from 'node:fs';
import path from 'node:path';
import { repoRoot } from './release.mjs';
import { TOOL_SCRIPTS } from './graph.mjs';

// The reader's one ordering of the library: purposes in working order, skills by catalog order
// within each. Every page numbers a skill the same way, so "06 of 15" means one thing site-wide.
const PURPOSES = ['method', 'research', 'design', 'verification', 'reflection', 'communication'];
const title = (word) => word[0].toUpperCase() + word.slice(1);
const pad = (n) => String(n).padStart(2, '0');

// A trigger reads "Use when …: the detail". The head is what the index sets in type;
// the detail stays one disclosure (or one filter match) away.
export function splitTrigger(description) {
  const at = description.search(/:\s/);
  return at < 0 ? { head: description, detail: '' } : { head: description.slice(0, at), detail: description.slice(at + 2) };
}

let library;
export function getLibrary(graph) {
  return library ??= build(graph);
}

function build(graph) {
  const catalog = JSON.parse(readFileSync(path.join(repoRoot, 'catalog.json'), 'utf8'));
  const unknown = catalog.skills.filter((skill) => !PURPOSES.includes(skill.category));
  if (unknown.length) throw new Error(`Library: no purpose order for ${unknown.map((skill) => `${skill.name} (${skill.category})`).join(', ')}`);
  let n = 0;
  const purposes = PURPOSES.map((id) => ({
    id,
    label: title(id),
    skills: catalog.skills.filter((skill) => skill.category === id).map((skill) => {
      const doc = graph.byId.get(skill.path);
      if (!doc?.skill) throw new Error(`Library: ${skill.path} has no rendered skill page`);
      const references = (doc.skill.references ?? []).map((ref) => ({ ...ref, name: ref.file.replace(/^references\//, '') }));
      return {
        number: pad(++n),
        name: skill.name,
        purpose: title(id),
        path: skill.path,
        sha256: skill.sha256,
        description: skill.description,
        ...splitTrigger(skill.description),
        url: doc.url,
        words: doc.skill.words,
        references,
        script: doc.skill.script ?? null,
      };
    }),
  })).filter((purpose) => purpose.skills.length);
  const skills = purposes.flatMap((purpose) => purpose.skills);
  const core = graph.byId.get('rules/core.md');
  const philosophy = graph.documents.find((doc) => doc.kind === 'Philosophy');
  const shelf = [
    { title: 'Always-on core', file: 'rules/core.md', url: core.url },
    ...TOOL_SCRIPTS.map((tool) => ({ title: tool.name, file: tool.path, url: tool.url })),
    ...(philosophy ? [{ title: 'Philosophy & Lineage', file: philosophy.id, url: philosophy.url }] : []),
  ];
  return { purposes, skills, total: skills.length, shelf, byName: new Map(skills.map((skill) => [skill.name, skill])) };
}

// Where a document sits in the library: its skill, that skill's number, and its neighbours.
export function positionOf(library, document) {
  const skillId = document?.parentId ?? document?.id;
  const index = library.skills.findIndex((skill) => skill.path === skillId);
  if (index < 0) return null;
  const skill = library.skills[index];
  const refIndex = document.parentId ? skill.references.findIndex((ref) => ref.id === document.id) : -1;
  return {
    skill,
    previous: library.skills[index - 1] ?? null,
    next: library.skills[index + 1] ?? null,
    reference: refIndex >= 0 ? { ...skill.references[refIndex], number: refIndex + 1 } : null,
  };
}
