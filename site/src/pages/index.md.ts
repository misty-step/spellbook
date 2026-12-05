import { getGraph } from '../lib/content.mjs';
import { getHome } from '../lib/home.mjs';
import { TOOL_SCRIPTS } from '../lib/graph.mjs';
import { canonical, encodePath, release, repositoryUrl } from '../lib/release.mjs';

export async function GET() {
  const graph = await getGraph();
  const page = getHome(graph);
  const { hero, sections: { catalog, skills, core, install, philosophy }, footer } = page;

  const presetLines = Object.entries(catalog.presets ?? {}).map(
    ([name, preset]) => `- \`${name}\` — ${preset.description} Skills: ${preset.skills.map((s) => `\`${s}\``).join(', ')}. Compose: \`node scripts/compose.mjs compose --preset ${name} --json\``,
  );

  const skillGroupLines = skills.groups.flatMap(([category, entries]) => [
    `### ${category[0].toUpperCase()}${category.slice(1)}`,
    '',
    ...entries.map((entry) => {
      const doc = graph.byId.get(entry.path);
      return `- [${entry.name}](${canonical}${doc.url}) ([raw Markdown](${canonical}/source/${encodePath(entry.path)})) — ${entry.description}`;
    }),
    '',
  ]);

  const toolLines = TOOL_SCRIPTS.map(
    (tool) => `- [\`${tool.name}\`](${canonical}${tool.url}) ([raw source](${canonical}/source/${encodePath(tool.path)})) — \`${tool.command}\``,
  );

  const installLines = install.tabs.flatMap((tab) => [
    `### ${tab.name}`,
    '',
    '```sh',
    ...tab.lines,
    '```',
    '',
    tab.note,
    '',
  ]);

  const lines = [
    `# ${page.title}`,
    '',
    `**${hero.headline.join(' ')}** ${hero.sub}`,
    '',
    `- Agent quickstart: [${canonical}/llms.txt](${canonical}/llms.txt)`,
    `- OpenAPI 3.1 schema: [${canonical}/openapi.json](${canonical}/openapi.json)`,
    `- Skill & preset catalog (SHA-256 digests): [${canonical}/catalog.json](${canonical}/catalog.json)`,
    `- Content index: [${canonical}/content-index.json](${canonical}/content-index.json)`,
    `- Release record (\`${release.version}\` @ \`${release.commit.slice(0, 7)}\`): [${canonical}/release.json](${canonical}/release.json)`,
    `- Service health: [${canonical}/healthz](${canonical}/healthz) · [${canonical}/api/health](${canonical}/api/health)`,
    `- Source repository: [${repositoryUrl}](${repositoryUrl})`,
    '',
    '## Role presets',
    '',
    ...presetLines,
    '',
    `## ${skills.title}`,
    '',
    skills.intro,
    '',
    ...skillGroupLines,
    `## ${core.title}`,
    '',
    `${core.intro} ([reader](${canonical}${core.source.href}) · [raw Markdown](${canonical}/source/rules/core.md))`,
    '',
    ...core.lines,
    '',
    '## Deterministic scripts',
    '',
    ...toolLines,
    '',
    `## ${install.title}`,
    '',
    install.intro,
    '',
    ...installLines,
    `## ${philosophy.title}`,
    '',
    `${philosophy.body} Read [${philosophy.primary.label}](${canonical}${philosophy.primary.href}) ([raw Markdown](${canonical}/source/docs/philosophy.md)).`,
    '',
    `---`,
    '',
    footer.line,
  ];

  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
