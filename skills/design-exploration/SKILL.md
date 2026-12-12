---
name: design-exploration
description: "Use for new visual surfaces, redesigns or visual-system changes: explicit EXPLORE or REFINE runs in isolated sandboxes, 5-Up Deck Diversity checks, live variant prototypes behind a picker, a blind Design Arena (arena.mjs), and verdict synthesis that carries the winner into a shipped revision."
expires: 2027-01-20
category: design
review_on_model_gen: true
---

# Design exploration

Ground every direction in the [Foundations lens](../misty/references/foundations-lens.md). Name the user, their single job, real fixtures, and the decision the screen must make easy. Before dispatch, declare each arm's divergence axis (layout, hierarchy, interaction, visual grammar) in a table; strip color and imagery to confirm the wireframes genuinely differ.

## Explicit EXPLORE vs. REFINE modes

Always declare whether a run is **`EXPLORE`** or **`REFINE`** before dispatching arms:

- **`EXPLORE` mode (divergent discovery):**
  - **Zero shared pre-generated image packs across arms.** Every isolated sandbox arm generates its own bespoke visuals (using standalone `nano-banana-3` or live Canvas/SVG/WebGL). Never mount a shared stock or pre-rendered image folder across competing arms.
  - **Unlock typography, palette, layout, and voice per arm.** Lock only the verbatim canonical brand mark (exact SVG bytes from `brand/BRAND.md`, checked by hash — invented or redrawn logos are prohibited) and truthful product facts. Let each arm choose its own visual world and creative direction.
  - **5-Up Deck Diversity check** before human review: verify `>= 4` distinct font families across a 5-arm deck (`>= N-1` for smaller decks), distinct color worlds, **zero shared generated-asset SHA-256 hashes** across arms, and a cold 5-up vision audit inspecting all arms side-by-side to reject mode-collapsed duplicates.
- **`REFINE` mode (convergent polish / Gen 2+):**
  - Starts from an approved parent HTML artifact or locked `DESIGN.md` visual system (tokens, typography, palette, approved assets).
  - Tightens hierarchy, tactile craft, copy economy, motion, and dual-viewport fidelity without drifting from the accepted direction.

## Isolated multi-turn execution

Run each arm in an isolated sandbox with a real multi-turn agent loop that builds live HTML, inspects it in a headed browser at `1440×900` and `390×844` in light and dark themes, critiques its own pixels, and revises. Single-shot blind HTML generation without rendered inspection is prohibited. Use distinct frontier model families across exploration arms with explicit `high` or `xhigh` reasoning effort (assert effective reasoning effort matches requested; fail closed on `none` or mismatch), sharing a family only for a declared one-variable effort control. Brief visual explorations with concrete scenes, taste, and tension rather than dry checklists. For executive briefings, synthesize what changed and why it matters; never paste raw PR changelogs.

## Pre-critique and blind Design Arena

Run `audit.mjs` on each rendered candidate, pass the anti-slop gates in [design](../design/references/anti-slop.md) (plus optional `gemini-decision-1 --boundary design` screening), and fix or drop failures before seeding human review. Judge interactive survivors full-size in live iframes; use `present` for static comparisons.

1. **Dispatch:** Three distinct `model+pack` arms in isolated sandboxes (new UI surfaces, redesigns, or visual-system changes require a three-arm arena; plain docs using locked layout/tokens or settled-surface fixes need only a clean `audit.mjs` and headed proof, with the exemption noted).
2. **Blind:** Shuffle slots with `node skills/design-exploration/scripts/arena.mjs open --brief <id> --config <arm> --config <arm> --config <arm>`. Map to two-word codenames, publish the **Axes & Tradeoffs** table, and keep model, effort, and pack sealed.
3. **Record:** Log the blind pick with `arena.mjs verdict --arena <id> --winner <slot> --ranking 2,1,3 --reason "..."` before `arena.mjs reveal`. Late verdicts stay marked nonblind and never count.
4. **Learn:** Tally wins with `arena.mjs tally`. Ship the winner through `verify`, feed repeat wins into `design`, prune repeat losers via `reflect`, and riff Gen 2+ in `REFINE` mode using the `riff <winner>` mode of [prototype](references/prototype.md) with exact parent HTML.

Routine UI ablations may run two arms (`--config control --config minus:<rule>`), except when a three-arm arena is required (where the ablation pair rides alongside a distinct third challenger).

## References (load on demand)

- [`references/prototype.md`](references/prototype.md) — building several genuinely different live variants of one UI piece behind a picker, and Gen 2+ `riff <winner>` rounds.
- [`references/verdict-synthesis.md`](references/verdict-synthesis.md) — building the blind deck, screening before human review, and unsealing votes into a shipped revision.
