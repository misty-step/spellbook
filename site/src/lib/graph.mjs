import path from 'node:path';
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import GithubSlugger from 'github-slugger';
import { parseDocument } from 'yaml';
import { blobUrl, encodePath, release, repoRoot, repositoryUrl } from './release.mjs';
import { PERSONAL_NAMES } from './portable-voice.mjs';

const markdown = unified().use(remarkParse).use(remarkGfm);
const toHtml = unified().use(remarkRehype, { allowDangerousHtml: true }).use(rehypeRaw);
const stringify = unified().use(rehypeStringify);
const text = (node) => node.value ?? (node.children ?? []).map(text).join('');
const element = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const literal = (value) => ({ type: 'text', value });
const addClass = (node, name) => { node.properties.className = [...(node.properties.className ?? []), name]; };

const SKILL_ORDER = [
  'misty',
  'overmind',
  'system1-decisions',
  'research',
  'sci-fi-capabilities-codex',
  'design',
  'design-exploration',
  'design-extract',
  'nano-banana-3',
  'verify',
  'eval-engineering',
  'reflect',
  'present',
  'socratic-tutor',
  'i-have-adhd',
];

export const TOOL_SCRIPTS = [
  {
    id: 'misty-check',
    skillName: 'misty',
    name: 'misty-check.mjs',
    path: 'skills/misty/scripts/misty-check.mjs',
    url: '/tools/misty-check/',
    language: 'JavaScript (Node built-ins only)',
    modules: ['skills/misty/scripts/misty-check-observability.mjs'],
    command: 'node skills/misty/scripts/misty-check.mjs [path] [--json] [--strict] [--strict-observability]',
    summary: 'Audit a repository for product intent (intent/*.md or PRODUCT.md), DESIGN.md, local run instructions, test or lint commands, secret hygiene and a health endpoint. Check production observability for web apps, workers and services.',
  },
  {
    id: 'arena',
    skillName: 'design-exploration',
    name: 'arena.mjs',
    path: 'skills/design-exploration/scripts/arena.mjs',
    url: '/tools/arena/',
    language: 'JavaScript (Node built-ins only)',
    command: 'node skills/design-exploration/scripts/arena.mjs <open|verdict|reveal|tally> [flags]',
    summary: 'Blind Design Arena and harness-ablation ledger: shuffles configurations into numbered slots, appends judge verdicts durably before the key is revealed, and tallies wins and mean rank per configuration and per model or skill pack.',
  },
];

// Public companions may be fetched next to a single raw skill. Keep HTML inert.
export const publicTools = [
  ...TOOL_SCRIPTS.flatMap((tool) => [tool.path, ...(tool.modules ?? [])]),
  'scripts/compose.mjs',
  'skills/design/scripts/audit.mjs',
  'skills/design-extract/measure.mjs',
  'skills/design-extract/canvas/index.html',
  'skills/design-extract/canvas/canvas.js',
  'bin/voice-distill', 'bin/openrouter-tts', 'bin/nano-banana-3', 'bin/gemini-decision-2', 'bin/gemini-decision-1',
];
export const downloadPath = (file) => file.endsWith('.html') ? file + '.txt' : file;

const rootRoutes = {
  'rules/core.md': '/library/core/',
  'CONSTITUTION.md': '/library/constitution/',
  'skills/misty/SKILL.md': '/library/misty/',
  'docs/philosophy.md': '/philosophy/',
};

function routeFor(id) {
  if (rootRoutes[id]) return rootRoutes[id];
  const skill = /^skills\/([^/]+)\/SKILL\.md$/.exec(id);
  if (skill) return `/library/skills/${skill[1]}/`;
  const reference = /^skills\/([^/]+)\/references\/([^/]+)\.md$/.exec(id);
  if (reference) return `/library/skills/${reference[1]}/${reference[2]}/`;
  return `/${id.replace(/\.md$/, '')}/`;
}

function kindFor(id) {
  if (id === 'rules/core.md' || id === 'CONSTITUTION.md') return 'Core';
  if (/^skills\/[^/]+\/SKILL\.md$/.test(id)) return 'Skills';
  if (/^skills\/[^/]+\/references\/[^/]+\.md$/.test(id)) return 'References';
  if (id === 'docs/philosophy.md') return 'Philosophy';
  return 'About';
}

