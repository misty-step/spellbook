---
name: present
description: "Catch a reader up with a scannable visual briefing, trace-backed route map or project diagram. Not for: exploring design variants or investigating recurring mistakes."
category: communication
---

# Present

Assume no prior context. Name the thing and its purpose in plain English before using shorthand. Can a newcomer tell what happened and why it matters from the first screen alone?

## 390×844 above-the-fold contract

Every report must tell a newcomer **what happened, why it matters and what comes next** without scrolling.

- At most **one compact status line** across the whole opening, e.g. `FYI` or `DECISION`. Never stack pills or repeat the status in the masthead.
- Make the headline the plain-English answer or recommendation in **9 words or fewer**. Replace “Overmind 10x Wins & Adversarial Slop Audit” with “Cut 6,300 dead lines & fix 5 waits”.
- Keep the lede to **2 plain sentences and 220 characters at most**. Explain the stakes and next step. Distinguish estimates from results.
- Start the first concrete visual or three plain-English takeaways **before y = 520 CSS pixels**. Show all three points on that screen. A logo, section heading or empty container doesn't count.
- Keep file and repository paths, job IDs, commit SHAs, SQL, raw event or trace counts, methodology and deep evidence **below y = 844** or inside closed `<details>`. Keep the visible summary plain too.

On a [Boat box](../verify/SKILL.md#only-on-a-boat-box), run `node scripts/check-mobile-fold.mjs report.html` from Spellbook with Playwright and Chrome. Use a device-width viewport, `h1`, a short paragraph and a real chart, image, table or three-item `ol`/`ul`. For custom layouts mark the status with `data-status`, the visual itself with `data-visual` or the three items’ parent with `data-takeaways`. Fix failures, then read the rendered phone screen. The [checker](../../scripts/check-mobile-fold.mjs) measures layout and flags common technical text. Judge clarity and relevance yourself.

## Give the evidence a reading order

After the answer, unfold the evidence in this order.

1. **Impetus and stakes** — What triggered this? Who stands to gain or lose what?
2. **Observation** — What did we see? Show the baseline.
3. **Hypothesis** — What might explain or improve it? Predict a visible difference.
4. **Experiment** — What did we actually compare, on how many cases? Separate live observations, simulations and proposals.
5. **Conclusion and confidence** — What changed, by how much? Give the confidence level, why and what could reverse it. End with the decision, recommended action and tradeoff, or “Nothing needed.”

## Show the work

Use three lines for a simple answer. After a long run, show where to look, what differs, risks, reasons and the decision. Draw sequences, chart quantities, tabulate exact values, align before and after, show real captures. Animate a transition or let readers try a choice when that explains the result. Label the takeaway beside each visual. Keep methods, traces and raw data expandable. Avoid dashboard grids.

For **every project-specific report**, open the product and its design sources first. Use its own design system, typography, palette, logo and visual language throughout.

Where identity is open, choose a [Marmalade family](../design/SKILL.md#choose-a-visual-family) that makes the evidence easier to read. Try a Technical Instrument trace for timing or a Stripe Crisp Precision comparison for costs. Set the Manaburn register explicitly when using it. Reject generic broadsheets. Penalize interchangeable Generic SaaS layouts. Let the evidence shape the page.

For a route map, draw expected and actual paths side by side from run traces. Mark the first divergence. Link rules, tools and branches to evidence.

Open the result as the recipient will. Inspect pixels and try drill-downs at 1440px and 390px. Drive a browser or desktop [only on a Boat box made for the job](../verify/SKILL.md#only-on-a-boat-box), never on the owner’s own computer. Anywhere else, stop unless the owner expressly allows it for this task.

For narration, check [voice-distill](../../bin/voice-distill) with `--check-tts`, render with [openrouter-tts](../../bin/openrouter-tts) and listen.

[Map a project](references/project-anatomy.md)
