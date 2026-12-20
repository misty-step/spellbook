# Upgrade `video-craft` Skill & Audio-Mix Tooling to SOTA 2026 Audio-First + Remotion Craft

## Why
Live launch films built under our first `video-craft` skill (stitching static Chrome recordings to random Veo B-roll with spliced per-sentence TTS and squashed `1.0 LU` mastering) failed Phaedrus's bar on voice naturalness, cut rhythm, and copy persuasion. Deep research across SOTA 2026 agentic launch video workflows (`Remotion`, `Stageshow`, audio-first beat grids, single-pass studio TTS with vocal direction, J/L-cut flow, and 3-second direct-response hooks) identified the exact structural upgrades needed across Spellbook.

## User Story
As an agent producing a product launch film, teaser, or paid video ad for any Misty Step venture:
1. `skills/video-craft/SKILL.md` guides me cleanly through an **audio-first, cohesive choreography workflow** rather than gluing raw screenshots onto unrelated AI B-roll with choppy spliced TTS.
2. A lightweight reusable `bin/audio-mix` CLI handles broadcast mastering cleanly (`90 Hz` HPF, de-esser, gentle dynamics keeping **`4–8 LU` LRA** — never crushing voice to `1.0 LU` — sidechain music ducking `-3 to -6 dB` under voice, `-14 LUFS` / `-1.0 dBTP` loudness normalization, and beat/onset timestamp JSON extraction).
3. `bin/openrouter-tts` cleanly supports single-pass studio reads with explicit voice-direction hygiene (`style`, `stability`, `similarity`, natural inline audio tags, and optional word-timestamp output).

## Core Craft Invariants for `skills/video-craft/SKILL.md`
- **Spoken direct-response copy first (`~145 WPM`):** `25–30s` = `60–75 words` max; zero logo preamble; Frame-1 `0.0s` triple lock (visual artifact + 5–7 word caption + opening spoken line match verbatim); concrete ICP vernacular, zero dev/PRD jargon.
- **Single-pass voiceover & broadcast audio:** Render `<=60s` voiceover in ONE continuous pass (never choppy sentence splices!) using neutral modern studio settings (`style 0–10%`, `stability 50–65%`, `similarity 75–82%` or STS from human guide). Preserve `4–8 LU` loudness range, sidechain-duck music `-3 to -6 dB`, layer tactile UI Foley peaking `2–4f` before cuts, and lock word-timestamps + beat grid **before animating a single frame**.
- **Cohesive UI choreography (Remotion + Stageshow framing):** Never generate UI with diffusion, and never smash static full-screen browser recordings against unrelated AI B-roll. Compose real product captures / DOM-driven recordings in Remotion (or clean motion-design pipelines) with spring cursor glide, auto-zoom on focal proof, `Stageshow`-style editorial framing, J-cuts (`12–24f` audio lead), L-cuts, `1.5–2s` hook cadence → `3–4s` readable proof holds, and 9:16-safe muted-autoplay captions.
- **Hard native A/V quality gate:** Isolated blind native audio+video review grading Vocal Naturalness, Copy Persuasion, Cut Rhythm & Mix, and Proof Legibility on `1–10` — **reject & recut anything under `8.5/10`** (never deploy an unusable cut).

## Acceptance Criteria
- `skills/video-craft/SKILL.md` updated cleanly (concise, high-signal, Bitter-Lesson-aligned — zero bloat).
- `bin/audio-mix` added with deterministic FFmpeg unit/smoke tests verifying `-14 LUFS`, `-1.0 dBTP`, healthy `LRA` (`>=3.5 LU` on dynamic speech), and sidechain music ducking.
- `bin/openrouter-tts` upgraded cleanly with unit tests (zero broken existing flags).
- All Spellbook tests pass cleanly before settle.
