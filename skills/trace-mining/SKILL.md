---
name: trace-mining
description: "Mine session transcripts, human corrections, and agent traces for recurring failure shapes; triage by leverage; graduate patterns into deterministic checks, sharper skill rules, or deletions; and measure recurrence."
expires: 2027-01-22
review_on_model_gen: true
---

# Trace mining

Guided by [Six Foundations](../foundations-lens/SKILL.md) (**Signal vs. Noise** and **Subtraction-First / Bitter Lesson**), turn repeated operator corrections and harness stalls into deterministic checks, sharper rules, or deletions of obsolete scaffolding.

- **Read raw sources.** Inspect redacted raw transcripts, review rejections, friction logs, postmortems, tool traces, and human-rewritten diffs — never summaries. Quote only minimal evidence and link the rest.
- **Extract by failure shape.** Cluster rejections (UI/copy/visual), repeated human corrections, tool/harness stalls (hangs, retries, context blowouts), and hand-rebuilt recurring flows. For each cluster, record a one-line pattern name, count and spread, 2–3 excerpts, and the first divergence point (Execution Route Map from `present`).
- **Triage by leverage.** Ignore one-offs; graduate only patterns that recur across sessions, cost real attention or rework, and have an actionable root cause. Rank by `frequency × cost × fixability` and fix the shared root beneath surface symptoms.
- **Graduate — and subtract.** Pick the smallest durable artifact in order:
  1. **Deterministic check** (lint, test, script, hook) whenever a machine can catch it.
  2. **Sharper skill rule** (1–2 portable sentences stating the invariant, *why*, and a concrete counterexample in the owning skill — never incident/project specifics or new playbooks).
  3. **Pruned or reshaped workflow** (delete the stalling step, wrap a repeated sequence into a script, or fix the default).
  In the same change, delete rules and guards proven obsolete or absorbed by stronger models.
- **Measure on a cadence.** Name the recurrence signal for each graduated artifact in a ledger outside always-on context. Run weekly or after major batches as a cold reader (`present` the clusters, graduations, and deletions in one reviewable diff). If a failure recurs, revise or remove the fix instead of stacking another rule; use single-variable `harness-experiments` arms when recurrence alone is ambiguous.
