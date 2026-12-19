# Spacing and polish

Pick the [relationship](../SKILL.md) first. Inspect computed `gap` and `padding`, then subtract adjacent bounding edges in CSS pixels. A measured 24px where you chose 16px? Look for a child margin or distributed free space.

For concentric radii, subtract the inset (including border) from the outer radius, flooring at zero. A 24px corner around a 16px inset leaves 8px. Check optical alignment against visible ink: a centered play triangle may need a nudge towards its point.

Compare changing figures with `font-variant-numeric: tabular-nums`; check that 111 and 888 occupy equal widths.

[Layout shifts](https://aiforui.dev/prompts#layout-shift) · [Loading states](https://aiforui.dev/prompts#skeleton-sizes) · [Keyboard](https://aiforui.dev/prompts#keyboard-only) · [All original prompts](ai-for-ui.md)
