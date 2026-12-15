# Baseline project health

Can a fresh agent understand the [product](define-product.md), run it, change it, prove it and catch a failure in production without a human walking it through?

Make the real operations available to automation with stable inputs, structured results and clear failures. Keep public interfaces discoverable through `/llms.txt`, Markdown and OpenAPI where applicable. Protect credentials and scan commits. Make failures reproducible from private, redacted traces.

Give the project a fast, repeatable way to start and check itself. Test the behavior people rely on. For failures that depend on timing, replay the sequence of events against explicit state transitions.

## Audit

Run `node misty-check.mjs [path]` with [the script](../scripts/misty-check.mjs) and [its companion](../scripts/misty-check-observability.mjs) together. Use `--json` for automation and `--strict` for baseline failures.

For services, workers and web apps, check readiness at `/healthz` or `/api/health`, deployed identity, server telemetry and browser error, rejection and CSP reports. [Try the deployed product](../../verify/references/release-watch.md).

`--strict-observability` fails on gaps and incomplete scans. Document inapplicable checks in `.misty-check.allow` with `observability:health`, `observability:config`, `observability:client-errors` or `observability:*`.
