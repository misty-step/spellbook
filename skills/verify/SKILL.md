---
name: verify
description: "Verify intent on the real user path with cold cross-family review, a blocking multimodal UI gate, authenticated production smoke, and a simplicity grade."
expires: 2027-01-20
review_on_model_gen: true
---

# Verify

Have a cold Verifier from a different model family than the builder independently reproduce the proof. Give it the acceptance criteria, Active Folio, diff and evidence. Withhold builder rationale. Record intent with Folio references, the failure model (users, writers, stakes and plausible failures), and the pass number from the brief with earlier verdicts. Route refactoring, redesign and recompilation to their own passes.

## Risk tiers and required evidence (D-192)

Record the highest tier triggered by the diff and failure model. Reassess it when either changes.

- **Lite** covers docs, intent, copy-only changes and pure refactors. Audit the diff and run relevant schema and test checks. Read shipped copy in its rendered context and record the walkthrough and screenshots. Exercise any affected runtime path through its normal interface.
- **Standard** covers scoped features and UI slices. Walk the changed journey on the real running app. Use headed Chrome at `1440×900` and `390×844`, verify `0px` horizontal overflow, record a walkthrough video and pass the vision gate for UI. Use the actual installed or deployed interface for CLIs, APIs and daemons.
- **Adversarial + Live + Quint** covers auth, billing, production deploy or Wrangler config, AI agent guardrails or prompt injection, and schema or D1 migrations. Add applicable defensive checks for prompt injection resistance, authorization enforcement and fail-closed configuration. State and check formal Quint invariants for the affected safety properties. Smoke protected routes with authentication after deploy.

## Cold multimodal vision critic gate

Run this gate before seeding a UI candidate in Verdict and again before merging the production UI revision. Give a fresh cross-family multimodal vision model the brief, expected flows, canonical brand assets, running URL and accepted Verdict winner when one exists. Keep builder identity, rationale and self-critique sealed. The critic inspects actual full-page screenshots at desktop `1440×900` and mobile `390×844` browser viewport sizes and personally exercises the full user flows at both sizes in a headed browser. Capture every route and the states exposed by those flows, including page chrome, footer and embedded panels. DOM booleans, lint results, fixtures and summaries alone never pass this gate.

**Signal-vs-Noise Four-Question Audit.** Read every visible string, badge, nav item and component in context, including rendered explanations, answers and links. Ask all four questions for each item.

1. Is this signal or noise?
2. Does it communicate clearly?
3. What assumed context does it demand?
4. Is it reasonable to assume the reader has that context?

**Browser checks.** Record expected and observed behavior on each route and viewport.

- Open every modal, dialog and drawer. Reopen it for each close path and verify that the `X` button, backdrop click and `Escape` each dismiss it cleanly and return control to the page.
- Navigate every nav route. At each viewport, compare the loaded brand wordmark and header against the baseline route. Assert identical computed `fontFamily` and `fontSize`, and at most `1px` drift in each bounding-box value (`x`, `y`, `width`, `height`).
- Play every video candidate using native controls. Verify it plays unmuted with audible sound on click or play and reject permanently forced mute. Follow the direct **Open video in new tab** link and verify it opens the video.

**Hard auto-rejects at both gates.** Reject any eyebrow text or uppercase kicker above a headline, colored left-border stripes on nav icons or cards, invented or redrawn logos, raw internal IDs in human UI (such as `brexp03179`, job hashes or sandbox IDs), `BCE` or `CE` date labels (use `BC` or `AD`), any failed modal close, a jumping wordmark or header, any failed video check, or unapproved visual, copy or interaction drift from the accepted Verdict winner. Verify logo provenance against the verbatim canonical `brand/BRAND.md` SVGs. Reject raw prompt or rubric leaks and unrendered template tokens.

## Live production after deploy

At every tier, smoke the real production URL. Use a service token or authenticated session on Access-gated and protected routes. Assert that live `/healthz` reports readiness and the expected `release` or `build_sha` from the deploy record. Require HTTP 200 and expected responses on primary routes, with zero 5xx responses or Access misconfiguration, including `access_not_configured`. Read the deployed UI through the user journey for accurate answers, working links, clean copy, and absence of raw rubric text and unrendered template tokens. Record the URL, expected and observed identity, route results and semantic evidence without credentials. Keep release verification pending until this passes. Fixtures and auth bypass do not count.

## Axis 1 — Real-path proof (blocking)

Exercise the path users take. Block for an unmet acceptance criterion, a regression on a normal path or within the failure model, a security, secret, data or isolation leak, or missing, fabricated or irreproducible proof. Missing or failed D-192 evidence, including a vision gate failure, blocks.

Map each criterion to the check that exercised it and mark anything skipped unverified. For rendered checks, cite the region by selector or pixel box and include relevant chrome, footer, iframes, shadow roots and vendor components. Give exact steps, expected and observed results, and the intent, failure-model line or standing rule violated for each blocker. Name the missing step when evidence is absent.

Record `boot`, `build`, `test` and `verify` durations. Flag disproportionate time with measurements. A slowdown blocks when this change introduces a regression on a normal path. Log existing slowdowns as Sparks.

## Axis 2 — Simplicity (counter-pressure)

Always grade the touched design **deeper**, **neutral** or **shallower**, with file references. Look for failure handling outside the contract, forwarding layers, speculative shims, tests that restate copy or implementation, duplication and growth out of proportion to the behavior. Recommend deletions as readily as additions. Before asking for a guard or test, name the failure-model line and the smallest correction. Log unrelated debt as a Spark for `reflect`. This axis alone cannot block.

## Convergence cap

Security, secret, data and isolation leaks block every pass, including pre-existing leaks and those outside the written failure model. Missing or failed D-192 evidence and UI hard rejects block every pass. For other findings, use the cap below and treat edges outside the failure model as nonblocking. If the failure model is wrong, raise a Spark for the human operator.

- **Pass 1** — review both axes and report all blockers.
- **Pass 2** — confirm closure without regressions or bloat. New blockers must be introduced by a fix or covered by an every-pass rule.
- **Pass 3 onward** — block on every-pass rules or reproduced catastrophes such as real data loss or corruption or unusable core behavior. Send minor mismatches to `PASS_WITH_MINOR_FINDINGS` or a Spark.

## Verdict format

Start with exactly one of the values shown on the first line. Use `FAIL` when Blocking has entries, `PASS_WITH_MINOR_FINDINGS` when only the minor list has entries, and `PASS` when both are empty.

```
VERDICT: PASS | PASS_WITH_MINOR_FINDINGS | FAIL
Intent: <one-line stated intent>
Pass: <n> · Tier: <risk tier and trigger> · Failure model: <one line>

## Axis 1 — Observed on the real path
<steps, observations, captures and walkthrough>
Wall-clock: <boot, build, test and verify durations as run>

## Axis 2 — Simplicity & architecture
Depth: deeper | neutral | shallower — <why, with file references>

## Findings
### Blocking
- <claim> — repro: <steps> — expected / observed — violates: <intent, failure-model line or standing rule>
### Follow-up Sparks / Minor
- <claim> — <smallest fix, preferably a deletion>
```

Fix blockers at the root. Take minor findings now only for deletions or trivial fixes. Log the rest as Sparks.
