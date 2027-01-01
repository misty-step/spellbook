---
name: design
description: "Build or critique an interface. Write AI for UI prompts. Polish mobile layout, typography hierarchy, spacing, tap targets, motion, tab order, keyboard navigation and first-load layout. Not for: comparing navigation concepts, comparing design concepts, switchable prototypes or extracting references."
tier: on-demand-specialist
category: design
metadata:
  bucket: positive-craft
  category: design
  tier: on-demand-specialist
---

# Design

> On-demand specialist pack (`tier: on-demand-specialist`). Load only for interface craft; never load always-on.

Who’s here, what do they know, and what must they see first? Give each viewport one focal point.

Every visualization, from a chart or SVG to a WebGL or Three.js canvas, must reveal something useful about real data or system structure. Never use decorative spinning filler or meaningless abstract blobs.

Drive a browser or a desktop only on a Boat box made for the job, never on the owner’s own computer. Anywhere else, stop unless the owner expressly allowed it for this one task.

## Choose a visual family

Open the product and its design sources. Preserve its identity. Where the look is open, pull **stochastic seeds via Marmalade MCP** ([Manaburn & Marmalade](references/manaburn.md)) rather than spoon-feeding a single static reference plate, and commit to one family that fits the job:

| Job | Family | Detail to try |
| --- | --- | --- |
| Triage a queue | Linear Hairline Dark | Obsidian rows, light sans, visible hairlines, clear focus ring. |
| Tune a signal | Technical Instrument · Teenage Engineering, Anduril | Slate or aluminum, segmented switches, mono readout, signal-orange cursor. |
| Weigh a tradeoff | Stripe Crisp Precision Product · Cloudflare | Cool white, navy comparison, live cobalt delta on input change. |
| Practice a skill | Tactile Product Craft · Slopcannon | Tight sans framing one recall card; Tactile Arcade sinks cleanly on press. |

Import the real [Manaburn foundation](references/manaburn.md) (`instrument` register where it fits; reserve `editorial-ink` for explicitly requested literary work). Reject generic broadsheets with mastheads and ruled columns. If a logo swap works, score Generic SaaS low on originality and rebuild around a distinctive interaction.

## Subtract before adding

- Replace positioning effects and resize listeners with CSS layout or container queries. Use Popover for light dismissal and modal `<dialog>` for blocking decisions: the browser owns the top layer and modal focus, not a second state machine.
- Prefer native View Transitions for discrete scene changes, with an instant fallback. For gestures, use [interruptible motion](references/motion.md): a snapshot cannot follow a finger.
- Run the project’s pinned Oxlint with `--deny-warnings` on changed frontend files where configured. Fix violations at source; no blanket disables, dummy handlers or dead fallback branches. Encode repeated design-system mistakes in rules so the next change gets the same feedback.

## Mechanical enforcement vs. judgment

Do not carry prose checklists in prompts when deterministic tooling enforces the mechanics:

1. **Real Manaburn imports + `manaburn-audit`.** Import Manaburn tokens and primitives directly and run `manaburn-audit` to verify token lock, spacing scale, contrast, concentric corners, and clean surface separation (no colored accent-stripe slop).
2. **Native semantics & Stable layout.** Keep keyboard navigation, URL-synced tabs/filters, and compare [loading and final geometry](references/first-load.md) on desktop and phone for shifts or horizontal overflow.
3. **Final cut.** [Keep the version](references/anti-slop.md) people recognize and act on faster; show particle states through color, shape, and motion rather than static icons.

For [exploration](../design-exploration/SKILL.md), run six independent Boat agents in parallel—one private direction each—and stitch their builds around the same live data with System/Light/Dark parity. Use [original art](../nano-banana-3/SKILL.md) within budget and verified photos for real people and places.

## Blind polish pass

The [vision taste critic](../sci-fi-capabilities/references/api.md) is advisory only. Never let it block a release.

After a clean build and `manaburn-audit`, give a fresh subagent only the goal and preview. It captures one real task on desktop and mobile in Light and Dark on one sheet and names the top impediment before reading code. Fix that, [recheck behavior](scripts/audit.mjs) (it caught 14/24 planted faults—up to 61% miss rate—and misses faint text, overlaps, dead links, and empty pages), and recapture. Keep only visible gains and record choices in `intent/design/`.

[Manaburn & Marmalade](references/manaburn.md) · [Exemplars](references/exemplars.md) · [Polish](references/polish.md) · [AI for UI](references/ai-for-ui.md) · [Interaction](references/interaction-craft.md) · [Motion](references/motion.md) · [Review](references/motion-audit.md) · [Vocabulary](references/vocabulary.md)
