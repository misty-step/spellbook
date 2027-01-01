---
name: explainer-video
description: "Make a short code-generated explainer video for an architecture proposal. Render kinetic typography and state diagrams to MP4 with a chaptered Stage player. Not for: launch ads, live walkthrough evidence or interface animation."
tier: on-demand-specialist
category: communication
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Explainer video · jade-comet

Use Video 3 as the default. **Zero video-generation models.** Draw every frame with code. Make the case in **25–40 seconds**, silent by design. One decision, one diagram, three beats. If the order of operations doesn't matter, find the actual tradeoff before rendering.

## Cut the story before the frames

Use the 35-second clock below. Change chapter starts and cues together if retiming.

| Chapter | Picture | Caption |
| --- | --- | --- |
| 0–10 · Problem | Start on the unexpected result. Trace the broken handoff and loop the retry back to its cost. | **Cast wins. Builds repeat.** |
| 10–24 · Solution & Order | Keep the winner fixed. Connect the missing proof while the old path still works. Show the check pass **before** removing that path. | **First, verify the win.** Then retire the fallback. |
| 24–35 · Payoff & Decision | Replay the same input. Hold on the closed state without the loop. Name the choice the viewer should make. | **One win. No retry.** Combine both changes. |

- **Manaburn Instrument.** Near-black canvas, off-white ink, electric blue for the active path, orange for loss, Volt for resolution. Label each state; shape and direction must carry meaning without color. Use thick connectors, oversized symbols and a traveling signal, not a screenful of boxes.
- **Type is the voice.** IBM Plex Sans 600, tight tracking, roughly 90 px at 720p. Set the verb or consequence in accent ink. One line, two to six words, several seconds to read. Reserve Plex Mono for chapter, time and short evidence labels.
- **Animate cause, then effect.** Ease out the lead. Land the stressed phrase with a short damped spring, stagger nodes by ~120 ms, then let them settle. Move the proof down the wire; change the endpoint, not the camera. No title bumper or decorative motion.

## Render and package

Drive a browser only on a Boat box made for the job, never on the owner’s own computer. Anywhere else, stop unless the owner expressly allowed it for this task.

Copy [render-template.mjs](render-template.mjs) to an empty working directory. Replace the sample cues, state transitions, choices and evidence as one story. With Node 22+, FFmpeg (libx264) and ffprobe:

```sh
npm install --save-exact playwright@1.66.1 @fontsource-variable/ibm-plex-sans@5.3.0 @fontsource/ibm-plex-mono@5.3.0
npx playwright install chromium
node render-template.mjs
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt,r_frame_rate,nb_frames,duration film.mp4
for t in 5 15 28; do
  ffmpeg -v error -y -ss "$t" -i film.mp4 -frames:v 1 "frame-$t.png"
done
```

Keep the lockfile and renderer with the production. Pin browser and encoder builds. Load fonts locally before frame zero. Sample only `frame / 30`, never real-time recording, sleeps or random effects. Stream PNGs to FFmpeg: **H.264, 1280×720, 30 fps, yuv420p, +faststart**. The starter writes `film.mp4` and a self-contained `stage.html`.

## Stage is the decision surface

Keep the slim identity rail and checker mark. At desktop width give the 16:9 player 2.4× the verdict column. Start with a legible poster, play affordance and duration. Use `<video controls playsinline>`, not a canvas pretending to play. Problem / Fix / Payoff buttons seek **and play** at 0 / 10 / 24; derive the active button and time from playback, including manual seeks.

One headline, one sentence and a primary recommendation beside the film. Keep the risk visible. Mark the selected alternative. For embedded decisions set `stageOrigin` to the trusted parent origin; otherwise choices stay local. Put mechanism, verification and removal evidence in closed `<details>`. Below 940 px stack player first; pair choices and keep chapter taps at least 44 px high.

## Refuse a broken handoff

- Verify the probe against the contract (1,050 frames for 35 s). **Open the decoded frames** at 5, 15 and 28 s. Can you see the failure, safe order and payoff? For a cut ending at or before 28 s, sample its final hold instead. Watch at 1× for jumps, obscured words and reading time. Recut the first unclear moment.
- Exercise the actual Stage preview at **1440×900 dark and light, 390×844 mobile**. Inspect screenshots, play inline, jump all chapters, scrub back, pause, select a decision and expand the drill-down. Reject clipped type, overflow, dead controls or a poster that needs playback to explain the problem.
