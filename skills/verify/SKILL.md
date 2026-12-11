---
name: verify
description: "Use before calling any change done: cold cross-family proof on the real running artifact by risk tier, headed 1440/390 light/dark captures, calibrated screening, simplicity grade, post-merge release watch and live smoke, and evidence-backed security review of a trust boundary."
expires: 2027-01-20
review_on_model_gen: true
category: verification
---

# Verify

Enforce the [Foundations lens](../misty/references/foundations-lens.md) (especially Real Human-Eyes Proof, Signal vs. Noise, and Subtraction-First). Have a cold Verifier from a different model family than the builder independently reproduce proof from the acceptance criteria, Active Folio, diff, and evidence — with builder rationale withheld. Record intent, failure model (users, writers, stakes, plausible failures), and pass number. Route refactoring or redesign to separate passes.

## Risk tiers and required evidence (D-192)

Record the highest tier triggered by the diff and failure model:

- **Lite** (docs, intent, copy-only, pure refactors): audit diff, run schemas/tests, read rendered copy in context with walkthrough + screenshots, and exercise any affected runtime path.
- **Standard** (features, UI slices): walk the changed journey on the real running app in headed Chrome at `1440×900` and `390×844` with `0px` horizontal overflow, record walkthrough video + full-page screenshots, and pass the vision gate below. Exercise CLIs, APIs, and daemons through their real installed/deployed interfaces.
- **Adversarial + Live + Quint** (auth, billing, prod deploy/Wrangler, AI guardrails/prompt injection, schema/D1 migrations): add prompt-injection, authz, and fail-closed checks; verify Quint invariants for affected safety properties; smoke protected routes with real auth after deploy.

## Cold multimodal vision critic gate

Run this gate before seeding a UI candidate for human review and again before production merge. Optionally pre-screen with standalone `gemini-decision-1 --boundary proof --input <capture>` (escalating any `ESCALATE` mid-band result or final merge gate to full cross-family review). Give a fresh cross-family multimodal model the brief, expected flows, canonical brand assets, running URL, and accepted winner (when one exists), with builder identity and self-critique sealed. Inspect full-page desktop (`1440×900`) and mobile (`390×844`) screenshots and drive full live flows in a headed browser across every route, chrome, footer, and embedded panel. DOM booleans, lint, or decision scores alone never satisfy this gate.

- **Signal vs. Noise Four-Question Audit:** apply all four questions from [Foundations lens](../misty/references/foundations-lens.md) to every visible string, label, badge, nav item, control, explanation, and link.
- **Interactive & media browser checks:**
  - Reopen every modal, dialog, and drawer to verify all three close paths (`X`, backdrop click, `Escape`) dismiss cleanly and return focus.
  - Across every nav route and viewport, assert identical computed wordmark `fontFamily`/`fontSize` and `<= 1px` bounding-box drift (`x`, `y`, `width`, `height`).
  - Play every video unmuted via native controls (reject forced mute), verify **Open video in new tab**, reject raw FFmpeg `zoompan` camera jitter, and verify any TTS narration pronounces **Marin** as `muh-RIN` (`/məˈɹɪn/`), never `MAR-in` or `MARE-in`.
- **Hard auto-rejects at both gates:** uppercase eyebrow kickers above headlines, colored left-border stripes on cards/nav icons, invented or redrawn logos (verify verbatim `brand/BRAND.md` SVG bytes), raw internal IDs in human UI (`brexp03179`, job hashes, sandbox IDs), `BCE`/`CE` date labels (use `BC`/`AD`), failed modal closes, jumping headers/wordmarks, failed video/audio checks, raw prompt/rubric leaks, unrendered template tokens, or unapproved drift from an accepted winner.

## Live production after deploy

At every tier, smoke the real production URL using a service token or authenticated session on protected routes. Assert `/healthz` reports readiness and the expected deployed `release`/`build_sha`, primary routes return HTTP 200 with zero 5xx or Access misconfiguration (`access_not_configured`), and rendered UI copy/answers/links are clean. Release verification stays pending until this live readback passes.

## Two axes and convergence cap

- **Axis 1 — Real-path proof (blocking):** map every acceptance criterion to the real check that exercised it; mark skipped checks unverified; cite selectors/pixel boxes, exact repro steps, expected vs. observed results, and violated intent/rules. Record `boot`, `build`, `test`, and `verify` wall-clock durations and flag disproportionate slowdowns (blocking if introduced by this change).
- **Axis 2 — Simplicity (counter-pressure, non-blocking alone):** grade touched code **deeper**, **neutral**, or **shallower** with file references. Flag speculative shims, forwarding layers, duplication, and copy-freezing tests; recommend deletions as readily as additions.
- **Convergence cap:** security, secret, data, and isolation leaks, missing/failed D-192 evidence, and hard UI auto-rejects block every pass. Otherwise: **Pass 1** reports all blockers; **Pass 2** confirms closure without regressions; **Pass 3+** blocks only on every-pass rules or reproduced catastrophes (routing minor items to `PASS_WITH_MINOR_FINDINGS` or follow-up notes).

## Verdict format

Start line 1 with `VERDICT: PASS | PASS_WITH_MINOR_FINDINGS | FAIL` (`FAIL` if Blocking is non-empty; `PASS_WITH_MINOR_FINDINGS` if only Minor has entries; `PASS` if both are empty):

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
### Follow-up / Minor
- <claim> — <smallest fix, preferably a deletion>
```

Fix blockers at the root. Take minor findings now only for deletions or trivial fixes; log the rest as follow-up notes.

## References (load on demand)

- [`references/release-watch.md`](references/release-watch.md) — After merge: follow the change through deployment, live build identity and one real user journey.
- [`references/security-audit.md`](references/security-audit.md) — When a diff crosses a trust boundary or someone claims a vulnerability: evidence-backed review.
