---
name: reflect
description: "Use after a significant session, operator correction or on a maintenance cadence: cold-reader retro of the transcript, trace mining for recurring failures, and five pruning loops that graduate lessons into checks or deletions."
expires: 2027-01-20
review_on_model_gen: true
category: reflection
---

# Reflect

Entropy accumulates by default; apply Subtraction-First ([Foundations lens](../misty/references/foundations-lens.md)) through five recurring maintenance loops. A cold reader who did not produce the work runs each loop on cadence and hands back one reviewable change — typically deleting more lines than it adds ([present](../present/SKILL.md)).

1. **Session reflection → skill & rule pruning** *(after large sessions or weekly)*: Mine repeated friction via [trace mining](references/trace-mining.md) and apply the **deletion test** — keep a rule or skill paragraph only if omitting it (`omit-rule` / `omit-skill` in [harness experiments](../eval-engineering/references/harness-experiments.md)) degrades outcomes on a recent real task.
2. **Verification health check** *(weekly and after major refactors)*: Run real-path checks against the current build, delete flaky/tautological/copy-freezing tests, keep the suite inside its time budget, and prove surviving checks still catch seeded broken builds.
3. **Day-one entropy audit** *(monthly or before a recompile)*: Ask *would we build it this way on day one?* Using [project anatomy](../present/references/project-anatomy.md), find duplicate implementations, forwarding layers, dead shims, and shallow modules; ship the highest-cost deletions with migrated callers rather than a report.
4. **Learning extraction** *(after sessions with real discoveries)*: Turn a few high-leverage architectural insights into atomic active-recall items (one question, one answer, evidence link) for the operator — no trivia or secrets.
5. **Empirical harness ablation** *(continuously on routine work; tallied weekly)*: Drop one skill, rule, or pack per run on ordinary tasks (for UI deltas, run a two-arm `arena.mjs` comparison, or include it inside a required three-arm arena alongside a distinct challenger). Judge blind on real outcomes (verdict, passes, LOC, wall-clock, blind pick), delete what shows no loss across several tasks, promote consistent winners, and track harness size downward as quality holds or rises.

Measure each loop by what it removes and whether targeted friction stays gone; a loop that only adds is broken.

## References (load on demand)

- [`references/session-retro.md`](references/session-retro.md) — After a significant session or correction: read the transcript as untrusted data through seven environment lenses; hand back Accepted, Rejected and Backlog buckets.
- [`references/trace-mining.md`](references/trace-mining.md) — On a cadence: mine transcripts, corrections and traces for recurring failures and graduate them into checks, sharper rules or deletions.
