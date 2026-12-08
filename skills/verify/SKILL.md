---
name: verify
description: "Cold cross-family verification of stated intent with risk tiers, real-path execution, semantic UI review, authenticated production smoke, and a separate simplicity grade."
expires: 2027-01-20
review_on_model_gen: true
---

# Verify

## Risk tiers and required evidence (D-192)

Choose and record the highest tier triggered by the diff and failure model. Reassess it when scope or risk changes.

- **Lite** applies to docs, intent, copy-only changes and pure refactors. Audit the diff and run relevant schema and test checks. For shipped copy, read it in its rendered context and record the walkthrough and screenshots. Exercise any runtime path the refactor touches through its normal interface.
- **Standard** applies to scoped product features and UI slices. Walk through the changed journey on the real running app. For UI, use headed Chrome at `1440×900` and `390×844`, verify `0px` horizontal overflow, record a walkthrough video, and capture and inspect screenshots at both sizes. For CLIs, APIs and daemons, use the actual installed or deployed interface. Perform semantic UI review where applicable and verify the live release after deploy.
- **Adversarial + Live + Quint** applies to auth, billing, production deploy or Wrangler config, AI agent guardrails or prompt injection, and schema or D1 migrations. Add applicable defensive checks for prompt injection resistance, authorization enforcement and fail-closed configuration. State and check formal Quint invariants for the affected safety properties. Verify the live release with authenticated smoke checks for protected routes.

**Semantic UI review.** The cold cross-family Verifier reads the actual rendered explanations, answers, links and copy against the user's task, then inspects desktop and mobile captures as a skeptical end user. Look for leaked prompt or grading rubric text, off-topic answers or links, broken brand marks, placeholder copy and awkward layouts. DOM assertions and unit tests support this judgment. Passing either alone is insufficient.

**Production smoke after every deploy, at every tier.** Request the real production URL using a service token or authenticated session when Access-gated. Assert that the live `/healthz` reports readiness and the expected deployed `release` or `build_sha` from the deploy record. Assert HTTP 200 and expected application responses on the primary routes. Require zero 5xx responses or Access misconfiguration during the smoke, including `access_not_configured`. Record the URL, expected and observed identity, and route results without credentials.

**Hard gate.** Missing required evidence blocks a passing verdict. Pre-merge proof can cover the candidate. Keep release verification pending until the post-deploy smoke runs and passes. Fixtures, auth bypass settings, scripted checks and summaries cannot substitute for required real-path execution or semantic review.

## The primitive

The Verifier independently reproduces proof of stated intent from the acceptance criteria, Active Folio, diff and evidence. Use a reviewer from a different model family and withhold the builder's rationale. Scope checks to the real operating contract and route refactoring, redesign and recompilation to their own passes.

## Before reviewing

Write down three things; a verdict without them is not a verdict.

- **Intent** — the acceptance criteria and the Active Folio lines this change claims to satisfy.
- **Failure model** — two or three lines derived from the real operating contract: who runs it, how many writers, what is at stake, which failures the intent names. A single-operator CLI must survive a crash mid-write; it need not survive a hand edit racing an in-flight request. A multi-tenant ledger puts concurrency, idempotency and tenant isolation in scope. Proportion is the point: test what this system will actually meet.
- **Pass number** — taken from the brief, with the earlier verdicts (verdicts only, not builder argument). Each pass knows where it sits on the curve.

## Axis 1 — Real-path proof (blocking)

Exercise the path users take and compare expected with observed behavior. Four classes of finding block:

1. An acceptance criterion is not met.
2. A regression on a normal path, or on a failure mode inside the stated failure model.
3. A security, secret, data or isolation leak.
4. Proof that is missing, fabricated or does not reproduce, including missing D-192 execution.

Every blocking finding carries its reproduction — exact command or steps, expected versus observed — and names the intent or failure-model line it violates. For missing proof, name the required journey and the step that was skipped or could not run.

