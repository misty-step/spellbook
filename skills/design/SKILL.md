---
name: design
description: "Visual and interaction craft grounded in Six Foundations: DESIGN.md parity with exact-or-absent copy, One Thing at a Time, Signal vs. Noise, Simple != Plain + Tactile Craft, accessible states, and deterministic checks."
expires: 2027-01-22
---

# Design

Apply [Six Foundations](../foundations-lens/SKILL.md) to every interface. Pair `DESIGN.md` with `PRODUCT.md` as present-tense visual intent — hierarchy, typography, spacing, motion, and tokens kept in parity with shipped stylesheets so a clean-room rebuild preserves visual trust. Keep `DESIGN.md` to product-specific choices and explicit opt-outs; universal and surface-class defaults live in Spellbook.

**Copy in `DESIGN.md` is exact or absent.** Never write open directives ("a subtitle clarifies the trial") that invite invented narrator copy. Either give the exact string, placement, and word budget, or state that the region carries no copy. For embedded third-party widgets (auth, payments, checkout), screenshot what the vendor already renders so surrounding copy neither duplicates nor contradicts it, and theme via vendor appearance options rather than hijacking localization strings.

## Brief, focus, and tactile craft

Before writing markup, state in a few lines who uses the surface, the one job they came for, the real content and assets it carries, and what success looks like.

- **One Thing at a Time.** Give each screen one primary focus and hide prior or completed context as the user advances. Use multi-pane layouts only when side-by-side comparison is genuinely required.
- **Simple ≠ Plain + Tactile Craft.** Strip redundant cards, pill badges, decorative borders, and filler copy using the 4-question Signal vs. Noise audit in [Six Foundations](../foundations-lens/SKILL.md). Give what remains precise alignment, unmistakable hierarchy, purposeful icons from one drawn set and stroke weight (never emoji, Unicode glyphs, or lookalike logos), and earned [Nano Banana 3](../nano-banana-3/SKILL.md) visuals where imagery carries real meaning.
- **Choose a real reference.** Name what the surface borrows from it: a tactile command surface (instant keyboard path and in-place pending feedback), a restrained instrument panel (honest geometry, hairline dividers, one focal accent), purposeful whitespace (editorial grid, breathing room around decisions), or clear visual evidence (human verdict and proof first, raw logs in progressive disclosure).
- **Blind design explorations.** Ship new visual surfaces, redesigns, or visual-system changes through blind multi-arm explorations per the `design-exploration` skill (plain documentation/reference pages reusing locked layout and tokens, or fixes on settled surfaces, skip the arena but still pass the gate below). Give creative arms rich briefs full of voice, tension, and concrete scenes rather than sterile checklists.

## Heroes, chrome, and copy laws

- **Art-directed heroes.** Give landing heroes `min-height: 100svh` and lead with bespoke earned art, [Nano Banana 3](../nano-banana-3/SKILL.md) imagery, an interactive HTML/Canvas/WebGL scene, or a real live demo with actual inputs and outputs — never flat screenshots or plain code boxes. Keep ambient hero motion slow, silent, looping, and static under `prefers-reduced-motion`, with no reset/replay buttons.
- **Quiet chrome.** Keep the masthead quiet over full-bleed heroes and transition to a crisp hairline bar on scroll. Use a single `36×36px` Auto/Light/Dark icon button (half-circle/sun/moon) with accessible labels.
- **Copy economy.** Drop tracked uppercase hero eyebrows and category pills above the H1. Cap primary action labels at 2–3 words ("Book a call", "Try it"). Make one sharp promise: one vivid headline, one tight supporting line, one unmistakable CTA — cut third-tier body copy and internal jargon.

## Motion and accessible states

Aim for `120–280ms` ease-out transitions (shorter press responses where helpful) on explicit `transform` and `opacity` properties. Anchor popovers to triggers, allow mid-flight retargeting, show pending state in place with duplicate-submit protection, and honor `prefers-reduced-motion`. Consult `emil-design-eng`, `animate`, `review-animations`, and `prototype` for specialized polish and live variants.

Ship every interactive state — default, hover, active, `:focus-visible`, disabled, pending, error, and empty — tested with short, typical, and long real content. Ensure full keyboard access, visible focus rings, labeled icon buttons, labeled inputs with actionable inline errors, `aria-live` async announcements, explicit media dimensions (zero layout shift), and `4.5:1` body / `3:1` large-text contrast.

## Surface-class craft and proof

Apply universal craft everywhere plus surface-class defaults unless opted out in `PRODUCT.md`: **Web Apps** ship brand mark, favicons/Apple touch icon, `390px` and `1440px` responsiveness with `0px` horizontal overflow, light/dark parity, PWA manifest, and clean OG/meta tags; **Native/Desktop** honors OS conventions, system theme, and clipboard/permission hygiene; **Evidence / Briefings** lead with one focal idea per screen, `<= 4`-column tables, and supporting receipts on demand.

Run `node skills/design/scripts/slop-check.mjs <paths> [--json]` on built CSS/HTML (document justified exceptions via `slop-check-allow: <rule> -- <reason>`). Then verify with Real Human-Eyes Proof in a headed browser at `1440×900` and `390×844` in both themes per the `verify` skill.
