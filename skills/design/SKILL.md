---
name: design
description: "Design, build or critique a distinctive interface. Use for AI for UI prompts, polish, motion, keyboard access, layout shifts and first-load performance."
metadata:
  category: design
---

# Design

What would make this feel made for the person using it?

Start with the audience, their task and the real material. What do they already know? What should they notice first? Speak their language, not the system’s internals.

Before choosing or critiquing a visual direction, [search the configured reference library](references/exemplars.md). Open relevant work and name the particular detail worth trying. Save new inspiration under the owner's capture policy.

Follow the product’s established voice. A studio’s house system belongs only on its own products. For a client or independent venture, invent a bespoke identity rooted in its domain when one is needed: typography, color, composition, imagery and voice.

Field observation: all frontier models can excel at visual craft when freed from templates, given [3–8 divergent directions](../design-exploration/SKILL.md) and a nonzero creative budget for [nano-banana-3](../nano-banana-3/SKILL.md) and other multimedia tools. Respect the brief and authorized spend.

Never design by prohibition alone. It breeds defensive mediocrity. Name the effect you want and give it a focal point. A live score can own the screen; a dispatch desk can put the next late shipment first. Skip crude placeholders and interchangeable walls of text cards.

- Design for the operator. Never dress a B2B tool like its customer’s consumer product. No childish or goofy styling for professional services or B2B.
- No fake newspaper layouts or kitschy skeuomorphism. Let real material carry the identity, not parchment, banknotes or station boards.
- Lead with the heading. No eyebrows or kickers above it, especially rounded pills.
- Keep primary browsing, catalog exploration and workflow steps out of modals. Reveal details inline or use dedicated views.
- **Never** pass AI-generated photorealistic portraits off as real living people or synthetic street photos as a business’s actual address. Use authentic photography, atmospheric landscapes or illustration.

## Permanent craft

- **Inherit structure, invent the register.** On a house system such as Manaburn, keep its interaction mechanics, accessibility, System-first Light/Dark parity and layout shells. Give each product its own unmistakable aesthetic. Never clone Overmind or repeat one default skin across distinct products.
- **Showcase assets are specimens.** Never copy a design system's showcase images into an app. Make new brand-specific visuals or lead with typography and clean interface craft.
- **The footer stays below the fold.** On desktop and phone, a full-viewport shell keeps it there: `min-height: 100dvh` (`min-h-dvh`) with flex or grid, never JavaScript.

**Swap Test:** Would another brand’s name and logo fit just as well? Discard that direction and rebuild around something only this product does.

Try the hardest moment in real conditions, including by keyboard. What draws attention away from the task? Change it and [show the result in use](../verify/SKILL.md). Keep settled choices in `DESIGN.md`.

Consult only what helps with the decision:

[AI for UI originals](references/ai-for-ui.md) · [Critique](references/anti-slop.md) · [Spacing and polish](references/polish.md) · [First load](references/first-load.md)

[Interaction](references/interaction-craft.md) · [Motion](references/motion.md) · [Motion review](references/motion-audit.md) · [References](references/exemplars.md) · [Vocabulary](references/vocabulary.md)

[audit.mjs](scripts/audit.mjs) catches breakage and checks requested interactions, not layout, style or pace. Try `node audit.mjs <url-or-file> --toggle "Open chart" --expect "#chart"`.
