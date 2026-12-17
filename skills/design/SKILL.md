---
name: design
description: "Design, build or critique a distinctive interface. Use for AI for UI prompts, polish, motion, keyboard access, layout shifts and first-load performance."
metadata:
  category: design
---

# Design

What would make this feel made for the person using it?

Work with the real material. Find the idea that could only belong here. Carry it through the entire experience. If polish can’t save it, change the idea.

Speak in the user’s mental model, not the machine’s internals: name things for what people are trying to do, not for the tables, IDs or pipeline stages behind them. Show only what each moment needs and keep citations, controls and secondary detail behind progressive disclosure.

Consume latest Manaburn `master` and favor clear visual hierarchy, icons, diagrams, and motion over walls of text.

Try the result in the conditions people use it. Make the hard parts effortless and keep what gives it character. [Prove it](../verify/SKILL.md). Keep settled decisions in `DESIGN.md`.

[AI for UI originals](references/ai-for-ui.md) · [Explore directions](../design-exploration/SKILL.md) · [Critique](references/anti-slop.md) · [Spacing and polish](references/polish.md) · [First load](references/first-load.md)

[Interaction](references/interaction-craft.md) · [Motion](references/motion.md) · [Motion review](references/motion-audit.md) · [References](references/exemplars.md) · [Vocabulary](references/vocabulary.md)

[audit.mjs](scripts/audit.mjs) checks a running page with Playwright. Run `node audit.mjs <url-or-file> --screenshot-dir <dir>`.
