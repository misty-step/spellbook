---
name: eval-engineering
description: "Build an evaluation that catches real failures. Calibrate a judge or measure whether a model, skill or harness improves outcomes."
category: verification
---

# Eval engineering

Would this score reward a result the user would hate?

Start from real wins and failures. Check outcomes directly. Prove the evaluator accepts a working control and catches a plausible defect. Compare subjective judgments blind against held-out human decisions. For code review, [measure recall and noise on past PRs](references/review-replay.md).

[Run a fair comparison](references/experiment-designer.md). Count failures, cost and time. Watch what happens on difficult cases and whether yesterday’s breakthrough becomes tomorrow’s ordinary result. [Remove instructions](references/harness-experiments.md) when agents do as well without them.
