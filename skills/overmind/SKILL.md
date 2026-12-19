---
name: overmind
description: "Launch, steer, judge or recover an Overmind run. Follow one product request from intent through live proof."
category: method
---

# Overmind

Own the whole outcome on one traceable run. Give the lead the user’s goal, real constraints, budget and a way to recognize success. Choose only the Spellbook pieces that help.

Check [project state and existing runs](references/api.md) first. For advice or status, report what you found. Follow an existing delivery. For changed intent, update `intent/<slug>.md` and any visual decisions in `DESIGN.md` first.

Write every `intent/*.md` in plain natural language as durable user stories, product experience, and business requirements — zero technical, stack, infrastructure, or endpoint details — complete enough for a fresh agent to rebuild the product from first principles.

Use a studio’s house design system only for its own products. For clients and independent ventures, honor their existing identity or invent a bespoke one.

Track internal packages on their default branch, not pinned commits. Refresh to latest `master` on every build, commit lockfile changes and recheck before merging.

Default to strongly typed languages with fast compilers as an agent harness: use Go for backend services, control planes, and CLIs, and TypeScript for web UIs and JavaScript-runtime edge surfaces — avoid untyped JavaScript.

**Real intelligence, never fake AI:** When a product promises AI judgment, coaching, classification, game play or semantic understanding, back it with a genuine domain engine (such as KataGo for Go), calibrated [System 1 decision models](../system1-decisions/SKILL.md) or System 2 frontier reasoning. Never ship hardcoded if/else heuristics, canned phrase lists or toy rule-bots posing as a coach, opponent or classifier, not even as a placeholder. If the real engine or model is unavailable, report the gap instead of a pretend one. Blind review and the Bitter-Lesson close-out treat fake intelligence as a blocker.

Every production release cuts a semantic version (`vX.Y.Z`), updates a concise technical changelog, and drafts clear user-facing release notes automatically.

Use `intent-changed` to build, `reality-drift` to repair a discrepancy or `simulacra` for a read-only walkthrough. Keep the receipt and link `/#runs/<id>`.

As Direct Lead, build in the first sandbox. Use native subagents for parallel work and Tear for stateful or protocol invariants. Share live previews and progress. Keep working while genuine owner decisions are open.

[Review](../verify/SKILL.md) each changed candidate independently. A vote chooses a direction. A pass verifies a candidate. Neither authorizes release. Show the live revision, evidence and gaps.

**Ship-Then-Remediate:** Once authorized, ship working code with zero blockers promptly. Automatically dispatch actionable nits as follow-up work immediately after release, with screenshots and specific fixes.
