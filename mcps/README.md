# Agent MCP registry

Edit [registry.json](registry.json) here; implement and release each server in its own project. The old catalog.json is a compatibility symlink. Run `node --test scripts/routing.test.mjs` to validate the registry and capability discovery.

Select by name, harness and triggers; mount only `kind: mcp`. A candidate is not an auto-install. Translate `connect` into the harness transport, not a shell string:

- For **manaburn** and **marmalade**, resolve the command against a trusted, provisioned checkout of the entry's `source` (misty-step/manaburn or misty-step/marmalade). Pass the absolute executable path and args. Never resolve against the task directory. Missing checkout or null command? Leave unmounted.
- For **exa**, use the HTTPS endpoint as listed. Optional authentication comes from the named credential scope via the host adapter. Only variable names belong in `auth.env`; never persist values in arguments, URLs, logs or generated config.
- Use **playwright** for interaction and **chrome-devtools** for traces on dedicated Boat boxes only. Keep the pinned package arguments; don't mount both by default.
