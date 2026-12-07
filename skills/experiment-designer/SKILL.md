---
name: experiment-designer
description: "Design a paired, single-variable Twincast experiment and preserve the evidence needed to keep or retire a harness choice."
expires: 2027-01-20
---

# Experiment designer

**Register before launch.** In Overmind Twincast, write the hypothesis, arm values, paired run count, stopping rule and minimum worthwhile improvement. Pick the primary outcome and decision threshold. Define how to measure pass rate from cold cross-family verdicts, wall-clock seconds, net LOC (added minus removed), tokens, dollar cost and a blind visual or qualitative rating with fixed anchors. Count failed runs in the denominator.

**Change one thing.** For example, compare `harness_style: standard` with `harness_style: freehand`. Start each pair on the same task and repo commit. Freeze the builder model seat, verifier, inputs, tools and budget except for the declared variable. For a model comparison, change only the builder seat and use a verifier from a family distinct from both builders. Randomize arm order within pairs.

**Seal the comparison.** Assign blind codenames and keep the arm key private. Under D-192, a fresh cross-family verifier receives the artifact, task and fixed rubric. Strip arm labels from evaluator inputs, URLs, metadata and Verdict cards. Lock ratings before unsealing.

**Leave an audit trail.** Write the exact per-run manifest to the Evoke Record at dispatch: `experiment_variable` with its assigned value, `composed_skills`, `composed_tools`, `context_digest` and `research_citations`. Append outcomes and paired differences, including failures and uncertainty. Mark sparse or mixed evidence inconclusive. Nightly Dreaming can use repeated comparisons to prune scaffolding whose removal preserves outcomes within the registered margin.
