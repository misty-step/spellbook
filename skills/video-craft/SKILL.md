---
name: video-craft
description: "Make a product launch film, teaser or paid video ad. Write the spoken hook, lock the voice and beat grid, choreograph real product proof in Remotion and gate release on blind audio-and-video review."
category: design
---

# Video craft

Who is watching, what are they trying to finish, and what would they have to see in three seconds to believe you?

For a motion choice, [search the owner’s library](../design/references/exemplars.md) with `find --motion` by application. Play a comparable action, then fit its useful beat to the spoken line. Keep private references out of the film.

Capture the product, and drive any browser or desktop, [only on a Boat box made for the job](../verify/SKILL.md#only-on-a-boat-box), never on the owner’s own computer. Anywhere else, stop unless the owner has expressly allowed it for this one task.

## Say it first

Lead with what the buyer gets back: money recovered, hours saved, a risk gone. Write the line a customer would say to a colleague and read it aloud at ~145 words per minute (60–75 words for 25–30 seconds). Prove the benefit on screen, then ask for one action. Keep the claims you can substantiate.

At **0.0s** lock three things together: the real artifact already moving, a 5–7 word caption and the opening spoken line verbatim. “Get paid before rent is due” opens on the deposit arriving before the due date.

## Lock sound before picture

Perform a script of up to 60 seconds in **one continuous take**, from a human guide or a neutral studio read. Add an inline cue like `[curious]` only where the intention turns. When a line fails, rewrite and reread the whole thing.

```sh
openrouter-tts --text-file script.txt --out voice.wav --model elevenlabs/eleven-v4 --fallbacks none \
  --style 0.05 --stability 0.6 --similarity 0.8 --word-timestamps words.json
audio-mix --voice voice.wav --music bed.wav --out mix.wav --beats beats.json
```

[Word timing](../../bin/openrouter-tts) adds a paid `elevenlabs/scribe-v2` transcription. Check the words against the take. Listen for sharp S sounds, thin vowels and lost quiet consonants. Correct the [beat grid](../../bin/audio-mix) by ear and mark the stressed word and downbeat for each reveal.

## Move the eye

Compose native product captures or DOM recordings in Remotion on one consistent stage: a spring cursor glides to the action, the frame zooms into the proof, then settles so the result reads. Show the real interface, never a generated one.

Where an establishing shot or music is genuinely earned, route Kling motion through Higgsfield and other media models through OpenRouter. Check live model IDs and prices first. Direct those scenes with [animation direction](../animation-direction/SKILL.md).

Cut every 1.5–2s through the hook, then hold each proof 3–4s. Cut on action and match its direction and energy. Lead with the next sound by 12–24 frames; let the last one trail. Land interface sounds on the beat grid, 2–4 frames before the contact cut. Leave a brief beat before the payoff. Watch muted in a 9:16 crop with captions clear of the proof.

Master the final mix with music 3–6 dB under speech: −14 LUFS integrated, −1.0 dBTP ceiling, 4–8 LU loudness range. If it sounds flat, fix the performance or the balance.

## Blind release gate

Give an isolated, fresh `gpt-6.3-astra` session only the MP4, audience and intended takeaway, played natively with sound. Ask which benefit landed in three seconds, the first timestamp that broke attention and a 1–10 score for each: **Vocal Naturalness**, **Copy Persuasion**, **Cut Rhythm & Mix**, **Proof Legibility**.

Release when every score reaches **8.5/10**. Otherwise repair the earliest break, recut and repeat with a fresh reviewer. Save each render, critique and decision.
