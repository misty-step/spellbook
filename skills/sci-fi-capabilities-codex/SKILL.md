---
name: sci-fi-capabilities-codex
description: "Non-exhaustive brainstorming seeds for decision models, Nano Banana 3 image generation, streaming vision, visual extraction, formal verification, and headed proof — always paired with live web discovery."
category: research
expires: "2027-01-22"
---

# Sci-Fi Capabilities Codex

Part of the [Foundations lens](../foundations-lens/SKILL.md). Before locking a product or architecture, ask which part of the user journey becomes practical if observation, judgment, generation, or proof gets 10× cheaper or faster. Sketch one composition against the simplest baseline, naming each handoff's input/output, cost/latency ceiling, and the single assumption that could kill the idea — then verify that assumption with [Research depth](../research-depth/SKILL.md).

## Anti-Overfitting Rule (Non-Exhaustive Seeds, Never a Closed Menu)

Treat this Codex strictly as **non-exhaustive brainstorming seeds** bridging training cutoffs for recent capabilities. **Always pair it with open-ended live web discovery** (web search, GitHub, primary vendor docs) so you discover brand-new models, APIs, and primitives not listed here. Never treat this list as a closed checklist or force-fit a listed primitive when a simpler or newer tool fits better.

## Capability seeds

- **Decision models (`bin/gemini-decision-1`):** Run standalone `gemini-decision-1 --boundary dispatch|design|proof` (targeting `google/gemini-decision-1` or `typesafe/jev-1.14`) for closed-ended yes/no invariants with typed probabilities ($0.10/M input tokens for Gemini, $0.042/M for Jev, $0 output tokens). Calibrate pass/fail thresholds on labeled examples and escalate mid-band (`ESCALATE`, exit `3`), missing evidence, or unsupported media to a full cross-family human-eyes agent. [Gemini API](https://aistudio.google.com/docs/decisions-api) · [Jev release](https://typesafe.ai/blog/jev-1-14)
- **Nano Banana 3 (`bin/nano-banana-3`):** Run standalone `nano-banana-3` (`google/gemini-nano-banana-3` via OpenRouter or Gemini API) with D-187 per-arm spend caps and JSONL ledgering (~$0.034–$0.04 per 1K, ~$0.113 per 4K). Iterate at 1K, refine regions with `--edit`, and follow [Nano Banana 3 studio](../nano-banana-3/SKILL.md). [Google pricing](https://aistudio.google.com/docs/pricing#gemini-nano-banana-3)
- **Realtime streaming vision:** Respan Span-03 evaluates continuous video streams with plain-English questions (early access: 5 FPS at $0.20/stream-hour, ~$0.0017 per 30s clip). Measure frame-to-event latency, misses, false alerts, and reconnect recall before committing. [Respan launch](https://www.respan.ai/blog/introducing-span-3)
- **Squint MCP:** Capture live pages, extract rendered design tokens and pixel shares, and compare candidates against reference craft rules. Confirm installed MCP tools and per-viewport capture latency. [Squint MCP](https://github.com/sh4wty1/squint-mcp) · [Design extract](../design-extract/SKILL.md)
- **Quint formal verification:** Use `@informalsystems/quint` (`quint run`, `quint verify`) for executable TLA-style state machines when billing, ledgers, queues, or locks must hold strict invariants; turn counterexamples into implementation checks. [Quint docs](https://quint.sh/docs/what-does-quint-do)
- **Headed Chrome & Cold Human-Eyes Vision Critic:** Drive the real app with Playwright at `1440×900` and `390×844` (testing modal closes, header stability, unmuted video playback, and clean copy) and hand rendered evidence to a fresh cross-family critic with builder rationale withheld. [Playwright](https://playwright.dev/docs/api/class-browsertype) · [Vision critic gate](../verify/SKILL.md#cold-multimodal-vision-critic-gate)
- **Multi-family frontier reasoning:** Pair distinct model families for hill-climbing, blind multi-arm design arenas ([verdict-synthesis](../verdict-synthesis/SKILL.md)), and paired single-variable A/B experiments ([experiment-designer](../experiment-designer/SKILL.md)), pinning effective model/effort and logging tokens, spend, and wall-clock time.

## Example compositions

- **Streaming walkthrough → Nano Banana 3 diagram → Quint ledger → headed proof:** Extract timestamped job-site observations from a 30s walkthrough, cross-check against a parts catalog, render a spend-ledgered diagram, verify double-submit billing idempotency in Quint, and prove it live in Chrome.
- **Decision-model pre-filter → frontier refinement → human-eyes gate:** Screen candidate captures with calibrated `gemini-decision-1`, escalate mid-band and audit a sample of rejects, refine finalists on the weakest evidence, and run a cold cross-family walkthrough before blind review.
- **Extracted craft rules → paired A/B comparison:** Measure a live reference's type/spacing rules, vary only the reference treatment across isolated arms, and compare dual-viewport renders with one cold grader.

Recheck prices, quotas, and live docs before committing to any capability.
