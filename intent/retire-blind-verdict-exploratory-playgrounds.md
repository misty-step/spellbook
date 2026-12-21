# Retire Blind Verdict and Standardize Exploratory Playgrounds

Blind Verdict decks and blind Elo voting arenas are retired across Misty Step. Standardize Spellbook on live, navigable Exploratory Playgrounds.

## User Stories & Experience

### 1. Subtract Blind Verdict Completely
- Delete `skills/design-exploration/references/verdict-synthesis.md`, `skills/design-exploration/scripts/arena.mjs`, and `skills/design-exploration/scripts/arena.test.mjs`.
- Remove all active instructions referencing Blind Verdict decks, blind slot arenas, `#judge`, or Elo voting across `skills/design-exploration/SKILL.md`, `skills/overmind/SKILL.md`, and related skill references (leave historical ADRs/attribution records factual if appropriate, with zero active instructions pointing agents to Blind Verdict).

### 2. Codify Exploratory Playgrounds (Outcome-Driven, Bitter-Lesson)
- Update `skills/design-exploration/SKILL.md` (and `skills/overmind/SKILL.md` where relevant) so our design exploration method is cleanly **Exploratory Playgrounds**:
  - Build divergent, fully navigable live directions published to a durable HTTPS URL (e.g. Cloudflare Pages) that the owner can explore directly and synthesize parts from.
  - Full-page and layout playgrounds must be inspectable cleanly at **both desktop and mobile viewports even when opened on a phone**, so the owner can judge desktop craft from anywhere with confidence.
  - Pure logo, mark, and icon playgrounds should show real dark/light lockups, 16px/32px favicons, and real in-app/header placements natively on phone and desktop rather than shrinking marks inside artificial frames.
  - Keep guidance concise, outcome-based, and free of rigid script ceremony or hardcoded recipes.
- Run all Spellbook tests/checks, tag a semantic release, and merge cleanly to `master`.
