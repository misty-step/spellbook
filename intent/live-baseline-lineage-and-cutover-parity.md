# Live Pre-Cutover Visual Baseline & Production Lineage Invariant

## Why
When cutting `scry.mistystep.io` from Hetzner to Cloudflare Workers, production was running an unmerged branch (`codex/scry-study`, 103 commits ahead of `master`) whose redesigned Cobalt Globe hero had never been merged to `master`. Because verification checked the new Worker against `master` without checking production's deployed commit lineage or visually comparing old-live vs new-live screenshots, the cutover silently regressed `/` back to an older landing page.

## User Story
As an Overmind builder or independent blind reviewer preparing any production release or domain cutover:
1. **Production deploys only from the default branch (`master`/`main`):** Update `skills/overmind/SKILL.md` so production hosts and domains never deploy unmerged feature branches (feature branches get preview URLs only).
2. **Two-step Live Baseline & Lineage Check before release/cutover:** Update `skills/verify/SKILL.md` and `skills/verify/references/release-watch.md` concisely (Bitter Lesson — no brittle pixel-diff scripts or regex guards):
   - **Deterministic lineage fact:** When replacing an existing live deployment that reports its `git_sha` (in `/api/health` or `X-Revision`), verify `git merge-base --is-ancestor <live_sha> <candidate_sha>`. If false (divergent or unmerged branch currently live on production), treat it as `BLOCKING` unless the current intent explicitly authorizes superseding `<live_sha>`.
   - **Side-by-side live vision check (System 2):** Before cutting over a live domain or stack, the independent reviewer captures a fresh screenshot of the **currently live production URL first**, then visually compares old-live vs candidate preview side by side. Any unrequested visual or surface regression is an automatic `BLOCKING` finding.

## Verification
- Keep the additions tight, clear, and consistent with Spellbook's subtracted prose voice (no bloated checklists or redundant rules).
- Ensure any Spellbook skill index/tests pass cleanly and push to `master`.
