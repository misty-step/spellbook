---
name: verify
description: "Use before calling a change done: test the intent on the live artifact, report PASS or FAIL with observed proof and give each finding a Defect Badge. Includes blind review, release watch and security review."
expires: 2027-01-20
review_on_model_gen: true
category: verification
---

# Verify

Act as the real user. Try to break **what this intent promises** on the running artifact. Mocks, summaries, green CI and the builder’s account are not proof.

## Blind review on the same VM

Use an independent verifier, ideally from another model family. Start a fresh conversation with **only the original goal and the hosted live preview URL**. Work in a new `/tmp/verify-<id>` directory and launch Chrome with an isolated profile (`--user-data-dir=/tmp/verify-<id>/chrome`). Inspect only the live preview against the goal. Never read builder transcripts, private steering notes or the builder’s workspace.

## Size the checks to the blast radius

- **Backend, API, scorer, config:** exercise real endpoints or inputs and read the outputs. No browser tour, video or external crawl unless required.
- **UI and UX:** exercise the changed behavior in light and dark at desktop and mobile widths.
- **Docs and copy:** read the rendered text in context.
- **Auth, billing, migrations, deploys, AI guardrails:** try to get around the boundary on purpose.

Keep repository checks separate from blind review. The builder runs them, including `node skills/design/scripts/audit.mjs` on changed UI surfaces, and checks the same path on the base revision when regression attribution is unclear.

## Defect Badges

Give each finding one badge. **Only `BLOCKING` makes the verdict `FAIL`.** Otherwise report `PASS` and surface minor findings to the owner without stopping the run or triggering a retry.

- `BLOCKING` — a broken, missing or unproven intent promise, a security, auth, secret or data flaw, or a functional or usability regression introduced by this change.
- `NIT` — minor visual or polish feedback that breaks no promise. An uneven margin is a nit; a clipped button that prevents checkout is blocking.
- `FOLLOW_UP` — other observations, such as pre-existing, out-of-scope hygiene debt.

## Report

Use one badge line per finding, or write `Defect Badges: none`. For each promise, give observed proof. For blockers include steps, expected result and observed result. Keep other badges to one line each.

```
VERDICT: PASS | FAIL
Intent: <one line>
Proof: <what you tried and observed>
Defect Badge: <badge> — <finding>
```

## References (load on demand)

- [`references/release-watch.md`](references/release-watch.md): after merge, follow the change through deployment, check the live build identity, and walk one real user journey.
- [`references/security-audit.md`](references/security-audit.md): when a diff crosses a trust boundary or someone claims a vulnerability, do an evidence-backed review.
