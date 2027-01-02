---
name: truesight
description: "Read a studio project's vitals through the Truesight observatory MCP: portfolio activity, lines of code, Sentry telemetry, repository architecture and brand design kit. Not for: fixing incidents, profiling latency or designing dashboards."
tier: on-demand-specialist
category: research
metadata:
  bucket: tool-and-primitive-pointers
  tier: on-demand-specialist
---

# Truesight

Truesight is Misty Step's standalone Project Observatory, in its own `truesight` repository. Query it before quoting a project's health, size or activity. All five MCP tools are read-only.

| Tool | Input | Answers |
| --- | --- | --- |
| `truesight_portfolio` | `bucket?` (default `all`) | Which projects are active or unhealthy? |
| `truesight_project` | `slug` | Links, health, languages, source lines, daily commits |
| `truesight_telemetry` | `slug` | Sentry issues, Overmind probes; PostHog, Stripe and Better Auth connection states |
| `truesight_architecture` | `slug` | Directories, imports, `factory.yaml`, intents |
| `truesight_design_kit` | `slug` | Repository brand and Manaburn tokens |

Start with the portfolio, then open one slug. Get valid slugs and buckets from `tools/list`. Read `structuredContent`.

## Report what was measured

Each connector returns `ok` with `data`, `not_configured` with `missing_env`, or `error` with `message`.

- **Never treat `not_configured` or `error` as zero.** Say “Sentry isn't connected”, never “0 issues”. Name the missing variable, never its value, and leave the project out of totals and averages.
- A null `openCount` means more pages exist; `returned` is a lower bound.
- Active or quiet describes commits. Only green probes mean healthy.
- Check `loc.partial` before comparing source lines.
