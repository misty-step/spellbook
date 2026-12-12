---
name: design
description: "Use when building, reviewing or polishing any UI, component, page or motion: DESIGN.md parity, one focus per screen, tactile interaction craft, animation build and audit, anti-slop gates, and instant rejects (eyebrow kickers, <select> or glyph theme pickers, left-stripe cards, SaaS bento boards, generic 404s, small tap targets, horizontal overflow) enforced by slop-check.mjs and audit.mjs."
category: design
expires: 2027-03-11
---

# Design

Apply the [Foundations lens](../misty/references/foundations-lens.md) to every surface. `DESIGN.md` is the visual half of the Active Folio: present-tense hierarchy, typography, spacing, motion and tokens kept in exact parity with shipped stylesheets. Record only product-specific identity and opt-outs. **Copy in `DESIGN.md` is exact or absent:** state the string, placement and length budget, or mark the region copy-free; screenshot embedded third-party widgets so surrounding copy never repeats them.

## Direct the surface

State the user, their one job, the real content and assets, and what success looks like before writing markup. Give each screen one primary decision and collapse prior context as the user advances. Strip redundant cards, pills, borders and filler until every element earns its place (Signal vs. Noise), then give what remains crisp alignment, unmistakable hierarchy, icons from one drawn set, earned bespoke visuals (`nano-banana-3` or live Canvas/SVG) and tactile feedback. New surfaces and redesigns go through [design-exploration](../design-exploration/SKILL.md); fixes on settled surfaces need only the gate below.

## Universal craft

- **Skip to the punch.** Lead with the content. No eyebrow kickers over headings, no page heading that repeats the nav item, no meta-explanatory subline ("This page shows…"). One sharp promise, one supporting line, one 2–3 word action.
- **Theme control.** One icon-only button that cycles **System → Light → Dark**, drawn as inline SVG (half-disc, sun, moon) with an `aria-label` naming the current state and the next. Never a `<select>`, a bulky switch, or raw Unicode glyphs such as `☾`, `☀` or `◐`.
- **Workspaces** get a quiet side rail, not a top bar crowded with tabs; each product gets its own distinct mark.
- **No accent stripes.** Never a coloured left border or `box-shadow: inset 3px 0` stripe on a rounded card or callout. Use a full hairline, a tint, or a leading icon.
- **No SaaS bento.** Never a grid of same-sized rounded tiles standing in for a project board or feature list. Use rows, a table, or one focal composition.
- **Bespoke 404.** Every product ships its own 404 in its own voice and mark, with a route back, never a framework default.
- **Touch and fit.** Interactive targets are `>= 44×44px` at `390px` wide. Horizontal overflow is `0px` at every width.
- **Complete states.** Default, hover, active, `:focus-visible`, disabled, pending, error and empty, tested with short, typical and very long content; full keyboard reach, labelled icon buttons, `aria-live` for async results, explicit media dimensions, WCAG contrast (`4.5:1` body, `3:1` large).
- **Motion.** `120–280ms` strong ease-out on `transform` and `opacity` only, never `ease-in` or `transition: all`, interruptible, with a `prefers-reduced-motion` equivalent. Animate only what explains a state change.

## Gate and proof

```sh
node skills/design/scripts/slop-check.mjs <source-or-built-paths> [--json]   # static: CSS and markup
node skills/design/scripts/audit.mjs <url-or-file> [--json] [--screenshot-dir dir]   # rendered: Chrome at 1440 and 390
```

Both exit `1` on any finding. `slop-check.mjs` rejects theme `<select>`s, glyph icons, left-stripe cards, eyebrow kickers, nested cards, violet gradients, glows, `transition: all`, `ease-in`, slow motion, missing reduced-motion, missing focus or button states, raw JSON dumps, unsized images and spacing sprawl. Justify a single exception in the file with `slop-check-allow: <rule> -- <reason>`. `audit.mjs` measures eyebrows, word budgets, primary-task position, tabular figures, nested cards, rounded-card stripes, theme `<select>`s, glyph icons, tap targets under 44px, CLS, overflow, external fonts and runtime errors. Tests: `node --test skills/design/scripts/*.test.mjs`. Then walk the live artifact in a headed browser at `1440×900` and `390×844`, light and dark, and prove the change per [verify](../verify/SKILL.md).

## References (load on demand)

- [`references/interaction-craft.md`](references/interaction-craft.md) — component polish: press and hover states, popover origin, tooltip timing, gestures, layout and typography for tailored pages.
- [`references/motion.md`](references/motion.md) — building an animation: whether to animate, curve and duration, recipes, interruptibility, frame budget.
- [`references/motion-audit.md`](references/motion-audit.md) — reviewing motion: the standards catalogue, finding missing motion, removing excess motion, codebase audits and implementation plans.
- [`references/anti-slop.md`](references/anti-slop.md) — the rendered anti-slop gate, the cold Sculptor subtraction pass, the screenshot critic with veto, and anti-median review admission.
- [`references/vocabulary.md`](references/vocabulary.md) — shared UI design vocabulary for briefs and critiques.
- [`references/exemplars.md`](references/exemplars.md) — measured before/after subtraction pairs.
