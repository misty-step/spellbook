// Single copy home for the spellbook.mistystep.io home page.
// Counts, core rules, and the catalog are read from the repository by src/lib/home.mjs.

export const home = {
  title: 'spellbook',
  nav: [
    { label: 'Skills', href: '#skills' },
    { label: 'Catalog', href: '#catalog' },
    { label: 'Core', href: '#core' },
    { label: 'misty-check', href: '#check' },
    { label: 'Philosophy', href: '/philosophy/' },
    { label: 'Search', href: '/search/' },
  ],
  navCta: { label: 'Install', href: '#install' },
  hero: {
    headline: 'Compose the craft your agent needs.',
    sub: 'Spellbook is a library of portable skills for coding agents. Start with a role preset or pick the skills your task calls for.',
    primary: { label: 'Browse skills', href: '#skills' },
    secondary: { label: 'Quintessence', href: '#quintessence' },
  },
  catalog: {
    title: 'Role presets',
    example: 'node scripts/compose.mjs compose --preset ui-builder --json',
    source: { label: 'catalog.json', href: '/catalog.json' },
  },
  quintessence: {
    title: 'Quintessence',
    definition: 'The purest, most concentrated essence of something.',
    body: 'Strip redundant cards, pill badges, decorative borders, and filler copy. Let precise alignment and clear hierarchy guide the eye. Give every action a tactile response.',
    source: { label: 'Read the design skill', href: '/library/skills/design/#craft-exemplars' },
  },
  skills: (facts) => ({
    title: `${facts.Skills} composable skills.`,
    intro: 'Each skill has a focused job. Read it on its own or pass its name to the composer.',
    library: { label: 'Filter the library', href: '/library/' },
  }),
  core: (facts) => ({
    title: `${facts.CoreRules} rules. Every session.`,
    intro: 'Loaded on session start and kept under twenty lines. Active Folio-to-reconciler default (greenfield or legacy), real evidence, information-hiding strategic design with explicit state machines, real-path verification, clear autonomy boundaries, and one cold-reader recap.',
    caption: 'Verbatim always-on standing rules from',
  }),
  check: {
    title: 'Code beats prose.',
    intro: 'Spend inference once, then run a deterministic script. misty-check.mjs audits any repository in under a second using Node built-ins only — checking PRODUCT.md / DESIGN.md presence with an advisory Active Folio summary, lightweight surface-class detection, structural layout thresholds (.misty-check.allow), production observability on anything deployed, baseline hygiene, and crisp text or --json output.',
    primary: { label: 'Read misty-check.mjs', href: '/tools/misty-check/' },
    secondary: { label: 'Foundations skill', href: '/library/skills/foundations/' },
  },
  install: (facts) => ({
    title: 'Works on any harness.',
    intro: 'Standard Agent Skills format with zero auto-mounted companion packs. Drop into Cursor, Codex, Antigravity, pi, OpenCode, or Claude Code.',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Select the command to copy',
    tabs: [
      {
        id: 'any',
        name: 'Any harness',
        lines: ['npx skills add misty-step/spellbook -g'],
        note: `Installs all ${facts.skillCount} skills globally for Cursor, Codex, Antigravity, pi, and OpenCode. Copy rules/core.md into your always-on instruction file or AGENTS.md.`,
      },
      {
        id: 'claude',
        name: 'Claude Code',
        lines: [
          'claude plugin marketplace add misty-step/spellbook',
          'claude plugin install mistystack@mistystack',
        ],
        note: `Mounts the ${facts.skillCount} lean skills and registers the SessionStart core hook with zero external companion packs. The plugin keeps its original mistystack@mistystack identifier so existing installs keep updating.`,
      },
      {
        id: 'local',
        name: 'Run misty-check',
        lines: [
          'git clone --depth 1 https://github.com/misty-step/spellbook.git /tmp/spellbook',
          'node /tmp/spellbook/skills/foundations/scripts/misty-check.mjs .',
        ],
        note: 'Run the deterministic baseline auditor against any local repository with Node 20+ and zero dependencies.',
      },
    ],
  }),
  philosophy: {
    title: 'Why, before how.',
    body: 'Why durable intent beats ticket backlogs, why a few small skills beat forty playbooks, and why scripts beat prose: the bitter lesson applied to agent method. Kept in docs/philosophy.md for human readers and never auto-loaded into agent prompts.',
    primary: { label: 'Read the philosophy', href: '/philosophy/' },
    secondary: { label: 'Browse on GitHub', href: 'https://github.com/misty-step/spellbook' },
  },
  footer: {
    line: 'Spellbook (formerly mistystack) is portable agent craft and philosophy for coding agents, MIT licensed.',
  },
};
