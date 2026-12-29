---
name: empirical-research
description: "Investigate technical unknowns using primary sources, disproof prototypes, and controlled ABBA experiments with honest uncertainty instead of guesswork. Not for: database architecture comparisons, routine file edits, UI visual styling, or running production code reviews."
tier: decide
category: research
metadata:
  bucket: positive-craft
  tier: decide
---

# Empirical research

Treat model memory as an unverified hypothesis, never as a source.

## Method

- **Primary sources first.** Check live documentation, upstream source code, RFCs, git history, runtime flags, and direct command output before stating behavior, limits, or versions.
- **Falsifying prototypes before architecture.** Before committing to a library, protocol, or design, build the smallest runnable spike designed to break your riskiest assumption on real inputs, quotas, and latency constraints.
- **Controlled paired and ABBA measurements.** Compare alternatives on identical tasks, inputs, and environments. Randomize arm labels or interleave runs (`A-B-B-A`) to cancel cache warming, drift, and ordering bias.
- **Honest uncertainty.** Separate directly observed facts, reproduced measurements, and inference. State sample size (`n`), failure modes, skipped paths, and what remained untested. Never round `0/n` failures to "0% error" or hide inconclusive trials.

## Decision boundary

Stop researching once an experiment falsifies the bad option or yields enough live evidence to take a reversible step. Further reading without a falsifiable question is procrastination.
