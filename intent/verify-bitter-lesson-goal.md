# Bitter-Lesson goal-driven verify skill

Replace the multi-page verification recipe in `skills/verify/SKILL.md` with a lean, goal-driven Bitter-Lesson skill that trusts frontier models (`Opus 5.5`, `GPT-6.3 Astra`, `Gemini 4 Neon`) to right-size verification to the change instead of burning 20+ minutes on ceremonial checklists and blocking runs on pre-existing out-of-scope UI debt.

- **Rewrite `skills/verify/SKILL.md` around one clear adversarial goal (<120 lines):**
  - Given an intent and a live preview/artifact, act like the real user described in the intent, try to break what **this intent promises**, and report `PASS` or `FAIL` with concrete observed proof.
  - **Delta-scoped blocking:** Block (`FAIL`) strictly on broken intent promises, security/auth/data flaws, or regressions introduced by the change. Record pre-existing out-of-scope UI/hygiene debt cleanly as non-blocking follow-up friction — never bounce a targeted change into multi-hour retry loops over unrelated legacy chrome.
  - **Right-size to blast radius (no scripted rituals):** Pure backend/API/scorer/config intents verify directly against real live endpoints/inputs in minutes (never waste 15 minutes recording unrelated browser walkthroughs or crawling 15 external websites unless the intent requires it). UI/UX changes verify real rendered behavior across Light/Dark and desktop/mobile with `slop-check.mjs` / `audit.mjs` cleanly.
  - **Keep `references/release-watch.md` and `references/security-audit.md` intact** for on-demand progressive disclosure when explicitly relevant.
- **Keep repo checks clean:** Update `catalog.json` / site build if `verify` frontmatter changes; keep all existing checks (`./scripts/check doctor && ./scripts/check fast`, `npm --prefix site run build && npm --prefix site run check`) green with zero skips.

## Verification

- `./scripts/check doctor && ./scripts/check fast` and `npm --prefix site run build && npm --prefix site run check` pass with zero failures and zero skips.
- Confirm `skills/verify/SKILL.md` is concise (<120 lines), goal-driven (zero multi-viewport ritual checklists for backend changes), explicitly distinguishes blocking delta regressions from non-blocking pre-existing debt, and preserves progressive-disclosure references.
- Skill-text update — direct deploy authorized: merge directly to `master`, deploy `site/` if configured, and report `SETTLED`.
