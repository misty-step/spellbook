---
name: anti-median-gate
description: "Gate a rendered design before Verdict admission. Screen copy, lint desktop and mobile in Chrome 151, then score both captures against the owner’s ranked examples."
expires: 2027-01-20
---

# Phaedrus-calibrated anti-median design gate

## 1. Write the copy first

Give `gemini-4-neon-high` the audience, job and verified product facts. Draft the headline, body and 2–3 word action labels before layout. Use words a customer would say aloud. Remove jargon, agency pitches and sales-bro tropes. Give cold `claude-fable-5-2` just the brief and copy. Have it quote each forced line and say what rings false. Rewrite and re-screen before building.

## 2. Lint the rendered candidate

Run from the repository root with Playwright or Playwright Core and Chrome 151 installed. Choose the storefront’s domain explicitly.

```sh
node skills/anti-median-gate/anti-slop-lint.mjs <url-or-file> --domain mistystep --json --screenshot-dir captures
```

Domains are `mistystep`, `starving-plumbers` and `generic` (default). Local HTML resolves assets from its own directory. Exit 1 blocks admission for tracked uppercase eyebrows, ruled newspaper layouts or datelines, banned visible copy, storefront staff navigation, hero actions over five words, horizontal overflow or runtime errors. Footer staff routes are allowed. Use `--strict` to cap hero actions at four words. Fix every finding and recapture both sizes.

## 3. Calibrate the visual decision

Open `desktop.png` (1440×900) and `mobile.png` (390×844) side by side with Phaedrus’s actual Top-8 Loved and Bottom-8 Hated renders from Verdict and the candidate project’s `taste/owner-taste.md`. Locate references including `overmind-c01`, `scry-polish-s06`, `upkeep-cc-u01` and `slop.cc` in the owner’s records. Read their recorded ranks. Missing captures, rankings or taste notes block scoring.

Builders and critics share the craft terms and texture references in [`ui-design-vocabulary.md`](ui-design-vocabulary.md). Name each decision or defect with them.

Give a fresh multimodal critic the brief and this evidence. Hide builder identity. For each viewport score four axes from 1–10, citing a visible detail and its nearest loved and hated counterparts by ID.

- **Originality vs AI Median** — what compositional choice belongs to this project?
- **Copy Naturalness** — which line sounds like the customer or breaks that voice?
- **Typography & Spatial Restraint** — where do scale, wrapping and space direct attention?
- **Emotional Resonance** — which moment produces the feeling the owner values?

Average the four axes per viewport. Take the lower mean without rounding. Below 8/10, reject the candidate, change the weakest concrete decision and repeat from the affected stage, including fresh lint and captures. Admit to `verdict.mistystep.io` only with clean lint, both PNGs and a calibrated score of at least 8/10.
