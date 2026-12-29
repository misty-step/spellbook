---
name: design-exploration
description: "Compare six independent interactive themes, navigation concepts or visual directions with switchable prototypes in a navigable browser playground. Not for: polishing a chosen UI or extracting references."
metadata:
  bucket: positive-craft
  category: design
---

# Design exploration

## Fan out

The coordinator chooses six radically different aesthetic worlds without waiting for input and weaves in any seeds or references the owner offers.

Six independent Boat agents work in parallel. One fresh sandbox, one private brief, one build each. Each agent sees only its own brief and work. A single session never designs multiple directions.

Give each a distinct [Marmalade anchor](../design/references/exemplars.md), surface material, typography pairing and layout grammar. Change the first decision. Trace a route on luminous glass or pick a departure from a monospaced timetable on brushed aluminum. Preserve product identity, actions and saved state.

[Mix families](../design/SKILL.md#choose-a-visual-family) where identity is open. Try Linear Hairline Dark for triage, Technical Instrument for inspection, Stripe Crisp Precision for comparison and Tactile Arcade for play. Reject generic broadsheets and interchangeable Generic SaaS.

Every visualization reveals real data or system structure. [Motion](../design/references/motion-audit.md) shows where trains bunch up. No decorative WebGL blobs.

## Stitch

[Run the studio](scripts/studio.mjs) with `node scripts/studio.mjs < studio.json` from this skill. Share only the goal and live data contract. The lightweight assembler joins all six finished builds in one [navigable gallery](references/prototype.md) with a switcher outside the work.

Publish the generated gallery at a durable HTTPS URL that allows frames. Like [linen-keel](https://spellbook-a0fdd7e6.overmind-labs.pages.dev), let people try the same task at equal finish and return to a favorite. The owner chooses what carries forward.

**On Overmind, do not stage the generated `index.html`.** The CSP on `/things/{id}` sets `frame-src 'none'`. Staged galleries MUST NOT nest directions in `<iframe src="./...">`. The overview can load while every direction shows “Content is blocked”.

- Inline all six views and switch between them in one self-contained DOM.
- Or stage each independent direction as its own `/things/thing-...` and use normal links such as `<a href="/things/thing-...">Open direction</a>` for top-level navigation.

Browser and desktop work runs only on a Boat box made for the job.
