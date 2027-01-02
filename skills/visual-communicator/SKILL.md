---
name: visual-communicator
description: "Build or critique a visual executive brief. Turn dense findings into a recommendation with an interactive diagram, comparison chart or screenshot comparator. Not for: product UI polish, visual exploration or prose-only reports."
tier: on-demand-specialist
category: communication
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Visual Communicator · Executive briefs

What must this reader decide? Write the verdict and sketch the evidence before building the page.

## The 10-second above-the-fold rule

At **1440×900 and 390×844**, the untouched first viewport must show the headline verdict and **one legible visual model** that explains it. No scrolling, playing, hovering or opening anything. Give a cold reader ten seconds, hide the screen and ask: “What should we do? What in the picture told you why?” Both answers must be right.

- **Lead with the user outcome in plain English.** One headline, then at most two short sentences naming the tradeoff and next decision. “Keep instant previews. Writers catch errors before publishing, but exports take longer. Accept the wait?” Zero dense nested bullet walls, commit SHAs, file:line dumps, or internal ticket names above the fold.
- **Draw the reason.** Show where work waits with an interactive SVG path or architecture map; show how much with proportional bars on a common zero baseline; show what changed with matched side-by-side screenshots. Label the decisive difference on the marks. Icons, stat cards, decorative SVG/Canvas and paragraphs in boxes count as zero models.
- **Recompose for `390×844` legibility.** Turn a wide path downward or stack matched crops so the verdict and visual model stay legible above the fold on mobile without horizontal scroll or shrunk type. Keep the comparison, units and labels visible together; cut branches before shrinking type. Use the full [design foundation](../design/SKILL.md) and give the model a concise text equivalent.

## Progressive disclosure

Keep the default view airy: decision, main risk, picture. In chat or brief summaries, lead with inline Manaburn `viz` cards and compact KPI strips instead of nested bullet walls or raw SHA soup. Put **every** technical drill-down, commit SHA, file citation, raw number table and secondary branch behind an inactive tab, closed drawer or collapsed `<details>`. “How we measured the wait” beats “More”. Never hide a risk that would reverse the verdict. Opening evidence must not lose the comparison or the reader’s place.

## Before publishing

On a dedicated Boat box, inspect the served preview (for Stage, the actual `/things/{id}` route, not a local file). Capture **1440×900 dark, 1440×900 light and 390×844 mobile light**. Run the [rubric and Gemini Decision 2 visual taste self-check](references/rubric.md) on **each** screenshot. Missing evidence means not ready; the model advises, never decides.
