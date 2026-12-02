---
name: eval-engineering
description: "Use when designing, auditing or operating evals for agents, harnesses, skills, verifiers or design and copywriting loops: before writing a grader or rubric, before trusting an automated judge's score, before promoting or pruning a skill, rule or scaffold on measured evidence, and whenever an eval suite needs to run continuously across the factory."
prevents: "Rubrics invented before anyone read a failure, judges that grade plausible prose instead of what happened, uncalibrated scores trusted as truth, suites that stay green in a broken world, and single noisy rollouts promoted to conclusions."
owner: Misty Step
sunset: "2027-06-01"
source: "Owner-directed, 2026-12-02: frontier agentic evaluation practice (error analysis, trajectory and state grading, judge calibration, mutation testing, pass@k and pass^k reliability, eval-driven development). Authored in this repository; no upstream text copied."
---

# Eval engineering

**An eval is an instrument, and an uncalibrated instrument produces confident noise.** Agents are stochastic, their prose is persuasive and their failures hide in side effects, so a score is worth exactly as much as the evidence that it moves when, and only when, behavior does. This skill designs and operates those instruments for every agent, harness, skill, verifier and design or copywriting loop.

It is the measurement layer the other loops lean on. The `trace-mining` skill supplies raw failures, the `harness-experiments` skill runs one-variable arms on ordinary work, and the `verify` skill proves one change on the real path. Eval engineering makes the graders those loops read trustworthy.

## 1. Read failures before writing graders

A rubric written before anyone has read a failure measures the author's imagination. Start from traces, never from a list of virtues.

- **Sample 30–50 real traces** that went wrong or look suspect: full transcripts, tool calls, diffs, final state. Prefer the real distribution of work over hand-picked showcases.
- **Open-code first.** Write one raw note per trace naming the first thing that went wrong, in plain words, before any category exists. Do not grade, score or explain yet.
- **Axial-code second.** Cluster the notes into named failure modes, merge duplicates, split catch-alls, and count. Read on until new traces stop producing new modes.
- **Aim at the top modes.** Build graders for the few modes that explain 60–80% of failures. A mode the method can fix with a deterministic check gets the check, not an eval.

## 2. Grade what happened, not what was said

The final message is the least reliable artifact in a trace. Grade the trajectory and the world it left behind.

- **Assert on trace and state.** Which tools ran with which arguments, exit codes, files written, records changed, requests sent, what the running system now returns. A claimed "tests pass" is checked against the test run.
- **Deterministic first.** Anything a script can check — state, schema, exit code, diff scope, forbidden calls — is checked by a script.
- **Binary judges for the rest.** One judge per failure mode, returning strict `PASS` or `FAIL` with a short reason quoted from the evidence. Never a 1–5 or Likert scale: the midpoints are uncalibratable and drift between runs. A design or copy loop gets the same treatment: one binary criterion per mode ("the headline names the user's outcome"), not "rate the quality".
- **Cold and cross-family.** The judge comes from a different model family than the agent under test, sees the trace, state and criterion only, and never sees the agent's self-assessment or the hoped-for result.
- **No substring graders.** A keyword or regex check passes "the tests do not pass" as readily as "the tests pass". Match structure or state, or use a judge.

## 3. Calibrate the judges and test for brittleness

An automated judge is a classifier and is trusted only after it is measured like one.

- **Label truth by hand.** A human operator labels a set of traces `PASS` or `FAIL` for the judge's one criterion. Split it: a few examples for the judge prompt, a dev set to iterate on, and a held-out test set touched once per judge revision.
- **Report TPR and TNR on held-out labels.** Treating failure as the positive class, TPR is the share of real failures the judge catches and TNR is the share of real passes it lets through. Accuracy alone hides a judge that passes everything when failures are rare. Fix the minimum acceptable TPR and TNR before iterating.
- **Correct the headline rate.** With observed pass rate `p`, the estimated true pass rate is `(p + TPR − 1) / (TPR + TNR − 1)`. Report it with an interval, not the raw judge rate.
- **Perturb the surface, hold behavior fixed.** Rename tools, reorder options, paraphrase the task, reformat the output. A verdict or score that moves under a behavior-preserving change measures brittleness, in the judge or the agent, not capability.
- **Recalibrate on a cadence.** Re-label a fresh sample whenever the judge, the agent's model or the task mix changes, and at least monthly for continuously running judges.

