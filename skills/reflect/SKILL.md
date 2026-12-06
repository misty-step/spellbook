---
name: reflect
description: "Five compounding maintenance loops run on a cadence by a cold reader: session reflection into skill and rule pruning, verification health checks without tautological tests, a Day-1 entropy audit that deletes duplicate implementations, shallow wrappers and dead shims, learning extraction into atomic active-recall items for the human operator, and harness ablation that proves empirically which skills, rules and design packs earn their place."
expires: 2027-01-20
review_on_model_gen: true
---

# Reflect

Entropy accumulates by default. Every session adds a rule, a test, a guard or a shim; nothing removes them unless a loop does. These five loops are the recurring hygiene that keeps a codebase and its method compounding instead of silting up. Each runs on a cadence, is done by a cold reader that did not produce the work, and ends in one reviewable change — usually with more lines deleted than added — presented as the `present` skill describes.

## 1. Session reflection → skill and rule pruning

After a significant session or a batch of runs, turn repeated friction into the smallest durable fix and retire what no longer earns its place. Extraction, triage, graduation and measurement belong to the `trace-mining` skill; this loop adds the **deletion test**: a standing rule or skill paragraph stays only if removing it changes behavior on a recent real task. Re-run one such task without it — an `omit-rule` or `omit-skill` arm, as the `harness-experiments` skill describes; if a current model does as well, delete it.

## 2. Verification health check

Run the real-path verification against the current build and ask whether it still exercises what users actually do. Fix or remove flaky and slow checks, delete tests that mirror the implementation, duplicate another check or cover removed behavior, and add coverage only for failure modes the intent names. Prove each surviving check still bites: a deliberately broken build must fail it — a check that passes on a broken build is not a check. Keep the suite inside its time budget.

## 3. Entropy audit

Ask: *if this were day one, with every requirement we know today, would we build it this way?* Scan for duplicate implementations of one idea, layers that only forward calls, flags and compatibility shims whose callers are gone, configuration nobody sets, and modules whose interface is as large as their implementation. Back each claim with evidence — a snapshot from the `project-anatomy` skill shows depth and churn at a glance. Rank by cost and ship the top few as deletions with their callers migrated, not as a report.

## 4. Learning extraction

A session that discovered why one design beat another, or how a system really fails, leaves the human operator smarter only if the insight is captured. Pick the few high-leverage architectural insights and tradeoffs from recent work and turn each into an atomic active-recall item — one question, one answer, a link to the evidence — for the operator's spaced-repetition tool. Few and durable: no trivia, no secrets, nothing a search answers faster.

## 5. Harness ablation and empirical pruning

The deletion test above asks whether one rule still earns its place. Ablation asks it continuously and with numbers, so the harness — skills, rules, prompts, design packs, model routing — shrinks to what measurably helps instead of growing by accretion. Arms, the never-ablated floor and the ledger fields belong to the `harness-experiments` skill; this loop is the cadence that runs them and acts on what they show.

- **One variable per delta, on routine work.** Omit one skill, drop one rule, swap one design-skill pack or one model route, on work that would run anyway. A design or UI delta runs as a two-arm arena with the `design-exploration` skill's `arena.mjs` (`--config control --config minus:<rule>`), so the owner's blind pick lands in the same durable ledger. A two-arm delta never stands in for the three-arm Design Arena that new visual design requires — a new product UI surface, a redesign or a visual-system change — and a plain documentation or reference page that reuses the locked site layout and tokens (even when refactored into a page-local Astro component) needs no arena; when the work under test introduces new visual design, the delta rides inside that arena as two of its three arms (house control, single-variable treatment, plus a distinct challenger) and the control-against-treatment ranking is the ablation result.
- **Judge blind, on outcomes.** Grade arms on what the work is for — Verifier verdict on the real path, passes used, lines added, wall-clock, the blind pick — never on compliance with the removed text.
- **Decide on accumulated evidence.** No measurable loss across several independent tasks: delete in one reviewable change that cites the ledger. Reliable loss: keep, and note which outcome it protects. A challenger that keeps winning: promote it and retire the incumbent. Nothing is deleted on one anecdote, and nothing is kept on habit.
- **Track harness size** over time beside outcome quality; size should fall or hold while quality holds or rises.

## Cadence

| Loop | When | Hands back |
| --- | --- | --- |
| Reflection and pruning | After large sessions or weekly | Graduated checks and deleted rules |
| Verification health | Weekly, and after big refactors | A leaner suite that still fails on broken builds |
| Entropy audit | Monthly, or before a recompile | Merged deletions with migrated callers |
| Learning extraction | After sessions that taught something | A handful of recall items |
| Harness ablation | Continuously on routine work; tallied weekly | Ledger-backed deletions and promotions |

Measure each loop by what it removes and whether the targeted friction recurs. A loop that only ever adds is not hygiene; revise or drop it.
