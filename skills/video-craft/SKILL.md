---
name: video-craft
description: "Make a product launch film, teaser or paid video ad. Write the spoken hook, lock the voice and beat grid, choreograph real product proof in Remotion and gate release on blind audio-and-video review."
category: design
---

# Video craft

Who is watching, what are they trying to finish, and what would they have to see in three seconds to believe you?

## Say it first

Lead with what the buyer gets back: money recovered, hours saved, a risk gone. Never narrate a feature tour. Write the line a customer would say to a colleague. Read it aloud at ~145 words per minute (25–30 seconds: 60–75 words max). Cut internal names, specs and roadmap language. Prove the benefit on screen, then ask for one action. Cut any claim you can’t substantiate.

At **0.0s** lock three things together: the real artifact already moving, a 5–7 word caption and the opening spoken line verbatim. “Get paid before rent is due” opens on the deposit arriving before the due date, not the payments menu. No logo preamble.

## Lock sound before animating a frame

For up to 60 seconds, perform the entire script in **one continuous take**. Direct a human guide for speech-to-speech or try a neutral studio read (style 0–10%, stability 50–65%, similarity 75–82%). Use a natural inline cue like `[curious]` only where the intention turns. Listen for breath, stress and pronunciation. Rewrite and reread the whole thing; never splice sentences.

```sh
openrouter-tts --text-file script.txt --out voice.wav --model elevenlabs/eleven-v4 --fallbacks none \
  --style 0.05 --stability 0.6 --similarity 0.8 --word-timestamps words.json
audio-mix --voice voice.wav --music bed.wav --out mix.wav --beats beats.json
```

[Word timing](../../bin/openrouter-tts) adds a paid `elevenlabs/scribe-v2` transcription. Check words against the take and restore caption spelling. Listen for sharp S sounds, thin vowels and lost quiet consonants; `audio-mix` handles de-essing and tonal balance. Tap through the [music onsets](../../bin/audio-mix); correct the beat grid by ear. Mark the stressed word and downbeat for each reveal. Lock both maps before picture.

## Move the eye, not the whole browser

Compose native product captures or DOM recordings in Remotion or an equivalent motion-design tool. Use Stageshow-style framing: one consistent stage, a spring cursor glide to the action, auto-zoom into the proof, then settle so the result reads. Never generate UI with diffusion or intercut static full-screen recordings with unrelated AI B-roll.

Keep this stack: `openrouter-tts` voice and word timing, the `audio-mix` beat grid and Stageshow-style UI choreography in Remotion. Only when a non-UI establishing shot or music is genuinely earned, route Kling motion shots through Higgsfield and other image, music, speech or video models through OpenRouter. Check live model IDs and prices before spending. Direct those scenes with [animation direction](../animation-direction/SKILL.md).

Cut every 1.5–2s through the hook, then hold each proof 3–4s. Carry momentum across each cut: cut on action and match the direction and energy of movement instead of stringing static stops together. Preserve eye-line. Lead with the next sound by 12–24 frames (J-cut); let the previous sound trail across the change (L-cut). Land tactile UI Foley on the locked beat grid, peaking 2–4 frames before contact cuts. Leave a brief beat before the payoff. Keep captions clear of proof and platform controls; watch muted in a 9:16 crop.

Master the final mix including Foley. Duck music 3–6 dB under speech. Aim for −14 LUFS integrated, −1.0 dBTP ceiling and 4–8 LU loudness range. Listen on phone and laptop. If flat, fix the performance or balance rather than squeezing it further.

## Blind release gate

Give an isolated, fresh `gpt-6.3-astra` session only the final MP4, audience and intended takeaway. Require native playback with sound, not frames or a transcript. Ask which buyer benefit landed in three seconds, the first timestamp that broke attention and a 1–10 score for each: **Vocal Naturalness**, **Copy Persuasion**, **Cut Rhythm & Mix**, **Proof Legibility**.

Any score below **8.5/10** rejects the cut. Never average away a miss. Repair the earliest break, recut and repeat blind with a fresh reviewer. Save each render, critique and decision. No complete native review, no release.
