# Align Overmind and Verify skills with Direct-Lead execution, native subagents, and Defect Badges

Update `skills/overmind/SKILL.md` and `skills/verify/SKILL.md` so dispatched workers operate with Serenity-grade speed, native subagents, live commentary cadence, and structured non-blocking feedback rather than Foreman bureaucracy.

## Outcome
- **`skills/overmind/SKILL.md`:**
  - Replace Foreman-to-Builder multi-VM dispatch instructions with **Direct-Lead execution**: build directly in the first sandbox, freely use native in-process subagents (`0.0s` spawn, inheriting the approved model) for parallel modules, explorations, and inline checks, emit crisp commentary updates roughly every 2 minutes, surface genuine ambiguity via async owner questions rather than guessing blindly, and publish live previews as soon as they work.
  - Keep Tear simulation focused strictly on genuine stateful or protocol invariants rather than static visual tweaks.
- **`skills/verify/SKILL.md`:**
  - Standardize structured **Defect Badge** output (`BLOCKING` functional/security defects vs `NIT` visual/polish items vs `FOLLOW_UP` observations) so minor polish nits inform the owner cleanly without triggering wasteful kill cliffs.
  - Document same-VM fresh-conversation verification hygiene (`/tmp/verify-<id>` working directory, isolated Chrome `--user-data-dir`, inspect hosted/live preview URL + original goal only, never read builder transcripts or private steering notes).
- Keep both skills concise and progressive-disclosure clean (zero new skill directories, zero deterministic linter bloat).

## Verification & Authority
- Pass Spellbook repository checks and independent fresh-context blind review.
- Direct merge to default branch, deploy `spellbook.mistystep.io`, and report `SETTLED` on blind `PASS`.