---
name: verify
description: "Use before calling any change done: act as the intent's real user on the live artifact, try to break what this intent promises, and return PASS or FAIL with observed proof; block only on broken promises, security or data flaws, or regressions this change introduced; size the checks to the blast radius; release watch and security review on demand."
expires: 2027-01-20
review_on_model_gen: true
category: verification
---

# Verify

**Goal:** given an intent and a live preview or artifact, act like the real user the intent describes, try hard to break what **this intent promises**, and report `PASS` or `FAIL` with concrete observed proof.

Proof comes from using the real running thing: a live endpoint, an installed CLI, a rendered page. Mocks, summaries, green CI and the builder's account are not proof. When you can, have someone other than the builder (ideally another model family) do the breaking, starting from the intent and the artifact, not the builder's reasoning.

## What blocks

`FAIL` only for:

- a promise in this intent that is broken, missing or unproven on the real artifact;
- a security, auth, secret or data flaw: leaks, broken isolation, lost or corrupted data;
- a regression this change introduced.

Everything else is non-blocking follow-up: pre-existing UI or hygiene debt, legacy chrome the change did not touch, style preferences, hypothetical edge cases outside who actually runs the system. Record it in one line each and move on. Never send a targeted change into retry loops over debt it did not create. To tell the two apart, check the same path on the base revision.

## Size the checks to the blast radius

Choose the checks the change needs. There is no fixed ritual.

- **Backend, API, scorer, config:** call the real live endpoints or run the real inputs and read the outputs. That is minutes of work. Skip browser walkthroughs, video and external crawls unless the intent asks for them.
- **UI and UX:** look at the real rendered behavior the change touches, in light and dark and at desktop and mobile widths, and run `node skills/design/scripts/slop-check.mjs` and `node skills/design/scripts/audit.mjs` clean on the changed surface.
- **Docs and copy:** read the rendered text in context and run the repository's checks.
- **Auth, billing, migrations, deploys, AI guardrails:** try to get around the boundary on purpose. Load the references below when they apply.

## Report

```
VERDICT: PASS | FAIL
Intent: <one line>
Proof: <what you did on the real artifact and what you observed, for each promise>
Blocking: <broken promise, flaw or introduced regression, with repro: steps, expected vs observed> | none
Follow-up: <pre-existing or out-of-scope friction, one line each> | none
```

Fix blockers at the root. Fixes that are pure deletions can go in now.

## References (load on demand)

- [`references/release-watch.md`](references/release-watch.md): after merge, follow the change through deployment, check the live build identity, and walk one real user journey.
- [`references/security-audit.md`](references/security-audit.md): when a diff crosses a trust boundary or someone claims a vulnerability, do an evidence-backed review.
