---
name: misty
description: "Core software-factory method grounded in Six Foundations: present-tense product and design intent, information-hiding modules, calibrated decision seams, explicit state machines, subtraction passes, and cross-family real-path proof."
expires: 2027-01-22
---

# Misty

Code is cheap to regenerate; clear present-tense intent is the durable truth. Ground every pass in [Six Foundations](../foundations-lens/SKILL.md).

## Intent and decomposition

- **Present-tense intent (`PRODUCT.md` + `DESIGN.md`).** Keep `PRODUCT.md` (observable user outcomes and boundaries) and `DESIGN.md` (visual tokens and craft) strictly to what is unique to the product — universal and surface-class defaults live in Spellbook, and git owns history. Bootstrap missing intent files from user goals and live behavior before major work; update intent first, reconcile code against it, and prove completeness with occasional clean-room rebuilds.
- **Read reality directly.** Inspect live source code, intent docs, and failing output rather than summaries. Run `pre-design-research` (fold in, resurrect, or start fresh; headless contract first) and `research` (primary sources + live discovery) before introducing new subsystems or stacks.
- **Hide likely-to-change decisions.** Before splitting files, list the 3–5 decisions most likely to change (storage, transport, auth, external APIs, scheduling) and hide each behind one minimal-interface module with an acyclic dependency graph — never split by sequential steps leaking shared structs.
- **Explicit state machines & subtraction pass.** Express lifecycle, protocol, billing, queue, lock, or retry logic as small explicit transition tables (backed by Quint/TLA+ when bugs are costly) instead of scattered flags. Once code works, run a **Subtraction-First** pass: inline single-use wrappers, flatten nesting, and delete dead branches and test shims while preserving external trust-boundary guards. Turn repeating checks into deterministic scripts (`trace-mining`, `reflect`).

## Calibrated decision seams

Put every classification, scoring, routing, ranking, or grading judgment behind a pure typed seam (`input → structured decision`) outside side effects, with a labeled fixture set and one scalar metric. Replace heavyweight prompts or brittle regexes with fast calibrated decision models (`gemini-decision-1`), escalating only uncertain mid-band items to frontier models.

## Verification and delivery

Ship small vertical slices sized, timed, and retry-capped per `harness-experiments`. Prefer seeded Deterministic Simulation Testing (DST) for stateful/concurrent systems over brittle mocked unit tests. Prove every user-facing slice on the real running artifact via `verify` (cold cross-family **Real Human-Eyes Proof** at `1440×900` and `390×844` plus simplicity review) and present clear visual evidence per `present`. Work autonomously within the human gates in the [Spellbook Constitution](../../CONSTITUTION.md), closing with one plain recap: what changed, what ran and showed, what remains unverified, and any decisions needed.
