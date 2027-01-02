---
name: design-exploration
description: "Compare six independent interactive themes, navigation concepts or visual directions with switchable prototypes in a navigable browser playground. Not for: polishing a chosen UI, PR verification, or extracting references."
tier: on-demand-specialist
category: design
metadata:
  bucket: positive-craft
  category: design
  tier: on-demand-specialist
---

# Design exploration

> On-demand specialist pack (`tier: on-demand-specialist`). Load only when diverging across visual or navigation concepts; never load always-on.

## Fan out

The coordinator draws **stochastic seeds from Marmalade MCP** ([Manaburn & Marmalade](../design/references/manaburn.md)) to pick six radically different aesthetic worlds—never spoon-feeding one single reference plate—and weaves in any owner seeds.

Six independent Boat agents work in parallel. One fresh sandbox, one private brief, one build each. Each agent sees only its own brief and work. A single session never designs multiple directions.

Give each direction a distinct [Marmalade anchor](../design/references/exemplars.md), surface material, typography pairing, and layout grammar built on real [Manaburn imports](../design/references/manaburn.md) and gated with `manaburn-audit`. Change the first decision while preserving product identity, actions, and saved state.

[Mix families](../design/SKILL.md#choose-a-visual-family) where identity is open: Linear Hairline Dark for triage, Technical Instrument for inspection, Stripe Crisp Precision for comparison, and Tactile Arcade for play. Reject generic broadsheets and interchangeable Generic SaaS.

Enforce the [Zero-AI-Slop craft bar](../design/SKILL.md#zero-ai-slop-craft) in every direction: One Frame Rule (no nested cards or borders; `1px` hairlines or drawn grids), sharp concentric radii (`0–6px`, `r_inner = max(0, r_outer - padding)`, no `14–24px` bubble cards), 4-role OKLCH surfaces (`--mb-inset`/`--mb-canvas`/`--mb-surface`/`--mb-float`, flat `--mb-shadow: none` cards, `--mb-shadow-float` popovers, non-pure-black dark mode, `8%`/`14%` wash-aware WCAG AA), uniform `16×16` `1.5px` stroke icons (no cartoon clichés, pulsing dots, candy pills, or colored border stripes; segmented phase blocks + `tabular-nums` mono telemetry), and direct 2–3 word verb+object microcopy (no folksy copy, `a · b · c` soup, `snake_case` leaks, eyebrow pills, or `"X, not Y"` filler).

Attach a brief `@trq212`-style decision log to each direction (3–5 terse bullets: aesthetic bet, key tradeoff, what was cut, and why it fits the task) so the owner compares rationale alongside the live build.

Every visualization reveals real data or system structure. [Motion](../design/references/motion-audit.md) shows where trains bunch up. No decorative WebGL blobs.

## Stitch

[Run the studio](scripts/studio.mjs) with `node scripts/studio.mjs < studio.json` from this skill. Share only the goal and live data contract. The lightweight assembler joins all six finished builds in one [navigable gallery](references/prototype.md) with a switcher outside the work.

Publish the generated gallery at a durable HTTPS URL that allows frames so people can try the same task at equal finish and return to a favorite. The owner chooses what carries forward.

**On Overmind, do not stage the generated `index.html`.** The CSP on `/things/{id}` sets `frame-src 'none'`. Staged galleries MUST NOT nest directions in `<iframe src="./...">`.

- Inline all six views and switch between them in one self-contained DOM.
- Or stage each independent direction as its own `/things/thing-...` and use normal links such as `<a href="/things/thing-...">Open direction</a>` for top-level navigation.

Browser and desktop work runs only on a Boat box made for the job.
