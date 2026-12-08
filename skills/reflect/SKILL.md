---
name: reflect
description: "Five Subtraction-First maintenance loops run on a cadence by a cold reader: skill/rule deletion testing, verification health checks, Day-1 entropy audits, active-recall learning extraction, and empirical harness ablation."
expires: 2027-01-22
review_on_model_gen: true
---

# Reflect

Entropy accumulates by default; every session adds scaffolding unless a loop removes it. Grounded in [Six Foundations](../foundations-lens/SKILL.md) (**Subtraction-First / Bitter Lesson**), these five cold-reader loops run on a cadence and land as reviewable changes — usually deleting more lines than they add — presented per the `present` skill.

1. **Session reflection & deletion test.** Pair `trace-mining` graduations with the deletion test: keep a rule or skill paragraph only if removing it degrades a real task (`omit-rule` / `omit-skill` arm in `harness-experiments`). If current models perform just as well without it, delete it.
2. **Verification health check.** Exercise real-path verification against the live build. Remove flaky, slow, or implementation-mirroring tests; confirm every surviving check bites on a deliberately broken build (`eval-engineering` mutation discipline) and stays inside its time budget.
3. **Day-1 entropy audit.** Ask *if this were day one, would we build it this way?* Using `project-anatomy` depth/churn data, find duplicate implementations, pure forwarding layers, dead flags/shims, and shallow modules, then ship the top deletions with migrated callers — not a report.
4. **Learning extraction.** Distill high-leverage architectural tradeoffs and real failure insights into a handful of atomic active-recall items (one question, one answer, evidence link) — zero trivia or secrets.
5. **Continuous harness ablation.** On routine work (`harness-experiments`), vary one skill, rule, pack, or model route at a time and judge blind on real outcomes (verifier verdict, passes, net LOC, wall-clock, blind `arena.mjs` pick — following the arena rules in `design-exploration`). Delete what shows no loss across multiple independent tasks; promote repeated winners; track total harness size over time so complexity shrinks while quality holds or rises.

## Cadence

| Loop | Cadence | Output |
| --- | --- | --- |
| Reflection & pruning | After major sessions or weekly | Graduated checks and deleted rules |
| Verification health | Weekly and after big refactors | Leaner suite proven against broken builds |
| Entropy audit | Monthly or before clean-room rebuild | Merged deletions with migrated callers |
| Learning extraction | After sessions with durable insights | Handful of active-recall items |
| Harness ablation | Continuously; tallied weekly | Ledger-backed deletions and promotions |

Measure each loop by what it removes and whether targeted friction stops recurring. A maintenance loop that only adds is broken.
