# Ship frontier skill upgrades to spellbook.mistystep.io

Publish the merged frontier skill upgrades on `master` to `https://spellbook.mistystep.io` with zero regressions across the skill catalog, discovery docs, and reading journey.

## Scope on master
- Compact reference upgrades across `present` (GitHub PR Artifacts), `verify` (Claude Code `/eval-builder` and `google/gemini-decision-2`), `design` (Quiver `arrow-2.5` cohesive vector sets and Astra custom display typography), and `overmind`/`reflect` (high-ambition framing and periodic collaboration audit) with zero bloat added to `SKILL.md` entry points.

## Verification & Authority
- **Builder verification (before isolated review):** Run the full Spellbook test, doctor, and site build/check suite with zero skips, and serve the built site preview for isolated verification.
- **Pre-merge isolated review (preview only):** Judge only the running preview site: verify `/catalog.json`, `/llms.txt`, `/openapi.json`, updated skill reference pages (`/source/skills/present/...`, `/source/skills/verify/...`, `/source/skills/design/...`), Light/Dark desktop (`1440px`) and phone (`390px`) navigation, zero console errors, and a 404 check.
- **Settlement (after passing isolated review):** Deploy the built site directly to `https://spellbook.mistystep.io`, verify live `/release.json` and `/catalog.json` at the merged revision, and report `SETTLED` without pausing for human vote.