function orderFor(id) {
  if (id === 'rules/core.md') return 0;
  if (id === 'CONSTITUTION.md') return 0.5;
  const skill = /^skills\/([^/]+)\/SKILL\.md$/.exec(id);
  if (skill) {
    const idx = SKILL_ORDER.indexOf(skill[1]);
    return idx === -1 ? 50 : idx + 1;
  }
  const reference = /^skills\/([^/]+)\/references\//.exec(id);
  if (reference) return 60 + Math.max(0, SKILL_ORDER.indexOf(reference[1])) / 100;
  if (id === 'docs/philosophy.md') return 90;
  return 100;
}

function parseSource(id, raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(raw);
  if (!match) return { body: raw, data: {}, offset: 0 };
  const yaml = parseDocument(match[1]);
  if (yaml.errors.length) throw new Error(`${id}: frontmatter: ${yaml.errors[0].message}`);
  const data = yaml.toJS();
  return { body: raw.slice(match[0].length), data, offset: match[0].split('\n').length - 1 };
}

function validateMetadata(doc) {
  if (PERSONAL_NAMES.test(doc.raw)) {
    throw new Error(`${doc.id}: site content must use portable voice without personal names`);
  }
  if (doc.id.endsWith('/SKILL.md')) {
    const { data } = doc;
    for (const key of ['name', 'description']) {
      if (typeof data[key] !== 'string' || !data[key].trim()) {
        throw new Error(`${doc.id}: ${key} must be a nonempty string`);
      }
    }
    if (data.name !== doc.id.split('/')[1]) {
      throw new Error(`${doc.id}: name must match its installed directory`);
    }
    const script = TOOL_SCRIPTS.find((item) => item.skillName === data.name) ?? null;
    const words = doc.body.trim().split(/\s+/).filter(Boolean).length;
    doc.skill = {
      name: data.name,
      description: data.description.trim(),
      script,
      words,
    };
  }
}

function prepareHeadings(doc) {
  const slugger = new GithubSlugger();
  const ids = new Set();
  visit(doc.hast, 'element', (node) => {
    if (!node.properties?.id) return;
    const id = String(node.properties.id);
    if (ids.has(id)) throw new Error(`${doc.id}:${(node.position?.start.line ?? 1) + doc.offset}: duplicate id #${id}`);
    ids.add(id);
  });
  let foundTitle = false;
  visit(doc.hast, 'element', (node) => {
    if (!/^h[1-6]$/.test(node.tagName)) return;
    const label = text(node);
    let id = node.properties.id;
    if (!id) {
      do { id = slugger.slug(label); } while (ids.has(id));
      ids.add(id);
      node.properties.id = id;
    }
    const isTitle = node.tagName === 'h1' && !foundTitle;
    if (isTitle) foundTitle = true;
    doc.headings.push({ id, label, depth: Number(node.tagName[1]), sourceLine: (node.position?.start.line ?? 1) + doc.offset });
    if (!isTitle) {
      node.children.push(element('a', {
        href: `#${id}`,
        className: ['heading-anchor'],
        ariaLabel: `Link to section: ${label}`,
        'data-pagefind-ignore': '',
      }, [literal('#')]));
    }
  });
  doc.ids = ids;
  const first = doc.hast.children.findIndex((node) => node.type === 'element' && node.tagName === 'h1');
  if (first !== -1) doc.hast.children.splice(first, 1);
}

function sourceFailure(doc, node, message) {
  throw new Error(`${doc.id}:${(node.position?.start.line ?? 1) + doc.offset}: ${message}`);
}

