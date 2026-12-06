---
name: design-extract
description: Measure a visual reference, extract its numeric craft rules, and build a live Taste Canvas with Chromium pixel proof. Use for URLs, screenshots, clips, and design artifacts when the visual system needs to transfer to new work.
metadata:
  category: design
  expires: "2027-01-20"
---

# Design extract

**Measure → Extract Sauce Rules → Render Canvas → Pixel-Audit → Transfer**

1. **Measure.** Run `node measure.mjs site <url> <out-dir>` from this skill directory. It records the opening desktop and mobile views, exact sRGB pixel counts, actual glyph fonts, computed styles, and grid or flex geometry. Open other states in Chromium if the reference depends on them. For local HTML use a file URL or serve its assets over localhost. Use `css <file> <out-dir>` offline for declared values. Use `image <png-or-jpg> <out-dir>` for native-size pixel counts. Export design frames at 1× and export clips to timecoded PNGs (for example `ffmpeg -ss 1.25 -i reference.mp4 -frames:v 1 frame-1.25.png`). Sample stills before, during, and after motion. Record the crop, viewport, state, and timestamp. Distinguish measured, inferred, and unavailable values. Rendered modes use Node 20+, Playwright installed beside the skill or in an ancestor directory, and Chrome at `CHROME_PATH` or `/usr/bin/google-chrome`.
2. **Extract Sauce Rules.** Write 5–6 testable rules of at most 130 characters each. Use thresholds or ratios for optical alignment, negative space, line measure, weight contrast, tracking, border alpha, material grain, or easing. Tie each number to a digest entry, pixel sample, or timed frame. Example rule · “Give the display 1.8× the body size, −.04em tracking, and 24px below its baseline.”
3. **Render Canvas.** Copy [the canvas template](canvas/) and replace the example tokens, rules, and pieces. Keep the semantic `--taste-*` declarations in `:root`. Build 6–10 live pieces including an area-weighted palette, font specimen, type scale, signature detail, interactive states, and a novel component. Keep the palette denominator equal to all pixels and show the unlisted share as “Other.” Bundle an animation loop when motion is part of the reference. Give rest, hover, keyboard focus, and press real CSS states. Preserve source assets when supplied for reuse.
4. **Pixel-Audit · D-192.** Serve the canvas and run `node measure.mjs site <canvas-url> <audit-dir>`. Open the resulting **1440×900 and 390×844 PNGs** beside the original at matching crop and scale. Inspect below the fold and capture interaction states when they carry the signature. Compare hierarchy, baselines, spacing, material texture, and temporal cadence. Fix drift, recapture, and inspect both sizes again. Have an independent verifier from a separate model family use the running canvas, record a walkthrough and screenshots, and record a verdict with the evidence paths. An unrendered fallback cannot pass this gate.
5. **Transfer.** Use the novel piece to show which rules generalize. Put the accepted rules, token source, and audited capture paths in the target `DESIGN.md`. In an Elo Arena deck, give all arms the same reference, digest, task, and viewport pair. Present audited captures by blind slot and record the ranking before revealing the arms via [Design exploration](../design-exploration/SKILL.md).

## Anti-slop checks

- Compare grayscale crops. The pacing, type hierarchy, focal point, and whitespace should still read.
- Check the signature at 1×. Inspect the stroke width, optical offsets, and texture where the palette alone would look plausible.
- Check the transfer with realistic long content and keyboard input. Keep the measured relationships visible on a new structure.
- Treat a CSS font stack as a declaration and a screenshot font match as an inference. Label viewport-only measurements, inaccessible stylesheets, and guessed motion values.
