// Single copy home for the spellbook.mistystep.io home page.
// Counts, core rules, and the catalog are read from the repository by src/lib/home.mjs.

// Said beside the composer and the skill list. scripts/evidence.test.mjs keeps it matched to the results.
export const tested = 'Two skills have a tested part: Design’s page checker and Verify’s review question. Everything else is advice';

export const home = {
  title: 'spellbook',
  hero: {
    headline: ['Give agents', 'a craft.'],
    sub: 'Describe the task. Get the skill that fits and a command to run.',
    task: { label: 'What are you working on?', placeholder: 'Tidy a settings page', action: 'Find a skill', href: '/find/' },
    install: { label: 'Install all of them', href: '#install' },
  },
  skills: (facts) => ({
    title: `${facts.Skills} skills. Three levels deep.`,
    intro: `${tested}, marked “not tested yet”.`,
    library: { label: 'Open the library', href: '/library/' },
  }),
  core: (facts) => ({
    title: `${facts.CoreRules} rules. Every session.`,
    intro: 'Both are safeguards, not tested yet. We cut the rest after agents fixed just as many real bugs without them.',
    evidence: { label: 'See the test', href: '/evidence/' },
    caption: 'Verbatim always-on standing rules from',
  }),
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
        note: 'Installs the spellbook command. Choose skills above and copy the command to run in your terminal.',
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
        note: `Loads all ${facts.skillCount} skills and the core rules. The original plugin name keeps existing installs up to date.`,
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
