# spellbook

Spellbook (formerly `mistystack`): portable agent craft in Agent Skills format, paired with `rules/core.md` and the static reader in `site/` (`spellbook.mistystep.io`; the legacy `stack.mistystep.io` redirects there). Present-tense intent lives in `intent/*.md`; change it first, then reconcile the repository.

- `skills/`: exactly 15 domain skills indexed in `catalog.json`: `misty`, `overmind`, `system1-decisions`, `research`, `sci-fi-capabilities-codex`, `design`, `design-exploration`, `design-extract`, `nano-banana-3`, `verify`, `eval-engineering`, `reflect`, `present`, `socratic-tutor`, `i-have-adhd`. Each has three levels: a YAML `description` that says when to load it, a lean `SKILL.md` under 300 lines, and flat `references/*.md` loaded on demand. Deterministic scripts sit in the owning skill's `scripts/` (`misty-check.mjs`, `slop-check.mjs`, `audit.mjs`, `arena.mjs`; `design-extract` keeps `measure.mjs` and `canvas/`).
- Every `SKILL.md` declares `category:` in its frontmatter; `scripts/compose.mjs` reads it directly and fails on a skill without one.
- `rules/core.md`: always-on standing rules.
- `bin/`: standalone zero-dependency Node workstation CLIs (`nano-banana-3`, `gemini-decision-1`, `voice-distill`, `openrouter-tts`) exposed via `package.json` `bin`.
- `.claude-plugin/`, `.agents/`, `package.json`: thin native manifests with zero external companion packs.
- `.githooks/`: TruffleHog secret-scanning hooks (`./scripts/bootstrap`).
- `docs/philosophy.md`: human-readable philosophy and lineage, with `docs/verification-philosophy.md` for the why behind `verify` (never auto-loaded into agent prompts).
- `site/`: Astro static reader rendering each skill and its references, with route-generated `/llms.txt` and `/openapi.json`.

Keep every skill brief (what and why only), portable ("the user" / "the human operator"), and free of personal names or rotting model tables; credit belongs in `ATTRIBUTION.md`, and adapted upstream text keeps its licence in the owning skill's `LICENSE`. Prefer deterministic scripts over prose. New material goes into the owning skill's `references/` before anyone adds a sixteenth skill. Keep the stable identifiers (`misty` skill, `misty-check.mjs` and its flags, `.misty-check.allow`, `compose.mjs catalog` and `compose --skills`, the `mistystack` Claude plugin and marketplace name, the `mistystack-site` worker, which also keeps `stack.mistystep.io` answering health probes and redirecting) unchanged unless a migration is planned.

Verify before PR, with zero failures and zero skips: `./scripts/check doctor && ./scripts/check fast` (which runs the `misty-check`, `slop-check`, `audit`, `arena`, `measure`, workstation and compose suites plus strict lint and the Bun suites; Playwright, Chrome, `setpriv` and `landmark` on `PATH` keep the browser, file-mode and release suites from skipping), and `npm --prefix site run build && npm --prefix site run check`.
