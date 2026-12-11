# Trace mining

## Trace mining

Turn recurring operator corrections, harness stalls, and diffs where humans rewrote agent output into smaller, sharper craft — and delete scaffolding that stops earning its keep ([Foundations lens](../../misty/references/foundations-lens.md)).

### 1. Extract from raw sources

A cold reader inspects raw transcripts, review rejections, friction logs, tool-call traces, and rewrite diffs (never summaries), redacting secrets and PII at the source. Cluster by failure shape — UI/copy rejections, restated human instructions, harness/tool stalls, and repeated manual multi-step flows — recording a one-line pattern name, count and spread, 2–3 verbatim excerpts with links, and the first divergence point (Execution Route Map in [present](../../present/SKILL.md)).

### 2. Triage by leverage

Ignore or locally fix one-off bugs. Graduate only patterns that recur across sessions, cost real attention or rework, and have a root cause the method can move. Rank by `frequency × cost × fixability` and take the top few, collapsing shared root causes under one fix.

### 3. Graduate and subtract

Pick the smallest durable artifact, preferring the earliest fit:

1. **Deterministic check** (lint, test, hook, script) whenever a machine can catch it.
2. **Sharper skill rule** — 1–2 sentences with the invariant, *why*, and a counterexample inside the owning skill (portable voice, never project/person names).
3. **Pruned or reshaped workflow** — delete the stalling step, wrap a repeated flow in a script, or fix the default.

In the same change, delete obsolete, contradicted, or model-absorbed rules.

### 4. Measure on cadence

Name the cluster signal each fix targets and verify in the next weekly (or post-batch) mining pass that recurrence dropped; if it persists, revise or remove the fix rather than stacking rules. When recurrence alone is ambiguous, run a single-variable arm ([harness experiments](../../eval-engineering/references/harness-experiments.md)). Hand back clusters, graduations, and deletions as one reviewable change ([present](../../present/SKILL.md)).