## 4. Evaluate the evaluators

An eval that passes in a degraded world has zero diagnostic value.

- **Seed realistic defects.** In a disposable copy of the target repository or scenario, inject the defects the failure modes describe: a dropped state write, a swallowed error, an off-by-one, a broken route, a deleted assertion, copy that contradicts the spec.
- **Every eval and verifier must kill its mutants.** Record the kill rate per eval. A grader that stays green on a seeded defect is fixed or deleted, never kept as decoration.
- **Check both directions.** The same suite must still pass the known-good control. A grader that fails everything is as useless as one that passes everything.

## 5. Respect non-determinism

On a stochastic agent, a single-rollout `pass@1` delta is noise until shown otherwise.

- **Run k trials per task and pick the metric for the deployment.** `pass@k` (at least one of k trials succeeds) fits human-retriable workflows where a person picks the best attempt. `pass^k` (all k trials succeed) fits autonomous background agents and gates, where every run must hold. From `n` trials with `c` successes: `pass@k = 1 − C(n−c, k) / C(n, k)` and `pass^k = C(c, k) / C(n, k)`.
- **Paired, one-variable A/B arms.** Both arms run the same tasks under the same harness revision, differing only in the variable being tested, and are graded by blind verifiers that cannot see which arm produced a trace. Compare per-task outcomes in pairs, not two pooled averages.
- **Decide the power before running.** Fix the smallest effect worth acting on and the trial count needed to see it. Near a 50% pass rate, 100 trials carry a standard error of about five points; a five-point delta there is not a result.
- **No promotion or pruning on noise.** A skill, rule or scaffold is promoted or deleted only when the paired difference clears the pre-declared threshold. Otherwise the verdict is inconclusive, and more trials or a sharper eval come next.

## 6. Keep raw records immutable and conclusions revisitable

Evidence must outlive the analyst who first read it.

- **Raw records are append-only.** One record per trial: task and input, harness and prompt revision, the exact variable ablated, seed and settings, full trace, outputs, final state snapshot, timings, cost, and every raw grader verdict with the grader's own revision. Redact secrets and personal data at write time; never edit a record after it lands.
- **Conclusions live apart and carry dates.** Analysis entries cite record identifiers, state the method used, and say measured versus inferred. A later reviewer, a recalibrated judge or a new hypothesis re-reads the same raw records and writes a new dated entry that supersedes the old one, never a silent overwrite.
- **Re-grading is cheap by design.** Because raw traces and state are kept, a better grader is re-run over history instead of re-running the agents.

## 7. Capability evals climb; regression evals hold

Eval-driven development keeps two suites with opposite jobs.

- **Capability evals come before tuning.** Write them for behavior the system does not yet have, expecting a low starting pass rate and room to climb. A capability suite that starts near 100% measures nothing new.
- **Graduate what is solved.** A capability case that holds under `pass^k` moves into the regression suite, where the expected pass rate is near 100% and any failure blocks.
- **Every operator callout becomes a regression case.** When the human operator corrects an agent, the corrected behavior becomes a case with the trace that prompted it, so the same correction is never needed twice.
- **Guard the held-out set.** Cases used to tune prompts, skills or judges stop counting as evidence. Keep a held-out slice no one tunes against, and refresh both suites from new failures found through the `trace-mining` skill.

## Operating loop

Run continuously, not once: sample fresh traces, extend the error analysis, recalibrate judges, re-run mutants, and report per suite the pass rate with its interval, judge TPR and TNR, mutant kill rate, and the date of the last calibration. A suite whose calibration has lapsed reports as stale, not green.

## Anti-patterns

- **Rubric first.** Graders written from a list of virtues before anyone read a failure.
- **Prose grading.** Trusting the final message over the trace and the state.
- **Likert soup.** Scores of 1–5 with no calibrated meaning between the ends.
- **Substring graders.** Keyword matches that pass a negation.
- **Trusted-by-default judges.** A judge score with no TPR or TNR behind it.
- **Green in a broken world.** Suites never run against seeded defects.
- **One rollout, one verdict.** Promoting or pruning on a single `pass@1` delta.
- **Edited evidence.** Raw records rewritten to match a later conclusion.
- **Tuning on the test set.** Held-out cases leaked into prompts or judge examples.
