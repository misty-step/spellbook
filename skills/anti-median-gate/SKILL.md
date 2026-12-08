---
name: anti-median-gate
description: "Gate UI before human review and production merge with rendered lint, calibrated gemini-decision-1 screening, and cold cross-family human-eyes proof."
expires: 2027-01-20
---

# Anti-median design gate

Enforce the [Foundations lens](../foundations-lens/SKILL.md) before admitting a UI candidate to blind review or merging to production.

## 1. Screen the copy

Draft the headline, supporting line, and 2–3 word action labels from the audience, job, and verified product facts before building layout. Use words a customer would say aloud; strip jargon and sales clichés. Have a cold cross-family reader review only the brief and copy, quote anything that rings false, and rewrite until clean.

## 2. Run rendered lint

```sh
node skills/anti-median-gate/anti-slop-lint.mjs <url-or-file> --domain mistystep --json --screenshot-dir captures
```

Choose `mistystep`, `starving-plumbers`, or `generic` (default). Exit `1` blocks on tracked eyebrows, ruled datelines, banned copy, storefront staff nav, long hero actions (>5 words, or >4 with `--strict`), overflow, or runtime errors. Fix findings and recapture.

## 3. Require cold human-eyes proof at both gates

Before human review and again before production merge, run the [cold multimodal vision critic gate](../verify/SKILL.md#cold-multimodal-vision-critic-gate) on the exact revision. You may pre-screen candidates with standalone `gemini-decision-1 --boundary design --input <screenshot>` to catch obvious misses early, but clean lint, DOM booleans, or decision-model scores alone never substitute for a fresh cross-family critic inspecting full-page desktop (`1440×900`) and mobile (`390×844`) captures and driving live flows in a headed browser.

Apply the Signal vs. Noise four-question law, verify all three modal close paths (`X`, backdrop, `Escape`), check route-to-route header/wordmark stability, verify unmuted video playback and direct links, and reject any hard auto-reject in `verify` (including unapproved drift from an accepted winner). After deploy, complete `verify`'s authenticated production smoke before closing release verification.

## 4. Calibrate review admission

Give the cold critic the brief, both viewport captures, the owner's Top-8 Loved and Bottom-8 Hated exemplars with ranks, `taste/owner-taste.md`, and [ui-design-vocabulary.md](ui-design-vocabulary.md) (builder identity hidden; missing exemplars block scoring). Score each viewport 1–10 on originality vs. AI median, copy naturalness, typography and spatial restraint, and emotional resonance, citing a visible detail and nearest loved/hated IDs per axis. Take the lower viewport mean without rounding; admit only with clean lint, passing cold proof, and `>= 8/10`.
