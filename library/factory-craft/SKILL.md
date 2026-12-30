---
name: factory-craft
description: "Turn repeated agent mistakes into structure: types, lint rules, codemods, CI gates and feature maps in an agent-maintained codebase. Not for: reviewing one pull request, or writing a single feature."
tier: on-demand-specialist
category: method
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Factory craft

The codebase is the prompt. Agents copy what is there, so make the right thing the easy thing and remove the wrong example.

## Put each correction as high as it will go

1. **Impossible.** Change the type, data structure or module so the mistake can’t be written.
2. **Caught.** Lint rule, test or build failure whose message says what to do instead.
3. **Told.** A line in a rule or skill, only for judgment no tool can make.
4. **Noticed by a reviewer.** A leak. Move it up.

| Correction | Weak fix | Strong fix |
| --- | --- | --- |
| “Don’t allocate in the frame loop” | Line in the agent instructions | `.hot.ts` suffix plus a lint rule that bans allocation there |
| “Third `isRecord` this week” | Review comment | One export, codemod the callers, lint the redefinition |
| “Bundle got big again” | Ask people to be careful | Build fails over the byte budget |
| “It said done but it wasn’t” | “Always verify your work” | A CLI that drives the real app and prints JSON the agent must attach |

Prove a new rule fails on the mistake that inspired it, then clean the old violations. A lint rule beside forty suppressed examples teaches the forty.

## Give agents hands before adding agents

- The app runs, resets and reports from one command: composable, JSON output, `--dry-run` on anything destructive, errors that name the next step.
- A feature map says how to reach each feature, drive it and what usually goes wrong.
- Parallel work multiplies whatever the feedback loop is. If one agent can’t tell that it broke something, ten won’t either.

## Spend judgment where it pays

- For a costly or ambiguous change, two blind builds and a comparison teach more than a debate about a plan.
- Reviewers block with a reproduction. Speculative risks produce guards for cases that never happen.
- One writer to the main branch, small batches, and bisect out the bad change so the good ones land.
- Delete the old path in the same change as the new one.
