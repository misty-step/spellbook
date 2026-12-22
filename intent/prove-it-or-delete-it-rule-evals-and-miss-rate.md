# Prove It or Delete It — Replay-Grounded Rules & Verifier Miss Rates

## Why
Misty Step's Fodder-to-Intent Council flagged a studio-wide blind spot: we have more rules and verifiers than proof that they actually help. Strong models lose speed and judgment when always-loaded guidance stays around without evidence, and a green check without a known miss rate creates false confidence. Spellbook should earn every line it keeps and state how honest every check is.

## Pure User Outcomes
1. **Every rule earns its place through pinned-commit replay:**
   - Any skill, rule, or always-loaded instruction stays in Spellbook only when deleting or trimming it measurably hurts outcomes on replayed real tasks from pinned historical commits (with later history hidden from the agent).
   - Provide a clear, reproducible way for operators and reviewers to compare current guidance, minimal guidance, and no-guidance baselines on identical real tasks and delete the loser by default.
   - Surface the measured keep/cut record plainly so visitors to `https://spellbook.mistystep.io` can see what was tested, what improved, and what was removed.
2. **Every verifier states its miss rate and accepts other right answers:**
   - Every verification method or rubric promoted in Spellbook reports its empirical catch rate on realistic planted faults AND its false-alarm rate on clean changes — never claiming perfection without evidence or hiding sample size.
   - When a task has multiple valid solutions, verifiers accept a genuinely different correct solution rather than rewarding imitation of a single canonical example, while rejecting plausible near-miss defects ("the nearest wrong answer").
   - State clearly when sample size is small (e.g., upper-bound uncertainty rather than "0% failure rate").
3. **Subtract before adding:**
   - Any check or instruction that catches nothing others miss, or shows no measurable gain over a minimal baseline, is removed rather than kept as ceremony.
   - Preserve the calm, visual-first `linen-keel` site presentation with OS `prefers-color-scheme` Light and Dark theme parity on desktop (`1440×900`) and mobile (`390×844`).
4. **Honest `v0` SemVer:**
   - Stay on honest `v0` pre-1.0 versioning with plain-language release notes describing real measured cuts and miss rates (never claim `v1+` before proven maturity).

## Falsifiable Acceptance
- A pinned-commit replay evaluation compares current vs. minimal/no-skill arms on real historical tasks with later history removed, producing concrete keep/cut decisions and measurably leaner always-loaded guidance where no gain is shown.
- Promoted verifiers report measured planted-fault catch rate, clean-change false-alarm rate, sample size, and upper-bound uncertainty — and pass at least one alternative valid solution while rejecting realistic near-miss faults.
- Live `https://spellbook.mistystep.io` reflects these measurements clearly in plain language across desktop (`1440×900`) and mobile (`390×844`) in Light and Dark themes, verified independently with zero blockers.
