---
name: verdict-synthesis
description: "Run blind design comparison decks with EXPLORE vs REFINE discipline, mandatory 5-Up diversity checks, calibrated screening, and evidence carried into shipped revisions."
expires: 2027-01-22
review_on_model_gen: true
---

# Verdict synthesis

Apply [Six Foundations](../foundations-lens/SKILL.md) and the mode rules in [design-exploration](../design-exploration/SKILL.md) to every blind comparison deck (Verdict).

**Prevent mode collapse.** Give each candidate an isolated Boat sandbox, a distinct frontier model family, and a distinct creative territory. Declare named divergence axes in a table (layout architecture, density/hierarchy, interaction model, visual grammar) before dispatch — sharing an axis only for a declared single-variable model or effort control. Keep sibling prompts, workspaces, and outputs sealed. In `EXPLORE` mode, forbid shared pre-generated image packs and unlock typography, palette, and voice per arm (locking only the verbatim brand mark and truthful facts); require the **5-Up Deck Diversity check** (`>= 4` distinct font families, distinct color worlds, zero shared generated-asset SHA-256s, and a cold 5-up vision audit) before admitting the deck. In `REFINE` mode, supply only the selected parent artifacts and locked tokens.

**Build the blind deck.** Use `kind: ranking` for visual/interactive work and `kind: text` for prose alternatives. Assign unique two-word codenames. Publish interactive web candidates as live HTML judged full size in Verdict's live iframe view (`0ms` A↔B flips, zero postage-stamp thumbnails). Include an **Axes & Tradeoffs** table (codename, named axis, gains, costs), accurate `Live Code` / `Visual Concept` badges, `Open Live ↗` links, and short walkthroughs. Keep model, effort, and builder identities sealed in a separate key and scrubbed from all URLs, recordings, and metadata until voting closes.

**Screen before human review.** Pre-filter with calibrated `gemini-decision-1 --boundary design`, then run a blind cross-family vision judge (re-checking agreement whenever judge or domain changes) that opens every live artifact in headed Chrome at `1440×900` and `390×844` and exercises advertised flows. Fix presentation defects before voting and hide agent scores from human raters.

**Unseal and ship.** After voting closes, join locked votes to arms by codename and report Elo, wins, losses, and notes while keeping human votes distinct from agent scores. For Gen 2+ `REFINE` rounds, invoke `prototype`'s `riff <winner>` with exact parent HTML, fresh mutation axes, and locked brand marks, judged against the incumbent under fresh codenames. Ship the winner through `verify` and refresh the local PNG exemplar library with what the operator wanted preserved or changed.
