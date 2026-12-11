// Single copy home for the spellbook.mistystep.io home page.
// Counts, core rules, and the catalog are read from the repository by src/lib/home.mjs.

export const home = {
  title: 'spellbook',
  hero: {
    headline: ['Give agents', 'a craft.'],
    sub: 'Fifteen portable skills for coding agents. Each loads only when its trigger fires.',
    primary: { label: 'Install', href: '#install' },
  },
  skills: (facts) => ({
    title: `${facts.Skills} skills. Three levels deep.`,
    intro: 'A one-line trigger decides when a skill loads, a lean SKILL.md says what and why, and references and scripts load only when the task needs them.',
    library: { label: 'Open the library', href: '/library/' },
  }),
  core: (facts) => ({
    title: `${facts.CoreRules} rules. Every session.`,
    intro: '',
    caption: 'Verbatim always-on standing rules from',
  }),
  check: {
    title: 'Code beats prose.',
    intro: 'Run a quick repository health check for project docs, local tests, and deployment basics.',
    primary: { label: 'Read misty-check.mjs', href: '/tools/misty-check/' },
    secondary: { label: 'misty skill', href: '/library/misty/' },
  },
  install: (facts) => ({
    title: 'Works on any harness.',
    intro: 'Standard Agent Skills format for Claude Code, Codex, Cursor, Antigravity and OpenCode.',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Select the command to copy',
    tabs: [
      {
        id: 'cli',
        name: 'Composer CLI',
        lines: ['npm install --global github:misty-step/spellbook'],
        note: 'Installs the spellbook command with the catalog and skill files. Compose any list with spellbook compose --skills a,b --json.',
      },
      {
        id: 'any',
        name: 'Any harness',
        lines: ['npx skills add misty-step/spellbook -g'],
        note: `Installs all ${facts.skillCount} skills globally. Copy rules/core.md into your always-on instruction file or AGENTS.md.`,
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
          'node /tmp/spellbook/skills/misty/scripts/misty-check.mjs .',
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
