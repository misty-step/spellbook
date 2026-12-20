# Spellbook Craft Wave: Anthropic `rattle` Verification Tactics & Post-Build Visual Polish Subagent

## Why
Our 881-item archive triage identified two high-leverage, Bitter-Lesson-aligned craft upgrades for Spellbook (`E5` + `E6`):
1. **Anthropic `rattle` 4-tactic verification discipline (`X:2134066785498357940`):** Expected-tries calibration, explicit cheat-mode bans, bug-injection self-tests (prove your test fails when the bug is reintroduced!), and canonical copy-targets raise real defect detection and eliminate reward-hacked passes.
2. **Post-build blind Visual Polish Subagent (`Impeccable` `X:2113065895069368804` + `Stageshow` `X:2116593247854453244`):** After a candidate builds cleanly, running a fresh-context visual hillclimber that captures desktop/mobile Light & Dark frame-sheets and fixes real visual flaws (spacing, hierarchy, alignment, clipped text) systematically beats single-pass `design` + `verify` in Blind Verdict Elo.

## User Story & Skill Updates
- Update **`skills/verify/SKILL.md`** and **`skills/eval-engineering/SKILL.md`** concisely with `rattle`'s 4 verification principles (keep skills lean, high-signal, zero bloat — apply subtraction!).
- Update **`skills/design/SKILL.md`** with a concise, repeatable **Post-Build Blind Visual Polish Pass** protocol (fresh context, real Light/Dark desktop+mobile contact sheet, fix highest-leverage visual flaws, verify clean before handoff).
- Keep all Spellbook repo checks, catalog generation, and tests passing cleanly so updates settle straight to `master`.

## Acceptance Criteria
- Concise, non-bloated skill updates in `skills/verify/SKILL.md`, `skills/eval-engineering/SKILL.md`, and `skills/design/SKILL.md` with updated `catalog.json` / checksums if tracked.
- All automated Spellbook tests pass cleanly and independent review approves before settle to `master`.
