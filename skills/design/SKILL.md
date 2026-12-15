---
name: design
description: "Design, build or critique an interface, site or interaction. Use for visual direction, polish, layout shifts, keyboard use and first-load performance. For a choice among alternatives, see design-exploration."
metadata:
  category: design
---

# Design

What would make the person on the other side feel this was made for them?

Start with the actual material. Read the brief, look at the assets and try the existing experience. Respect the parts of its identity the owner wants to keep. Where the brief is open, trust your eye.

Find something particular to this subject worth building around. It might be the way a place looks at dusk, the rhythm of a line of copy, or the speed with which an expert can compare two records. Let that idea shape the composition and the way it works, all the way through.

Build enough to feel it. Try it at the sizes people use, with real content. Where does your eye go? What feels interchangeable? What gets in the way? Change the underlying idea if polish won't fix it. Preserve the detail that gives the work its character.

Try a [polish pass](references/polish.md) with touch, keyboard and relevant accessibility settings. [Verify](../verify/SKILL.md) the result. Keep settled product decisions in the project's design brief.

## When useful

- [Compare directions](../design-exploration/SKILL.md) when the owner has a meaningful choice.
- [Interaction](references/interaction-craft.md), [motion](references/motion.md) and [motion review](references/motion-audit.md) for details you can feel.
- [First load](references/first-load.md) for JavaScript and font costs. [Simplify](../misty/references/simplify.md) when state or rendering work keeps growing.
- [Critique](references/anti-slop.md) for cutting clutter and making hierarchy consistent. See [examples](references/exemplars.md) and [vocabulary](references/vocabulary.md) when something feels off.
- Run `node skills/design/scripts/audit.mjs <url-or-file> --screenshot-dir <dir>` for browser diagnostics and captures. Judge the design by using it.
