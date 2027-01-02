---
name: truesight
description: "Query the standalone Project Observatory (truesight) via its 5 typed MCP tools for portfolio health, project state, telemetry, architecture, and design kits. Not for: editing product code, running local unit tests, or inventing metrics when a source is not_configured."
tier: on-demand-specialist
category: method
metadata:
  bucket: tool-and-primitive-pointers
  tier: on-demand-specialist
---

# Truesight · Project Observatory

> On-demand specialist pack (`tier: on-demand-specialist`). Load when inspecting Misty Step portfolio or project state via the standalone `truesight` Project Observatory.

Use Truesight's 5 typed MCP tools instead of scraping repos or guessing project status:

| Tool | Purpose |
| --- | --- |
| `truesight_portfolio` | Cross-project health, active initiatives, and studio-wide status rollup. |
| `truesight_project` | Single-project overview, repo metadata, deployment state, and owners. |
| `truesight_telemetry` | Live operational metrics, error rates, latency, and release signals. |
| `truesight_architecture` | Service boundaries, dependencies, data stores, and runtime topology. |
| `truesight_design_kit` | Active Manaburn register, palette tokens, typography, and UI primitives. |

## Honest `not_configured` semantics

- **Never treat `not_configured` as zero.** A `not_configured` field means telemetry or integration is absent, not that errors, traffic, or cost equal `0`.
- **Preserve the distinction in briefs and rollups.** Report `not_configured` (or `unmeasured`) verbatim; exclude it from averages, pass rates, and zero-defect claims.
- **Fail closed on missing signals.** Do not infer health from an unconfigured source—flag the wiring gap explicitly and continue with configured signals only.
