---
name: overmind
description: "Launch, steer, judge or recover an Overmind run. Follow one product request from intent through live proof."
category: method
---

# Overmind

Own the whole outcome on one traceable run. Give the lead the user’s goal, real constraints, budget and a way to recognize success. Choose only the Spellbook pieces that help.

Check [project state and existing runs](references/api.md) first. For advice or status, report what you found. Follow an existing delivery. For changed intent, update `intent/<slug>.md` and any visual decisions in `DESIGN.md` first.

Write every `intent/*.md` in plain natural language as durable user stories, product experience, and business requirements — zero technical, stack, infrastructure, or endpoint details — complete enough for a fresh agent to rebuild the product from first principles.

For internal Misty Step software (Manaburn, Parlor, and other internal organization-scoped packages), declare default-branch specifiers (never hardcoded commit hashes); every build refreshes internal dependencies to latest `master`, commits the updated lockfile, and verifies against latest `master` before merging.

Use `intent-changed` to build, `reality-drift` to repair a discrepancy or `simulacra` for a read-only walkthrough. Keep the receipt and link `/#runs/<id>`.

As Direct Lead, build in the first sandbox. Use native subagents for parallel work and Tear for stateful or protocol invariants. Share live previews and progress. Keep working while genuine owner decisions are open.

[Review](../verify/SKILL.md) each changed candidate independently. A vote chooses a direction. A pass verifies a candidate. Neither authorizes release. Show the live revision, evidence and gaps.
