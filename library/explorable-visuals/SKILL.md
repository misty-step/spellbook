---
name: explorable-visuals
description: "Explain a system, result or tradeoff with a diagram, small multiples or a single-file interactive explorable. Not for: product interface polish, marketing films, or routine prose edits."
tier: on-demand-specialist
category: communication
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Explorable visuals

Write the reader’s question first. Draw the answer without controls. Then add an interaction only if you can finish this sentence: “Changing ___ lets me see ___.”

| Reader asks | Draw | Not |
| --- | --- | --- |
| Can I recover? | State transition; events on the edges, failure and retry included | Boxes named after actions |
| Who waits for whom? | Swimlanes, time downward, one scenario | Two scenarios crossing in one chart |
| Which case breaks the pattern? | Small multiples on identical axes, outlier labeled | One chart with nine colored lines and a legend |
| Where does behavior change? | Slider over measured or computed values, default marked | Slider between two settings |
| Why does it amplify? | Causal loop with + and − on each edge | “Happens next” arrows in a circle |

## What separates good from decorative

- **The claim is the title.** “Retries double load after 400 ms”, not “Retry behavior overview”.
- **Label the thing, not the legend.** If the eye must travel to decode color, put the word beside the mark. Color carries one meaning, repeated in a word or shape.
- **Nine nodes per view.** Past that, split by question before shrinking type.
- **Real rows or a stated model.** Say “simulated” on a simulation. Leave a gap where nothing was measured; a smooth line through it is a claim.
- **Predict, then reveal** only when a plausible wrong guess exists. Never put urgent facts behind a quiz.
- **Useful before touch.** The first frame answers the question with no input, no motion and no hover. Keep keyboard control, exact values and a reset.

## The test

Put a plain table beside it. Ask someone to name the exception and why it matters. If the table is as fast and as accurate, ship the table.

[Twelve primitives, with when to cut each](references/primitives.md)
