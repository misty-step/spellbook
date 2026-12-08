---
name: experiment-designer
description: "Design a paired, single-variable A/B experiment and preserve the audit evidence needed to keep or retire a harness, model, or skill choice."
expires: 2027-01-22
---

# Experiment designer

Apply [Six Foundations](../foundations-lens/SKILL.md) (especially **Subtraction-First / Bitter Lesson** and **Real Human-Eyes Proof**) to test harness, skill, or model changes with rigor.

**Register before launch.** Write down the hypothesis, exact arm values, paired run count, stopping rule, and minimum worthwhile improvement before dispatching. Define the primary outcome and decision threshold alongside cold cross-family pass rate, wall-clock seconds, net LOC (added minus removed), tokens, dollar cost, and blind qualitative ratings with fixed anchors. Always count failed runs in the denominator.

**Change one variable.** Start each pair on the exact same task and commit, holding model seat, verifier, inputs, tools, and budget identical except for the declared variable. For model comparisons, swap only the builder seat and use a verifier from a third model family distinct from both builders. Randomize arm order within pairs.

**Seal the comparison.** Assign blind codenames and keep the arm mapping private. Under D-192, give a fresh cross-family verifier (plus calibrated `gemini-decision-1` screening where applicable) only the artifact, task, and rubric — scrubbing arm labels from URLs, metadata, and blind comparison cards. Lock all ratings before unsealing.

**Leave an immutable audit trail.** Log the per-run manifest at dispatch (`experiment_variable` and value, `composed_skills`, `composed_tools`, `context_digest`, `research_citations`), then append outcomes, paired differences, failures, and uncertainty. Mark sparse or mixed results inconclusive. Scheduled pruning passes use repeated comparisons to delete scaffolding whose removal preserves outcomes within the registered margin.
