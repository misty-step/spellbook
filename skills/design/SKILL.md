---
name: design
description: "Visual and interaction craft grounded in the Six Foundations: DESIGN.md Active Folio parity, One Thing at a Time, Simple != Plain tactile craft, Signal vs. Noise, accessible states, and deterministic slop checks."
expires: 2027-01-20
---

# Design

Apply the [Foundations lens](../foundations-lens/SKILL.md) to every surface. Pair `DESIGN.md` with `PRODUCT.md` as the visual half of the Active Folio — present-tense visual hierarchy, typography, spacing, motion, and tokens kept in exact parity with shipped stylesheets and assets. Record only product-specific identity, tokens, and explicit opt-outs rather than restating universal or surface-class baselines.

**Copy in `DESIGN.md` is exact or absent.** Open directives ("a subtitle clarifies the trial") invite invented narrator copy. State the exact string, placement, and length budget, or mark the region copy-free. Screenshot every embedded third-party widget (Clerk, Stripe, etc.) to record what it already renders so surrounding copy never duplicates or contradicts it, and theme via vendor options rather than rewriting localization strings.

## Direct the surface

Before writing markup, state the user, their one job, the real content and assets, and what success looks like. **One Thing at a Time:** keep each screen focused on one primary decision, collapsing or hiding prior context as the user advances; use multi-pane layouts only when side-by-side comparison is genuinely required.

**Simple ≠ Plain + Tactile Craft:** strip redundant cards, pill badges, decorative borders, and filler copy until every element earns its place through the Signal vs. Noise four-question law, then give what remains crisp alignment, unmistakable hierarchy, purposeful icons from one consistent drawn set (never emoji or lookalike logos), earned bespoke visuals (via standalone `nano-banana-3` or live Canvas/Three.js), and tactile feedback.

- **New visual surfaces, redesigns, or visual-system changes** run through explicit `EXPLORE` or `REFINE` passes and a blind three-arm Design Arena per [design-exploration](../design-exploration/SKILL.md). Plain docs reusing locked tokens or fixes on settled surfaces need no arena, only the gate below.
- **Heroes and chrome:** give opening heroes `min-height: 100svh` with bespoke imagery or interactive visuals rather than flat screenshots or code boxes. Keep the masthead quiet over full-bleed heroes, transitioning to a hairline bar on scroll. Offer a single `36×36px` Auto/Light/Dark theme toggle with an updated accessible label.
- **Copy economy:** cap CTA labels at 2–3 words, skip uppercase eyebrow kickers above H1s, make one sharp promise with one supporting line and one clear action, and keep ambient hero motion slow, silent, and static under `prefers-reduced-motion`.

## Motion and interaction

Give frequent interactions immediate feedback and use movement to explain state changes: `120–280ms` ease-out transitions on explicit `transform` and `opacity` properties, anchored popovers, mid-flight retargeting, in-place busy states with duplicate-submit protection, and reduced-motion equivalents. Consult the vendored `emil-design-eng`, `animate`, `review-animations`, and `prototype` skills for component polish, motion builds, motion reviews, and live variants, and `interrupt-ui`, `animation-performance`, `remove-animations`, `find-animation-opportunities`, and `improve-animations` for interruptibility, frame budget, motion subtraction, missing motion, and codebase-wide motion audits.

## Complete, accessible states

Ship every interactive state — default, hover, active, `:focus-visible`, disabled, pending, error, and empty — tested with short, typical, and very long real content. Ensure full keyboard reach, visible focus rings, labeled icon buttons and inputs, inline recovery errors, `aria-live` async announcements, explicit media dimensions (zero layout shift), and WCAG contrast (`4.5:1` body, `3:1` large text).

## Surface-class craft

Apply universal craft everywhere plus conditional baselines unless opted out in `PRODUCT.md`: **Web Apps** ship canonical marks, multi-size favicons, `390×844` and `1440×900` responsive layouts with `0px` horizontal overflow, light/dark parity, PWA manifest, and clean meta tags; **Native/Desktop Apps** follow OS conventions, system theme parity, and clean permissions; **Evidence / Artifact** views keep one focal idea per screen, scannable tables (`<= 4` columns), and supporting receipts on demand.

## Gate and proof

Run `node skills/design/scripts/slop-check.mjs <paths> [--json]` on built CSS/HTML (document justified exceptions with `slop-check-allow: <rule> -- <reason>`). Verify the live artifact in a headed browser at `1440×900` and `390×844` in both themes per [verify](../verify/SKILL.md).
