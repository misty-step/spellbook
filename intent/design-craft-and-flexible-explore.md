# Root Button Craft & Flexible Design Exploration

Design guidance teaches clean button craft in plain taste rules and sizes parallel exploration to the problem instead of mandating fixed arm counts.

## Outcome
- **No arrow-text buttons (prose taste, zero regex):** `skills/design/SKILL.md` establishes that buttons and link controls use plain action labels or crisp drawn SVG icons — never Unicode directional arrows (`→`, `↗`) embedded in button/link text. Remove the contradictory `Open Live ↗` instruction in `skills/design-exploration/references/verdict-synthesis.md`.
- **Flexible exploration fan-out:** `skills/design-exploration/SKILL.md` and its references size dispatch to blast radius and ambiguity:
  - Surgical fixes and settled-surface refinements run **1 builder** with real rendered verification — never forced into multi-arm arenas.
  - Divergent `EXPLORE` runs use a **minimum of 3 parallel arms** across distinct frontier model families and scale freely to **5 or 8 parallel arms** when exploring wide visual or architectural spaces (removing the rigid 3-arm mandate and the 5-arm cap).
  - Diversity checks scale cleanly to any arm count `N` (`>= min(N-1, 4)` distinct font families, distinct color worlds, zero shared generated-asset hashes).

## Boundaries
- Keep `skills/design-exploration/scripts/arena.mjs` untouched unless an N-arm defect is found (it already supports arbitrary `N >= 2`).
- Add zero new regex rules, lint scripts, or deterministic arrow detectors.
- Keep `SKILL.md` files lean (<120 lines) and `catalog.json` synchronized.

## Proof
- `./scripts/check doctor && ./scripts/check fast` and `npm --prefix site run build && npm --prefix site run check` pass with zero failures and zero skips.
- Verify `skills/design/SKILL.md` states the no-arrow-text-button taste rule, `verdict-synthesis.md` no longer prescribes `Open Live ↗`, and `skills/design-exploration` explicitly documents 1-builder surgical fixes and 3–8 arm `EXPLORE` fan-out.

## Authority
- Skill-prose update — direct merge to `master`, deploy `site/`, and report `SETTLED` on cross-family blind `PASS`.
