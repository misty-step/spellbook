---
name: sci-fi-capabilities-codex
description: "Non-exhaustive brainstorming seeds for frontier AI capabilities (decision models, Nano Banana 3, streaming vision, visual extraction, formal verification, headed proof) paired with live open-web discovery."
category: research
expires: 2027-01-22
---

# Sci-Fi Capabilities Codex

Before locking a product or architecture under [Six Foundations](../foundations-lens/SKILL.md), ask what becomes practical if observation, judgment, generation, or proof gets an order of magnitude cheaper or faster. Sketch one composition beside the simplest baseline it replaces, name each handoff's input/output, cost/latency ceiling, and the single assumption that could kill the idea, then test that assumption with [Research depth](../research-depth/SKILL.md).

## Non-exhaustive seeds (always pair with live discovery)

Treat this codex strictly as **non-exhaustive brainstorming seeds** that bridge training cutoffs — **never a closed checklist or forced menu**. Always pair it with live open-web discovery (Exa, web search, and primary vendor docs) so you discover newer models, APIs, and primitives not listed here, and skip any listed primitive when a simpler tool fits better.

## Capability seeds

- **Decision models (`gemini-decision-1`).** Run standalone `gemini-decision-1` (`bin/gemini-decision-1 --boundary dispatch|design|proof`) with `google/gemini-decision-1` (video, screenshots, text; published ~$0.10/M input tokens, 0 output tokens) or `typesafe/jev-1.14` (text / experimental screenshots; ~$0.042/M) to score multiple plain-English yes/no invariants in one pass. Calibrate pass/fail thresholds on labeled real examples and auto-escalate mid-band items (exit `3`) and missing evidence to a cold human-eyes agent. [Gemini Decisions API](https://aistudio.google.com/docs/decisions-api) · [Gemini pricing](https://aistudio.google.com/docs/pricing#gemini-decision) · [Jev release](https://typesafe.ai/blog/jev-1-14)
- **Earned image generation (`nano-banana-3`).** Run standalone `nano-banana-3` (`bin/nano-banana-3`) with `google/gemini-nano-banana-3` (~$0.034–$0.04/1K, ~$0.113/4K) for earned UI mockups, editorial illustrations, visual learning aids, and storyboards, enforcing D-187 per-arm spend caps and append-only JSONL ledgering. Iterate at 1K with `--edit`; reserve 4K for approved finals. Follow [Nano Banana 3 studio](../nano-banana-3/SKILL.md). [Google pricing](https://aistudio.google.com/docs/pricing#gemini-nano-banana-3)
- **Realtime streaming vision.** Respan Span-03 evaluates continuous video feeds against plain-English questions (early access listed 5 FPS at $0.20/stream-hour) for live QA triage, site walkthroughs, or event detection. Measure frame-to-event latency, misses, false alerts, and reconnect recall before committing. [Respan launch](https://www.respan.ai/blog/introducing-span-3)
- **Visual token extraction (Squint MCP).** Capture a live page, extract rendered typography/spacing/color tokens, and compare candidates against concrete references. Verify installed tools and capture costs; see [Design extract](../design-extract/SKILL.md). [Squint MCP](https://github.com/sh4wty1/squint-mcp)
- **Formal state verification (Quint).** Use `@informalsystems/quint` (`quint run` / `quint verify`) for executable state machines on billing, ledgers, queues, and locks where duplicate charges or race conditions are costly. Start with small domains and report state bounds and wall time. [Quint docs](https://quint.sh/docs/what-does-quint-do)
- **Headed Chrome + Cold Human-Eyes Vision Critic.** Drive real flows in headed Chrome via Playwright at desktop `1440×900` and mobile `390×844` (reopening modals for `X`/backdrop/`Escape`, checking wordmark stability, hearing unmuted audio/video) with a fresh cross-family critic. [Playwright](https://playwright.dev/docs/api/class-browsertype) · [Vision critic gate](../verify/SKILL.md#cold-multimodal-vision-critic-gate)
- **Multi-family frontier reasoning fleet.** Pair distinct frontier families with verified `high`/`xhigh` reasoning effort for blind design decks ([Verdict synthesis](../verdict-synthesis/SKILL.md)), single-variable paired experiments ([Experiment designer](../experiment-designer/SKILL.md)), or focused critic-to-builder hill climbs — logging exact model, effort, cost, and wall time.

## Composition recipes

- **Streaming walkthrough → `nano-banana-3` diagram → Quint ledger → headed Chrome proof:** turn a 30-second site walkthrough into verified quantities and a spend-ledgered diagram, verify idempotent billing in Quint, then confirm duplicate acceptance charges once in Chrome.
- **`gemini-decision-1` pre-filter → targeted revision → cold human-eyes gate:** screen candidates against calibrated binary invariants, auto-escalate mid-band cases, audit a sample of rejects, revise the weakest concrete flaw, then verify finalists blind.
- **Visual extraction → rendered candidate → paired experiment:** extract a live reference's type and spacing scale, vary only the reference treatment across paired single-variable runs, and compare with the same cold grader.

Recheck live vendor pricing, access, and limits before committing to any seed.
