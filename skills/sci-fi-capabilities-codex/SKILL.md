---
name: sci-fi-capabilities-codex
description: "Brainstorm product and architecture options by composing decision models, image generation, streaming vision, visual references, formal models, headed proof and frontier reasoning. Verify the decisive capability before committing."
category: research
expires: "2027-01-22"
---

# Sci-Fi Capabilities Codex

Before settling on a product or design, ask which part of the user journey becomes practical if observation, judgment, generation or proof gets cheaper or faster. Sketch one composition and the simplest baseline it would replace. Name each handoff's input and output, the user outcome, the cost and latency ceiling, and the assumption that could kill the idea. Take that one assumption into [Research depth](../research-depth/SKILL.md).


## Anti-Overfitting Rule (Non-Exhaustive Seeds, Never a Closed Menu)

Treat this Codex strictly as **non-exhaustive brainstorming seeds** that bridge LLM training cutoffs for capabilities shipped days or months ago. **Always pair it with open-ended live web discovery** (`overmind research` / Exa / primary vendor docs) so you also discover brand-new models, APIs, and primitives that are not listed here yet. Never treat the Codex as a closed menu or force-fit a listed primitive when a simpler or newer tool fits better.

## Capabilities

### Decision models

Use `overmind decide` with `google/gemini-decision-1` or `typesafe/jev-1.14` for closed-ended questions. A single pass scores multiple questions on the same input and returns typed answers with probabilities. Gemini accepts video, screenshots and text. Jev accepts text and has experimental screenshot input on supported routes. Verify which media the installed route accepts. Published input rates are $0.10 per million tokens for Gemini and $0.042 for Jev, with zero output-token charges. Gemini generates 0 output tokens. Shared input is billed once per request, while each question adds input tokens. Measure p95 latency with the intended media and question count. [Gemini API](https://aistudio.google.com/docs/decisions-api) · [Gemini pricing](https://aistudio.google.com/docs/pricing#gemini-decision) · [Jev release](https://typesafe.ai/blog/jev-1-14) · [Jev pricing](https://typesafe.ai/pricing)

Calibrate two thresholds on labeled examples of the real workload. Route clear results to the corresponding screening lane and automatically escalate the mid-band to a full human-eyes agent that inspects the original video, screenshot or text. Escalate missing evidence and unsupported inputs too. Track false rejects, misses and escalation rate alongside cost.

### Nano Banana 3

Use `google/gemini-nano-banana-3` through `overmind imagegen` for layered generation and targeted `--edit` passes that preserve the accepted composition. Use it for UI mockups, editorial illustrations, Scry visual learning aids, briefings and video storyboards. Budget ~$0.034–$0.04 per 1K output or ~$0.113 per 4K output, plus inputs, layers and retries. Iterate at 1K, time generation through review and reserve 4K for the approved direction. D-187 requires explicit human spend authorization and a ledger receipt for every paid generation, layer, edit, upscale and retry. Follow the [Nano Banana 3 studio skill](../nano-banana-3/SKILL.md). [Google pricing](https://aistudio.google.com/docs/pricing#gemini-nano-banana-3)

### Realtime streaming vision

Respan Span-03 takes a continuous video feed and plain-English questions, returning live decisions, counts and heatmaps. Its early-access announcement lists 5 FPS at $0.20 per stream-hour and advertises unlimited context memory. A 30-second walkthrough is about 150 frames and $0.0017 at that rate before downstream work, assuming prorated billing. Use authorized home or security feeds for event triage, a trades walkthrough for a draft bid and parts list, or live UI and video for QA triage. Measure frame-to-event latency, misses, false alerts and recall of earlier events after a long stream or reconnect. Confirm access and billing before depending on it. [Respan launch](https://www.respan.ai/blog/introducing-span-3)

### Squint MCP

Bring visual taste into the agent loop. Capture a live page at the target viewport, extract its design-system tokens from rendered styles and pixels, and compare the candidate with a chosen reference and the user's taste constraints. Carry the specific typography, spacing, color or hierarchy decisions into the next render. Confirm the installed MCP tools and pricing. For browser-backed extraction, budget page startup, font and layout settling, capture, and comparison per viewport. [Squint MCP reference](https://github.com/sh4wty1/squint-mcp) · [Design extract](../design-extract/SKILL.md)

### Quint formal verification

Use `@informalsystems/quint` to make a TLA-style state machine executable. Simulate with `quint run`, check invariants with `quint verify` and turn counterexample traces into implementation checks. Reach for it when a ledger or billing flow must charge once, a queue must survive a retry, or a lock must preserve exclusive ownership. Budget modeling time and checker CPU and memory. Start with small domains and short traces and report the bounds and wall time, since more states and interleavings can make checking expensive. [Quint docs](https://quint.sh/docs/what-does-quint-do)

### Headed Chrome and the Cold Human-Eyes Vision Critic

Drive the real app in headed Chrome with Playwright, using `DISPLAY=:0` where that desktop is configured. At desktop and mobile widths, exercise the actual controls, hear audio playback, reopen each modal for its `X`, backdrop and `Escape` checks, and compare the wordmark across routes. Give a fresh cross-family vision critic the running URL and rendered evidence with builder rationale withheld. Budget browser boot, route and media load, human-paced playback and review for each viewport. [Playwright BrowserType](https://playwright.dev/docs/api/class-browsertype) · [Vision critic gate](../verify/SKILL.md#cold-multimodal-vision-critic-gate)

### Frontier multi-turn reasoning fleet

Resolve the live runner's seats for Neon, Carbon, Astra, Sol, Opus 5.5 and Fable 5.2. In a Neon → Astra hill climb, hand over the artifact, scored evidence and weakest assumption so Astra can improve one decision and replay the proof. For a multi-family blind Verdict arena, give each family the same brief and evidence, then hide candidate identities from judges. For a Twincast, change exactly one variable and hold the brief, fixtures, grader, runner and effort fixed unless one of them is the variable under test. Pin actual model and effort and record tokens, spend and wall time per turn, arm and reviewer. [Verdict synthesis](../verdict-synthesis/SKILL.md) · [Experiment designer](../experiment-designer/SKILL.md)

## Composition recipes

- **Span-03 walkthrough → Nano Banana 3 diagram → Quint ledger → headed Chrome proof.** Take timestamped observations from a 30-second job-site walkthrough. Check quantities and unit prices against measurements and a parts catalog, then produce a draft bid and parts list. Generate a spend-ledgered diagram from the confirmed observations. Model quote acceptance and billing under duplicate delivery in Quint. In Chrome, review the diagram and accept the quote twice to verify one charge.
- **Gemini Decision 1 pool pre-filter → frontier refinement → cold human-eyes gate.** Score each candidate's screenshots or walkthrough against one rubric. Escalate the mid-band and audit a sample of rejects for good candidates the screen missed. Give the surviving artifacts and their weakest evidence to Neon → Astra for a focused revision. A cold critic drives the finalists before the blind Verdict arena.
- **Squint reference → rendered candidate → Twincast.** Extract the live reference's spacing and type scale, then change only the supplied reference treatment across paired runs. Compare rendered screens at both widths with the same cold grader and count cost and time through the first passing result.

Refresh this codex when prices, access, model generations or tool contracts change. Record the date, primary source and measured limit or counterexample when a capability changes an architectural decision. Recheck installed access, unit prices and quotas before a spike or any product commitment.
