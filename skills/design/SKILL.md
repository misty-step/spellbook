---
name: design
description: "Design, build or critique a distinctive interface. Use for AI for UI prompts, polish, motion, keyboard access, layout shifts and first-load performance."
metadata:
  category: design
---

# Design

Who’s here, what do they know, and what must they see first? Make the decisive moment own the composition. At a dispatch desk, draw the gap between a promised arrival and the truck’s actual position. Change the logo: what still makes this unmistakably theirs?

[Search the owner’s library](references/exemplars.md) for a detail worth trying. For [exploration](../design-exploration/SKILL.md), present 5–8 distinct directions. Keep house mechanics and System/Light/Dark parity; invent the product’s register. Use [original art](../nano-banana-3/SKILL.md) within budget and verified photos for real people and places.

## Build in order

1. **Token Lock.** Set type, color and space in product tokens. Choose gaps by relationship below. Default card padding: **16px**.
2. **Native CSS/HTML Audit.** Try semantic controls by keyboard. Use tabular numerals for comparisons, `text-wrap: balance` for headings and [concentric radii](references/polish.md). Check optical alignment by eye.
3. **Quintessence Cut.** Take away a competing element. Can the operator still recognize the product and act faster? [Keep the stronger version](references/anti-slop.md).
4. **Zero-CLS Skeleton-vs-Loaded Check.** On phone and desktop, compare [loading and final geometry](references/first-load.md). Verify zero layout shift on cold load and view switches.

## What does the gap mean?

| Ask in order | CSS gap |
| --- | ---: |
| Parts of one fact, like number and unit? | 2px |
| Label and target? | 4px |
| Siblings in a group? | 8px |
| Groups in a section? | 16px |
| Sections in a region? | 24px |
| Separate page regions? | 40px |

## Post-build blind visual polish pass

After a clean build, start a fresh subagent with only the user’s goal and running preview. No builder notes.

1. Capture the same real task on desktop and mobile in Light and Dark. Arrange all four screenshots on one contact sheet.
2. Before reading code, identify what most impedes the task: clipped text, weak hierarchy, uneven spacing or misalignment. Fix the biggest obstacle, if any.
3. Rebuild, [recheck behavior](scripts/audit.mjs) and recapture all four views. Keep only visible improvements without regressions. Hand off only a clean build.

[Show the hardest interaction](../verify/SKILL.md) with before/after sheets. Record choices in `DESIGN.md`.

[AI for UI](references/ai-for-ui.md) · [Interaction](references/interaction-craft.md) · [Motion](references/motion.md) · [Review](references/motion-audit.md) · [Vocabulary](references/vocabulary.md)
