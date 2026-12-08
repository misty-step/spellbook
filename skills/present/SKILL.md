---
name: present
description: "Present work using the Reader-First Medium Ladder, progressive disclosure, self-contained interactive HTML, Media Craft rules (Marin pronunciation and zero raw FFmpeg zoompan), and the 5-Beat Catch-Up Frame."
expires: 2027-01-22
---

# Present

Apply [Six Foundations](../foundations-lens/SKILL.md) — especially **One Thing at a Time** and **Signal vs. Noise** — so every briefing is immediately scannable and never a wall of text.

## Reader-First Medium Ladder

1. **Three lines of text** — a direct answer, fact, or pass/fail. Skip headings and decoration.
2. **Inline visual** — architecture, sequence, comparison, or trend.
3. **Interactive HTML** — a self-contained briefing with live comparisons or variant pickers when an inline visual cannot carry the result.

## Progressive disclosure law

- **30-second gist.** Fit the headline, 1–2 sentence takeaway, 3–4 crisp KPI or verdict cards, and exact decision or next call inside the first viewport at both `1440×900` and `390×844`.
- **One line per card.** Cap summary, architecture, and option cards at one 12–18 word takeaway — no paragraphs or bullet lists inside cards.
- **Collapse depth by default.** Put deep prose, trade-off matrices, raw multi-agent transcripts, and secondary receipts inside closed `<details>` or inactive tabs so the unexpanded page stays skimmable in `<= 60` seconds (~2–3 screen heights).
- **Show, don't tell.** Prefer an SVG diagram, sparkline, comparison bar, or compact badge over a paragraph. Verify visible above-the-fold word count and page height at both viewports before publishing.

## Interactive HTML briefings

- **Real data and verification evidence.** Draw SVG/Canvas charts and pass/fail matrices from real run numbers (never decorative placeholders). Embed playable `.mp4`/`.webm` walkthroughs and before/after screenshots beside each claim; keep video as embedded proof, not narrated slideshow briefings.
- **One focus, portable anywhere.** Give each screen one focal idea in light and dark themes with clear keyboard focus. Ship zero external CDN dependencies and stay safe on opaque origins (`sandbox="allow-scripts"` or `file://`): `<button type="button">` handlers, no required storage/cookies/cross-origin fetches, and `0` CSP or console errors in headed Chrome.

## Media and video craft

- **Zero raw FFmpeg `zoompan` jitter.** Never use raw FFmpeg `zoompan` for Ken Burns or camera motion — integer-pixel stepping causes visible stutter. Render camera motion through smooth Playwright/HTML/Canvas, Remotion, or a crisp high-FPS compositor pan.
- **TTS pronunciation — Marin County.** In all TTS narration, pronounce **Marin** as **`muh-RIN` (`/məˈɹɪn/`)** — NEVER `MAR-in` or `MARE-in`. Supply phonetic hints or SSML to every TTS engine and listen to the rendered audio before shipping.

## 5-Beat Catch-Up Frame & Execution Route Maps

1. **Look at this** — rendered result, diagram, or side-by-side first.
2. **What differs** — before/after or variant comparison aligned at a glance.
3. **Pay attention to** — surprises, edge cases, risks, and unverified gaps.
4. **Why** — key tradeoffs and the strongest rejected alternative.
5. **Needs you** — crisp binary or multiple-choice calls with a recommended default, or `"Nothing needed."`

For execution route maps, draw actual vs. expected routes side by side (rules, skills, tools, decisions in order), mark the first divergence, and link each beat to observed evidence.
