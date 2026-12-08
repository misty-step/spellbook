---
name: foundations
description: "Baseline project-health standards and deterministic repository auditor (misty-check.mjs): Six Foundations lens, product/design intent, headless agent parity, self-describing HTTP APIs, observability, layout guard, and real-path proof."
expires: 2027-01-22
---

# Foundations

Pair [Six Foundations](../foundations-lens/SKILL.md) with the deterministic baseline auditor `node skills/foundations/scripts/misty-check.mjs [path]` (when copying standalone, keep sibling `misty-check-observability.mjs` beside it). Every maintained repository should satisfy these engineering baselines:

- **Present-tense intent (`PRODUCT.md` + `DESIGN.md`).** Record only product-specific outcomes, domain terms, visual tokens, and explicit opt-outs — never restate universal or surface-class defaults from Spellbook. Bootstrap missing files from user intent and observed behavior before large changes; let git own history instead of stale ADR sprawl.
- **Concise agent guide.** One short `AGENTS.md` (or `CLAUDE.md`) naming repository layout, ownership, and exact verify commands.
- **Headless-first, 100% human-action parity.** Agents are first-class users alongside humans: build the headless CLI, MCP, or HTTP API first (`--json` output, deterministic exit codes, zero UI-only workflows), then build the human reference UI on top.
- **Self-describing HTTP services & AEO.** Live HTTP services serve route-generated public `GET /llms.txt` (quickstart, auth scheme, core routes, copy-paste examples) and `GET /openapi.json`. Public docs, marketing sites, and blogs expose clean Markdown equivalents (`.md` siblings or `Accept: text/markdown`) indexed from `/llms.txt`.
- **Searchable durable logs.** Capture structured traces, tool calls, decisions, and outcomes — secret-screened at the source and domain-isolated — instead of relying on ephemeral session context.
- **Unix scope & subtraction.** Decide explicitly to fold in, resurrect, or start fresh (`pre-design-research`) before creating a new tool. Prefer standard library and deterministic scripts over wrappers; delete dead paths in the same change.
- **One-command local run & deterministic fast gate.** Document one boot command and keep lint/typecheck/tests reproducible and fail-closed. Record `boot`, `build`, `test`, and `verify` wall-clock durations and flag disproportionate slowdowns as engineering findings.
- **Secret and env hygiene.** Exclude `.env*` and credentials in `.gitignore`, gate commits with secret scanning, and document variables in `.env.example`.
- **Deep modules, explicit state machines, and DST.** Hide likely-to-change decisions behind narrow acyclic interfaces. Model lifecycle, billing, queue, lock, and retry logic as small explicit transition tables (backed by Quint/TLA+ when bugs are costly), and test stateful/concurrent domains with seeded Deterministic Simulation Testing over mocked unit-test sprawl.
- **Real Human-Eyes Proof & zero mocks-as-proof.** Prove changes on the real running artifact per [Six Foundations](../foundations-lens/SKILL.md) and the `verify` skill — headed browser walkthroughs at `1440×900` and `390×844`, authenticated post-deploy smoke on live `/healthz` + primary routes, and clean teardown of temporary processes and scratch files.

## Intent, copy, and proof laws

- **Capability-only product stories.** State who can do what and what is true afterward — never UI prose sentences or click scripts. Name external flow owners (auth, billing) solely as ownership boundaries so builders do not rebuild or narrate vendor widgets.
- **Exact-or-absent copy in `DESIGN.md`.** Never write open copy directives ("a subtitle explains..."); supply exact strings with budgets or mark regions copy-free, and screenshot vendor widgets directly.
- **Behavior-only tests.** Assert wiring, mounting, redirects, and state — never prose copy sentences.
- **Semantic rendered proof.** Cold cross-family verification inspects actual screenshots, routes, footers, chrome, and rendered copy; claim proof only for what was actually exercised.

## Surface-class defaults

Applied automatically by product kind unless opted out in `PRODUCT.md` Non-Goals (`misty-check.mjs` runs advisory detection):

- **Web App:** brand mark, multi-size favicon and Apple touch icon, `390px` and `1440px` responsiveness, light/dark parity, PWA `manifest.webmanifest`, clean OG/meta tags.
- **Native / Desktop:** OS conventions, system theme parity, clipboard/permission hygiene, runnable package.
- **CLI / Service:** crisp `--help`, non-interactive `--json`, deterministic exit codes.
- **Evidence / Briefing:** self-contained interactive HTML (`present`), One Thing at a Time per screen, `<= 4`-column tables, zero dark-HUD clutter.

## Deterministic guards in `misty-check.mjs`

- **Observability & auto-triage (`--strict-observability`).** Audits web apps, workers, and services for: a truthful `/healthz` or `/api/health` endpoint returning live commit/release identity; production telemetry (Workers `observability.enabled`, Sentry, or OpenTelemetry); and client `securitypolicyviolation` + `error`/`unhandledrejection` capture (preferring a zero-SDK same-origin beacon under strict `connect-src 'self'` CSP). Exits `1` on unallowed gaps or incomplete scans (`> 2,000` files or unreadable paths). Opt out with `observability:<rule>` or `observability:*` in `.misty-check.allow`.
- **Structural layout guard (`--strict-layout`).** Flags source directories with `> 15` files and source files exceeding `2,000` lines (excluding generated/vendor/docs/fixtures). Grandfather intentional legacy entries in `.misty-check.allow` with inline `#` justifications (supporting `wide-directory:` and `long-file:` prefixes). Pair Rust repos needing dependency-graph checks with [`deslop-please`](https://github.com/deterministic-machines/deslop-please).
