---
name: nano-banana-3
description: "Generate and edit earned bespoke visuals with the standalone nano-banana-3 CLI (OpenRouter/Gemini), enforcing D-187 per-arm spend caps, JSONL ledgering, and media craft rules."
category: design
owner: Misty Step
prevents: Unledgered image spend, repeated full-image rerolls, FFmpeg zoompan jitter, and temporary provider URLs.
source: Misty Step studio brief and Google Gemini API image generation and pricing.
expires: "2027-01-22"
review_on_model_gen: true
---

# Nano Banana 3 studio

Use Nano Banana 3 for earned bespoke visuals per [Foundations lens](../foundations-lens/SKILL.md) (Simple ≠ Plain + Tactile Craft). Never generate decorative filler or share pre-generated image packs across `EXPLORE` design arms.

## Standalone CLI, D-187 spend cap, and ledger

Run the standalone workstation CLI `nano-banana-3` (`bin/nano-banana-3`, zero Overmind dependency) targeting `google/gemini-nano-banana-3` via the scoped `OPENROUTER_IMAGE_API_KEY` (falls back to `OPENROUTER_API_KEY` only when set) or `GEMINI_API_KEY`. Plan ~$0.034–$0.04 per 1K output and ~$0.113–$0.12 per 4K output. [Google pricing](https://ai.google.dev/gemini-api/docs/pricing#gemini-nano-banana-3)

**D-187 requires explicit human authorization for paid calls.** Check remaining arm balance before generating, pass `--approved` (or `NANO_BANANA_APPROVED=1`) only after human approval, and enforce `--cap` per arm; the CLI appends every call to its JSONL spend ledger and records output SHA-256 hashes (used for 5-Up Deck Diversity verification).

```sh
nano-banana-3 --balance --arm arm-a --json
nano-banana-3 --prompt "..." --size 1K --aspect 16:9 --arm arm-a --cap 1.00 --out assets/hero.png --dry-run
nano-banana-3 --prompt "..." --size 1K --aspect 16:9 --arm arm-a --cap 1.00 --out assets/hero.png --approved
nano-banana-3 --edit assets/hero.png --prompt "Soften cast shadow; keep silhouette and crop" --out assets/hero-v2.png --approved
```

Stop if authorization, API key, or sufficient cap balance is missing. Raw unledgered provider calls are prohibited.

## Art direction, iteration, and media craft

1. **Brief concretely:** specify subject, physical materials, viewpoint, key light/shadow, focal point, aspect ratio (`16:9`, `4:5`, `3:2`), and quiet regions reserved for type or controls. Compose alternate crops when mobile would clip.
2. **Start at 1K, then `--edit`:** inspect in context for believable materials, legibility, and one focal point (reject plastic skin, ornamental glows, stock gestures, garbled text). Refine with `--edit` naming the exact region to change and what to preserve; reserve 4K for approved delivery frames.
3. **Video and narration craft:** when turning keyframes into pitch video or walkthrough motion, **never use raw FFmpeg `zoompan`** (integer rounding causes visible jitter); use smooth Playwright/HTML/Canvas/Remotion or high-FPS sub-pixel compositor pans instead. For any TTS narration mentioning Marin County, pronounce **Marin** as **`muh-RIN` (`/məˈɹɪn/`)**, never `MAR-in` or `MARE-in`.

Self-host approved assets under the project's served directory with project-relative paths, discard temporary URLs, and verify crop, contrast, alt text, and load at delivery size.