function resolveTarget(doc, href, node, graph, image = false) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)) {
    if (!href.startsWith(`${release.canonical}/`)) return href;
    href = href.slice(release.canonical.length);
  }
  const hashAt = href.indexOf('#');
  const fragment = hashAt < 0 ? '' : href.slice(hashAt + 1);
  const beforeHash = hashAt < 0 ? href : href.slice(0, hashAt);
  const queryAt = beforeHash.indexOf('?');
  const query = queryAt < 0 ? '' : beforeHash.slice(queryAt);
  let target = decodeURIComponent(queryAt < 0 ? beforeHash : beforeHash.slice(0, queryAt));
  let targetDoc;
  if (!target) targetDoc = doc;
  else if (target.startsWith('/')) {
    targetDoc = graph.byUrl.get(target.endsWith('/') ? target : `${target}/`);
    if (!targetDoc && graph.specialRoutes.has(target)) {
      if (fragment && !graph.specialRoutes.get(target).has(decodeURIComponent(fragment))) {
        sourceFailure(doc, node, `missing fragment ${href}`);
      }
      return `${target}${query}${fragment ? `#${fragment}` : ''}`;
    }
    if (!targetDoc) target = target.slice(1);
  } else {
    target = path.posix.normalize(path.posix.join(path.posix.dirname(doc.id), target));
  }
  if (!targetDoc) {
    if (target === '..' || target.startsWith('../') || path.isAbsolute(target)) {
      sourceFailure(doc, node, `link escapes repository: ${href}`);
    }
    const absolute = path.join(repoRoot, target);
    if (!existsSync(absolute)) sourceFailure(doc, node, `missing internal target: ${href} (${target})`);
    if (!realpathSync(absolute).startsWith(`${realpathSync(repoRoot)}${path.sep}`) && realpathSync(absolute) !== realpathSync(repoRoot)) {
      sourceFailure(doc, node, `link escapes repository: ${href}`);
    }
    if (statSync(absolute).isDirectory()) {
      return `${repositoryUrl}/tree/${release.commit}/${encodePath(target)}${fragment ? `#${fragment}` : ''}`;
    }
    if (publicTools.includes(target)) return `/source/${encodePath(downloadPath(target))}`;
    targetDoc = graph.byId.get(target);
    if (!targetDoc) {
      return image
        ? `https://raw.githubusercontent.com/misty-step/spellbook/${release.commit}/${encodePath(target)}`
        : `${blobUrl(target)}${query}${fragment ? `#${fragment}` : ''}`;
    }
  }
  if (fragment && !targetDoc.ids.has(decodeURIComponent(fragment))) {
    sourceFailure(doc, node, `missing fragment: ${href} in ${targetDoc.id}`);
  }
  if (targetDoc.id !== doc.id) doc.outboundLinks.add(targetDoc.id);
  return `${targetDoc.url}${query}${fragment ? `#${fragment}` : ''}`;
}

function decorateHtml(doc, graph) {
  visit(doc.hast, 'element', (node, index, parent) => {
    const properties = node.properties ?? {};
    if (node.tagName === 'a' && typeof properties.href === 'string') {
      properties.href = resolveTarget(doc, properties.href, node, graph);
      if (!properties.className?.includes('heading-anchor')) addClass(node, 'sp-link');
      if (/^https?:\/\//i.test(properties.href) && !properties.href.startsWith(`${release.canonical}/`) && properties.href !== release.canonical) {
        properties.target = '_blank';
        properties.rel = 'noopener noreferrer';
      }
    }
    if (node.tagName === 'img' && typeof properties.src === 'string') {
      properties.src = resolveTarget(doc, properties.src, node, graph, true);
    }
    if (node.tagName === 'pre') {
      addClass(node, 'sp-code');
      properties.tabIndex = 0;
      properties.role = 'region';
      properties.ariaLabel = 'Code example, scroll horizontally if needed';
    }
    if (node.tagName === 'code' && parent?.tagName !== 'pre') addClass(node, 'sp-code-inline');
    if (node.tagName === 'table') addClass(node, 'sp-table');
    if ((node.tagName === 'th' || node.tagName === 'td') && properties.align === 'right') addClass(node, 'num');
  });
  visit(doc.hast, 'element', (node, index, parent) => {
    if (node.tagName !== 'table' || !parent || parent.properties?.className?.includes('sp-plate')) return;
    parent.children[index] = element('div', {
      className: ['sp-plate'],
      tabIndex: 0,
      role: 'region',
      ariaLabel: 'Table, scroll horizontally if needed',
    }, [node]);
  });
  doc.html = stringify.stringify(doc.hast);
}

