# spellbook

Spellbook (formerly `mistystack`): portable agent craft and philosophy in Agent Skills format (`skills/<name>/SKILL.md`), paired with `rules/core.md` and the static reader in `site/` (`spellbook.mistystep.io`; the legacy `stack.mistystep.io` redirects there).

- `rules/core.md`: 6-bullet always-on standing rules (Active Folio first).
- `skills/`: 36 skills indexed in `catalog.json`, including `foundations-lens`, `research-depth`, `sci-fi-capabilities-codex`, and the vendored `socratic-tutor` and `remotion-best-practices`. Pinned upstream skills carry `LICENSE` and `UPSTREAM.md` with provenance and local adaptations; `remotion-best-practices` is under the source-available Remotion License, not MIT. Deterministic scripts live beside the skills that use them.
- `bin/`: standalone zero-dependency Node workstation CLIs (`nano-banana-3`, `gemini-decision-1`, `voice-distill`) exposed via `package.json` `bin`.
- `.claude-plugin/`, `.agents/`, `package.json`: thin native manifests with zero external companion packs.
- `.githooks/`: TruffleHog secret-scanning hooks (`./scripts/bootstrap`).
- `docs/philosophy.md`: human-readable philosophy and lineage, with `docs/verification-philosophy.md` for the why behind `verify` (never auto-loaded into agent prompts).
- `site/`: Astro static reader for `spellbook.mistystep.io`, with route-generated `/llms.txt` and `/openapi.json`.

Keep every skill brief (what and why only), portable ("the user" / "the human operator"), and free of personal names or rotting model tables; credit belongs in `ATTRIBUTION.md`. Prefer deterministic scripts over prose. Keep the stable identifiers (`misty` skill, `misty-check.mjs` and its flags, `.misty-check.allow`, the `mistystack` Claude plugin and marketplace name, the `mistystack-site` worker, which also keeps `stack.mistystep.io` answering health probes and redirecting) unchanged unless a migration is planned.

Verify before PR: `./scripts/check doctor && ./scripts/check fast` (which also runs the `misty-check`, `slop-check` and `arena` suites), `node --test skills/foundations/scripts/misty-check.test.mjs`, and `npm --prefix site run build && npm --prefix site run check`.
