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

## Hold the craft floor

- **One Frame Rule.** One border or fill per region. Never put a card in a card or a border in a border. Separate sections with whitespace, type and `1px` hairlines or one drawn grid (Chanh Dai, Linear, Teenage Engineering).
- **Sharp concentric radii.** Use `0–6px`; `r_inner = max(0, r_outer - padding)`. No `14–24px` bubble cards on operational tools.
- **Four OKLCH surfaces.** `--mb-inset` for wells, `--mb-canvas` for the page, `--mb-surface` for cards, `--mb-float` for popovers and menus. Cards stay flat (`--mb-shadow: none`); only floats take `--mb-shadow-float`. Dark canvases are never `#000`. Text holds WCAG AA (`4.5:1`) on all four, including under the `8%` hover and `14%` press washes.
- **Plain icons.** One `16×16` set with `1.5px` geometric strokes (Manaburn, Heroicons or Radix). Ban `Hammer`, `Rocket`, `4-Point Sparkles`, `EKG Heart`, `Smokestack` and `Lotus`.
- **Measured telemetry.** Show progress and phase as segmented geometric blocks; set metrics and timers in monospaced `tabular-nums`. Ban decorative pulsing dots, pastel status pills and colored left or top stripes.
- **Direct microcopy.** Name the object, the consequence and the next step.
  - CTAs are verb + object in 2–3 words: “Confirm” → “Send invoice”.
  - Errors give the fix: “Validation error: end_at” → “Choose an end date after May 6.”
  - Loading names the step: “Working our magic ✨” → “Uploading 4 of 12 photos”.
  - Ban folksy or poetic copy, `a · b · c` or piped metadata, raw `snake_case`, eyebrow pills and “X, not Y” filler. Never promise an undo or retry the product lacks.

## Make the interaction smaller

- **Use the browser inside the kit.** Use CSS for layout and focus styles, Popover for non-modal help and `showModal()` on a `<dialog>` to make the background inert. Delete mirrored state, effects and document listeners when the platform already owns dismissal. Two owners drift on Escape.
- **[Move only what changed](references/motion.md).** Keep the hit area still. Use interruptible transitions or damped springs for touch, View Transitions between screens and 2D FLIP for live reordering. The eye should follow the same object, not hunt for its replacement.
- **Teach the reason.** Record a non-obvious choice in `intent/design/` as constraint, user consequence and exception. “Keep Save anchored so a retry lands on Save; stack actions if translated labels collide.” The next screen needs the reason, not a copy of this layout.

## Mechanical enforcement vs. judgment

Do not carry prose checklists in prompts when deterministic tooling enforces the mechanics:

1. **Real Manaburn imports + `manaburn-audit`.** Import Manaburn tokens and primitives directly and run `manaburn-audit` to verify token lock, spacing scale, contrast, corners and surface separation.
2. **Strict Oxlint.** Run the project’s pinned lint command. Require zero warnings and zero errors. Enforce token use, visible focus and reduced motion at source; fix the primitive or call site, never suppress, exclude or weaken a rule. Agents repeat whatever passes.
3. **Native semantics & stable layout.** Keep keyboard navigation, URL-synced tabs/filters, and compare [loading and final geometry](references/first-load.md) on desktop and phone for shifts or horizontal overflow.
4. **Final cut.** [Keep the version](references/anti-slop.md) people recognize and act on faster; show particle states through color, shape, and motion rather than static icons.

For [exploration](../design-exploration/SKILL.md), run six independent Boat agents in parallel—one private direction each—and stitch their builds around the same live data with System/Light/Dark parity. Use [original art](../nano-banana-3/SKILL.md) within budget and verified photos for real people and places.

## Blind polish pass

The [vision taste critic](../sci-fi-capabilities/references/api.md) is advisory only. Never let it block a release.

After a clean build and `manaburn-audit`, give a fresh subagent only the goal and preview. It captures one real task on desktop and mobile in Light and Dark on one sheet and names the top impediment before reading code. Fix that, [recheck behavior](scripts/audit.mjs) (it caught 14/24 planted faults—up to 61% miss rate—and misses faint text, overlaps, dead links, and empty pages), and recapture. Keep only visible gains and record choices in `intent/design/`.

[Manaburn & Marmalade](references/manaburn.md) · [Exemplars](references/exemplars.md) · [Polish](references/polish.md) · [AI for UI](references/ai-for-ui.md) · [Interaction](references/interaction-craft.md) · [Motion](references/motion.md) · [Review](references/motion-audit.md) · [Vocabulary](references/vocabulary.md)
