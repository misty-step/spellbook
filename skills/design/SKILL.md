---
name: design
description: "Design, build or critique a distinctive interface. Use for AI for UI prompts, polish, motion, keyboard access, layout shifts and first-load performance."
metadata:
  category: design
---

# Design

Who’s here, what do they know, and what must they see first? Make the decisive moment own the composition. At a dispatch desk, draw the gap between a promised arrival and the truck’s actual position. Change the logo: what still makes this unmistakably theirs?

Drive a browser or a desktop [only on a Boat box made for the job](../verify/SKILL.md#only-on-a-boat-box), never on the owner’s own computer. Anywhere else, stop unless the owner has expressly allowed it for this one task.

## See what good feels like

Open one before you start. Take the quality; leave the look.

- **Tactile and interactive:** [slate-prism](https://mb-craft-os-82c076f9.overmind-labs.pages.dev), a winning studio playground. Every letter of its title is a small world you can touch, so you understand the idea by playing with it.
- **Visual-first reporting:** [river-loom](https://report-craft-arena.overmind-labs.pages.dev/c/river-loom/), a winning strategy brief. One decision fills the headline, one button follows it, and a drawn map shows who agrees before any prose.

[Search the owner’s library](references/exemplars.md) for a detail worth trying. For UI motion, run `find --motion` with the intended action. Play the passage and test its timing on the real control. For [exploration](../design-exploration/SKILL.md), present 5–8 distinct directions. Keep house mechanics and System/Light/Dark parity; invent the product’s register. Use [original art](../nano-banana-3/SKILL.md) within budget and verified photos for real people and places.

## Build in order

1. **Token Lock.** Set type, color and space in product tokens. Default card padding: **16px**.
2. **Native CSS/HTML Audit.** Try semantic controls by keyboard. Use tabular numerals for comparisons, `text-wrap: balance` for headings and [concentric radii](references/polish.md).
3. **Final Cut.** Take away a competing element. [Keep the version](references/anti-slop.md) that people recognize and act on faster.
4. **Zero-CLS Skeleton-vs-Loaded Check.** On phone and desktop, [loading and final geometry](references/first-load.md) match on cold load and view switches.

## What does the gap mean?

| Ask in order | CSS gap |
| --- | ---: |
| Parts of one fact, like number and unit? | 2px |
| Label and target? | 4px |
| Siblings in a group? | 8px |
| Groups in a section? | 16px |
| Sections in a region? | 24px |
| Separate page regions? | 40px |

## Blind polish pass

After a clean build, give a fresh subagent only the user’s goal and the running preview. It captures one real task on desktop and mobile in Light and Dark, puts all four on one sheet and names what most impedes the task before reading code. Fix that, [recheck behavior](scripts/audit.mjs) and recapture. That checker finds broken pages, not ugly ones: it caught 14 of 24 planted faults (it could miss up to 61%) and never saw faint text, overlaps, dead links or an empty page. Keep only visible improvements.

[Show the hardest interaction](../verify/SKILL.md) with before/after sheets. Record choices in `DESIGN.md`.

[AI for UI](references/ai-for-ui.md) · [Interaction](references/interaction-craft.md) · [Motion](references/motion.md) · [Review](references/motion-audit.md) · [Vocabulary](references/vocabulary.md)
