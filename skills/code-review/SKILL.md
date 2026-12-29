---
name: code-review
description: "Conduct a blinded cross-model code review and live issue audit that blocks merges only on reproduced defects within one to two rounds. Not for: style formatting checks, UI visual exploration, or runtime performance profiling."
tier: ship
category: verification
metadata:
  bucket: procedural-nag
  tier: ship
---

# Code review

Review the live artifact, not the author's story.

## Discipline

- **Blinded cross-model review.** Never self-review. Start the reviewer cold in a fresh session—preferring a different model family—with the goal, diff, and running artifact, stripped of the author's chain-of-thought and persuasive summary.
- **Live issue audit.** Exercise changed paths against real inputs, boundary conditions, failure recovery, auth/trust boundaries, and rollback behavior instead of reading diffs passively.
- **Block only on live repros.** A blocking finding requires a concrete, reproduced defect: a failing test, reproducible crash, broken invariant, data loss path, or verified security hole. Omit style nits, hypotheticals, and speculative refactors—or mark them explicitly non-blocking.
- **One to two rounds max.** Batch every blocking repro in Round 1 and re-verify fixes in Round 2. Do not drip-feed new aesthetic objections across rounds. If a real architectural tradeoff remains unresolved after Round 2, escalate the tradeoff directly rather than looping.
- **Move mechanics to code.** Never spend review rounds policing rules that a typechecker, linter, schema check, or test can enforce automatically.
