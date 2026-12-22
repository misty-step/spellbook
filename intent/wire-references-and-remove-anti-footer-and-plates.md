---
status: open
priority: p1
scope: design-craft-and-references
---

# Remove anti-footer rule, rename `.sp-plate` jargon, and upgrade `references.mjs` discovery

Align Spellbook's design guidance, markup naming, and reference lookup script with Misty Step's current craft stance and `supercortex/taste/references/index.json`.

## Outcomes

### 1. Remove anti-footer rule (`DESIGN.md`)
- Delete `"and oversized footer"` from the subtraction sentence in `DESIGN.md` line 11 (`"Remove the full-height sales hero, rebrand history, philosophy boilerplate, decorative labels, repetitive headings and oversized footer."`).
- Add a concise positive note stating our signature-footer craft stance: purposeful, well-composed footers with clean hierarchy, provenance, and links are welcome.

### 2. Rename `.sp-plate` ("table plates") (`site/src/lib/graph.mjs`, `site/src/styles/site.css`)
- Replace `.sp-plate` class name and `"table plates"` comment terminology with plain descriptive naming (e.g. `.sp-table-scroll` / `"scrollable tables"`) so internal `"plates"` jargon stops leaking into downstream UIs.
- Verify no leftover `.sp-plate` references remain in `site/`.

### 3. Auto-discover & enrich `skills/design/scripts/references.mjs`
- Auto-discover `supercortex/taste/references/index.json` when no `~/.config/spellbook/references.json` exists (checking common sibling/workspace locations such as `~/chief/supercortex/taste/references/index.json` and relative sibling `../supercortex/taste/references/index.json`), while still honoring `~/.config/spellbook/references.json` as the primary override when present.
- Extend `search()` to index and match `summary`, `palette`, and `fonts` in addition to `id`, `title`, `note`, and `tags`.
- Exclude items with `status === "retired"` by default (allowing an explicit flag/option if callers need historical retired items).
- Keep checksum verification, safe-path validation, and read-only default safety intact.

## Verification
- Run existing Spellbook tests/checks and confirm `references.mjs find` discovers and searches `supercortex/taste/references/index.json` with `summary`, `palette`, and `fonts`, skips `status: "retired"` items by default, and works both with and without `~/.config/spellbook/references.json`.
- Confirm zero `.sp-plate` references remain across `site/`.

## Motion references

A designer or animator can find a reference by composition, material, movement, timing or application. Searching from a fresh session should yield the actual recording, the relevant passage and any timing comparison the owner saved. Keep exploration distinct from approval. Keep private sources in the owner's library.

Designers test an observed detail in a new setting. Directors use a comparable action before blocking. Reviewers record a cold reading before consulting a reference. Prove each route on a real collection and preserve image lookup, read-only discovery, capture permissions and checksum checks.
