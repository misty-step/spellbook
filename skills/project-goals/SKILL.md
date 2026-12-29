---
name: project-goals
description: "Measure real studio outcomes across projects and subsystems using approval-to-live median, rework ratios, infra breakage, Simulacra walkthrough video, and zero-work guards instead of vanity metrics. Not for: release verification, offline benchmarks, paired harness evals, reviewing pull requests, or profiling hot loops."
tier: decide
category: method
metadata:
  bucket: positive-craft
  tier: decide
---

# Project goals

Measure what changes reality for users and operators. Reject vanity metrics—commit counts, lines changed, test-file volume, or self-reported confidence.

## Primary outcome signals

- **Approval to live median.** Wall-clock median from goal approval to verified production availability. Fast feedback loops beat batched releases.
- **First-pass rate.** Share of shipped slices that pass independent verification without rework. Low first-pass rate signals missing contracts, unclear scope, or weak local proof.
- **`INFRA_BROKEN` rate.** Fraction of runs halted by broken sandboxes, flaky harnesses, stale environments, or missing credentials. Track and fix infra breakage as a top-priority defect; never bury it in blind retries.
- **Live Simulacra MP4 proof.** End-to-end recorded walkthroughs exercising the live deployed product as a real user. Static mocked screenshots and green unit logs do not prove live user flows.
- **Zero-work guards.** Cheap deterministic checks that prove an agent or scheduled run exited cleanly when nothing changed, preventing wasted tokens and churn.
- **Blinded eval lift.** Paired outcome gains judged blind to which skill, prompt, or model produced each result, always paired with token-budget delta.

## Reporting discipline

- Pair every rate with its exact sample size (`k/n`) and uncertainty interval. With zero observations, report "no data"—never extrapolate from an empty or single-sample run.
- When a metric stops tracking real user value, retire the metric before anyone optimizes for it.