**Scope rendered checks; claim only what ran.** A visual or copy check names its region — a selector or pixel box — and keeps the footer and page chrome inside it, because a crop that ends above the footer cannot see a duplicated or missing legal line. It reads text inside embedded third-party panels as well (iframes, shadow roots, vendor components): a builder can pass a copy rule by moving the forbidden sentence into a widget's localization subtitle. Map each acceptance criterion to the check that exercised it; a criterion no check touched is reported unverified, and claiming it real-path verified is proof that does not reproduce (class 4). Tests that assert UI prose sentences rather than behavior and wiring are Axis 2 tautologies.

**Time the proof.** Wall-clock time is evidence, and passing tests are not enough when duration is wildly out of proportion to the change's scope. Note how long `boot`, `build`, `test` and `verify` take as you reproduce them, and report any that is disproportionate — a 50-minute test suite on a 10-line fix, traced to a disk fsync on every write — with the measurement, even when everything is green. It blocks only as class 2, when the change itself introduced the slowdown on a normal path; a slowdown that was already there is a follow-up Spark, not a reason to hold the change.

## Axis 2 — Simplicity (counter-pressure)

Grade the diff's effect on design: **deeper**, **neutral** or **shallower**, with file references. Scope it to what this diff touched; structural debt elsewhere becomes a Spark for the next scheduled `reflect` pass, not a request to rewrite it here. Look for defensive code against failures outside the failure model, shallow layers that only forward calls, speculative compatibility shims and flags with no caller, tests that mirror the implementation (asserting mocks were called, snapshotting source, restating constants) instead of observable behavior, duplicated logic, and growth out of proportion to the behavior added. Recommend deletions as readily as additions.

Apply the axis to the review itself: before asking for a guard or a test, name the failure-model line it defends and the smallest change that would satisfy it. If neither exists, it is not a finding. Axis 2 never blocks alone — taste as an open-ended gate rebuilds the gradient this skill removes — but it is always graded and always visible.

## Convergence cap

Safety takes precedence over the cap: a real security, secret, data or isolation leak blocks at every pass — pass 1, pass 2 and pass 3 onward — whether the change introduced it or it was already there. Failure-model scope does not narrow it either: a real leak may cite this safety rule directly as the line it violates, even when the written failure model omitted that boundary. Missing required evidence under D-192 also blocks at every pass. Nothing below narrows either rule.

- **Pass 1** — full review on both axes; any of the four `FAIL` classes may block.
- **Pass 2** — confirms the pass-1 blockers are closed and that the fixes neither regressed nor bloated. New blockers only for a leak, or where a fix introduced a blocker.
- **Pass 3 onward** — beyond D-192, blocks only on a reproduced catastrophe: a real security, secret, data or isolation leak; loss or corruption of real data; or core user behavior completely broken or unusable. A minor or cosmetic mismatch — label punctuation, wording, a narrower edge case — goes to `PASS_WITH_MINOR_FINDINGS` or a follow-up Spark, never another blocking pass.

At every pass, an edge case outside the failure model is never blocking. If the failure model itself looks wrong, that is a question about intent for the human operator, raised as a Spark — not a patch loop.

## Verdict format

The first line is exactly one of three values; the rest follows this shape.

```
VERDICT: PASS | PASS_WITH_MINOR_FINDINGS | FAIL
Intent: <one-line stated intent>
Pass: <n> · Tier: <risk tier and trigger> · Failure model: <one line>

## Axis 1 — Observed on the real path
<what ran, exact commands or steps, what was seen>
Wall-clock: <boot, build, test and verify durations as run; flag any out of proportion to the change>

## Axis 2 — Simplicity & architecture
Depth: deeper | neutral | shallower — <why, with file references>

## Findings
### Blocking
- <claim> — repro: <steps> — expected / observed — violates: <intent, failure-model line or standing rule>
### Follow-up Sparks / Minor
- <claim> — <smallest fix, preferably a deletion>
```

`FAIL` if and only if Blocking is non-empty; `PASS_WITH_MINOR_FINDINGS` if only the second list has items; `PASS` if both are empty.

## Receiving a verdict

Fix every blocking finding at its root. Take a minor finding now only when it deletes code or is trivially small; log the rest as Sparks. Never add a test that restates the implementation, or a guard for a failure outside the model, just to quiet a reviewer — say why and leave it for the human operator to decide.
