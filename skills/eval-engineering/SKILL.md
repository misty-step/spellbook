---
name: eval-engineering
description: "Use when designing, calibrating or running evals or A/B comparisons: error analysis before rubrics, binary trajectory and state grading, judge calibration, mutation testing, paired single-variable experiments, and treating harness rules and skills as falsifiable hypotheses."
prevents: "Rubrics invented before anyone read a failure, judges that grade plausible prose instead of what happened, uncalibrated scores trusted as truth, suites that stay green in a broken world, and single noisy rollouts promoted to conclusions."
owner: Misty Step
source: "Owner-directed, 2026-12-02: frontier agentic evaluation practice (error analysis, trajectory and state grading, judge calibration, mutation testing, pass@k and pass^k reliability, eval-driven development). Authored in this repository; no upstream text copied."
expires: 2027-01-20
review_on_model_gen: true
category: verification
---

# Eval engineering

An uncalibrated eval produces confident noise. Apply the [Foundations lens](../misty/references/foundations-lens.md) (Subtraction-First, Signal vs. Noise, Real Human-Eyes Proof) across one measurement engine serving three rings: **Product** (in-app AI features on redacted sessions), **Agent Experience** (cold drivers given only public CLI/API/docs/UI surfaces), and **Factory** (orchestrators, builders, verifiers, skills, and design loops). trace mining feeds raw failures, `harness-experiments` runs one-variable arms, and `verify` proves single changes.

## 1. Error analysis before graders

Start from traces, never a list of virtues. Sample 30–50 real failing or suspect traces (transcripts, tool calls, diffs, final state). **Open-code** one plain note naming the first point of failure per trace, then **axial-code** into counted failure modes until new traces stop adding modes. Target the top modes explaining 60–80% of failures — turning mechanical modes into deterministic scripts instead of LLM evals.

## 2. Grade trajectory and state, not prose

Final summaries are the least reliable artifact. Assert on tool calls, exit codes, files written, state changes, and running outputs:

- **Deterministic first:** check state, schemas, exit codes, diff scope, and forbidden calls in code. Never use brittle substring/regex graders that pass negations.
- **Binary cross-family judges:** one strict `PASS`/`FAIL` criterion per mode with quoted evidence (never 1–5 Likert scales). Run a fresh cross-family judge — or standalone calibrated `gemini-decision-1 --boundary dispatch|design|proof` for structured yes/no invariants — hiding builder rationale and expected outcome.

## 3. Calibrate judges and test brittleness

Treat every automated judge as a classifier:

- **Human-labeled split:** label traces `PASS`/`FAIL` by hand into prompt examples, a dev set, and a held-out test set touched once per revision.
- **Report held-out TPR & TNR** (with failure as the positive class) against pre-set floors. Estimate true pass rate from observed pass rate `p` via `(p + TPR − 1) / (TPR + TNR − 1)` (only when `TPR + TNR > 1`), clipped to `[0, 1]` with a joint bootstrap CI over traces and labels; if too wide to act on, mark the judge unfit.
- **Tri-state routing & perturbations:** calibrate pass/fail probability thresholds in `gemini-decision-1` (`--pass-threshold`, `--fail-threshold`) so mid-band results exit `ESCALATE` to a full cross-family human-eyes review. Perturb tool names, option order, and phrasing while holding behavior fixed to measure brittleness, and recalibrate monthly or whenever models/tasks shift.

## 4. Mutation-test evaluators

Inject realistic defects (dropped state writes, swallowed errors, broken routes, copy contradictions) into a disposable copy of the target. Every eval and verifier must kill its seeded mutants while passing the known-good control; fix or delete any grader that stays green on broken behavior.

## 5. Respect non-determinism

Single-rollout `pass@1` deltas are noise:

- **Pick the right multi-trial metric:** `pass@k = 1 − C(n−c, k) / C(n, k)` for human-retriable flows; `pass^k = C(c, k) / C(n, k)` for autonomous gates.
- **Paired one-variable A/B arms:** run identical tasks under the same harness revision differing by one variable, graded blind. Pre-commit sample size and minimum worthwhile effect.
- **Match test to estimand:** use a **paired bootstrap CI** (resampling whole tasks) for mean paired deltas on continuous/multi-trial metrics (`pass@k`, `pass^k`, latency, cost); reserve the **exact sign test** strictly for single binary `0`/`1` paired outcomes. Promote or prune only when the effect clears the threshold and the interval/test excludes zero.

## 6. Immutable records & dual suites

- **Append-only raw records:** log task, revision, ablated variable, seed, full trace, final state, timings, cost, and raw grader verdicts (secret/PII-redacted at write time). Never edit raw records; store dated conclusions separately so recalibrated judges can re-grade history cheaply.
- **Capability vs. regression suites:** capability evals target unachieved behavior (starting low and climbing); solved cases holding under `pass^k` graduate into the blocking regression suite (~100% expected). Every human operator correction becomes a regression case. Keep a held-out slice untouched during tuning, and flag suites with lapsed calibration as stale rather than green.

## References (load on demand)

- [`references/experiment-designer.md`](references/experiment-designer.md) — When choosing between harnesses, models or skills: a paired single-variable A/B with preserved evidence.
- [`references/harness-experiments.md`](references/harness-experiments.md) — When a rule, skill or orchestration layer might be dead weight: run ordinary dispatches as falsifiable harness experiments and prune what stops earning its keep.
