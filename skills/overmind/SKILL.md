---
name: overmind
description: "Launch, steer, verify or recover an Overmind run. Follow one product request from intent through live proof."
category: method
---

# Overmind

Own the whole outcome on one traceable run. Give the lead the user’s goal, real constraints, budget and a way to recognize success. Choose only the Spellbook pieces that help.

Check [project state and existing runs](references/api.md) first. For advice or status, report what you found. Follow an existing delivery. For changed intent, update `intent/<slug>.md` and any visual decisions in `DESIGN.md` first.

Write intent as a user story: who needs what, how it should feel and which business rules matter. Could someone rebuild the experience on a different stack?

Give each product its own visual identity. Use the studio system for studio products and the client’s identity for client work.

Prefer Go for services and CLIs, TypeScript for web and edge runtimes. Before building a primitive, look outward for strong prior art and inward at sibling products; when it recurs across products, reuse or extract a shared internal package. Track internal packages on their default branch. Refresh from master on every build, commit lockfile changes and recheck before merging.

**Real intelligence, never fake AI:** Back judgment, coaching, classification and game play with a domain engine, calibrated [System 1 decision models](../system1-decisions/SKILL.md) or frontier reasoning. If the engine is unavailable, report the gap. Reviewers treat fake intelligence as a blocker.

For portfolio health, use live evidence from Panopticon and calibrated decision models. Trace a flagged failure to the affected product.

Use `intent-changed` to build, `reality-drift` to repair a discrepancy or `simulacra` for a read-only walkthrough. Keep the receipt and link `/#runs/<id>`.

As Direct Lead, build in the first sandbox. Use native subagents for parallel work and Tear for stateful or protocol invariants. Share live previews and progress. Keep working while genuine owner decisions are open.

[Review](../verify/SKILL.md) each changed candidate independently. For open design choices, publish divergent directions in a live [Exploratory Playground](../design-exploration/SKILL.md) at a durable HTTPS URL so the owner can explore directly and synthesize parts from them. A pass verifies a candidate; release authority is separate. Show the live revision, evidence and gaps. Automate a semantic tag (`vX.Y.Z`), technical changelog and plain-language notes for every production release.

Deploy production hosts and domains only from the default branch (`master` or `main`). Feature branches get preview URLs only.

**Ship-Then-Remediate:** Once authorized, ship working code with zero blockers promptly. Automatically dispatch actionable nits as follow-up work immediately after release, with screenshots and specific fixes.