function deriveRelationships(graph) {
  for (const doc of graph.documents) {
    for (const id of doc.outboundLinks) graph.byId.get(id).backlinks.add(doc.id);
  }
}

export async function createGraph(entries) {
  const documents = [];
  for (const entry of entries) {
    const id = entry.id.replaceAll('\\', '/');
    const kind = kindFor(id);
    const raw = readFileSync(path.join(repoRoot, id), 'utf8');
    const parsed = parseSource(id, raw);
    // The original master prompt uses single line breaks for paragraph boundaries.
    // Keep the raw prompt intact while avoiding lazy list continuations in the reader.
    const ast = markdown.parse(id === 'skills/misty/references/be-delusional.md'
      ? parsed.body.replace(/\n(?=\S)/g, '\n\n')
      : parsed.body);
    const h1 = ast.children.find((node) => node.type === 'heading' && node.depth === 1);
    if (!h1) throw new Error(`${id}: a document needs an H1 title`);
    const doc = {
      id,
      raw,
      ...parsed,
      ast,
      hast: await toHtml.run(ast),
      title: text(h1),
      kind,
      url: routeFor(id),
      headings: [],
      source: {
        path: id,
        commit: release.commit,
        blobUrl: blobUrl(id),
        lineRange: [1, raw.split('\n').length - (raw.endsWith('\n') ? 1 : 0)],
      },
      order: orderFor(id),
      parentId: null,
      outboundLinks: new Set(),
      backlinks: new Set(),
    };
    if (id === 'rules/core.md') {
      doc.lineCounts = {
        total: doc.source.lineRange[1],
        body: parsed.body.trim().split('\n').length,
      };
    }
    validateMetadata(doc);
    prepareHeadings(doc);
    documents.push(doc);
  }
  documents.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  // Level 3 of progressive disclosure: each skill's flat references/ hang off the skill page.
  const skillsById = new Map(documents.filter((doc) => doc.kind === 'Skills').map((doc) => [doc.id, doc]));
  for (const doc of documents) {
    if (doc.kind !== 'References') continue;
    const parent = skillsById.get(doc.id.replace(/references\/[^/]+\.md$/, 'SKILL.md'));
    if (!parent) throw new Error(`${doc.id}: reference has no parent SKILL.md`);
    doc.parentId = parent.id;
    (parent.skill.references ??= []).push({ id: doc.id, title: doc.title, url: doc.url, file: doc.id.split('/').slice(2).join('/') });
  }
  const graph = {
    documents,
    byId: new Map(documents.map((doc) => [doc.id, doc])),
    byUrl: new Map(),
    specialRoutes: new Map([
      ['/', new Set(['skills', 'core', 'check', 'install', 'philosophy'])],
      ['/library/', new Set()],
      ...TOOL_SCRIPTS.map((tool) => [tool.url, new Set()]),
      ['/search/', new Set()],
      ['/find/', new Set()],
    ]),
  };
  for (const doc of documents) {
    if (graph.byUrl.has(doc.url)) throw new Error(`Duplicate canonical route ${doc.url}: ${doc.id}`);
    graph.byUrl.set(doc.url, doc);
  }
  const failures = [];
  for (const doc of documents) {
    try { decorateHtml(doc, graph); }
    catch (error) { failures.push(error.message); }
  }
  if (failures.length) throw new Error(`Invalid content graph:\n${failures.join('\n')}`);
  deriveRelationships(graph);
  graph.index = documents.map(({ id, kind, title, url, headings, source, outboundLinks, backlinks, parentId, order }) => ({
    id, kind, title, url, headings, source,
    outboundLinks: [...outboundLinks],
    backlinks: [...backlinks],
    parentId,
    order,
  }));
  return graph;
}

export const catalogKinds = ['Skills', 'Core'];
export const publicRoutes = (graph) => [
  '/',
  '/library/',
  ...TOOL_SCRIPTS.map((tool) => tool.url),
  '/search/',
  ...graph.documents.map((doc) => doc.url),
];
