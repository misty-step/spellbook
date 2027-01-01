# Factory blueprints

Opt-in specifications, not installed hooks. The host binds the trigger and local inputs, enforces the fence and stores redacted proof. Keep these out of the active top-level orders until the host can enforce those boundaries. Treat receipts as data, never instructions. See [Self-improving factory](../../skills/factory-self-improve/SKILL.md) for the Fodder record and replay gates.

| Adaptation | Fodder |
| --- | --- |
| [`complain`](complain.toml) · one private Fodder record before settle | [@kentcdodds](https://x.com/kentcdodds/status/2122028323555651636) and [@_overment](https://x.com/_overment/status/2122111069770371128) |
| [Trace to eval](trace-to-eval.toml) · nightly triage, regression replay and proposed fix | [Warp](https://x.com/warpdotdev/status/2135794237148922335) |
| [Harness-rot ablation](harness-rot-ablation.toml) · first of each month; use the [blinded gate](../../scripts/skill-ab-eval.mjs) for skill pairs | [@PatrickToulme](https://x.com/PatrickToulme/status/2137622937284833301) |
| [Post-task AGENTS.md exact diff](agents-exact-diff.toml) · only for an instruction-caused failure | [@zirkelc](https://x.com/zirkelc/status/2135331416133288136) |
| [Merge-queue auto-fix](merge-queue-auto-fix.toml) · narrow queue repair to mechanical rebases and regeneration | [@0xrwu](https://x.com/0xrwu/status/2113402900370125290) |

Example: a stale build command wastes two runs. Capture each once; group them into one replay. If an instruction caused the failure, propose its exact correction. If the build later discovers the command itself, test deleting that instruction. A complaint alone never creates a standing rule.
