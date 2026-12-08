---
name: voice-distill
description: "Distill voice memos and audio transcripts into concise gist, decisions, action items, and open questions using standalone voice-distill, applying Signal vs. Noise and TTS pronunciation rules."
category: communication
expires: 2027-01-22
---

# Voice distill

Turn raw voice memos into concise, actionable notes using the standalone `voice-distill` CLI (`bin/voice-distill`), grounded in [Six Foundations](../foundations-lens/SKILL.md) (One Thing at a Time and Signal vs. Noise).

## Usage

```sh
voice-distill --input memo.m4a --out summary.md            # audio memo (live API or local whisper)
voice-distill --input transcript.txt --mode local          # deterministic offline distillation
voice-distill --input script.txt --check-pronunciation     # check TTS narration pronunciation rules
voice-distill --input transcript.txt --mode dry-run --json # inspect plan without API calls
```

## Output shape

Keep distilled output short and scannable — never dump unedited monologue walls:

1. **Gist** — one sentence naming the point of the memo.
2. **Decisions** — explicit commitments or rulings made.
3. **Action items** — verb-first concrete next steps.
4. **Open questions** — unresolved items that need follow-up.

## TTS narration pronunciation rule

When turning distilled notes into spoken TTS narration, always pronounce **Marin County** as **`muh-RIN` (`/məˈɹɪn/`)** — never `MAR-in` or `MARE-in`. Supply phonetic hints or SSML to the TTS engine and listen to the rendered audio to confirm before shipping.
