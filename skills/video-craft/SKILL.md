---
name: video-craft
description: "Make a product launch video, promo or teaser that feels human-edited. Use to pair real product footage with frontier video models, cut picture and sound as one flow, and pass each render through a blind audio-and-video critique before release."
category: design
---

# Video craft

What should a stranger feel and remember after one viewing, sound on or off?

## Start from the real product

Record the product doing real work at native resolution. Let generated footage carry mood, place and transitions around that truth. Never let it stand in for the interface. Choose a frontier model per shot, such as fal.ai Kling 4.5 Preview (`kling/v4.5-preview`), Seedance 2.6 (`bytedance/seedance-2.6`), Muse Video 2 (`meta/muse-video-2`) or Veo 3.1. Check the live model page for the current endpoint, inputs and price before you spend. Give narration a real performance: a recorded voice, or [voice-distill](../../bin/voice-distill) and [openrouter-tts](../../bin/openrouter-tts) checked by ear for emphasis and breath.

## Cut for flow

1. Hook within two seconds with an unmistakable image of the product at work, motion already underway.
2. Give each shot one idea. Change the beat where the viewer's understanding changes. Land picture and music on the same downbeat.
3. Carry momentum across every cut. Match direction of travel and eye-line. Lead into a shot with its sound (J-cut); let sound trail to let a moment land (L-cut). Leave a breath of silence before the payoff.
4. Hold the interface long enough to read. Show the result, then the name.
5. Mix for laptop and phone speakers: voice clear over music, steady loudness, captions for muted autoplay.

Open [relevant work in the reference library](../design/references/exemplars.md) and name the editorial decision you are borrowing, such as a cut point, a sound bridge or a pacing curve. Use [animation review](../animation-review/SKILL.md) to find the first broken frame in a generated shot.

## Blind critique before release

Every candidate render passes an isolated blind critique by `gpt-6.3-astra` before publication. Give a fresh session only the rendered MP4, so it perceives picture and sound together, plus the audience and the one thing they should take away. Keep prompts, model names and your intentions out. Ask what it understood at two seconds, where attention dropped, which cut or sound jarred and whether the product looked real. Repair the earliest break and send the new render to a fresh critique. Save each render, critique and decision with the project. Without `gpt-6.3-astra`, hold publication and say so.
