# Ship frontier skill upgrades to spellbook.mistystep.io

Publish the merged frontier skill upgrades on `master` to `https://spellbook.mistystep.io` with zero regressions across the skill catalog, discovery docs, and reading journey.

## Scope on master
- Compact reference upgrades already merged on `master` with zero net line growth in `SKILL.md` entry points:
  - `skills/verify/references/pr-proof.md` (GitHub PR Artifacts PR proof card)
  - `skills/eval-engineering/references/review-replay.md` (`/eval-builder` review replay) and `skills/eval-engineering/references/harness-experiments.md` (ambition framing)
  - `skills/design/references/polish.md` and `skills/design/references/anti-slop.md` (spacing and critique)
  - `skills/reflect/references/session-retro.md` (periodic collaboration audit)
  - Updated `catalog.json`, `scripts/compose.test.mjs`, and `ATTRIBUTION.md`.

## Verification & Authority
- **Builder verification (before isolated review):** Run the full Spellbook test, doctor, and site build/check suite with zero skips, and serve the built site preview for isolated verification.
- **Pre-merge isolated review (preview only):** Judge only the running preview site: verify `/catalog.json`, `/llms.txt`, `/openapi.json`, and the updated raw source/reading routes (`/source/skills/verify/references/pr-proof.md`, `/source/skills/eval-engineering/references/review-replay.md`, `/source/skills/design/references/polish.md`, `/source/skills/reflect/references/session-retro.md`), Light/Dark desktop (`1440px`) and phone (`390px`) navigation, zero console errors, and a 404 check. (On local preview, treat the preview base URL consistently; production serves `https://spellbook.mistystep.io`.)
- **Settlement (after passing isolated review):** Deploy the built site directly to `https://spellbook.mistystep.io`, verify live `/release.json` and `/catalog.json` at the merged revision, and report `SETTLED` without pausing for human vote.
