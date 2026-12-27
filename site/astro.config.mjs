import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { CANONICAL_ORIGIN } from './src/lib/hosts.mjs';

const retired = (base, names, to) => Object.fromEntries(names.map((name) => [`${base}${name}/`, to]));

const retiredSkills = [
  'agent-design', 'artifact-standard', 'bespoke-resume', 'boat-workers',
  'coordinator', 'daily-retro', 'deepen', 'domain-modeling',
  'finance-friday', 'grilling', 'grill-me', 'grill-with-docs', 'herdr', 'merge-risk',
  'monologue-digest', 'recompile', 'retro', 'setup-mistystack', 'ship-loop',
  'synthesize', 'system-maintenance', 'test-audit', 'to-questionnaire', 'verification',
  'watchdog', 'whiteboard-defense', 'wiki',
];

const legacyCapabilitySkills = [
  'cf-edge-media', 'google-colab-cli', 'live-feel-probe', 'optimistic-action',
  'sci-fi-capabilities-codex', 'studio-capabilities', 'studio-tools', 'system1-decisions',
];

const legacyPlaybooks = [
  'authoring-a-skill', 'autonomous-run', 'bug-fix', 'eval', 'feature', 'hillclimb', 'investigation',
  'multi-phase-plan', 'orchestrate', 'pause-safely', 'perf-issue', 'prototype', 'refactoring', 'runtime-forensics',
  'session-pickup', 'trace-forensics', 'visual-parity', 'worktree-cleanup',
];

const legacyPrinciples = [
  'attack-the-premise', 'boundary-discipline', 'build-the-lever', 'compose-small-programs', 'deep-modules',
  'deeper-not-bigger', 'encode-lessons-in-structure', 'exhaust-the-design-space', 'experience-first',
  'explain-the-number', 'fix-root-causes', 'foundational-thinking', 'guard-the-context-window', 'laziness-protocol',
  'make-operations-idempotent', 'migrate-callers-then-delete-legacy-apis', 'minimize-reader-load',
  'model-the-domain', 'never-block-on-the-human', 'nothing-fails-silently', 'outcome-oriented-execution',
  'prove-it-works', 'redesign-from-first-principles', 'separate-before-serializing-shared-state',
  'sequence-verifiable-units', 'subtract-before-you-add', 'test-behavior-not-implementation',
  'type-system-discipline',
];

const legacyPstackSkills = [
  'architect', 'architect/references/design-red-flags', 'architect/references/rationale-template',
  'architect/references/runner-prompt', 'arena', 'automate-me', 'benchmark-checklist', 'blast-radius', 'bro',
  'correct', 'create-formal-verification-skill', 'create-verification-skill',
  'create-verification-skill/references/feature-map-example/README',
  'create-verification-skill/references/feature-map-example/create-note',
  'create-verification-skill/references/feature-map-example/search', 'figure-it-out', 'how',
  'how/references/explainer-prompt', 'how/references/explorer-prompt', 'in-your-own-words', 'interrogate',
  'ketchup-video', 'ketchup', 'maintain-formal-verification-skill', 'maintain-verification-skill', 'make-bot-ui',
  'no-comments', 'poteto-help', 'poteto-help/references/prompting', 'poteto-help/references/recipes', 'poteto-mode',
  'poteto-mode/references/bugbot-triage', 'recall', 'reflect/references/divergent-reviewer',
  'reflect/references/judgment-reviewer', 'reflect/references/synthesizer', 'reflect/references/tooling-reviewer',
  'setup-pstack', 'sharpen', 'show-me-your-work', 'statechart', 'statechart/references/render', 'swarm', 'tdd',
  'teach', 'technical-writing', 'typescript-best-practices', 'typescript-best-practices/references/patterns',
  'unslop', 'why', 'why/references/epistemics', 'why/references/investigator-prompt',
  'why/references/source-playbook', 'why/references/sources/code-archaeology', 'why/references/sources/databricks',
  'why/references/sources/datadog', 'why/references/sources/incident-postmortem', 'why/references/sources/linear',
  'why/references/sources/notion', 'why/references/sources/sentry', 'why/references/sources/slack',
  'why/references/synthesizer-prompt',
];

