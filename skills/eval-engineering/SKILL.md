---
name: eval-engineering
description: "Build an evaluation that catches real failures. Calibrate a judge or measure whether a model, skill or harness improves outcomes."
category: verification
---

# Eval engineering

Would this score reward a result the user would hate?

Calibrate on real wins and failures. Predict tries to success, count every attempt and investigate surprises. Ban shortcuts explicitly: reject hard-coded answers, skipped steps and grader edits.

Give a canonical example to copy for form. Score outcomes against an independent reference. Inject a plausible bug into a working control: the same grader must pass the original, fail on that bug and pass again when restored.

## Before you trust a checker

Plant realistic faults in finished work, and give it good work too. Include a correct answer that works differently and a near miss that looks right. Then report four things together:

- how many faults it missed
- how much good work it rejected
- how many tries that covers
- the worst rate that still fits (95% interval, upper end)

Zero misses in 12 tries can still mean one in four. Never write “0% failure”. A checker without these numbers is an opinion. Spellbook’s own tasks and runner are in its repository under `evals/`, ready to copy.

## Compare

Compare subjective judgments blind against held-out human decisions. For code review, [measure recall and noise on past PRs](references/review-replay.md).

[Run a fair comparison](references/experiment-designer.md). Track cost and time. [Test prompt framing](references/harness-experiments.md) and delete instructions when agents do as well without them.
