---
name: context-designer
description: "Compose a minimal, isolated dispatch context with task-matched tools, primary research, EXPLORE vs REFINE mounts, and pre-dispatch gemini-decision-1 readiness checks."
expires: 2027-01-22
---

# Context designer

Apply [Six Foundations](../foundations-lens/SKILL.md) (**One Thing at a Time**, **Signal vs. Noise**, **Subtraction-First**, and **Sci-Fi Capabilities as Non-Exhaustive Seeds**) before dispatching any agent run.

## Phase 0 — Gather real evidence

Search local run traces and project knowledge within the task's isolation boundary, and run live open-web and GitHub search with public terms for current tools and prior art. Write a compact `research_brief.md` linking every finding to the decision it informs, keeping internal notes inside authorized context.

## Compose for this dispatch

- **Prevent mode collapse across design arms.** Dispatch each candidate to its own isolated Boat sandbox and fresh context window using a distinct frontier model family and creative territory (never generate sibling candidates in one context). Keep sibling prompts, workspaces, and outputs completely sealed.
- **Honor `EXPLORE` vs `REFINE` mounts** ([design-exploration](../design-exploration/SKILL.md)). In `EXPLORE` mode, mount ONLY the shared brief, verbatim canonical brand mark, truthful product facts, and per-arm standalone tools (`nano-banana-3` with its own cap, `gemini-decision-1`) — never mount shared pre-generated image packs or shared palette/font tokens across arms. In `REFINE` mode, mount the chosen parent artifact and locked design tokens alongside the targeted change brief.
- **Stage minimal tools and concrete examples.** Attach only task-matched skills, working paths, and least-privilege credentials (UI and verifier runs receive zero deploy credentials). For visual tasks, stage local PNG exemplars paired with why the operator liked them and real web benchmarks, naming the exact decision each illustrates. Gate observable properties (`0px` overflow, WCAG contrast, working media, zero broken links/console errors) rather than subjective phrase bans.
- **Write a concise runtime brief (~200 words) and pre-flight it.** State the outcome, available tools and boundaries, paths to brief and exemplars, and how to prove completion. Screen dispatch readiness with `gemini-decision-1 --boundary dispatch --input <brief.md> --json`.