const legacySecurityRefs = [
  'AI-AND-LLM', 'ATTACK-CLASSES', 'CLIENT-SIDE', 'CLOUD-AND-DEPLOYMENT',
  'DATA-ISOLATION-AND-LIFECYCLE', 'DESKTOP-MOBILE-AND-LOCAL-IPC', 'HUNTING',
  'MEMORY-SAFETY-AND-BINARY', 'PROTOCOLS-RPC-AND-MESSAGING', 'RECONNAISSANCE',
  'RESOURCE-EXHAUSTION-AND-AVAILABILITY', 'SUPPLY-CHAIN-AND-RELEASE',
  'VALIDATION-AND-REPORTING', 'WEB-PROTOCOL-AND-AUTH', 'workflow',
];

export const siteRedirects = {
  '/guide/': '/library/',
  '/guide/install-and-setup/': '/#install',
  '/guide/misty/': '/library/misty/',
  '/guide/shape/': '/library/skills/misty/define-product/',
  '/guide/build/': '/library/misty/',
  '/guide/verify-and-ship/': '/library/skills/overmind/#prove-it-and-ship',
  '/guide/principles/': '/philosophy/',
  '/guide/make-it-yours/': '/library/',
  '/install/': '/#install',
  '/install/hermes/': '/#install',
  '/install/grok-bot/': '/#install',
  '/install/pstack-names/': '/#install',
  '/install/omp/': '/#install',
  '/tools/misty-check/': '/library/misty/',
  '/library/skills/misty/foundations/': '/library/misty/',
  '/library/skills/misty/foundations-lens/': '/library/misty/',
  '/foundation/': '/library/misty/',
  '/foundations/': '/library/misty/',
  '/library/skills/foundation/': '/library/misty/',
  '/exemplars/': '/philosophy/',
  '/decisions/': '/philosophy/',
  '/evals/': '/philosophy/',
  '/spec/': '/library/skills/misty/define-product/',
  '/domain/': '/library/skills/misty/define-product/',
  '/stories/': '/library/skills/misty/define-product/',
  '/library/skills/misty/': '/library/misty/',
  '/library/skills/misty/principles/': '/philosophy/',
  '/library/skills/judge/': '/library/misty/',
  '/library/skills/ship-loop/merging/': '/library/misty/',
  '/library/skills/grill/': '/library/',
  '/library/skills/grill/records/': '/library/misty/',
  '/library/skills/writing/': '/library/',
  '/library/skills/writing/prose/': '/library/',
  '/library/skills/writing/publications/': '/library/misty/',
  '/library/skills/verification/accounts/': '/library/misty/',
  '/library/skills/verification/generate/': '/library/misty/',
  '/library/skills/verification/maintenance/': '/library/misty/',
  '/library/skills/setup-mistystack/agents/': '/library/',
  '/library/skills/to-spec/': '/library/skills/misty/define-product/',
  '/library/skills/to-tickets/': '/library/skills/misty/define-product/',
  '/library/skills/spec/': '/library/skills/misty/define-product/',
  '/library/principles/one-home-per-fact/': '/library/core/',
  '/library/principles/finish-the-work/': '/library/core/',
  '/library/principles/prove-it-on-the-real-path/': '/library/misty/',
  '/library/principles/vertical-slices/': '/philosophy/',
  '/library/principles/skill-diet/': '/philosophy/',
  '/library/playbooks/incident/': '/library/skills/overmind/#prove-it-and-ship',
  '/library/playbooks/refactor/': '/library/misty/',
  '/library/skills/bakeoff/': '/library/skills/design-exploration/',
  '/library/skills/foundations/': '/library/misty/',
  '/library/skills/foundations-lens/': '/library/misty/',
  '/library/skills/define-product/': '/library/skills/misty/define-product/',
  '/library/skills/be-delusional/': '/library/skills/misty/be-delusional/',
  '/library/skills/council/': '/library/skills/misty/council/',
  '/library/skills/pre-design-research/': '/library/skills/research/pre-design/',
  '/library/skills/research-depth/': '/library/skills/research/depth/',
  '/library/skills/emil-design-eng/': '/library/skills/design/interaction-craft/',
  '/library/skills/gemini-frontend-design/': '/library/skills/design/interaction-craft/',
  '/library/skills/animate/': '/library/skills/design/motion/',
  '/library/skills/animation-performance/': '/library/skills/design/motion/',
  '/library/skills/interrupt-ui/': '/library/skills/design/motion/',
  '/library/skills/find-animation-opportunities/': '/library/skills/design/motion-audit/',
  '/library/skills/improve-animations/': '/library/skills/design/motion-audit/',
  '/library/skills/remove-animations/': '/library/skills/design/motion-audit/',
  '/library/skills/review-animations/': '/library/skills/design/motion-audit/',
  '/library/skills/anti-median-gate/': '/library/skills/design/anti-slop/',
  '/library/skills/visual-antislop-gate/': '/library/skills/design/anti-slop/',
  '/library/skills/prototype/': '/library/skills/design-exploration/prototype/',
  '/library/skills/verdict-synthesis/': '/library/skills/design-exploration/',
  '/library/skills/design-exploration/verdict-synthesis/': '/library/skills/design-exploration/',
  '/library/skills/verify/': '/evidence/#reviews',
  '/library/skills/verify/pr-proof/': '/evidence/#reviews',
  '/library/skills/verify/pre-pr-self-review/': '/evidence/#reviews',
  '/library/skills/verify/release-watch/': '/library/skills/overmind/#prove-it-and-ship',
  '/library/skills/verify/security-audit/': '/evidence/#reviews',
  '/library/skills/release-watch/': '/library/skills/overmind/#prove-it-and-ship',
  '/library/skills/security-audit/': '/evidence/#reviews',
  '/library/skills/experiment-designer/': '/library/skills/eval-engineering/experiment-designer/',
  '/library/skills/harness-experiments/': '/library/skills/eval-engineering/harness-experiments/',
  '/library/skills/session-retro/': '/library/skills/reflect/session-retro/',
  '/library/skills/trace-mining/': '/library/skills/reflect/trace-mining/',
  '/library/skills/project-anatomy/': '/library/skills/present/project-anatomy/',
  '/library/skills/context-designer/': '/library/skills/overmind/',
  '/library/skills/resolve-merge-conflicts/': '/library/',
  '/tools/extract-conflict-context/': '/library/',
  '/tools/slop-check/': '/library/skills/design/',
  '/tools/arena/': '/library/skills/design-exploration/',
  ...retired('/library/skills/', legacyCapabilitySkills, '/library/skills/sci-fi-capabilities/'),
  ...retired('/library/skills/security-audit/references/', legacySecurityRefs, '/evidence/#reviews'),
  ...retired('/library/playbooks/', legacyPlaybooks, '/library/misty/'),
  ...retired('/library/principles/', legacyPrinciples, '/philosophy/'),
  ...retired('/library/skills/', [...retiredSkills, ...legacyPstackSkills], '/library/'),
};

export default defineConfig({
  site: CANONICAL_ORIGIN,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  vite: {
    plugins: [
      {
        name: 'rename-brand-sp-plate',
        transform(code, id) {
          if (id.includes('@misty-step/brand') && id.endsWith('spine.css')) {
            return code.replace(/\.sp-plate\b/g, '.sp-table-scroll');
          }
          return null;
        },
      },
    ],
    define: { 'process.env.STACK_REPO_ROOT': JSON.stringify(fileURLToPath(new URL('../', import.meta.url))) },
    build: { assetsInlineLimit: 0 },
  },
  redirects: siteRedirects,
});
