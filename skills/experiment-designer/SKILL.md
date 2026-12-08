---
name: experiment-designer
description: "Design a paired, single-variable A/B experiment and preserve the evidence needed to keep or retire a harness, model, or skill choice."
expires: 2027-01-20
---

# Experiment designer

Ground every experiment in [foundations-lens](../foundations-lens/SKILL.md) (Subtraction-First / Bitter Lesson) and [eval-engineering](../eval-engineering/SKILL.md).

- **Register before launch:** Write the hypothesis, arm values, paired run count, stopping rule, and minimum worthwhile improvement before dispatching. Define primary outcomes: cold cross-family pass rate, wall-clock seconds, net LOC (added minus removed), tokens, dollar cost, and anchored blind visual/qualitative ratings. Count failed runs in the denominator.
- **Change one variable:** Start each pair on the same task and repo commit. Freeze model seat, verifier, inputs, tools, and budget except the single declared variable (e.g., `harness_style: standard` vs. `freehand`). For model comparisons, change only the builder seat and use a verifier from a third model family. Randomize arm order within pairs.
- **Seal the comparison:** Assign blind codenames and keep the arm key private. Under D-192, give a fresh cross-family verifier only the artifact, task, and fixed rubric; strip arm labels from inputs, URLs, metadata, and review cards, and lock ratings before unsealing.
- **Leave an audit trail:** Record the per-run manifest at dispatch (`experiment_variable`, `composed_skills`, `composed_tools`, `context_digest`, `research_citations`) in the experiment ledger. Append paired outcomes, failures, and uncertainty; mark sparse or mixed evidence inconclusive. Periodic pruning reviews use accumulated paired runs to delete scaffolding whose removal preserves outcomes within the registered margin.
