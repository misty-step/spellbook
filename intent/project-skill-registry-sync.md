# Project-Skill Registry Sync (Zero-Duplicate Dynamic Toolkit)

## Why
Project-owned skills now live directly inside their canonical repositories (for example `misty-step/scry` at `skills/scry/SKILL.md`, `misty-step/parlor` at `skills/parlor/SKILL.md`, and upcoming root/canonical `SKILL.md` files in `overmind`, `manaburn`, `cantrip`, `proviso`, and `pitchrail`). Spellbook should catalog and compose them as one unified dynamic toolkit with **zero duplicate copies** inside Spellbook.

## User Story
As an agent, operator, or Overmind Boat skill composer querying Spellbook:
1. Spellbook maintains a single lightweight, declarative project-skill registry indexing each canonical project skill (`repo`, `path` — supporting both root `SKILL.md` and `skills/<name>/SKILL.md` — `name`, concise `description`, `default_branch`, and when to mount it) across `overmind`, `manaburn`, `cantrip`, `proviso`, `pitchrail`, `scry`, and `parlor`.
2. Zero duplicated prose or stale copied `SKILL.md` bodies live inside Spellbook — Spellbook points directly to each canonical source (resolving live local sibling checkouts when present, or canonical GitHub raw/manifest metadata when absent, clearly reporting missing/unlanded skills without faking presence).
3. `spellbook` CLI / registry listing & search cleanly surface both core Spellbook skills and registered project-owned skills together so Overmind's dynamic Boat skill composer can mount the exact task-appropriate subset directly into `.agents/skills/`.

## Constraints & Scope
- Keep the registry declarative, minimal, and free of brittle regex policing.
- Do not copy `scry`'s or `parlor`'s `SKILL.md` bodies into Spellbook — reference `misty-step/scry@skills/scry/SKILL.md` and `misty-step/parlor@skills/parlor/SKILL.md` directly.
- Honestly mark any project `SKILL.md` not yet merged on its default branch as `pending` / `not yet present` rather than inventing content.
- Keep `spellbook.mistystep.io` Light/Dark OS-default behavior and `v0.7.3` footer/reference upgrades intact.

## Acceptance Criteria
- Automated tests validate registry schema, zero duplicate skill names/paths, local + missing-source resolution, and clean combined output for core + project skills.
- Independent blind verification passes cleanly.
- Released live with bumped semver tag (`v0.7.4+`) and plain-language release notes.
