# Executive brief · publication rubric

Start with fresh visits at scroll zero, default disclosures and 100% zoom. Check the rendered theme, not just the system preference. Save viewport PNGs, not full-page images, for the same preview revision.

| Evidence | Desktop dark | Desktop light | Mobile light |
| --- | --- | --- | --- |
| CSS viewport | 1440×900 | 1440×900 | 390×844 |
| Capture | `dark.png` | `light.png` | `mobile.png` |

## Pass every row on every view

| Gate | Observable pass |
| --- | --- |
| Ten seconds | A reader unfamiliar with the work states the intended decision and points to the visual reason after one ten-second look. Use fresh eyes for each view; memory can mask a bad layout. Record the unaided answers. |
| Model | The verdict and complete key relationship fit above the fold. Cover the prose: the picture still explains a difference, dependency or bottleneck. No clipped labels, sideways scroll, color-only keys or hover-only facts. |
| Honesty | Trace the marks to disclosed sources. Scales, units and time windows match; screenshot crops show the same task at the same scale. Identify estimates and missing data rather than inventing precision. |
| Voice | A plain-language headline and at most two supporting sentences convey outcome, downside and decision. Zero raw identifiers or implementation references in the reading path. |
| Disclosure | Zero exposed technical details, source citations, raw tables or side branches by default. Reach each with touch and keyboard, then return to the same context. Check visible focus, expanded state and focus return. |

## Mandatory Gemini Decision 2 taste check

Send only approved, non-sensitive captures. Run once per PNG, substituting the filename:

```sh
gemini-decision-2 --mode live --boundary design --model google/gemini-decision-2 \
  --input dark.png --json \
  --invariant "Is one recommended action immediately clear from the headline?" \
  --invariant "Does a legible visual comparison or diagram visibly explain that recommendation?" \
  --invariant "Is the first screen calm, with supporting detail out of the way?"
```

Use the [decision CLI](../../sci-fi-capabilities/references/api.md), not `design-slop` (fitted to a different model). Dry runs and mocks aren't evidence. If access, budget, consent or a valid response is missing, report the gap and stop publication.

Attach the served URL, revision, three PNGs, per-view probabilities, observed gate results and any disagreements. Inspect negative or uncertain answers against the pixels; record why you accept or reject each flag. No score overrides a failed row or replaces independent review. After edits, recapture and repeat on the final revision.
