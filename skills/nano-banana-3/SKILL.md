---
name: nano-banana-3
description: "Generate and edit earned UI mockups, editorial illustrations, product photos, learning visuals, and storyboard frames with standalone nano-banana-3, enforcing D-187 per-arm spend caps and JSONL ledgering."
category: design
expires: 2027-01-22
review_on_model_gen: true
---

# Nano Banana 3 studio

Use Nano Banana 3 (`google/gemini-nano-banana-3`) only when custom imagery genuinely earns its space under [Six Foundations](../foundations-lens/SKILL.md) (Simple ≠ Plain + Tactile Craft, zero slop). In `EXPLORE` design runs, each isolated Boat arm generates its own bespoke visuals — never share a pre-generated image pack across arms.

## Standalone CLI, D-187 cap, and JSONL ledger

Invoke the standalone workstation CLI `nano-banana-3` (`bin/nano-banana-3`) directly via OpenRouter or Gemini API with zero external orchestrator dependency:

```sh
nano-banana-3 --balance --arm arm-b --cap-usd 1.00 --json
nano-banana-3 --prompt "..." --out assets/hero.png --size 1K --aspect 16:9 --arm arm-b --dry-run
nano-banana-3 --prompt "..." --out assets/hero.png --size 1K --aspect 16:9 --arm arm-b --cap-usd 1.00 --authorized
nano-banana-3 --edit assets/hero.png --prompt "Soften bottle shadow; preserve label and crop" --out assets/hero-v2.png --arm arm-b --authorized
```

**D-187 spend gate.** Budget ~$0.034–$0.04 per 1K output and ~$0.113 per 4K output (count inputs, edits, and retries). Every live call requires explicit human authorization (`--authorized` or `NANO_BANANA_AUTHORIZED=1`) and passes the per-arm cap check against the append-only JSONL ledger before touching the network. Stop immediately if authorization, API key, or remaining arm balance is missing; never bypass the ledger.

## Art direction and targeted edits

1. **Brief concretely.** Name the subject, real physical materials, visual reference, camera viewpoint, key light and shadow, and single focal point. Leave quiet negative space wherever UI copy or controls will sit. Match aspect ratio to the slot (`16:9`, `4:5`, `3:2`) and compose alternate crops if mobile would clip.
2. **Start at 1K, inspect in context.** Check materials, legibility, and focal clarity. Reject plastic skin, neon glows, stock gestures, garbled text, and unmotivated texture.
3. **Iterate with `--edit`.** Pass the last accepted local image, naming the exact region to change and everything to preserve. Reserve 4K for the approved final asset.

## Workflows and media craft

- **UI mockups, editorial plates, product shots, and visual learning aids.** Anchor to real tasks, official verbatim brand marks, and verified figures; set essential copy in real HTML/app code rather than baking text into pixels.
- **Pitch video storyboards and motion.** Carry an approved reference frame forward to lock palette and lighting across beats. **Never animate generated frames with raw FFmpeg `zoompan`** (it introduces sub-pixel jitter); composite camera pans smoothly in Playwright/HTML/Canvas, Remotion, or a high-FPS compositor. For any paired TTS narration, always pronounce **Marin County** as **`muh-RIN` (`/məˈɹɪn/`)**, never `MAR-in` or `MARE-in`.

Self-host approved assets inside the project's served asset directory with project-relative paths, discard temporary URLs, record each generated asset's SHA-256 (to verify zero shared assets across `EXPLORE` arms), and inspect crop, contrast, alt text, and load at delivery size.
