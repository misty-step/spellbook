# Executive brief publication rubric

Capture viewport PNGs at 100% zoom, scroll origin, fresh load, disclosures closed. Record mobile theme. Score each capture independently; no averaging away a phone failure.

| Check | Pass only if |
| --- | --- |
| Ten seconds | Show a fresh reader the image for ten seconds, then hide it. They can repeat the recommendation and point out the relationship that supports it. Record their answer. |
| Model | Verdict, model, units and key labels fit without clipping, overlap, hover or horizontal scroll. Trace values or edges back to the evidence. Hiding the graphic would lose an explanation. |
| Voice | One verdict and at most one supporting sentence before the model. The reader knows who benefits and what it costs. Zero implementation identifiers. |
| Disclosure | Zero exposed technical notes, citations, raw tables or side paths. In the live page, open and close each with keyboard and touch; the main conclusion survives with all shut. |

## Mandatory taste pass

Use only screenshots approved for external review. For each of the three PNGs run this live check with the scoped Decisions credential, retaining the output alongside the image:

```sh
gemini-decision-2 --boundary design --mode live --model google/gemini-decision-2 \
  --input "$png" \
  --invariant "Is the recommendation the first thing the eye finds?" \
  --invariant "Does one readable diagram or comparison explain why, without opening details?"
```

Record viewport, theme, image, reader answer, failing rows, critic result and disposition. Inspect disagreements against the pixels; the critic advises, never vetoes or waives a failed row. Fix failures, recapture and repeat on the final version. Publish only with all rows passing and three completed reviews. If permission, reader or tooling is missing, report the missing evidence and return a draft; dry runs don't count.
