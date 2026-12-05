# 5. Verify and ship

## 1. End-User Execution on the Real Running Program (D-192)

Use the real running program as an end user would on every verification pass. The standing owner ruling of 2026-12-05 makes this a hard gate. [Verify](../../skills/verify/SKILL.md) owns the verdict.

- **UI apps.** Open the real running or deployed app in a real headed browser. Click and type through the changed journey. Inspect rendered pixels and media for broken images, raw JSON dumps, blank screens, overflow and visual craft.
- **CLIs, APIs and daemons.** Invoke the real compiled, installed or deployed command or endpoint through its normal user-facing interface and observe the outcome.
- **Hard gate.** Shell checks, unit tests, `/healthz`, `curl` probes, dev fixtures such as `REQUIRE_ACCESS=false`, and static sidecar proof proxies are helpers. They are never adequate or sufficient. A report that stops there or otherwise lacks real end-user execution must return `VERDICT: FAIL`.

Also check formal properties when ordering, concurrency or durability is consequential.

[Ship-loop](../../skills/ship-loop/SKILL.md) owns delivery: branch from `origin/verified` (falling back to the default branch), run `./scripts/check fast` (`<= 120s`), `./scripts/check verify --changed` (`<= 300s` per surface or shard) and real-path proof yourself, and squash-merge without PR CI or PR review bots. Do not rebase just to catch up. Resolve actual conflicts and repeat their affected path.

Coalesced single-flight sweeps keep `refs/heads/verified` green via single-retry flake tracking and parallel bisect auto-revert. Each release train pins one candidate revision (never resetting on concurrent trunk landings), verifies clean-runner Merkle proof receipts or runs fast checks directly alongside one assessment limited to critical correctness/security, publishes and deploys the checked artifact, advances `verified` where no sweep daemon runs, and uses
[release-watch](../../skills/release-watch/SKILL.md) to prove serving identity and
a critical live journey. No PR CI or per-PR approval process gates landing.

Use [test-audit](../../skills/test-audit/SKILL.md) for meaningful contract coverage.
For instruction comparisons, [agent-design](../../skills/agent-design/SKILL.md#instruction-eval)
owns blind evaluation, not a shipping judge. Keep the slice's prepared
[Boat worker](../../skills/boat-workers/SKILL.md), stop it when idle and delete it
when finished. [Watchdog](../../skills/watchdog/SKILL.md) supervises open-ended
agents until acceptance and cleanup, not a deadline.

The [release convention](../release-convention.md) owns versions and generated
notes. Report only the merged, published, artifact or live boundary actually
observed, and say what the check did not cover, under
[Misty's reporting rules](../../skills/misty/SKILL.md#reporting).

Next: [Principles](06-principles.md).
