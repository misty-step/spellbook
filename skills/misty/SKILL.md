---
name: misty
description: "Use for any nontrivial software change: present-tense Active Folio (PRODUCT.md + DESIGN.md) to code reconciliation, the Six Foundations lens, baseline repo health audited by misty-check.mjs, information-hiding modules, hillclimbable decision seams, explicit state machines, deterministic simulation testing, subtract-and-inline, first-principles redesign on request, and three-family council for consequential decisions."
category: method
expires: 2027-01-20
---

# Misty

Code is cheap to regenerate; clear present-tense intent is the durable source of truth. Keep an **Active Folio** — `PRODUCT.md` for observable user outcomes and boundaries, `DESIGN.md` for product-specific UI tokens and craft — and let git own history instead of ADR sprawl and ad-hoc tickets. Universal and surface-class baselines live here, so a repository's Folio records only what is unique to it. Bootstrap a missing Folio before large changes, update it first when intent shifts, reconcile code against it, and periodically prove completeness with a clean-room recompile.

## Method

- **Look before building.** Inspect real code, the Folio and failing runs directly. Before a one-way door, run the [research](../research/SKILL.md) checkpoint: fold in, resurrect, or start fresh, with the headless contract first.
- **Hide likely-to-change decisions.** List the 3–5 volatile decisions (storage, protocol, auth, wire format, scheduling) and put each behind one minimal acyclic boundary. Never split by flowchart steps that share raw structs.
- **Hillclimbable decision seams.** Put every judgment, score, route or triage behind a pure typed seam (`input → structured decision`) with a small labelled corpus and one scalar metric; route classification to calibrated System 1 decision models per [system1-decisions](../system1-decisions/SKILL.md).
- **Explicit state.** Model lifecycle, billing, queue or lock logic as total state machines (Quint/TLA+ when state-space bugs are costly). Prefer deterministic simulation testing over mocked unit-test sprawl.
- **Subtraction-First.** After code works, inline single-use wrappers, flatten nesting, delete dead branches and test-only shims, keep trust boundaries intact. Graduate repeating checks into scripts; turn recurring corrections into checks via [reflect](../reflect/SKILL.md).
- **Prove it on the real artifact.** Ship tight vertical slices, try to break what the intent promises per [verify](../verify/SKILL.md), work within the [Spellbook Constitution](../../CONSTITUTION.md), and close every slice with a short human-first recap per [present](../present/SKILL.md): what changed, what ran, what remains unverified, what needs a decision.

## Baseline audit

```sh
node skills/misty/scripts/misty-check.mjs [path] [--json] [--strict] [--strict-layout] [--strict-observability]
```

Zero dependencies; copy `misty-check-observability.mjs` alongside when running it elsewhere. List intentional legacy exceptions in a repo-root `.misty-check.allow` (one path or glob per line, `observability:<rule>` opt-outs with a reason). Exit `1` under a strict flag means a real gap.

## References (load on demand)

- [`references/foundations-lens.md`](references/foundations-lens.md) — the Six Foundations craft and evaluation lens; load for any design, audit or evaluation.
- [`references/foundations.md`](references/foundations.md) — baseline project health, intent/copy/proof laws, surface-class baselines and what `misty-check.mjs` audits.
- [`references/define-product.md`](references/define-product.md) — bootstrapping or reconciling `PRODUCT.md`: headless-first, capability-only stories, scope verdicts.
- [`references/be-delusional.md`](references/be-delusional.md) — only on explicit request: first-principles redesign without weakening proof.
- [`references/council.md`](references/council.md) — consequential decisions: three model families plan cold, one coordinator merges, the same seats review the diff.
