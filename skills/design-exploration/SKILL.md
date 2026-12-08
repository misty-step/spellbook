---
name: design-exploration
description: "Run isolated multi-arm design explorations in explicit EXPLORE or REFINE mode with mandatory 5-Up Deck Diversity checks, cold vision admission, and blind arena voting."
expires: 2027-01-22
review_on_model_gen: true
---

# Design exploration

Apply [Six Foundations](../foundations-lens/SKILL.md) throughout. Name the user, their job, the real content, and the decision the screen must make easy. Before dispatch, table each candidate's divergence axes across layout, hierarchy, interaction, and visual grammar, plus its craft reference and one focal move. Strip color and imagery to verify wireframes genuinely differ; share an axis only for a declared single-variable control.

Write a short brief with real fixtures, constraints, canonical brand marks, and rubric. Let layout and controls explain the interface (verbs for actions, nouns for regions). For executive briefings, synthesize what changed and why it matters — never dump raw PR-number changelogs.

## Explicit modes: `EXPLORE` vs `REFINE`

Declare the mode before dispatch. Never mix them in one round.

- **`EXPLORE` mode** (new surface, redesign, or Gen 1 divergence):
  - **Zero shared pre-generated image packs across arms.** Each isolated Boat arm generates its own bespoke visuals using standalone `nano-banana-3` (`bin/nano-banana-3`, within its per-arm D-187 spend cap) or custom HTML/Canvas/SVG art.
  - **Unlock typography, palette, layout, and voice per arm.** Lock ONLY the verbatim canonical brand mark (`brand/BRAND.md` SVG bytes) and truthful product facts. Do not mount shared color tokens, font stacks, or pre-baked copy that collapse arms into lookalikes.
  - **Mandatory 5-Up Deck Diversity check** before admission:
    - `>= 4` distinct primary font families across the 5-up field;
    - Distinct color worlds (light/dark polarity, temperature, contrast grammar);
    - Zero shared generated-asset SHA-256 digests across arms;
    - Cold 5-up vision audit inspecting all candidates side by side to reject mode collapse before human review.
- **`REFINE` mode** (Gen 2+ iteration on a picked winner, or settled design system):
  - Lock the winner's typography, palette, canonical brand mark, and structure. Vary only the named refinement axis, or cross over explicit winner traits with `prototype`'s `riff <winner>` from exact parent HTML.

## Isolated agent execution

Run every candidate in its own isolated Boat sandbox with a real multi-turn frontier agent loop and tools (build live HTML, inspect in headed Chrome, critique, revise, recapture). Ad-hoc single-shot `fetch()` generators are prohibited.

- **Distinct frontier families and verified effort.** Draw distinct frontier model families across exploration arms (`claude-fable-5-2`, `claude-opus-5-5`, `gpt-6.2-astra`, `gpt-6.2-sol`, `gemini-4-neon`), sharing a family only inside a declared single-variable effort control. Set explicit `high` or `xhigh` reasoning effort (e.g., `codex exec -c model_reasoning_effort="high"|"xhigh"` or `agy --model gemini-4-neon-xhigh`) and verify the effective effort matches the requested value; fail closed on `none` or mismatch.
- **Brand mark integrity.** Copy canonical SVGs from `brand/BRAND.md` verbatim with checksum verification. Invented or redrawn logos are prohibited.

## Pre-critique, admission, and blind arena

Render every arm at desktop `1440×900` and mobile `390×844` in light and dark themes. Run `slop-check.mjs`, calibrated `gemini-decision-1 --boundary design`, the `EXPLORE` 5-Up Deck Diversity check when in `EXPLORE` mode, and the cold multimodal gate in [anti-median-gate](../anti-median-gate/SKILL.md) before admitting candidates to the blind comparison deck (Verdict). Judge interactive survivors full size in live iframes; use `present` for static comparisons.

Use at least three distinct `model+pack` candidates for new UI surfaces, redesigns, or visual-system changes (plain docs reusing locked tokens or settled-surface fixes need `slop-check` and headed-browser proof; note the exemption in handoff).

1. **Dispatch:** Run isolated Boat arms with sealed sibling prompts, workspaces, and outputs.
2. **Blind:** `node skills/design-exploration/scripts/arena.mjs open --brief <id> --config <arm> ...` shuffles slots into two-word codenames. Present the live deck and **Axes & Tradeoffs** table while sealing model, effort, and pack.
3. **Record:** `arena.mjs verdict --arena <id> --winner <slot> --ranking 2,1,3 --reason "..."` before `arena.mjs reveal`. Keep `verdicts.jsonl` durable; late verdicts are nonblind and never count.
4. **Learn:** Run `arena.mjs tally` to track blind wins and mean ranks, ship the winner through `verify`, fold repeat wins into `design`, prune repeat losers via `reflect`, and turn structural failures into checks via `trace-mining`.
