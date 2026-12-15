---
name: eval-engineering
description: "Use to design or calibrate evals and paired experiments: diagnose real failures, grade behavior, test judges and measure whether a harness change helps."
category: verification
---

# Eval engineering

Read failing traces before writing a rubric. Find where behavior first departed from the goal, group recurring causes and prioritize by consequence and frequency. Check tool calls, exit codes, state changes and running outputs rather than a persuasive summary.

Prefer deterministic checks. Where judgment matters, hide the expected answer and builder rationale. Require evidence for each verdict. Compare the judge with held-out human labels, measure missed failures and false alarms separately, and escalate uncertain cases. Recalibrate when models or tasks change.

Test the evaluator itself: plant a realistic defect in a disposable copy and verify that the grader rejects it and accepts the working control. If harmless rephrasing changes the verdict, investigate before trusting the score.

For a [paired experiment](references/experiment-designer.md), vary only the factor under test on matched tasks. Decide what improvement matters before running. Measure the chance of success within retries (`pass@k`) or reliability across attempts (`pass^k`) as the user experience demands. Report paired uncertainty; inconclusive evidence is not a win.

Preserve redacted traces and outcomes in append-only records so decisions can be regraded. Keep exploratory cases separate from reliable regression checks. Apply the same discipline to [harness rules and skills](references/harness-experiments.md).
