---
name: eval-engineering
description: "Build an offline evaluation suite, run a paired model or skill bake-off, or calibrate a judge. Measure errors against held-out ground truth. Not for: release verification or runtime classification."
category: verification
---

# Eval engineering

Would this score reward a result the user would hate?

Calibrate on real wins and failures. State expected tries upfront and count every attempt so silent retries never hide flakes. Ban cheat modes: reject weakened assertions, mocked-away paths, hard-coded answers, skipped steps, grader edits, and visual passes from DOM geometry alone (inspect rendered pixels for tofu glyphs or clipped mobile tabs).

Grade against the canonical target artifact or contract — never a paraphrased proxy — with a canonical copy-target for form. Before keeping a regression check or grader, run a bug-injection self-test: prove it fails on unfixed or mutated code, then passes once restored.

## Before you trust a checker

Feed realistic faults and good work — including an alternate valid fix and a plausible near miss — and report four numbers:

- faults missed
- good work rejected
- tries covered
- worst rate that fits (95% upper bound)

0/12 misses can still be 1 in 4; never write “0% failure”. Without these numbers, a checker is an opinion. Copy the tasks and runner in `evals/`.

## Compare

Judge subjective scores blind against held-out human calls; for code review, [measure recall and noise on past PRs](references/review-replay.md).

[Run a fair comparison](references/experiment-designer.md). Track cost and time. [Test prompt framing](references/harness-experiments.md) and delete instructions that don’t earn their keep.
