---
name: design
description: "Design, build or critique a distinctive interface. Use for AI for UI prompts, polish, motion, keyboard access, layout shifts and first-load performance."
metadata:
  category: design
---

# Design

What would make this feel made for the person using it?

Start with the audience, their task and the real material. What do they already know? What should they notice first? Speak their language, not the system’s internals.

Follow the product’s established voice. A studio’s house system belongs only on its own products. For a client or independent venture, invent a bespoke identity rooted in its domain when one is needed: typography, color, composition, imagery and voice.

For greenfield interfaces and full redesigns, [explore divergent directions](../design-exploration/SKILL.md) before converging (default 5–8). Give each a real focal point: bespoke photography, [generated art](../nano-banana-3/SKILL.md), custom vector work or the material itself. A live score can own the screen. No crude placeholders or interchangeable walls of text cards.

**Swap Test:** Would another brand’s name and logo fit just as well? Discard that direction and rebuild around something only this product does.

Try the hardest moment in real conditions, including by keyboard. What draws attention away from the task? Change it and [show the result in use](../verify/SKILL.md). Keep settled choices in `DESIGN.md`.

Consult only what helps with the decision:

[AI for UI originals](references/ai-for-ui.md) · [Critique](references/anti-slop.md) · [Spacing and polish](references/polish.md) · [First load](references/first-load.md)

[Interaction](references/interaction-craft.md) · [Motion](references/motion.md) · [Motion review](references/motion-audit.md) · [References](references/exemplars.md) · [Vocabulary](references/vocabulary.md)

[audit.mjs](scripts/audit.mjs) catches breakage and checks requested interactions, not layout, style or pace. Try `node audit.mjs <url-or-file> --toggle "Open chart" --expect "#chart"`.
