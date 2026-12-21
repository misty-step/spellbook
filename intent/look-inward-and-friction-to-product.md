# Operating Principles: Look Outward & Inward + Friction → Product

## Why

Strong agents reach outward for libraries and docs, yet routinely re-implement primitives that already exist in sibling repositories — and repeatedly patch around recurring engineering, operational, or go-to-market friction instead of asking whether reusable software or a standalone product belongs there.

Codifying both questions concisely into their natural Spellbook skills sharpens architectural reuse and product instincts without adding checklists, gates, or token bloat.

## User Story

As a builder or shaper using Spellbook before designing, building, or reflecting on recurring friction:

1. **Look Outward & Inward:** Before designing or implementing a capability, I am prompted to look both **outward** (best external OSS, tools, and primary literature) and **inward** (existing sibling repositories and internal packages across the organization — reusing or extracting a shared library rather than rebuilding the same primitive twice).
2. **Friction → Product:** Whenever recurring engineering, operational, or go-to-market friction surfaces across runs or projects, I am prompted to ask whether reusable software or a standalone product belongs there rather than treating it as endless local glue.

## Skill Placement (Subtractive, Portable Voice)

Keep every edit lightweight and non-prescriptive (**1–2 crisp sentences per file**, zero procedural checklists or scoring rubrics), preserving **100% portable open-source voice** inside `skills/` (zero organization names, internal repo names, or personal names so portable-voice and private-term CI checks stay green):

- **`skills/research/SKILL.md`** and **`skills/research/references/pre-design.md`**: Make the outward-and-inward check explicit — scout strong external prior art AND existing sibling repositories/internal packages you can reuse or extract before building from scratch.
- **`skills/overmind/SKILL.md`**: Pair the existing internal-package line with a concise outward-and-inward check (reuse or extract a shared internal package when a primitive recurs across products).
- **`skills/reflect/SKILL.md`** and **`skills/misty/SKILL.md`**: Add the Friction → Product question — when the same engineering, operational, or go-to-market friction recurs across projects, ask whether reusable software or a standalone product belongs there.
- Leave `skills/design/SKILL.md` and `rules/core.md` untouched (keep each principle in its natural owner without global prompt tax).

## Acceptance Criteria

- Concise, non-bloated edits in `skills/research/SKILL.md`, `skills/research/references/pre-design.md`, `skills/overmind/SKILL.md`, `skills/reflect/SKILL.md`, and `skills/misty/SKILL.md` (`<= +2` sentences per file, zero checklists, 100% portable voice).
- All existing skill count, line budget, and contract assertions remain intact; `catalog.json` regenerated (`node scripts/compose.mjs catalog --write`) and verified in sync.
- `./scripts/check fast` and `npm --prefix site run build && npm --prefix site run check` pass cleanly, followed by independent blind review before settling to `master`.
