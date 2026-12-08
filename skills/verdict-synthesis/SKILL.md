---
name: verdict-synthesis
description: "Run a blind comparison deck with 5-Up Deck Diversity enforcement, interpret human preferences alongside cold screening, and carry the winner into a shipped revision."
expires: 2027-01-20
review_on_model_gen: true
---

# Verdict synthesis

Apply the [Foundations lens](../foundations-lens/SKILL.md) and explicit `EXPLORE` vs. `REFINE` rules from [design-exploration](../design-exploration/SKILL.md).

**Anti-Mode-Collapse & 5-Up Deck Diversity.** Give each candidate an isolated sandbox, a distinct frontier model family, and a distinct creative territory (declared in a divergence table before dispatch; share an axis or family only for a declared one-variable control). Keep sibling prompts, workspaces, and outputs sealed. In **`EXPLORE`** mode, ban shared pre-generated image packs, unlock typography/palette/voice (lock only verbatim canonical brand marks and truthful facts), and pass the **5-Up Deck Diversity check** before voting: `>= 4` distinct font families (`>= N-1` for smaller decks), distinct color worlds, zero shared generated-asset SHA-256 hashes across arms, and a cold 5-up vision audit rejecting near-duplicates.

**Build the deck.** Use `kind: ranking` for visual/interactive comparisons and `kind: text` for written options. Assign blind two-word codenames. Publish interactive web candidates as full-size live iframes (`0ms` A↔B flip, zero postage-stamp thumbnails) with an **Axes & Tradeoffs** table (codename, axis, gain, cost), accurate `Live Code`/`Visual Concept` labels, `Open Live ↗` links, and short walkthroughs. Keep model, effort, and pack sealed until voting closes and scrub arm identities from links and metadata.

**Screen before human review.** Pre-screen blind with a calibrated cross-family judge (re-checking agreement whenever model or domain shifts) and optional `gemini-decision-1 --boundary design`. Open every hosted artifact in headed Chrome at `1440×900` and `390×844`, exercise advertised flows, and fix presentation defects before collecting votes. Keep automated scores hidden from human raters.

**Unseal and carry forward.** After voting closes, join locked votes by codename, report Elo/wins/losses/notes keeping human votes separate from agent assessments, and explain preference drivers and disagreements. For Gen 2+ in `REFINE` mode, invoke `prototype`'s `riff <winner>` with exact parent HTML and locked marks/invariants under fresh blind codenames. Ship the winner through `verify` and refresh local taste exemplars and verbal notes with links to the deck.
