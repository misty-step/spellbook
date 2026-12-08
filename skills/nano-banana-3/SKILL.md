---
name: nano-banana-3
description: Use Nano Banana 3 to art-direct, generate, and edit UI mockups, editorial imagery, product photography, learning visuals, and storyboard frames.
category: design
owner: Misty Step
prevents: Unledgered image spend, repeated full-image rerolls, and shipped assets that depend on temporary provider URLs.
source: Misty Step studio brief and Google Gemini API image generation and pricing.
expires: "2027-01-22"
review_on_model_gen: true
---

# Nano Banana 3 studio

## Spend approval and ledger

Use the exact model slug `google/gemini-nano-banana-3`. Plan on ~$0.034–$0.04 per 1K output and ~$0.113 per 4K output. Google lists standard image output at $0.0336 for 1K and $0.113 for 4K. Count input and all requested outputs in the run estimate, using the current rates for the actual call. [Google pricing](https://ai.google.dev/gemini-api/docs/pricing#gemini-nano-banana-3)

**D-187 #1 requires explicit human authorization for paid calls.** Run every generation, layer pass, edit, upscale, and retry through `overmind imagegen` so each call is ledgered against the approved remaining ImageGen cap. Check the live balance before each call and confirm the ledger receipt before queueing another. Stop if authorization, ledger access, or sufficient balance is missing. Raw provider calls and unledgered fallbacks are prohibited. Use `overmind imagegen --help` for the installed CLI's options.

## Art direction and iteration

1. Brief the image in concrete terms. Name the subject, its real materials, the visual reference and what to borrow, the viewpoint, the key light and shadow, and the focal point. Specify where type or controls will sit and leave that area quiet. Match the ratio to the slot, such as 16:9 for a pitch frame, 4:5 for a portrait, or 3:2 for an editorial plate. Compose alternate crops when the subject would clip on mobile.
2. Start at 1K with one composition. Inspect it in context for believable materials, legibility, and a single clear focal point. Reject plastic skin, ornamental glows, stock-photo gestures, garbled text, and texture with no physical cause.
3. Use `--edit` with the last accepted local image. Name the exact region and change, then specify what to preserve. For example, soften the cast shadow under the bottle while preserving its silhouette, label, camera angle, and crop. Use layered mode when exposed by Overmind to deliver editable foreground, subject, and background, with a flattened preview. Verify alpha edges and layer alignment in the intended composite. Reserve 4K for the approved direction when delivery size warrants it.

## Studio workflows

- **High-fidelity UI mockups.** Mock up one real task with representative copy, data, and states. Critique hierarchy, task visibility, and mobile fit, then edit the weak region. Translate the approved layout into semantic code with working interactions, and check the rendered result against the mockup.
- **Editorial illustration and product photography.** Give an illustration one visual metaphor drawn from the subject. For a product shot, anchor shape, color, and materials to approved references and check them at delivery size. Apply official marks and lettering from canonical assets.
- **App visuals and Scry learning aids.** Draw the comparison, sequence, or mechanism the learner needs to grasp. Check each label and relationship against the source material, and set essential text in the app.
- **Command Briefings and Reports.** Build a visual plate around one finding or decision, with room for a caption. Use verified figures for quantitative graphics and keep source-backed evidence legible alongside the illustration.
- **Pitch Video.** Storyboard one frame per narrative beat. Carry forward an approved reference frame and lock camera, subject, palette, and lighting as needed for continuity. Review the contact sheet in sequence before finishing keyframes at delivery resolution.

Save approved assets in the project's served asset directory and reference them with project-relative paths. Self-host the files and discard temporary provider URLs. Check the actual crop, contrast, alt text, and load at delivery size.
