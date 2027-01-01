# Spellbook architecture

How the repository runs today. This page is descriptive; intent lives in [`intent/`](intent/) and visual intent in [the design contract](intent/design/README.md). When this page and the code disagree, the code is right and this page is stale.

## Promises and checks

Each domain lives in `intent/<slug>.md`. A top-level dash starts a promise, numbered from one in file order. Prose alone is one promise. Keep existing slugs and ordinals stable when editing. The design directory can change without renumbering promises.

[Shared packs](automations/packs.toml) supply foundations and craft. Each sibling TOML file declares a single trigger, action, fence and proof. [Factory blueprints](automations/blueprints/README.md) use the same fields but are not active orders. A [scheduled walk](automations/simulacra/) names its schedule and `verifies` IDs in TOML frontmatter. Only the visitor story goes to the visitor. The observer gets the evidence questions separately. The fast suite checks coverage in both directions. A mapping is an assignment, and a live verdict requires evidence on the tested revision.

## Components

| Component | Files | Role |
| --- | --- | --- |
| Skills | `skills/<name>/SKILL.md`, `skills/<name>/references/*.md`, `skills/<name>/scripts/` | The skills, in three levels: frontmatter `description` (when to load), a lean `SKILL.md` (under 300 lines), flat references and deterministic scripts loaded on demand. |
| Library | `library/<name>/SKILL.md`, `library/<name>/references/*.md` | Skills in the same format that no harness installs. `compose` and `spellbook_get` load them by name. Keep them out of `skills/`: every harness, and Overmind’s worker setup, mounts that whole tree. |
| Agent MCP launches | `mcps/registry.json` | `loadMcps` resolves catalog pointers to [worker launch settings](mcps/README.md) for `spellbook_capabilities`. |
| Routing | `routing.json`, `mcps/catalog.json`, `scripts/routing.mjs` | Domains, triggers, anti-triggers and harnesses for each skill and MCP server. `catalog --write` joins them with token counts and an `eval_status` derived from `evals/skill-ab-status.json`. |
| Boat admission | `mise.toml`, `env/smoke` | Overmind refuses a checkout without both. Smoke checks the box, not the code, and exits 78 when a tool is missing. |
| Identity | `IDENTITY.md` | What Spellbook is and is not, in twelve lines or fewer. |
| Core | `rules/core.md` | Always-on standing rules injected by each harness. |
| Catalog and compose | `catalog.json`, `scripts/compose.mjs` | `catalog --write/--check` index every `SKILL.md` by name, description, frontmatter `category`, evaluation `bucket`, SHA-256 and bytes. `compose --skills a,b [--json]` re-hashes each file and fails closed on unknown names or digest drift. |
| Workstation CLIs | `bin/` | Zero-dependency Node tools (`gemini-decision-2`, `nano-banana-3`, `openrouter-tts`, `voice-distill`) exposed through `package.json` `bin`. |
| Claude adapter | `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` | The `mistystack@mistystack` plugin: `./skills` plus a SessionStart hook that prints `rules/core.md`. |
| Agents manifests | `.agents/skills.json`, `.agents/rules.json` | Point harnesses that read them at `skills/` and `rules/`. |
| Checks | `scripts/check` → `scripts/verify` → `scripts/check-runner.ts`, `scripts/verify-plugin.ts` | `doctor`, `fast` and `verify` selections. |
| Site | `site/` (Astro, Pagefind, Cloudflare Worker `mistystack-site`) | Public reader at `spellbook.mistystep.io`; legacy `stack.mistystep.io` redirects. |
| Release | `.github/workflows/{landmark-release,ci,site-deploy}.yml`, `.landmark.yml`, `scripts/stamp-version.ts`, `scripts/protected-release-check.ts` | Manually dispatched Landmark release train. |
| Secret scanning | `scripts/bootstrap`, `.githooks/*`, `.gitleaks.toml`, `.gitleaksignore` | Local pre-commit and pre-push scans. |

## How a skill reaches a session

1. The harness installs the whole `skills/` tree (`npx skills add misty-step/spellbook -g`, or the Claude plugin from `master`), and injects `rules/core.md`.
2. Only each skill's frontmatter `description` sits in the agent's context until a task matches it.
3. When it matches, the agent reads that skill's `SKILL.md`. Relative links inside it point at `references/*.md` and `scripts/`, which the agent opens only when the task needs them.
4. `scripts/compose.mjs compose --skills …` gives an orchestrator the same bytes as one digest-verified prompt.

## What `./scripts/check` verifies

| Selection | Runs |
| --- | --- |
| `doctor` | Required tools; every tracked file maps to a surface (`plugin`, `site`, `shared` or `non-exec`); no `pull_request` workflow triggers; no active review bot. |
| `fast` (≤120 s) | `audit`, `measure`, workstation and compose suites; `catalog --check`; `sh -n` on shell scripts; manifest version check; strict lint (frontmatter, links, "the `x` skill" names, personal names, manifests) and every `scripts/*.test.ts` Bun suite. |
| `verify --surface plugin` | Strict lint and tests plus an isolated `claude plugin` install in a scratch HOME. |
| `verify --surface site` | `npm --prefix site run build` then `run check`. |

Browser suites need Playwright and Chrome; the file-mode suite drops inherited capabilities with `setpriv`; release suites need `landmark` on `PATH` or `LANDMARK_BIN`. With those present, every suite runs and none skips.

## The site

- **Inputs.** Astro reads `skills/*/SKILL.md`, `skills/*/references/*.md`, `IDENTITY.md`, `CONSTITUTION.md`, `rules/core.md` and `docs/philosophy.md` in place (`site/src/content.config.ts`). A skill renders at `/library/skills/<name>/` (`misty` at `/library/misty/`) and each reference at `/library/skills/<name>/<reference>/`.
- **Build.** `npm run build`: skill-finder index, `astro build`, Pagefind, and a Wrangler dry-run bundle of the Worker.
- **Check.** `npm run check`: site unit tests, then `site/scripts/check.mjs` over the built artifact: links and fragments, CSP, redirects, raw sources, sitemap, Worker routes, Pagefind, and the design rules (one icon-only System/Light/Dark button with drawn SVGs on every page, no theme `<select>`, no raw glyph icons, no presets, the bespoke 404).
- **Runtime.** One Worker (`site/src/lib/site-worker.mjs`) runs first for every path: `/healthz` and `/api/health`, `/api/find`, `/api/client-error`, generated `/llms.txt` and `/openapi.json`, legacy-host redirects, then static assets. Retired skill URLs redirect to the reference that absorbed them (`site/astro.config.mjs`, mirrored in `site/public/_redirects`).
