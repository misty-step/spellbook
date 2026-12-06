---
name: design
description: "Visual and interaction craft: DESIGN.md Active Folio parity with exact-or-absent copy and screenshot-recorded third-party widgets, brief inference and craft exemplars, tactile feedback, purposeful motion, accessible interaction states, Calm Editorial Evidence, and deterministic checks."
expires: 2027-01-20
---

# Design

Pair `DESIGN.md` with `PRODUCT.md` as the visual half of the **Active Folio** — living present-tense visual craft, hierarchy, typography, spacing, motion and design tokens kept in exact parity with shipped stylesheets and assets so a clean-room rebuild preserves visual trust without drift. Following the **3-Layer Intent Stack**, keep `DESIGN.md` to product-specific identity, tokens and explicit opt-outs rather than restating universal or surface-class baselines; let its headings fit the project.

**Copy in `DESIGN.md` is exact or absent.** An open directive ("a subtitle clarifies the trial", "a line explains why") is an instruction to invent narrator copy, and every builder obeys it differently. When words are required, give the exact string, where it sits, and its budget in words or characters; otherwise write that the region carries no copy. For each embedded third-party widget (Clerk, Stripe and the like), take a real screenshot and record what it already renders — title, subtitle, legal footer, branding — so the page around it neither duplicates nor contradicts it, and theme it through the vendor's appearance options rather than rewriting its localization strings to carry page copy.

## Infer the brief, then direct

Before any markup, write down in a few lines who uses this surface, the one job they came for, the real content and assets it must carry, and what success looks like — persuading, operating a tool, reading, or experiencing the work itself. That mode sets the ambition: a landing page earns one committed visual idea; an app screen spends its craft on precision, density and restraint. Choose a direction on purpose (type system, color discipline, density, one reference it borrows from) instead of accepting a component library's defaults. Ship the real thing: the product's actual screens, photographs, marks and data, approved assets by path, icons from one drawn set in one stroke weight — never emoji, Unicode glyphs or lookalike logos standing in. Work that introduces new visual design — a new product UI surface, a redesign or a visual-system change (tokens, type, color, layout grid, shared component styling, motion language) — ships through a three-arm blind Design Arena as the `design-exploration` skill describes; a plain documentation or reference page that reuses the locked site layout and tokens (even when refactored into a page-local Astro component), or a fix on a settled surface, needs no arena but still passes the gate below.

## Craft exemplars

**Quintessence** is the purest, most concentrated essence of something. Strip redundant cards, pill badges, decorative borders, and filler copy until every element helps someone read, decide, or act. Simple ≠ plain. Give what remains precise alignment, unmistakable hierarchy, and tactile feedback.

Choose a reference for the job and name what the surface borrows from it.

- **Tactile command surface.** Put the primary action and current state in the first scan. Keep the keyboard path short and give pointer and key presses immediate, visible feedback. A command palette opens instantly, moves selection crisply, and keeps checking or pending feedback in place.
- **Restrained instrument panel.** Use honest geometry, hairline dividers, and purposeful density. Align labels and values for quick comparison. Reserve one focal accent for the action or state that deserves attention.
- **Purposeful whitespace.** Group related details tightly and leave breathing room around each decision. Align headings, text, and media to give the reader a clear path. Borrow an editorial grid when it gives real content a comfortable measure.
- **Legible evidence.** Lead with the human verdict and real proof. Format the few fields that matter and place supporting logs and identifiers in progressive disclosure.

### Product heroes and site chrome

