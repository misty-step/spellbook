---
name: anti-median-gate
description: "Gate UI before Verdict admission and production merge with cold cross-family browser and vision proof. Calibrate Verdict candidates against ranked owner examples."
expires: 2027-01-20
---

# Anti-median design gate

## 1. Screen the copy

Give `gemini-4-neon-high` the audience, job and verified product facts. Draft the headline, body and 2–3 word action labels before layout. Use words a customer would say aloud. Remove jargon, agency pitches and sales-bro tropes. Give cold `claude-fable-5-2` only the brief and copy. Have it quote forced lines and explain what rings false. Rewrite and re-screen before building.

## 2. Run rendered lint

From the repository root, use Playwright or Playwright Core with Chrome 151.

```sh
node skills/anti-median-gate/anti-slop-lint.mjs <url-or-file> --domain mistystep --json --screenshot-dir captures
```

Choose `mistystep`, `starving-plumbers` or `generic` (default). Local HTML resolves assets from its own directory. Exit 1 blocks for tracked eyebrows, ruled layouts or datelines, banned copy, storefront staff nav, long hero actions, overflow or runtime errors. Footer staff links are allowed. The hero action cap is five words, or four with `--strict`. Fix findings and recapture.

## 3. Require cold multimodal proof at both gates

Before seeding Verdict and again before production merge, run the [cold multimodal vision critic gate in verify](../verify/SKILL.md#cold-multimodal-vision-critic-gate) on the exact revision under review. A fresh cross-family critic inspects full-page screenshots captured with desktop `1440×900` and mobile `390×844` viewports and drives the complete live flows at both sizes. Apply the four-question audit to every visible element, exercise all three overlay close paths, navigate every route for wordmark and header measurements, and hear video playback and open its direct link. Lint PNGs capture the initial viewport, and clean lint or DOM booleans alone cannot satisfy the gate.

Any hard auto-reject in `verify` blocks regardless of score, including unapproved drift from the accepted Verdict winner. Record screenshots, walkthrough, route and state coverage, and expected versus observed results. After deploy, require `verify`’s authenticated live-production smoke and semantic reading of the shipped UI for rubric leaks and unrendered template tokens before closing release verification.

## 4. Calibrate Verdict admission

Give the cold critic the brief and both captures beside the owner’s actual Top-8 Loved and Bottom-8 Hated Verdict renders, their ranks and the project’s `taste/owner-taste.md`. Missing evidence blocks scoring. Hide builder identity. Use the shared [UI design vocabulary and texture references](ui-design-vocabulary.md).

Score each viewport from 1–10 on originality vs AI median, copy naturalness, typography and spatial restraint, and emotional resonance. For each axis cite a visible detail and its nearest loved and hated counterparts by ID. Take the lower viewport mean without rounding. Seed Verdict only with clean lint, passing cold proof and at least 8/10. Fix the weakest concrete decision after a rejection and repeat the affected stages with fresh lint and both captures.
