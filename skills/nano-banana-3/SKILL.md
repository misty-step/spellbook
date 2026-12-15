---
name: nano-banana-3
description: "Use when a surface needs an earned bespoke image or an image edit: the standalone nano-banana-3 CLI with per-arm spend caps, JSONL ledgering and media craft rules."
category: design
owner: Misty Step
prevents: Unledgered image spend, repeated full-image rerolls, FFmpeg zoompan jitter, and temporary provider URLs.
source: Misty Step studio brief and Google Gemini API image generation and pricing.
---

# Nano Banana 3 studio

Start with the approved art. Generate or edit when the brief needs something the available material cannot provide.

## Standalone CLI, D-187 spend cap, and ledger

Run the standalone workstation CLI `nano-banana-3` (`bin/nano-banana-3`, zero Overmind dependency) targeting `google/gemini-nano-banana-3` via the scoped `OPENROUTER_IMAGE_API_KEY` (falls back to `OPENROUTER_API_KEY` only when set) or `GEMINI_API_KEY`. Plan ~$0.034–$0.04 per 1K output and ~$0.113–$0.12 per 4K output. [Google pricing](https://ai.google.dev/gemini-api/docs/pricing#gemini-nano-banana-3)

Use the same arm and cap for generation and edits. Cap-bounded sub-dollar calls need no per-call approval; get human authorization before significant spend. The CLI checks estimated cost against the remaining balance and appends each successful output’s estimate and SHA-256 to a JSONL ledger.

```sh
nano-banana-3 --arm arm-a --cap 1.00 --balance --json
nano-banana-3 --arm arm-a --cap 1.00 --prompt "..." --out assets/hero.png --dry-run
nano-banana-3 --arm arm-a --cap 1.00 --prompt "..." --out assets/hero.png
nano-banana-3 --arm arm-a --cap 1.00 --edit assets/hero.png --prompt "Soften cast shadow; keep silhouette and crop" --out assets/hero-v2.png
```

Stop if the API key or balance is missing. Never bypass the ledger.

## Art direction, iteration, and media craft

1. **Brief concretely:** specify subject, physical materials, viewpoint, key light/shadow, focal point, aspect ratio (`16:9`, `4:5`, `3:2`), and quiet regions reserved for type or controls. Compose alternate crops when mobile would clip.
2. **Start at 1K, then `--edit`:** inspect in context for believable materials, legibility, and one focal point (reject plastic skin, ornamental glows, stock gestures, garbled text). Refine with `--edit` naming the exact region to change and what to preserve; reserve 4K for approved delivery frames.
3. **Motion:** when turning keyframes into pitch video or walkthrough motion, **never use raw FFmpeg `zoompan`** (integer rounding causes visible jitter); use smooth Playwright/HTML/Canvas/Remotion or high-FPS sub-pixel compositor pans instead.

Self-host approved assets under the project's served directory with project-relative paths, discard temporary URLs, and verify crop, contrast, alt text, and load at delivery size.
