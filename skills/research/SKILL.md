---
name: research
description: "Survey primary sources before locking product intent, architecture, dependencies, or visual references: Quick vs Deep modes, Sci-Fi Capability seeds paired with live web discovery, honest option comparisons, and cited research notes."
expires: 2027-01-22
---

# Research

Model memory is stale and the first plausible design anchors poorly. Before locking a capability, architecture, storage format, dependency, or visual direction in `PRODUCT.md` or `DESIGN.md`, survey what already exists and how it fails. Skip for small, reversible edits. (`pre-design-research` owns whether to build and the headless contract; this skill owns how to investigate.)

## Phase 0. Non-exhaustive seeds + live discovery

Apply [Six Foundations](../foundations-lens/SKILL.md): pair [Sci-Fi Capabilities Codex](../sci-fi-capabilities-codex/SKILL.md) (non-exhaustive seeds only) with live open-web discovery and [Research depth](../research-depth/SKILL.md) to stress-test the single technical assumption most likely to flip the recommendation.

## Two modes

- **Quick** (minutes, one sitting): reversible choices and library picks — current primitives, three options, clear recommendation.
- **Deep** (hours): one-way doors (storage layout, wire formats, auth, migrations, public interfaces) — read primary source code, issue trackers, and postmortems, and run a throwaway spike to falsify the riskiest assumption.

State the mode up front and stop as soon as the decision is clear.

## Primary sources and honest comparison

Cite primary sources at exact versions/revisions: official docs and specs, working open-source implementation files (not READMEs), production postmortems and long-lived issues, and this repository's live behavior. Treat blog posts, benchmarks, and recall as unverified leads until confirmed.

Compare **at least three genuinely distinct approaches** — always including an existing tool/service and the smallest viable option — on **simplicity and module depth**, **operational burden**, **failure and recovery modes**, **fit with product intent**, and **six-month reversibility**. Steelman each option before rejecting it and state what evidence would change your mind.

## Research note

Hand back one short cited note beside the PR or review (only resulting product intent moves into `PRODUCT.md` / `DESIGN.md`):

1. **Question & mode** — the decision informed and Quick vs. Deep.
2. **Options table** — approach · primary source · strength · failure mode.
3. **Recommendation** — and strongest rejected option with why.
4. **Riskiest assumption** — how it was (or will be) falsified.
5. **Sources** — URLs at exact revisions or `path:line`; unverified claims marked explicitly.

Visual directions continue from these references into the `design-exploration` skill.
