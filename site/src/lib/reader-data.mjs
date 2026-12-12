import { readFileSync } from 'node:fs';
import path from 'node:path';
import { repoRoot } from './release.mjs';

// What every page's script knows about the fifteen skills: the catalog entry the CLI composes from,
// plus the reader route and references. Built once from catalog.json and the content graph.
let data;
export function readerSkills(graph) {
  if (data) return data;
  const catalog = JSON.parse(readFileSync(path.join(repoRoot, 'catalog.json'), 'utf8'));
  data = catalog.skills.map(({ name, path: source, sha256, description, category }) => {
    const document = graph.byId.get(source);
    if (!document) throw new Error(`Reader data: catalog skill ${name} has no page`);
    return {
      name, path: source, sha256, description, category, url: document.url,
      refs: (document.skill.references ?? []).map(({ title, url }) => ({ title, url })),
    };
  });
  return data;
}
