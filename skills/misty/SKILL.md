---
name: misty
description: "Core software-factory method: Active Folio-to-code reconciliation, Six Foundations craft, information-hiding modules, hillclimbable decision seams, explicit state machines, deterministic simulation testing, subtract-and-inline craft, and cross-family verification."
expires: 2027-01-20
---

# Misty

Code is cheap to regenerate; clear present-tense intent is the durable source of truth. Apply the [Foundations lens](../foundations-lens/SKILL.md) alongside the **Active Folio** (`PRODUCT.md` for observable user outcomes and boundaries; `DESIGN.md` for product-specific UI tokens and craft — git owns history, replacing ADR sprawl and ad-hoc tickets). Universal and surface-class baselines live in Spellbook ([foundations](../foundations/SKILL.md)), so each repo's Folio records only what is unique. Bootstrap a missing Folio before large changes, update it first when intent shifts, reconcile code against it, and periodically verify completeness with a clean-room recompile.

Inspect real code, the Active Folio, and failing runs directly. Before designing, run [pre-design-research](../pre-design-research/SKILL.md) (fold-in, resurrect, or start fresh; headless contract first) and [research](../research/SKILL.md) (open-source exemplars and current primitives). Build deep, acyclic, information-hiding modules rather than tactical patches; model stateful lifecycle, billing, queue, or lock logic as explicit total state machines (backed by Quint/TLA+ when state-space bugs are costly). After code works, run a **Subtraction-First** pass: inline single-use wrappers, flatten nesting, and delete dead branches and test-only shims while keeping external trust boundaries intact. Graduate repeating checks into deterministic scripts and turn recurring operator corrections into checks or sharper rules via `trace-mining` and `reflect`.

## Change-Decision Decomposition & Decision Seams

- **Hide likely-to-change decisions:** Before splitting files, list the 3–5 volatile decisions (storage, protocol, auth, wire format, scheduling) and put each behind one minimal-interface boundary with acyclic `uses` dependencies — never split by sequential flowchart steps sharing raw structs.
- **Hillclimbable decision seams:** Put every judgment, score, route, or triage decision behind a pure typed seam (`input → structured decision`) with a small labeled corpus and one scalar metric. Extract binary/multiclass classification out of heavyweight prompts or brittle regexes into calibrated decision models (such as standalone `gemini-decision-1`), escalating only uncertain mid-band cases to frontier models.

## Verification & Delivery

Ship tight vertical slices sized and timed per [harness-experiments](../harness-experiments/SKILL.md). Prefer **Deterministic Simulation Testing (DST)** over mocked unit-test sprawl for stateful or concurrent domains. Prove user-facing changes on the real running artifact via cold cross-family two-axis verification ([verify](../verify/SKILL.md)), work autonomously within the [Spellbook Constitution](../../CONSTITUTION.md), and close every slice with a concise human-first recap ([present](../present/SKILL.md)): what changed, what ran and showed, what remains unverified, and any decisions needed.
