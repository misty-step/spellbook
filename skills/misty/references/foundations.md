# Baseline project health

Use the [Foundations lens](foundations-lens.md) to review the purpose of a change. Run `node skills/misty/scripts/misty-check.mjs [path]` for a baseline audit.

- **Active Folio:** Record product outcomes in `intent/*.md` or `PRODUCT.md` and visual decisions in `DESIGN.md`. The auditor accepts any non-empty intent file, without prescribing headings.
- **Agent access:** Give software operations used in automation a stable machine-readable interface.
- **Self-describing services & AEO:** Deployed HTTP services serve router-generated public `GET /llms.txt` and `GET /openapi.json`. Public docs and product sites ship clean Markdown equivalents indexed from `/llms.txt`.
- **Durable searchable logs:** Capture structured traces, prompts, tool calls, decisions, and outcomes — secret-screened at the source and domain-isolated — so history stays searchable without bloating live context.
- **Unix scope & Subtraction-First:** Decide fold-in, resurrect, or start-fresh with a shown search ([pre-design checkpoint](../../research/references/pre-design.md)); delete dead code and minimal wrappers in the same slice.
- **One-command run & fast deterministic gate:** Single local boot command plus reproducible lint, typecheck, and test checks that fail closed. Track `boot`, `build`, `test`, and `verify` wall-clock durations and investigate disproportionate slowdowns as real defects.
- **Secret & env hygiene:** Ignore `.env*` and credentials, enforce pre-commit/pre-push secret scanning, and maintain `.env.example`.
- **Truthful health & authenticated production smoke:** Expose a real `/healthz` or `/api/health` returning readiness and deployed commit/version. After every production deploy, smoke live URLs with real auth/service tokens and verify `/healthz` identity, HTTP 200 primary routes, and rendered UI before closing verification.
- **Observability & auto-triage by default:** Forward server errors (Sentry or platform telemetry such as Cloudflare `observability.enabled`) and browser `error`, `unhandledrejection`, and `securitypolicyviolation` events (preferring a zero-SDK same-origin beacon under strict `connect-src 'self'` CSP) into automated incident triage.
- **Deep modules, state machines & DST:** Hide likely-to-change decisions behind minimal acyclic module boundaries; model lifecycle/billing/queue logic as explicit total state machines (backed by Quint/TLA+ when costly); prefer Deterministic Simulation Testing over mocked unit-test sprawl.

## Intent, copy, and proof laws

- **Capability-only product stories:** State who can do what and what is true afterward — never UI copy or click scripts. Name external auth/billing flow owners (Clerk, Stripe) as the sole vendor exception so their widgets are neither rebuilt nor narrated.
- **Product language:** Record copy in `DESIGN.md` when the precise wording is a product decision. Check how it reads alongside any embedded content.
- **Behavior-only tests:** Assert behavior, routing, wiring, and state — never UI prose strings.
- **Article 2:** Follow [verify](../../verify/SKILL.md) for independent proof and evidence appropriate to the change.

## Surface-class baselines

Conditional baselines apply by product kind unless opted out in the product intent (audited advisories in `misty-check.mjs`):

- **Web App:** Support the devices and browsing conditions of the audience. Check app identity, installability and alternate themes where relevant.
- **Native / Desktop App:** OS-native conventions, system theme parity, clean permissions/clipboard hygiene, and a packaged runnable artifact.
- **CLI / Service:** Crisp `--help`, non-interactive `--json`, and deterministic exit codes.
- **Evidence / Artifact:** Choose a [presentation](../../present/SKILL.md) the recipient can open and use.

## Automated observability

`misty-check.mjs` flags missing `/healthz` or `/api/health`, missing server telemetry, and missing client error/CSP capture on web apps, workers, and services. Pass `--strict-observability` to fail closed (exit `1`) on unallowed gaps or incomplete scans (`> 2,000` files or unreadable entries). Opt out in `.misty-check.allow` using `observability:health`, `observability:config`, `observability:client-errors`, or `observability:*` with a justification comment.
