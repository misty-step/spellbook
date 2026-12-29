---
name: design
description: "Build or critique an interface. Write AI for UI prompts. Polish mobile layout, typography hierarchy, spacing, tap targets, motion, tab order, keyboard navigation and first-load layout. Not for: comparing navigation concepts, comparing design concepts, switchable prototypes or extracting references."
metadata:
  bucket: positive-craft
  category: design
---

# Design

Who’s here, what do they know, and what must they see first? Give each viewport one focal point.

Every visualization, from a chart or SVG to a WebGL or Three.js canvas, must reveal something useful about real data or system structure. Show dispatchers which trucks will miss their slots and by how much. Never use decorative spinning filler or meaningless abstract blobs.

Drive a browser or a desktop only on a Boat box made for the job, never on the owner’s own computer. Anywhere else, stop unless the owner expressly allowed it for this one task.

## Choose a visual family

Open the product and its design sources. Preserve its identity. Where the look is open, compare Marmalade anchors and commit to one family that fits the job, or invent one from the material. Borrow a detail you can explain. No palette is the default.

| Job | Family | Detail to try |
| --- | --- | --- |
| Triage a queue | Linear Hairline Dark | Obsidian rows, light sans, visible hairlines. Keep the indigo focus ring visible as rows expand. |
| Tune a signal | Technical Instrument · Teenage Engineering, Anduril | On slate or aluminum, pair segmented switches with a mono readout. A signal-orange cursor joins trace and scale. |
| Weigh a tradeoff | Stripe Crisp Precision Product · Cloudflare | On cool white, draw the comparison in navy. Move an input and watch the delta change in cobalt. |
| Practice a skill | Tactile Product Craft · Slopcannon | Tight sans type frames a single recall card. Reveal the answer in place. For play, try Tactile Arcade with a button that sinks on contact. |

Set a Manaburn project register or use `instrument` where it fits. Reserve `editorial-ink` for explicitly requested literary work. Reject generic broadsheets with mastheads and ruled columns. If a logo swap works, score Generic SaaS low on originality and rebuild around a distinctive interaction.

## See what good feels like

Study the interaction in a relevant example. Leave its styling behind.

- **Tactile playground:** [slate-prism](https://mb-craft-os-82c076f9.overmind-labs.pages.dev) — each title letter is a touchable world explaining the idea through play.
- **Visual-first brief:** [river-loom](https://report-craft-arena.overmind-labs.pages.dev/c/river-loom/) — one decision, one button, and a drawn agreement map before prose.

[Search the reference library](references/exemplars.md) for a detail worth trying. For UI motion, run `find --motion` with the action and test its timing on the real control. For [exploration](../design-exploration/SKILL.md), run six independent Boat agents in parallel, one private direction each. Stitch their builds around the same live data. Keep house mechanics and System/Light/Dark parity. Use [original art](../nano-banana-3/SKILL.md) within budget and verified photos for real people and places.

## Build in order

1. **Token lock.** Set type, color and space in product tokens. Start with **16px** card padding.
2. **Native CSS/HTML.** Test semantic controls by keyboard. Balance headings with `text-wrap: balance`, use tabular numerals and sync tabs and filters to the URL.
3. **Final cut.** [Keep the version](references/anti-slop.md) people recognize and act on faster.
4. **Stable layout.** Compare [loading and final geometry](references/first-load.md) on phone and desktop. Check cold loads and view switches for shifts and horizontal overflow.

## UI Unslop

1. **Line up navigation.** Give sidebar icons, labels and counts shared grid columns.
2. **Plot the data faithfully.** Use straight segments or monotone curves so charts never overshoot measured values.
3. **Nest corners.** For [concentric radii](references/polish.md), subtract the inset from the outer radius, stopping at zero.
4. **Compare across cards.** Share grid rows for prices, metrics and actions so a wrapping title leaves their baselines aligned.
5. **Leave space.** Shorten each ring segment by a stroke width for round caps. Give QR codes a four-module quiet zone on all sides.
6. **Keep interaction steady.** Give clickable rows a full-row target and hover cue. Keep font weight, border width and padding stable on hover, press and selection. Open details inline instead of stacking modals. Reserve badges for exceptions.
7. **Separate surfaces.** Choose a border or a shadow. Colored top-border or left-border accent stripes on rounded cards and containers are AI slop. Never use them. Check that dividers stay visible and labels meet WCAG AA contrast in each theme.
8. **Name the action.** Use sentence case and exact verbs like “Save draft”. Cut filler and hype. Show particle states through color, shape and motion, never static icons.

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

The [vision taste critic](../sci-fi-capabilities/references/api.md) is advisory only. Never let it block a release.

After a clean build, give a fresh subagent only the goal and preview. It captures one real task on desktop and mobile in Light and Dark on one sheet and names the top impediment before reading code. Fix that, [recheck behavior](scripts/audit.mjs) and recapture — that script caught 14/24 planted faults (up to 61% miss rate) and misses faint text, overlaps, dead links and empty pages. Keep only visible gains.

Show the hardest interaction with before/after sheets and record choices in `intent/design/`.

[AI for UI](references/ai-for-ui.md) · [Interaction](references/interaction-craft.md) · [Motion](references/motion.md) · [Review](references/motion-audit.md) · [Vocabulary](references/vocabulary.md)
