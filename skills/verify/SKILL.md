---
name: verify
description: "Verify intent on the real user path with Six Foundations, cold cross-family browser and vision proof, calibrated gemini-decision-1 screening, authenticated production smoke, and a simplicity grade."
expires: 2027-01-22
review_on_model_gen: true
---

# Verify

Apply [Six Foundations](../foundations-lens/SKILL.md) — especially **Real Human-Eyes Proof**, **Signal vs. Noise**, **One Thing at a Time**, and **Subtraction-First**. Have a cold Verifier from a different model family than the builder independently reproduce proof from the acceptance criteria, product/design intent (`PRODUCT.md` / `DESIGN.md`), diff, and evidence — with builder rationale withheld. Record the intent, failure model (users, writers, stakes, plausible failures), and pass number. Route refactoring, redesign, and clean-room rebuilds to separate passes.

## Risk tiers and required evidence (D-192)

Record the highest tier triggered by the diff and failure model; reassess whenever either changes.

- **Lite** (docs, intent, copy-only, pure refactors): audit the diff, run schema/test checks, read shipped copy in rendered context with screenshots/walkthrough, and exercise any affected runtime path.
- **Standard** (scoped features and UI slices): walk the changed user journey on the real running app in headed Chrome at desktop `1440×900` and mobile `390×844` (`0px` horizontal overflow), record a walkthrough video and full-page screenshots, run `gemini-decision-1 --boundary proof`, and pass the vision gate below. For CLIs, APIs, and daemons, exercise the real installed interface.
- **Adversarial + Live + Quint** (auth, billing, deploy/Wrangler config, AI guardrails/prompt injection, schema/D1 migrations): add defensive checks for injection resistance, authorization, and fail-closed config; verify formal Quint invariants for critical state safety; smoke authenticated protected routes after deploy.

## Cold multimodal vision critic gate

Run before seeding a blind comparison deck (Verdict) and again before production merge. Give a fresh cross-family multimodal critic the brief, expected flows, canonical brand assets, running URL, and accepted winner (if any), with builder identity and self-critique sealed.

1. **Calibrated decision screen.** Run `gemini-decision-1 --boundary proof --input <evidence> --json` (`bin/gemini-decision-1`). Clear failures block; uncertain mid-band items escalate directly to full human-eyes inspection below.
2. **Real human-eyes walkthrough.** The critic inspects full-page screenshots at `1440×900` and `390×844` and personally drives the full user flows in headed Chrome across every route, chrome, footer, and embedded panel. Apply the **Signal vs. Noise 4-Question Law** and **One Thing at a Time** check from [Six Foundations](../foundations-lens/SKILL.md) to every visible string, badge, nav item, and component. DOM booleans, lint passes, fixtures, and summaries alone never pass.
3. **Interactive and media checks.** Record expected vs. observed results at each viewport:
   - Open every modal, dialog, and drawer and verify all three close paths (`X` button, backdrop click, `Escape`) dismiss cleanly and restore focus.
   - Navigate every route and compare the brand wordmark and header against baseline: identical computed `fontFamily` and `fontSize`, and `<= 1px` drift on `x`, `y`, `width`, `height`.
   - Play every video with native controls, verify unmuted audible playback (reject forced mute), and verify any direct **Open video in new tab** link loads the media.
   - Inspect camera motion and narration audio: verify smooth motion (zero raw FFmpeg `zoompan` jitter) and accurate TTS pronunciation (**Marin County** pronounced **`muh-RIN` (`/məˈɹɪn/`)**, never `MAR-in` or `MARE-in`).

**Hard auto-rejects at both gates.** Block regardless of score for: uppercase hero eyebrows or kickers, decorative colored left-border stripes on cards/nav icons, invented or redrawn logos (verify verbatim `brand/BRAND.md` SVG bytes), raw internal IDs in human UI (job hashes, sandbox IDs, experiment IDs), `BCE`/`CE` labels (use `BC`/`AD`), broken modal close paths, jumping wordmark/header, failed video/audio checks, raw FFmpeg `zoompan` jitter, mispronounced Marin County TTS narration, unapproved drift from the accepted deck winner, raw rubric leaks, or unrendered template tokens.

## Live production smoke

At every tier, smoke the live production URL after deploy (with a service token or authenticated session on protected routes). Assert live `/healthz` reports readiness and the expected `release` or `build_sha`, primary routes return HTTP 200 with expected behavior and zero 5xx or Access misconfiguration (`access_not_configured`), and rendered copy is clean of rubric leaks or template tokens. Record URL, observed identity, and route evidence without credentials before closing release verification.

## Two axes and convergence cap

- **Axis 1 — Real-path proof (blocking).** Exercise the real user path. Block on unmet acceptance criteria, normal-path regressions, security/secret/data/isolation leaks, or missing/irreproducible D-192 proof. Map each criterion to its check, cite rendered regions by selector or pixel box, and record `boot`, `build`, `test`, and `verify` wall-clock durations (blocking new slowdowns; logging pre-existing ones as follow-up notes).
- **Axis 2 — Simplicity (non-blocking counter-pressure).** Grade touched code **deeper**, **neutral**, or **shallower** with file references. Flag speculative shims, forwarding layers, copy-freezing tests, duplication, and disproportionate growth; recommend deletions as readily as additions.
- **Convergence cap.** Security/secret/data/isolation leaks, missing D-192 proof, and UI hard auto-rejects block every pass. Otherwise: **Pass 1** reports all blockers; **Pass 2** confirms closure without regressions or bloat; **Pass 3+** blocks only on every-pass rules or reproduced catastrophes (routing minor items to `PASS_WITH_MINOR_FINDINGS` or follow-up notes).

## Verdict format

Start line 1 with `PASS` (no findings), `PASS_WITH_MINOR_FINDINGS` (minor only), or `FAIL` (any blocker):

```
VERDICT: PASS | PASS_WITH_MINOR_FINDINGS | FAIL
Intent: <one-line stated intent>
Pass: <n> · Tier: <risk tier and trigger> · Failure model: <one line>

## Axis 1 — Observed on the real path
<steps, observations, captures, walkthrough, and gemini-decision-1 summary>
Wall-clock: <boot, build, test, verify durations>

## Axis 2 — Simplicity & architecture
Depth: deeper | neutral | shallower — <why, with file references>

## Findings
### Blocking
- <claim> — repro: <steps> — expected / observed — violates: <intent, failure model, or standing rule>
### Follow-up / Minor
- <claim> — <smallest fix, preferably a deletion>
```

Fix blockers at the root; apply minor fixes now only for deletions or trivial cleanups, and log the rest as follow-up notes.
