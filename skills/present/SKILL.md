---
name: present
description: "Present work with the Reader-First Medium Ladder, the Empathy for the Reader & Progressive Disclosure Law for briefings, dossiers, council reports, and catch-ups, self-contained interactive HTML, the 5-Beat Catch-Up Frame, and Execution Route Maps."
expires: 2027-01-20
---

# Present

## Reader-First Medium Ladder

1. **Three lines of text** — a simple answer, fact, or pass/fail. Skip headings and decoration.
2. **Inline visual** — architecture, sequence, comparison, or trend.
3. **Interactive HTML** — a self-contained briefing with live comparisons or variant pickers when an inline visual cannot carry the result.

## Empathy for the Reader & Progressive Disclosure Law

- **30-second gist** — For every briefing, dossier, council report, and catch-up, fit the headline, 1–2 sentence takeaway, 3–4 crisp KPI or verdict cards, and exact decision or next call in the first viewport at both `1440×900` and `390×844`. Make the entire gist readable in under 30 seconds.
- **One line per card** — Give summary, architecture, and option cards at most one takeaway of about 12–18 words. Omit paragraphs and bullet lists.
- **Collapse depth by default** — Put deep prose, long trade-off matrices, raw multi-seat council transcripts, full tool inventories, and secondary evidence inside closed `<details>` or inactive tabs. Keep the unexpanded briefing skimmable in ≤60 seconds and roughly 2–3 screen heights.
- **Show, don't tell** — Ask whether an SVG diagram, sparkline, comparison bar, or compact badge can replace a paragraph. Cut every word the reader can spare.
- **Pre-publish gate** — At both viewport sizes, check the visible above-the-fold word count against the 30-second budget and measure the full unexpanded page height. If it reads like a wall of text, collapse the depth, halve the prose, and check again.

## Interactive HTML Briefings

- **Real data, drawn live** — interactive SVG or Canvas charts, timelines, sparklines, pass/fail matrices, and architecture or state diagrams built from the run's actual numbers, with detail on hover and focus; never a decorative or invented figure.
- **Real verification evidence** — embedded playable `.mp4` or `.webm` walkthroughs of what actually shipped and side-by-side before/after screenshots, each beside the claim it proves. Keep video as embedded evidence and retire narrated slideshow briefings.
- **Quintessence** — Give each screen one focal idea in both themes. Use type and whitespace for hierarchy, with clear keyboard focus and immediate feedback.
- **Opens anywhere, breaks nowhere** — zero external CDN dependencies (styles, scripts, fonts, and media travel with the page), and safe on an opaque origin such as a `sandbox="allow-scripts"` frame or a local file: `<button type="button">` handlers instead of `<form>` submits, no reliance on storage, cookies, or cross-origin requests, and `0` CSP violations or console errors when opened in a headed browser.

## 5-Beat Catch-Up Frame

1. **Look at this** — visual first: the rendered result, the diagram, the side-by-side, before any explanation.
2. **What differs** — before/after or variant against variant, aligned so the change is visible at a glance; never make the reader hunt for it.
3. **Pay attention to** — surprises, edge cases, risks, caveats, and what remains unverified.
4. **Why** — the few judgment calls and tradeoffs that shaped the result, and the strongest alternative you rejected.
5. **Needs you** — crisp binary or multiple-choice decisions, each with a recommended default — or say "Nothing needed." Always answer this beat, even for small work.

## Execution Route Maps

Draw the actual and expected routes side by side, with rules, skills, tools, and decisions in order. Mark the first divergence. Link each beat to observed evidence and use the `design` skill’s guidance for evidence surfaces.
