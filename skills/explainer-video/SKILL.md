---
name: explainer-video
description: "Make a short code-generated explainer video for Stage. Animate a state diagram and kinetic type into a chaptered MP4 with Playwright and FFmpeg. Not for: launch ads, live walkthrough recordings or still briefs."
tier: on-demand-specialist
category: communication
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Explainer video · jade-comet

Default to the blind comparison winner, Video 3. **Zero video-gen models**, including inserts and transitions. Render every frame from code. The reference HTML preserves the player, copy and cuts; the embedded movie and poster were omitted. The starter interprets the motion, not recovered footage.

## Storyboard one decision

25–40 seconds, exactly three beats. Use the 35-second cut unless the story earns a retime. Write the last verb first. A viewer with sound off should be able to say what to do and why the order matters.

| Chapter | Hold the geography; change the state |
| --- | --- |
| 0–10 · Problem | Open on the failure, no title card. Trace the expensive edge twice: Cast wins → no proof → retry. “Another build burns quota.” |
| 10–24 · Solution & Order | Break that edge. Show the prerequisite passing **before** the destructive step. “Verify the win first.” Then “Retire the fallback.” Keep the cost of reversing them visible beside the film. |
| 24–35 · Payoff & Decision | Replay the same input without the return path. “One win. No retry.” Hold the actual ask through the end: “Ship both, in order.” |

**Manaburn, instrument register.** Ink on near-black, Plex Sans bold and tightly tracked for the kinetic caption, Plex Mono for chapter and time. One short clause per hold, two holds per beat. Keep type clear of the control strip. Prefer three large labeled states and a thick moving path to tiny UI, cards of prose or stock footage. Let color follow meaning; deleting the loop must read even in grayscale.

Compute time as frame / 30. Ease the caption up quickly (cubic out, about half a second), stagger arrivals, spring the changed node once with damped overshoot, then let eyes rest. No wall clock, network assets, randomness or recorded browser timing.

## Render in a scratch directory

Drive a browser or a desktop only on a Boat box made for the job, never on the owner’s own computer. Anywhere else, stop unless the owner expressly allowed it for this one task.

Copy [render-template.mjs](render-template.mjs) and [stage.html](stage.html) together (rename the site’s inert stage.html.txt download to stage.html). With Node 22+, FFmpeg (libx264) and ffprobe:

```sh
npm install --save-exact playwright @fontsource-variable/ibm-plex-sans @fontsource/ibm-plex-mono
npx playwright install chromium
node render-template.mjs
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt,r_frame_rate,duration,nb_frames film.mp4
```

Keep the lockfile and tool versions for repeats. Edit the frame function and Stage copy together. Changing seconds scales cuts and holds; keep each claim readable. Expect H.264 yuv420p, 1280×720, 30/1, duration × 30 frames, MP4 with `+faststart`. Inspect the **decoded** 5s, 15s and 28s PNGs emitted by the renderer (for short cuts the starter caps the last sample at duration − 1; check the final beat separately if needed). Check glyphs, contrast, safe edges and that the three pictures alone tell the story. Watch at 1× for jumps and reading time.

## Hand off the self-contained index.html

Keep the native `<video controls playsinline>`, meaningful poster, play/duration affordance and numbered Problem / Fix / Payoff scrub buttons. Pair it with a verdict, one consequence and explicit Stage choices including no change. Hide implementation evidence, never the deciding risk, in closed technical details.

Before publication check the actual Stage /things/{id} embed at 1440×900 dark and light and 390×844 mobile. Capture PNGs. Play inline, jump each way, drag the native seek bar and check active chapter and time. Verify keyboard focus, readable phone labels, no overflow, details toggle and selected decision feedback. Check parent delivery in a test host, not by submitting a live decision. Report local-only evidence as such.
