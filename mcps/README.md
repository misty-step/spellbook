# Agent MCP registry

Servers live with their projects. Spellbook owns the **agent launch configuration**, not server code, private assets, credentials or installation paths.

- [registry.json](registry.json) is the worker menu, not a default bundle. Select by name; for example, `jq '.servers.manaburn' mcps/registry.json`.
- [catalog.json](catalog.json) explains when to mount each tool, exclusions, auth requirements and measured costs. It also lists other capabilities, including coordinator-only services. A catalog entry alone grants no worker access. `spellbook_capabilities` resolves each `connect.registry` pointer by name.
- The harness selects the minimum needed set. Prefer Playwright for a walkthrough, Chrome DevTools for traces. Run browsers in an isolated Boat box. Keep Marmalade images out of external prompts and publications.

## Adapting a launch

1. **Project stdio:** resolve `repo` to an approved checkout at the worker's pinned revision. Resolve `command` inside that root, not the task directory or PATH. Manaburn supplies the kit and audit; Marmalade supplies reference sampling. If the executable is missing, report the missing mount rather than falling back to another copy.
2. **Package stdio:** invoke the pinned package via `command` and the literal `args` vector, without a shell. **HTTP:** connect to the declared HTTPS endpoint.
3. **Credentials:** `credential_scopes` contains broker scope names only. An empty list means no credentials. Resolve the optional `exa` scope only at runtime via the harness credential adapter. Never serialize secret values, authenticated URLs, headers or a worker's environment. If a requested scope is unavailable, report it.

To change a launch, edit the registry and keep one matching catalog route. Run `node --test scripts/routing.test.mjs` from the repository root. This checks discovery and configuration offline; it does not launch a server or claim a live measurement.
