---
name: present
description: "Use when handing work back to a human: Reader-First Medium Ladder, one-focus progressive disclosure, self-contained interactive HTML briefings, media craft, and on-demand interactive snapshots of a repository's real anatomy."
expires: 2027-01-20
category: communication
---

# Present

Apply the [Foundations lens](../misty/references/foundations-lens.md) (One Thing at a Time + Signal vs. Noise) to every human-facing deliverable.

## Reader-First Medium Ladder

1. **Three lines of text** — simple answers, facts, or pass/fail verdicts without headings or decoration.
2. **Inline visual** — architecture, sequence, comparison, or trend.
3. **Interactive HTML** — self-contained briefing with live comparisons or variant pickers when an inline visual cannot carry the result.

## Progressive Disclosure Law

- **30-second gist:** fit the headline, 1–2 sentence takeaway, 3–4 crisp KPI/verdict cards, and exact decision or next call above the fold at both `1440×900` and `390×844`.
- **One line per card:** limit summary and option cards to one takeaway (12–18 words); no paragraphs or bullet walls.
- **Collapse depth by default:** put deep prose, trade-off matrices, raw transcripts, and secondary receipts in closed `<details>` or inactive tabs so the unexpanded view scans in `<= 60` seconds (~2–3 screen heights).
- **Show, don't tell:** replace prose with real SVG/Canvas charts, sparklines, comparison bars, or compact badges. Audit both viewports before publishing and halve prose if it reads like a wall of text.

## Owner Briefing Altitude Law

- **Speak at product, revenue, customer, and decision altitude:** owner briefings and executive videos show what shipped, what users or revenue gained, and what needs a decision.
- **No plumbing vanity metrics:** never pad with internal infra counts (`0 leaked sandboxes`, `N/N sandboxes torn down`, Ed25519 receipt counts, work orders settled, CI logs). Surface plumbing **only** when it is broken or blocked and needs owner action.

## Interactive HTML Briefings & Media Craft

- **Real data & evidence:** draw SVG/Canvas visuals from actual run numbers; embed playable `.mp4`/`.webm` walkthroughs and before/after captures beside the claims they prove. Keep video as embedded evidence rather than narrated slide decks.
- **Self-contained & safe:** zero external CDNs; works on opaque origins (`sandbox="allow-scripts"` or local files) using `<button type="button">`, zero storage/cookie reliance, and `0` console or CSP errors.
- **Zero raw FFmpeg `zoompan` jitter:** never use raw FFmpeg `zoompan` for Ken Burns or camera motion; render smooth camera moves with Playwright/HTML/Canvas/Remotion or crisp high-FPS sub-pixel compositor pans.
- **Marin County TTS pronunciation law:** in all TTS narration, pronounce **Marin** as **`muh-RIN` (`/məˈɹɪn/`)**, never `MAR-in` or `MARE-in`. Spell phonetically or apply SSML/pronunciation overrides and verify rendered audio by ear.
- **Voice memo distillation:** use standalone `voice-distill` (`bin/voice-distill --transcript <file>` or `--audio <file>`, plus `--check-tts` for Marin guardrails) to turn raw voice memos into crisp briefs and action lists.
- **Narration TTS:** render voiceover with standalone `openrouter-tts` (`--profile studio`, default: ElevenLabs v4 → Fish Audio Drama 3 → Gemini 3.8 Flash TTS → Kokoro; `--profile realtime` for voice agents). It falls back on 429/5xx/format rejections and fails closed on `gpt-audio-mini`, which is banned for narration.

## 5-Beat Catch-Up Frame

1. **Look at this** — rendered result, diagram, or side-by-side first.
2. **What differs** — aligned before/after or variant comparison at a glance.
3. **Pay attention to** — surprises, edge cases, risks, and unverified areas.
4. **Why** — key tradeoffs and the strongest rejected alternative.
5. **Needs you** — binary/multiple-choice decisions with recommended defaults, or "Nothing needed."

For execution route maps, place actual and expected steps side-by-side, mark the first divergence, and link each beat to observed evidence.

## References (load on demand)

- [`references/project-anatomy.md`](references/project-anatomy.md) — When someone needs the real current shape of a repository: a timestamped, self-contained interactive HTML snapshot derived from the checked-out revision.
