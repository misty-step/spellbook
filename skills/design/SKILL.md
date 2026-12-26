---
name: design
description: "Build or critique an interface. Write AI for UI prompts. Polish mobile typography, spacing, motion, tab order, keyboard navigation and first-load layout. Not for: comparing design concepts, switchable prototypes or extracting references."
metadata:
  category: design
---

# Design

Who’s here, what do they know, and what must they see first? Give each viewport a single dominant focal element so the decisive moment owns the composition (at a dispatch desk, draw the gap between promised arrival and actual truck position). Change the logo: what stays unmistakably theirs?

Drive a browser or a desktop [only on a Boat box made for the job](../verify/SKILL.md#only-on-a-boat-box), never on the owner’s own computer. Anywhere else, stop unless the owner expressly allowed it for this one task.

## Choose a visual family

Open the product and its design sources first. Preserve its identity. Where the look is open, compare Marmalade references by what someone needs to do. Try a fitting family or invent one from the work itself. No family or palette is the default.

| Task | Family | Detail to try |
| --- | --- | --- |
| Triage a queue | Linear Hairline Dark | Separate dense dark rows with hairlines. Keep keyboard focus visible as a row expands. |
| Diagnose a signal | Technical Instrument | Align a high-contrast trace, calibrated scale and tabular reading under one cursor. |
| Explain a tradeoff | Stripe Crisp Precision | On a light field, highlight just the delta as inputs move along a shared scale. |
| Learn by playing | Tactile Arcade | A raised button sinks on contact and launches a piece across a saturated playfield. |

With Manaburn, set a project register or use `instrument` where it fits. Reserve `editorial-ink` for literary work explicitly requesting it. Reject generic broadsheets with mastheads, ruled columns or oversized headlines. Penalize Generic SaaS on originality if a logo swap leaves the screen convincing. Rebuild around a distinctive product interaction before shipping.

## See what good feels like

Study the interaction in a relevant example. Leave its styling behind.

- **Tactile playground:** [slate-prism](https://mb-craft-os-82c076f9.overmind-labs.pages.dev) — each title letter is a touchable world explaining the idea through play.
- **Visual-first brief:** [river-loom](https://report-craft-arena.overmind-labs.pages.dev/c/river-loom/) — one decision, one button, and a drawn agreement map before prose.

[Search the reference library](references/exemplars.md) for a detail worth trying; for UI motion, run `find --motion` with the action and test its timing on the real control. For [exploration](../design-exploration/SKILL.md), present 5–8 distinct directions. Keep house mechanics and System/Light/Dark parity. Use [original art](../nano-banana-3/SKILL.md) within budget and verified photos for real people and places.

## Build in order

1. **Token Lock.** Set type, color and space in product tokens. Default card padding: **16px**.
2. **Native CSS/HTML & Behavioral Audit.** Verify semantic controls by keyboard, tabular numerals, `text-wrap: balance` on headings and [concentric radii](references/polish.md). Sync tabs and filters to the URL, keep **zero font-weight shift** on active or selected states (no horizontal reflow), and give clickable rows a full-row target and hover cue.
3. **Final Cut.** Cut competing elements until one focal point leads; [keep the version](references/anti-slop.md) people recognize and act on faster.
4. **Zero-CLS Check.** On phone and desktop, [loading and final geometry](references/first-load.md) match on cold load and view switches.

## What does the gap mean?

| Ask in order | CSS gap |
| --- | ---: |
| Parts of one fact (number and unit)? | 2px |
| Label and target? | 4px |
| Siblings in a group? | 8px |
| Groups in a section? | 16px |
| Sections in a region? | 24px |
| Separate page regions? | 40px |

## Blind polish pass

After a clean build, give a fresh subagent only the goal and preview. It captures one real task on desktop and mobile in Light and Dark on one sheet and names the top impediment before reading code. Fix that, [recheck behavior](scripts/audit.mjs) and recapture — that script caught 14/24 planted faults (up to 61% miss rate) and misses faint text, overlaps, dead links and empty pages. Keep only visible gains.

[Show the hardest interaction](../verify/SKILL.md) with before/after sheets; record choices in `DESIGN.md`.

[AI for UI](references/ai-for-ui.md) · [Interaction](references/interaction-craft.md) · [Motion](references/motion.md) · [Review](references/motion-audit.md) · [Vocabulary](references/vocabulary.md)
