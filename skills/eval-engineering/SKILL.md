---
name: eval-engineering
description: "Design, calibrate, and operate evals for in-app AI features, cold agent drivers, and factory harnesses: failure-first error analysis, trajectory/state grading, calibrated gemini-decision-1 judges, mutation testing, and paired statistics."
prevents: "Rubrics written before reading failures, prose-graded traces, uncalibrated judges trusted as truth, suites green in broken worlds, and noisy single-rollout conclusions."
owner: Misty Step
source: "Owner-directed, 2026-12-02: agentic evaluation practice (error analysis, trajectory/state grading, judge calibration, mutation testing, pass@k/pass^k, eval-driven development)."
expires: 2027-01-22
review_on_model_gen: true
---

# Eval engineering

**An uncalibrated eval produces confident noise.** Apply [Six Foundations](../foundations-lens/SKILL.md) — especially **Signal vs. Noise**, **Subtraction-First**, and **Real Human-Eyes Proof** — across one evaluation engine covering three rings:

- **Product ring:** in-app AI features (redacted real traces; grade returned/written state).
- **Agent Experience ring:** cold agents given only the public CLI, API, docs, or UI to finish a human goal (grade end state, dead ends, retries, and authorization adherence; fix recurring friction in the tool itself).
- **Factory ring:** orchestrators, builders, verifiers, skills, rules, and design loops (ablated one variable at a time via `harness-experiments`, with `trace-mining` supplying failures and `verify` proving real-path changes).

## 1. Read failures before writing graders

Start from real traces, never an invented list of virtues.

- **Sample 30–50 real traces** (transcripts, tool calls, diffs, final state) from actual work.
- **Open-code first:** write one plain note per trace naming the first thing that went wrong before creating categories.
- **Axial-code second:** cluster notes into failure modes, merge duplicates, count frequencies, and target the top modes explaining 60–80% of failures. Graduate mechanical failures into deterministic checks instead of LLM evals.

## 2. Grade what happened, not what was said

- **Assert on trajectory and end state:** tool invocations, exit codes, files/records modified, and live system behavior — never trust the agent's closing summary.
- **Deterministic checks first; calibrated binary judges for the rest.** Use one binary (`PASS`/`FAIL`) judge per failure mode with evidence quotes — never uncalibratable 1–5 Likert scales or brittle keyword/substring checks that pass negations.
- **Standalone `gemini-decision-1` + cross-family escalation.** Use standalone `gemini-decision-1` (`bin/gemini-decision-1 --boundary dispatch|design|proof`) with plain-English yes/no invariants and dual thresholds (`--pass-threshold`, `--fail-threshold`) to screen at scale and automatically escalate uncertain mid-band items (exit code `3`) to a cold, cross-family human-eyes judge that never sees builder rationale.

## 3. Calibrate judges and test brittleness

- **Hand-label truth** into prompt examples, a dev split, and an untouched held-out test split.
- **Report held-out TPR and TNR** (with failure as the positive class; fix minimum targets up front). Correct observed pass rate `p` via `(p + TPR − 1) / (TPR + TNR − 1)` clipped to `[0, 1]` when `TPR + TNR > 1`, bootstrapping traces and labels together. If the interval is too wide to act on, reject the judge as unfit.
- **Perturbation test & cadence.** Paraphrase inputs, reorder options, or reformat output while holding behavior fixed; moving verdicts expose brittleness. Recalibrate whenever the judge, model, or task mix changes (at least monthly for continuous suites); mark lapsed calibrations stale, never green.

## 4. Evaluate the evaluators (mutation testing)

Inject realistic seeded defects (dropped write, swallowed error, broken route, deleted assertion, contradicting copy) into disposable copies of the target scenario. Every eval and verifier must kill its mutants while passing the known-good control. Record the kill rate; fix or delete graders that stay green in a broken world.

## 5. Respect non-determinism and paired statistics

- **Pick the deployment metric over `n` trials (`c` successes):** `pass@k = 1 − C(n−c, k) / C(n, k)` for human-retriable workflows; `pass^k = C(c, k) / C(n, k)` for autonomous agents and gates.
- **Paired one-variable A/B arms:** run identical tasks under the same harness revision differing only in the target variable, graded blind. Pre-declare minimum detectable effect and trial count (near 50%, 100 trials still carry ~5pt standard error).
- **Match test to estimand:** use a **paired bootstrap CI** (resampling whole tasks) for continuous/multi-trial deltas (`pass@k`, `pass^k`, latency, cost) — never a sign test there, which hides large losses behind many tiny wins. Reserve the **exact sign test** strictly for binary `0`/`1` paired outcomes. Promote or delete a skill/rule only when the paired delta clears the threshold and its confidence interval excludes zero.

## 6. Immutable evidence and dual suites

- **Append-only raw records:** store task, revision, ablated variable, seed, redacted trace, final state, timings, cost, and raw grader verdicts with grader revision so improved graders can re-score history cheaply. Keep dated conclusions separate; supersede, never overwrite.
- **Capability evals climb; regression evals hold.** Write capability evals before tuning (expecting low initial pass rates), graduate solved `pass^k` cases into blocking regression suites (~100% expected), turn every operator correction into a regression case, and protect an untuned held-out slice.
