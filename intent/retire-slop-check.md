# Retire `slop-check.mjs` Regex Linter

Visual craft in Spellbook is enforced by clear taste principles, rendered DOM measurement (`audit.mjs`), and visual/System 1 inspection — never by a 452-line static regex parser over CSS and markup.

## Outcome
- `skills/design/scripts/slop-check.mjs`, its unit test, its static fixtures (`left-border-slop`, `calm-editorial`), and the `/tools/slop-check/` site page are permanently removed from the repository and generated catalog.
- `/tools/slop-check/` permanently redirects (`301`) to `/library/skills/design/` in both Astro config and `_redirects`.
- `skills/design`, `skills/design-exploration`, `skills/verify`, and site/repo checks rely solely on rendered checks (`audit.mjs`, `site/scripts/check.mjs`), prose craft guidance, and real browser/visual proof — zero references or `slop-check-allow` comments remain in live skills, scripts, or docs (historical `intent/*.md` records stay untouched).

## Boundaries
- Keep `skills/design/scripts/audit.mjs` and its tests intact (rendered Chrome/Playwright measurements remain).
- Keep `site/scripts/check.mjs` built-HTML checks and all remaining 15 skills in `catalog.json` intact.
- Preserve upstream attribution notes in `ATTRIBUTION.md` without referencing the deleted script.

## Proof
- `./scripts/check doctor && ./scripts/check fast` passes with zero failures and zero skips.
- `npm --prefix site run build && npm --prefix site run check` passes with zero failures, confirming `/tools/slop-check/` redirects cleanly and no broken links or missing tool-page assertions remain.
- `git grep -n "slop-check" -- ':!intent/'` returns zero matches.

## Authority
- Pure subtraction and skill/site cleanup — direct merge to `master`, deploy `site/`, and report `SETTLED` on cross-family blind `PASS`.
