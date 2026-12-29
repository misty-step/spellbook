---
name: perf-analysis
description: "Diagnose latency, memory, and cold-load bottlenecks using hardware or runtime counters and interleaved ABBA benchmarks with strict regression gates. Not for: release rollout verification, speculative code refactoring, offline LLM evals, or visual layout critiques."
tier: ship
category: verification
metadata:
  bucket: positive-craft
  tier: ship
---

# Performance analysis

Never optimize without a live measurement that proves where time or memory actually goes.

## Discipline

- **Live hardware and runtime counters.** Profile on the real runtime with real payloads—CPU/allocation profiles, hardware counters (`perf`), Chrome trace waterfalls, TTFB, and peak RSS. Reject intuition-driven micro-tweaks.
- **Interleaved ABBA runs.** Measure baseline (`A`) and candidate (`B`) in interleaved `A-B-B-A` order on the same host and thermal state to cancel background noise, JIT warmup, and cache drift. Report median, p95, spread, and `n`.
- **Memory and cold-load gates.** Hold explicit ceilings on cold-start latency, transfer/bundle size, and peak RSS or heap retention. Faster warm throughput never excuses a cold-load regression or memory leak.
- **Perf Demon discipline.** Fix the single dominant bottleneck in the profile, verify the win survives end-to-end measurement, and immediately revert any change that adds complexity without clear, reproducible gain.
