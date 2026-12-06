# UI design vocabulary

Shared craft terms for builders and visual critics. Builders use them to name a decision before making it. Critics use them to name the visible defect instead of saying "feels off". Each entry is the term, the rule and the check. Credit is in `ATTRIBUTION.md`.

The owner's ranked examples and the anti-slop laws outrank this list. A page can satisfy every entry and still be median.

## Layout and structure

- **8pt spatial grid.** Spacing and sizes are multiples of 8 (4 for tight pairs such as icon and label). Check: no stray 5, 13 or 22px gaps.
- **Optical alignment.** Align by visual weight, not the bounding box. Nudge play triangles, round glyphs and icons beside text until they look centred. Check: does anything read as off-centre though it measures centred?
- **Bento grid.** Unequal cells sized by importance on one shared gutter and radius. Use it only when the content has real hierarchy. Equal cards in a 3-up row are not a bento.
- **Negative space rhythm.** Space groups and separates: tight within a group, generous between groups, with a few repeated intervals. Check: can you tell what belongs together with the borders removed?
- **Hairline hierarchy.** 1px low-contrast lines separate only where space cannot. One line weight, used sparingly. Ruled newspaper columns stay banned by the lint.

## Typography

- **Measure.** Body lines run 45–75 characters (`max-width: 65ch`). Check both viewports.
- **Tabular numerals.** `font-variant-numeric: tabular-nums` on prices, metrics, tables, timers and anything that updates, so digits do not jitter or misalign.
- **Optical sizing.** `font-optical-sizing: auto` lets a variable font use its display and text cuts at the right sizes.
- **Tracking and leading contrast.** Display type is tight (tracking about -0.02em, leading 1.0–1.15). Body type is open (tracking 0, leading 1.5–1.65). The same values on both is a defect.

## Colour and surface

- **OKLCH.** Build palettes in `oklch()` so equal lightness steps look equal and hue shifts do not change apparent brightness.
- **Tinted neutrals.** Greys carry a little chroma toward the brand hue: warm stone or cool slate. Pure `#808080` greys and pure black on pure white look dead.
- **60-30-10.** About 60% dominant surface, 30% secondary, 10% accent, judged by visual weight on the rendered page.
- **Single signal accent.** One accent colour, kept for the thing that matters most. If everything has it, nothing does.

## Elevation and geometry

- **Layered shadows.** Stack a wide, soft ambient shadow with a tighter, darker key shadow, both tinted from the surface colour. One heavy grey drop shadow looks muddy.
- **Concentric radii.** `outerRadius = innerRadius + padding`. Check every nested card, button and image.
- **Squircle.** Continuous-curvature corners (`corner-shape: squircle` with a plain `border-radius` fallback) for large surfaces and icons.
- **Grain.** Faint noise, a few percent opacity, to give flat fills and gradients some tooth and hide banding. It must not hurt text contrast.

## Interaction and motion

- **Full interaction states.** Every control designs default, hover, `:focus-visible`, active, disabled and loading. A missing state is a bug.
- **Springs.** Movement the user causes uses spring physics (stiffness and damping), so velocity carries through. Keep fixed durations for simple fades.
- **Interruptible motion.** Animation never blocks input. A new action retargets from the current position mid-flight.
- **Optimistic UI.** Show the expected result at once, reconcile with the server afterwards, and roll back visibly on failure.

## UX laws

- **Fitts's Law.** Time to hit a target grows with distance and shrinks with size. Make primary actions large and near; keep touch targets at least 44px.
- **Hick's Law.** Decision time grows with the number of choices. One primary action per view; reveal the rest progressively.
- **Tesler's Law.** Complexity is conserved. Absorb it in code with defaults, inference and recovery. Never hand it to the user as settings and steps.
- **Doherty Threshold.** Respond within 400ms. When the work takes longer, acknowledge the input immediately and show progress.

## Final polish

- **Squint test.** Blur or squint at each capture. The primary promise and action should still lead, in the intended order.
- **Zero layout shift.** CLS = 0. Reserve space for images, fonts, embeds and late content (`width`/`height`, `aspect-ratio`, matched fallback font metrics).
- **Pixel alignment.** Edges and baselines land on shared lines, with no half-pixel blur on hairlines or icons.
- **Mobile viewport discipline.** At 390×844: no horizontal overflow, `100dvh` rather than `100vh`, safe-area insets respected, the primary action reachable by thumb, and deliberate line breaks in the headline.

## Visual and texture references

Use these for research before layout. Take a technique, not a page.

- [ditther.com](https://ditther.com/) — in-browser dithering, halftone, Bayer matrix, dot-grid and duotone treatments. Use it to give imagery a tactile editorial or retro-modern texture in place of stock gloss.
- [inspora.design](https://www.inspora.design/) — a distraction-free archive of web, branding, product UI, motion and print work, curated hourly. Use it to find references outside the median before committing to a direction.
