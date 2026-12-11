# Clean-sheet 3-level progressive-disclosure redesign (42 to 15 skills)

Redesign `misty-step/spellbook` around 2026 frontier Agent Skills best practices (SkillsBench + Anthropic 3-level progressive disclosure: sharp YAML Level-1 triggers, lean `SKILL.md` < 300 lines, flat `references/` loaded on demand, bundled deterministic `scripts/`) so agents discover and invoke the right skills cleanly across Claude Code, Codex, and Antigravity without semantic-overlap discovery bottlenecks or context bloat.

- **Consolidate 42 overlapping skills into 15 domain-cohesive skills:**
  1. `misty` (consolidates `misty`, `foundations-lens`, `define-product`, `be-delusional`, `council`, portable parts of `foundations`; keep `misty-check.mjs` + flags + `.misty-check.allow` stable).
  2. `research` (consolidates `research`, `pre-design-research`, `research-depth`).
  3. `sci-fi-capabilities-codex` (keep standalone).
  4. `design` (consolidates all 12 design/motion/anti-slop skills: `design`, `emil-design-eng`, `gemini-frontend-design`, `animate`, `animation-performance`, `find-animation-opportunities`, `improve-animations`, `interrupt-ui`, `remove-animations`, `review-animations`, `anti-median-gate`, `visual-antislop-gate` into one lean `SKILL.md` with flat `references/{interaction-craft,motion,motion-audit,anti-slop,vocabulary,exemplars}.md` and `scripts/{slop-check,audit}.mjs`). Codify universal craft & instant-rejects directly in `design/SKILL.md` and `slop-check.mjs`/`audit.mjs`: skip-to-the-punch (zero eyebrow kickers, redundant page headings, or meta-explanatory sublines when nav names the page), single crisp icon-only drawn-SVG System→Light→Dark cycle button (never `<select>` dropdowns, bulky switches, or raw Unicode glyphs like `☾`), quiet side rail for workspaces, distinct mark per product, ban colored left-border or inset left-stripe accents on rounded cards, ban generic SaaS bento project boards, awesome bespoke 404 pages, `>=44px` mobile tap targets, and `0px` horizontal overflow.
  5. `design-exploration` (consolidates `design-exploration`, `prototype`, `verdict-synthesis`).
  6. `design-extract` (keep standalone with `measure.mjs` + `canvas/`).
  7. `nano-banana-3` (keep standalone).
  8. `verify` (consolidates `verify`, `release-watch`, `security-audit`).
  9. `eval-engineering` (consolidates `eval-engineering`, `experiment-designer`, `harness-experiments`).
  10. `reflect` (consolidates `reflect`, `session-retro`, `trace-mining`).
  11. `present` (consolidates `present`, `project-anatomy`).
  12. `socratic-tutor` (keep standalone).
  13. `i-have-adhd` (keep standalone manual-only).
  14. `overmind` (**new custom-software skill**): teaches strict 1-concern-per-intent atomicity, `DESIGN.md` (explore-first, lock on promotion) vs `intent/*.md` (Recompile Test, 5-layer compression), Overmind CLI/API, reading parent & child archived traces, Blind Verdict judging, and Factory reconciliation.
  15. `system1-decisions` (**new custom-software skill**): teaches System 1 + System 2 design with OpenRouter `POST /api/alpha/decisions` (`output_tokens = 0`) across `liquid/d1.3-ultra`, `google/gemini-decision-1`, `cloudflare/clef-*`, and `typesafe/jev-1.14` ("Judgments from System 1, truth tables in code", calibrated mid-band escalation to System 2 agents, never single-shot chat LLMs for classification).
  - Delete obsolete `context-designer` (superseded by Overmind System 1 Dynamic Agent Composer) and `resolve-merge-conflicts`.
- **Delete obsolete machinery & keep stable public surfaces:**
  - Delete `presets.json`, `compose.mjs --preset`, hardcoded `CATEGORY_BY_SKILL` (read YAML `category:` directly), `.chimera/`, `mirari.yaml`, `FOUNDATIONS.md`, `package.json` `pi`/`pi-package` config, `anti-median-gate/anti-slop-lint.mjs` (superseded by `slop-check.mjs` + `audit.mjs`), and vendoring lock test scripts (preserve upstream attribution cleanly in `ATTRIBUTION.md`).
  - Keep `compose.mjs` (`catalog` + `compose --skills`), standalone `bin/` CLIs (`gemini-decision-1`, `nano-banana-3`, `openrouter-tts`, `voice-distill`), stable identifiers (`misty`, `mistystack` Claude plugin/marketplace, `mistystack-site` worker), and update `site/` so `spellbook.mistystep.io` cleanly presents the 15-skill library without preset clutter.

## Verification

- `./scripts/check doctor && ./scripts/check fast`, `misty-check` tests, upgraded `slop-check` / `audit` tests (catching `<select>` theme, raw `☾`, rounded-card left-stripe, and eyebrow kickers), and `npm --prefix site run build && npm --prefix site run check` all pass with zero failures and zero skips.
- Cross-family blind verification checks the rebuilt `site/` at 1440px and 390px in Light and Dark, confirms `catalog.json` lists exactly the 15 domain-cohesive skills with sharp descriptions and flat `references/`, and verifies `slop-check.mjs` rejects planted AI-slop fixtures (`<select>` theme, raw `☾`, `box-shadow: inset 3px 0` on rounded card, eyebrow kicker).
- Library consolidation & skill architecture — direct deploy authorized on cross-family blind `PASS`: merge directly to `master` (pushing `master`; deploy `site/` worker if configured cleanly) and report live verification.
