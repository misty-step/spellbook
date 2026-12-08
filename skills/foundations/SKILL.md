---
name: foundations
description: "Baseline project-health standards and deterministic repo audit (misty-check.mjs): Active Folio, headless agent parity, self-describing /llms.txt and /openapi.json, searchable logs, wall-clock diagnostics, observability, deep layout guards, and Six Foundations alignment."
expires: 2027-01-20
---

# Foundations

Pair these repository-health baselines with the [Foundations lens](../foundations-lens/SKILL.md) (One Thing at a Time, Signal vs. Noise, Simple ≠ Plain, Subtraction-First, Real Human-Eyes Proof, Sci-Fi Seeds). Run `node skills/foundations/scripts/misty-check.mjs [path]` for a fast baseline audit (copy sibling `misty-check-observability.mjs` alongside it when running standalone).

## Baseline project health

- **Active Folio (`PRODUCT.md` + `DESIGN.md`):** Present-tense product-specific intent, domain terms, and visual craft kept in parity with shipped code; omit universal and surface-class baselines so git owns history instead of ticket or ADR sprawl.
- **Concise agent guide:** One short `AGENTS.md` (or `CLAUDE.md`) naming repository layout, ownership, and exact verify commands.
- **Headless-first agent parity:** Agents are primary users alongside humans. Every human action has a headless CLI, MCP, or HTTP equivalent with `--json` output and deterministic exit codes — zero UI-only workflows.
- **Self-describing services & AEO:** Deployed HTTP services serve router-generated public `GET /llms.txt` and `GET /openapi.json`. Public docs and product sites ship clean Markdown equivalents indexed from `/llms.txt`.
- **Durable searchable logs:** Capture structured traces, prompts, tool calls, decisions, and outcomes — secret-screened at the source and domain-isolated — so history stays searchable without bloating live context.
- **Unix scope & Subtraction-First:** Decide fold-in, resurrect, or start-fresh with a shown search ([pre-design-research](../pre-design-research/SKILL.md)); delete dead code and minimal wrappers in the same slice.
- **One-command run & fast deterministic gate:** Single local boot command plus reproducible lint, typecheck, and test checks that fail closed. Track `boot`, `build`, `test`, and `verify` wall-clock durations and investigate disproportionate slowdowns as real defects.
- **Secret & env hygiene:** Ignore `.env*` and credentials, enforce pre-commit/pre-push secret scanning, and maintain `.env.example`.
- **Truthful health & authenticated production smoke:** Expose a real `/healthz` or `/api/health` returning readiness and deployed commit/version. After every production deploy, smoke live URLs with real auth/service tokens and verify `/healthz` identity, HTTP 200 primary routes, and rendered UI before closing verification.
- **Observability & auto-triage by default:** Forward server errors (Sentry or platform telemetry such as Cloudflare `observability.enabled`) and browser `error`, `unhandledrejection`, and `securitypolicyviolation` events (preferring a zero-SDK same-origin beacon under strict `connect-src 'self'` CSP) into automated incident triage.
- **Deep modules, state machines & DST:** Hide likely-to-change decisions behind minimal acyclic module boundaries; model lifecycle/billing/queue logic as explicit total state machines (backed by Quint/TLA+ when costly); prefer Deterministic Simulation Testing over mocked unit-test sprawl.
- **Real-path proof & clean teardown:** Verify on the real running artifact with zero mocks-as-proof ([verify](../verify/SKILL.md)), then stop temporary servers and clean scratch directories.

## Intent, copy, and proof laws

- **Capability-only product stories:** State who can do what and what is true afterward — never UI copy or click scripts. Name external auth/billing flow owners (Clerk, Stripe) as the sole vendor exception so their widgets are neither rebuilt nor narrated.
- **Exact-or-absent copy in `DESIGN.md`:** Never write open copy directives ("a subtitle explains…"); specify exact text and length budget, or leave the region copy-free. Record what third-party widgets already render from real screenshots.
- **Behavior-only tests:** Assert behavior, routing, wiring, and state — never UI prose strings.
- **Semantic rendered proof:** Have a cold cross-family verifier read shipped copy and inspect desktop (`1440×900`) and mobile (`390×844`) captures in context; claim proof only for exercised regions.

## Surface-class baselines

Conditional baselines apply by product kind unless opted out in `PRODUCT.md` Non-Goals (audited advisories in `misty-check.mjs`):

- **Web App:** Canonical mark, multi-size favicon and Apple touch icon, `390×844` + `1440×900` ergonomics, light/dark parity, PWA manifest, and clean OG/meta tags.
- **Native / Desktop App:** OS-native conventions, system theme parity, clean permissions/clipboard hygiene, and a packaged runnable artifact.
- **CLI / Service:** Crisp `--help`, non-interactive `--json`, and deterministic exit codes.
- **Evidence / Artifact:** Self-contained interactive HTML briefing ([present](../present/SKILL.md)) with one focal idea per screen, `<= 4`-column tables, and zero dark-HUD clutter.

## Automated observability and layout guards

- **Observability guard:** `misty-check.mjs` flags missing `/healthz` or `/api/health`, missing server telemetry, and missing client error/CSP capture on web apps, workers, and services. Pass `--strict-observability` to fail closed (exit `1`) on unallowed gaps or incomplete scans (`> 2,000` files or unreadable entries). Opt out in `.misty-check.allow` using `observability:health`, `observability:config`, `observability:client-errors`, or `observability:*` with a justification comment.
- **Structural layout guard:** Flags source directories with `> 15` files and source files `> 2,000` LOC (pass `--strict-layout` to exit `1`). Grandfather justified legacy paths in `.misty-check.allow` (optional `wide-directory:` or `long-file:` prefix). For Rust dependency-graph checks, pair with [`deslop-please`](https://github.com/deterministic-machines/deslop-please).