- **Blind evocations before shipping.** Run at least two genuinely distinct blind evocations (Tweaked Twins) for new or redesigned visuals, including heroes. Include a `juice-1` arm in visual Twincasts and brief it with a high-bitrate brain dump rich in voice, tension, taste, and concrete scenes. In the 2026-12-04 persuasion Twincast, blind human judges decisively preferred that brief's result over the same engine's result from a structured checklist spec. Follow the three-arm Design Arena where required, and record the owner's blind pick with `arena.mjs verdict` before promoting the winner to production.
- **One family, distinct apps.** Share house typography, color logic, and interaction patterns across the suite. Give each app its own companion logo and visual character.
- **Art-directed heroes.** Give the opening hero `min-height: 100svh` and lead with bespoke art, generated imagery, an immersive scene built with Three.js, WebGL, or Canvas, or a kinetic visual metaphor. Use a taste model for art direction when helpful. Keep plain screenshots and flat code boxes out of the lead. When a live demo earns the focal point, use real inputs and outputs, press feedback, and visible success confirmation.
- **Scroll-revealing masthead.** Keep the masthead quiet over the full-bleed hero so the visual can run edge to edge. Transition to a crisp bar with a hairline border as the reader scrolls past the hero.
- **Theme at a glance.** Use one `36×36px` icon button that cycles Auto, Light, and Dark. Show the current choice with a half-circle, sun, or moon, update the accessible label, and respect reduced motion when swapping icons.
- **Brand restraint.** Carry identity through the same color, type, and interaction choices across the surface. Keep public copy to the words readers need to understand or act. Leave internal prompt terminology in the working materials.

### Copywriting 101 and anti-slop laws

- **Cap CTA labels at three words.** Keep them to two or three words, such as “Book a call,” “Start studying,” or “Try it.”
- **Skip the hero eyebrow.** Drop tracked-out uppercase labels and category pills above the H1.
- **Make one sharp promise.** Use one vivid headline, one tight supporting line, and one unmistakable CTA. Cut the third tier of body copy, engineering jargon, and internal labels.
- **Keep ambient hero motion slow and silent.** Loop it continuously and show a static view for `prefers-reduced-motion`. Leave out reset and replay buttons for hero art.

## Motion and interaction

Give frequent interactions immediate feedback and use movement to explain changes in state. Aim for `120–280ms` ease-out transitions, with a shorter press response when it helps. Use `transform` and `opacity` for movement and name the properties explicitly. Anchor popovers to their triggers and let transitions retarget mid-flight. Show loading or checking immediately in the space the result will occupy, with a clear busy state and protection against duplicate submission. Honor `prefers-reduced-motion` with an equivalent state change that minimizes movement.

Use the vendored `emil-design-eng` skill for component polish, `animate` to build a motion, `review-animations` to assess its quality, and `prototype` for live variants. For work in progress, consult their `SKILL.md` files directly when a skill is user-invoked by default.

## Complete, accessible states

Every interactive element ships all of its states: default, hover, active, `:focus-visible`, disabled, pending, error and empty — with real content at short, typical and very long lengths. Keyboard reaches everything; focus rings are visible and never removed without a replacement; icon-only buttons carry a label; inputs have labels, correct types and inline errors that say what to do next; async updates announce through `aria-live`. Prevent layout shift: give images and media explicit dimensions, reserve space for late content, keep skeletons in the shape of what loads. Body text meets `4.5:1` contrast and large text `3:1`.

## Surface-class craft

Apply universal craft everywhere (calm hierarchy, accessible contrast, graceful empty and error states, keyboard control, zero console or CSP errors) plus conditional surface-class craft unless opted out in Folio Non-Goals: **Web Apps** ship a brand mark, multi-size favicon and Apple touch icon, responsive ergonomics at `390px` and `1440px` without horizontal overflow, light/dark parity, installable PWA basics (`manifest.webmanifest` plus a standalone viewport) and clean OG/meta tags; **Native/Desktop Apps** honor OS-native conventions, system theme parity, and clean permissions and clipboard hygiene; **Evidence / Artifact / Retro** surfaces use **Calm Editorial Evidence** — visually-forward, human-legible proof with one focal idea per screen or beat, scannable tables (`<= 4` columns), and supporting receipts on demand.

## Gate and proof

Run `node skills/design/scripts/slop-check.mjs <paths> [--json]` on CSS and HTML-like markup. Point it at built output when packages supply styles. It exits `1` on findings such as missing reduced-motion handling, removed focus outlines, incomplete button states, unsized images, raw metadata, and inconsistent spacing. Document a justified exception with `slop-check-allow: <rule> -- <reason>`.

Check applicable schemas and inspect the real surface in a headed browser at target widths and in both themes. Verify overflow, contrast, working media, keyboard focus and states, and a clean console and CSP. Use rendered examples and blind arena verdicts to improve taste. Add deterministic checks for measurable structural failures with a reliable signal.
