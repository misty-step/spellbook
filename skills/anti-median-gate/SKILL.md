---
name: anti-median-gate
description: "Gate UI before blind deck admission and production merge with Six Foundations checks, rendered lint, calibrated gemini-decision-1 screening, 5-Up diversity checks, and cold human-eyes vision proof."
expires: 2027-01-22
---

# Anti-median design gate

Apply [Six Foundations](../foundations-lens/SKILL.md) (One Thing at a Time, Signal vs. Noise, Simple ≠ Plain + Tactile Craft, Subtraction-First, Real Human-Eyes Proof) at every stage below.

## 1. Screen the copy

Draft the headline, supporting line, and 2–3 word action labels from the audience, job, and verified facts before layout. Use words a customer would say aloud; cut agency pitches, internal jargon, and sales clichés. Have a cold cross-family model read only the brief and copy, quote forced lines, and explain what rings false. Rewrite and re-screen before building.

## 2. Run rendered lint and decision screening

Run rendered Playwright lint with Chrome:

```sh
node skills/anti-median-gate/anti-slop-lint.mjs <url-or-file> --domain mistystep --json --screenshot-dir captures
```

Choose `mistystep`, `starving-plumbers`, or `generic` (default). Exit 1 blocks on tracked eyebrows, ruled datelines, banned copy, storefront staff nav, long hero actions (`<= 5` words, or `<= 4` with `--strict`), overflow, or runtime errors. Fix findings and recapture.

Next, run calibrated binary screening with `gemini-decision-1 --boundary design --input <desktop.png> --input <mobile.png> --json` (`bin/gemini-decision-1`). Auto-reject clear failures and route uncertain mid-band items directly to the cold vision critic below.

## 3. Enforce EXPLORE diversity and cold multimodal proof

For `EXPLORE` decks, verify the **5-Up Deck Diversity check** from [design-exploration](../design-exploration/SKILL.md) (`>= 4` distinct font families, distinct color worlds, zero shared generated-asset SHA-256s, and a cold 5-up vision audit) before admission.

Before seeding a blind comparison deck and again before production merge, run the [cold multimodal vision critic gate in verify](../verify/SKILL.md#cold-multimodal-vision-critic-gate) on the exact revision under review. A fresh cross-family critic inspects full-page desktop (`1440×900`) and mobile (`390×844`) captures and personally drives the live flows at both sizes: applying the 4-question Signal vs. Noise audit, verifying One Thing at a Time focus, testing all three overlay close paths, checking wordmark/header stability across routes, and confirming unmuted audio/video playback with zero raw FFmpeg `zoompan` jitter or mispronounced narration. Clean lint or DOM booleans alone never pass. Any hard auto-reject in `verify` blocks regardless of score.

## 4. Calibrate deck admission

Give the cold critic the brief and both viewport captures beside the owner's Top-8 Loved and Bottom-8 Hated renders, their ranks, `taste/owner-taste.md`, and [ui-design-vocabulary.md](ui-design-vocabulary.md). Hide builder identity; missing evidence blocks scoring.

Score each viewport 1–10 on originality vs. AI median, copy naturalness, typography and spatial restraint, and emotional resonance, citing a visible detail and nearest loved/hated reference ID per axis. Take the lower viewport mean without rounding; admit only with clean lint, passing cold proof, and `>= 8/10`. After rejection, fix the weakest concrete decision and repeat affected stages with fresh captures.
