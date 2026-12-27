import { readFileSync } from 'node:fs';
import path from 'node:path';
import { getGraph } from '../../lib/content.mjs';
import { downloadPath, publicTools } from '../../lib/graph.mjs';
import { repoRoot } from '../../lib/release.mjs';

export async function getStaticPaths() {
  const graph = await getGraph();
  const docs = graph.documents.map((document) => ({
    params: { path: document.id },
    props: { raw: document.raw, contentType: 'text/markdown; charset=utf-8' },
  }));
  const scripts = publicTools.map((file) => ({
    params: { path: downloadPath(file) },
    props: {
      raw: readFileSync(path.join(repoRoot, file), 'utf8'),
      contentType: file.endsWith('.mjs')
        ? 'text/javascript; charset=utf-8'
        : file.endsWith('.md')
          ? 'text/markdown; charset=utf-8'
          : 'text/plain; charset=utf-8',
    },
  }));
  // The original design download remains a permalink after the repository move.
  const design = scripts.find(file => file.params.path === 'intent/design/README.md')!;
  return [...docs, ...scripts, { ...design, params: { path: 'DESIGN.md' } }];
}

export function GET({ props }) {
  return new Response(props.raw, { headers: { 'Content-Type': props.contentType } });
}
