# Verdict synthesis

## Verdict synthesis

Apply the [Foundations lens](../../misty/references/foundations-lens.md) and explicit `EXPLORE` vs. `REFINE` rules from [design-exploration](../SKILL.md).

**Anti-Mode-Collapse & Deck Diversity.** Give each candidate an isolated sandbox, a distinct frontier model family, and a distinct creative territory (declared in a divergence table before dispatch; share an axis or family only for a declared one-variable control). Keep sibling prompts, workspaces, and outputs sealed. In **`EXPLORE`** mode, ban shared pre-generated image packs, unlock typography/palette/voice (lock only verbatim canonical brand marks and truthful facts), and pass the **Deck Diversity check** for any arm count `N` before voting: `>= min(N-1, 4)` distinct font families, distinct color worlds, zero shared generated-asset SHA-256 hashes across arms, and a cold side-by-side vision audit of all `N` arms rejecting near-duplicates.

**Build the deck.** Use `kind: ranking` for visual/interactive comparisons and `kind: text` for written options. Assign blind two-word codenames. Publish interactive web candidates as full-size live iframes (`0ms` A↔B flip, zero postage-stamp thumbnails) with an **Axes & Tradeoffs** table (codename, axis, gain, cost), accurate `Live Code`/`Visual Concept` labels, a plain `Open live` link per candidate, and short walkthroughs. Keep model, effort, and pack sealed until voting closes and scrub arm identities from links and metadata.

**Screen before human review.** Pre-screen blind with a calibrated cross-family judge (re-checking agreement whenever model or domain shifts) and optional `gemini-decision-1 --boundary design`. Open every hosted artifact in headed Chrome at `1440×900` and `390×844`, exercise advertised flows, and fix presentation defects before collecting votes. Keep automated scores hidden from human raters.

**Unseal and carry forward.** After voting closes, join locked votes by codename, report Elo/wins/losses/notes keeping human votes separate from agent assessments, and explain preference drivers and disagreements. For Gen 2+ in `REFINE` mode, invoke the `riff <winner>` mode of [prototype](prototype.md) with exact parent HTML and locked marks/invariants under fresh blind codenames. Ship the winner through `verify` and refresh local taste exemplars and verbal notes with links to the deck.
