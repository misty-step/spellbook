// Single copy home for the spellbook.mistystep.io home page.
// Counts, core rules, and the catalog are read from the repository by src/lib/home.mjs.

export const home = {
  title: 'spellbook',
  hero: {
    headline: ['Give agents', 'a craft.'],
    sub: 'Portable skills for coding agents. Start with a role, then make it yours.',
    primary: { label: 'Install Spellbook', href: '#install' },
  },
  skills: (facts) => ({
    title: `${facts.Skills} composable skills.`,
    intro: 'Each skill has a focused job. Read it on its own or pass its name to the composer.',
    library: { label: 'Filter the library', href: '/library/' },
  }),
  core: (facts) => ({
    title: `${facts.CoreRules} rules. Every session.`,
    intro: 'A short set of standing instructions for every coding session.',
    caption: 'Verbatim always-on standing rules from',
  }),
  check: {
    title: 'Code beats prose.',
    intro: 'Run a quick repository health check for project docs, local tests, and deployment basics.',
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
        id: 'cli',
        name: 'Composer CLI',
        lines: ['npm install --global github:misty-step/spellbook'],
        note: 'Installs the spellbook command with the catalog, presets, and skill files.',
      },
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
    body: 'The thinking behind portable skills, short rules, and reusable checks.',
    primary: { label: 'Read the philosophy', href: '/philosophy/' },
    secondary: { label: 'Browse on GitHub', href: 'https://github.com/misty-step/spellbook' },
  },
  footer: {
    line: 'Spellbook (formerly mistystack) is portable agent craft and philosophy for coding agents, MIT licensed.',
  },
};
