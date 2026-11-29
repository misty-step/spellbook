---
name: foundations
description: "Baseline project-health standards and deterministic repo audit (misty-check.mjs) for every repository: agents as first-class headless users with full human-action parity, self-describing services with route-generated /llms.txt and /openapi.json, searchable logs, wall-clock time as a diagnostic signal, Unix scope discipline, capability-only stories with exact-or-absent copy, behavior-only tests and region-scoped rendered proof, and production observability, error and CSP capture, and auto-triage readiness as a default on anything deployed."
---

# Foundations

Run `node skills/foundations/scripts/misty-check.mjs [path]` for a fast baseline audit (to run it standalone in another repository, copy `misty-check.mjs` together with its sibling `misty-check-observability.mjs`; the script will not start without it); every maintained project should satisfy these foundations:

- **Active Folio — `PRODUCT.md`:** Present-tense observable user outcomes, domain terms, and non-goals with zero implementation lock-in — bootstrapped effortlessly from user intent and observed behavior where available when landing in a repo without one; record only product-specific intent or opt-outs (never restating universal or surface-class baselines), drive code via Folio reconciliation, and pair with `DESIGN.md` for UI projects so git owns history instead of stale ADR sprawl or ticket backlogs.
- **Active Folio — `DESIGN.md`:** For UI projects, product-specific visual craft, hierarchy, typography, and design tokens kept in parity with shipped stylesheets so a clean-room recompile preserves visual trust without repeating universal baselines.
- **Concise agent guide:** One short `AGENTS.md` (or `CLAUDE.md`) stating repository layout, ownership, and exact verify commands.
- **Agents as first-class users (headless-first):** Agents are primary users of every program alongside humans, so build the headless surface first and the interface on top of it. Hold **100% human-action parity**: any action a human can take in the program, an agent can take headlessly through a clean CLI, MCP server, or HTTP API with structured `--json` output and deterministic exit codes — zero UI-only workflows — paired with a clean reference UI for humans. An action that lives only behind a screen is one an agent must fake with clicks or hand back to a person.
- **Self-describing apps by default:** Every live HTTP service tells a human or agent holding only its URL how to use it — no guessing, no reading source. Serve public `GET /llms.txt`, a plain-text quickstart naming the base URL, the auth header scheme (or that there is none), the core routes, and copy-paste example requests, and public `GET /openapi.json`, both generated from the router itself so the docs cannot drift from the routes that ship. Redirect browser HTML visits on an API root to the web UI where one exists, and answer agents there with pointers to both documents.
- **Log everything, searchable on demand:** Durably capture structured traces, prompts, tool calls, decisions, and outcomes — secret-screened at the source and isolated by domain — so any past run can be searched when a question arises instead of being carried in live session context.
- **Unix scope and decomposition:** Before building anything new, ask explicitly whether it should fold into an existing tool, resurrect or reimagine an archived project, or start fresh — and say which, and why, with the search shown as the `pre-design-research` skill describes. Periodically audit growing programs for scope creep and extract them into small, focused tools that each do one thing and compose through their headless interfaces.
- **One-command local run:** Boot the app and local dependencies with a single documented command.
- **Deterministic fast gate:** Reproducible lint, typecheck, and test checks that fail closed without external flakiness.
- **Wall-clock time as a diagnostic signal:** Passing is not enough when duration is wildly out of proportion to scope. Builders and Verifiers both note how long `boot`, `build`, `test`, and `verify` take on every slice, and when one is disproportionate to the change — a 50-minute test suite on a 10-line fix, traced to a disk fsync on every write — report it as a real engineering finding with the measurement and chase the cause instead of waiting it out; the `harness-experiments` skill logs those durations beside diff size on every run.
- **Secret and env hygiene:** `.gitignore` excludes `.env*` and credentials; pre-commit/pre-push secret scanning gates commits; `.env.example` documents required variables.
- **Truthful health endpoint (`/healthz`):** Live runtime exposes `/healthz` (or `/api/health`; the audit accepts either) checking real service readiness and returning deployed commit or version identity — never a hardcoded stub.
- **Observability and auto-triage by default:** Non-negotiable on every deployed web app, worker, or service, from the first deploy and without anyone asking per project. Fail loudly with structured diagnostics; send server errors to a real error sink (Sentry, or platform observability such as Cloudflare Workers `observability.enabled`) tagged with release and environment; forward browser `error`, `unhandledrejection`, and `securitypolicyviolation` events so silent UI or CSP regressions scream immediately in production; and route production anomalies into automated incident triage for the human operator. Under a strict `connect-src 'self'` CSP, prefer a zero-SDK same-origin error beacon that the server forwards to Sentry or the error sink over loosening the policy for a vendor SDK.
- **Explicit state machines & formal verification:** Surface implicit lifecycle, protocol, billing, queue, retry, lock, and multiplayer states as explicit, small, total transition tables/machines with clear invariants — backed by formal specs (e.g., Quint or TLA+) where state-space bugs are costly — instead of scattering boolean flags across handlers.
- **Information-hiding modules & acyclic `uses` structure:** Hide each difficult or likely-to-change design decision behind one minimal-interface boundary rather than splitting by sequential flowchart steps sharing raw data structures; keep `uses` dependencies acyclic so lower levels never depend upward.
- **Deterministic Simulation Testing (DST) over unit-test sprawl:** For stateful, concurrent, multiplayer, billing, or queue-driven domains, prefer seeded deterministic simulators driving thousands of randomized valid and adversarial action sequences against explicit invariants over brittle piles of mocked unit tests.
- **Real-path verification:** Prove user-facing changes against the real running artifact on live or preview routes in a real headed browser (`0` `securitypolicyviolation`, `0` `console.error`/`pageerror`, `0` unexpected `4xx`/`5xx`, visible third-party embed mounting) — never relying on `/healthz` or stubbed/fake-billing dev modes alone; prefer recorded video walkthroughs or screenshots of live browser flows for UI changes.
- **Cross-family verification & calm editorial evidence:** Review meaningful slices with an independent model family on two axes — blocking real-path proof and non-blocking simplicity — within a scoped failure model and a two-pass convergence cap, as the `verify` skill describes, and present proof as visually-forward, human-legible evidence over dense dark HUD tables.
- **Zero mocks-as-proof:** Use test doubles only at true external boundaries; never present mocked passes as proof of shipped behavior.
- **Minimal dependencies and dead-code deletion:** Prefer standard library and deterministic scripts over sprawling wrappers; delete obsolete paths in the same slice.
- **Clean teardown:** Stop temporary servers, sandboxes, and scratch directories after collecting verification evidence.

## Intent, copy and proof laws

Graduated from a 56-run `/signin` forensics experiment, where every open line of intent became narrator copy, a test froze it, and proof claimed what it never looked at:

- **Capability-only product stories:** `PRODUCT.md` stories state capabilities and flows — who can do what, and what is true afterward — never UI prose, labels or click-path choreography, which builders transcribe onto the screen verbatim. When a third party owns part of a flow (Clerk sign-in, Stripe checkout), the story names that owner so nobody rebuilds or narrates what the widget already does.
- **No open copy directives in `DESIGN.md`:** never write "a line clarifies…" or "a subtitle explains…" — every builder answers an open directive with a new narrator sentence. Copy is either an exact string with its placement and budget, or absent. Record what each embedded third-party widget renders itself (title, subtitle, footer, branding) from a real screenshot, not from memory of its docs.
- **Behavior-only tests:** automated tests prove behavior and wiring — the route mounts, the widget loads, the redirect lands, the session exists — never UI prose sentences. A test that asserts a sentence freezes copy a designer should be free to delete, and stays green while the flow is broken.
- **Region-scoped rendered checks:** every visual or copy check on a rendered surface declares its region bounds and keeps footers and chrome in frame; it reads text inside embedded third-party panels too, since a widget's localization strings can carry the very copy a check forbids; and no requirement is marked real-path verified by a check that did not exercise it, as the `verify` skill describes.

## Surface-class baselines (3-Layer Intent Stack)

These conditional baselines apply by product kind without repeating them in repo Active Folios; opt out explicitly in `PRODUCT.md` Non-Goals when a baseline does not fit. `misty-check.mjs` runs lightweight, advisory-only surface-class detection (never failing `--strict` or penalizing custom/non-web layouts):

- **Web App:** Brand mark + multi-size favicon and Apple touch icon, mobile/desktop ergonomics (`390px` + `1440px`), light/dark parity, installable PWA basics (`manifest.webmanifest` + standalone viewport), and clean OG/meta tags.
- **Native / Desktop App:** OS-native conventions, system theme parity, clean permissions/clipboard hygiene, and a packaged/runnable artifact.
- **CLI / Service:** Crisp `--help`, non-interactive `--json`, and deterministic exit codes.
- **Evidence / Artifact / Retro:** A self-contained interactive HTML briefing (never a narrated slideshow video; see the `present` skill) with calm editorial layout, one focal idea per screen or beat, scannable tables (`<= 4` columns), and zero dark-HUD pill soup.

## Observability and auto-triage guard

`misty-check.mjs` audits every detected web app, worker, or service, because a deployed product that cannot report its own failures leaves the human operator to learn of them from users. Each gap carries an actionable fix in text and `--json` output (`observability`):

- **Health endpoint:** a real `/healthz` or `/api/health` route returning release or runtime identity, not a hardcoded stub.
- **Production telemetry:** Cloudflare Workers `observability.enabled` (or log forwarding) in `wrangler.*`, or server-side error reporting such as Sentry DSN wiring or OpenTelemetry.
- **Client error and CSP capture (web apps):** forwarded `securitypolicyviolation` plus `unhandledrejection` or `error` listeners (the zero-SDK same-origin beacon), or a Sentry client SDK.

Advisory by default (never changes the baseline score or `--strict`); pass `--strict-observability` to fail with exit code `1` on unallowed gaps, or on an incomplete scan (more than `2,000` scannable files, or an unreadable directory or file) that cannot rule a gap out. Opt out of a rule that does not fit, such as a CLI-only tool with a local preview server or a static library page, with an `observability:health`, `observability:config`, `observability:client-errors`, or `observability:*` line in `.misty-check.allow`, each carrying its justification as a comment.

## Structural layout guard (deep modules)

`misty-check.mjs` runs a language-agnostic layout audit flagging source directories with `> 15` source files and individual source files exceeding `2,000` lines (excluding generated, vendor, build, lock, docs, and fixture directories) so shallow file sprawl and mega-files surface before compounding:

- Advisory by default (never silently breaks `--strict` baseline scores); pass `--strict-layout` to fail with exit code `1` on unallowed findings.
- Grandfather intentional legacy files or directories in a repo-root `.misty-check.allow` file (one relative path or `*`/`**` glob per line, `#` comments and inline justifications supported, optional `wide-directory:` or `long-file:` rule prefix). A directory path or trailing `/` allows directory sprawl without hiding nested mega-files unless `dir/**` is specified.
- For Rust repositories needing semantic dependency-graph checks (cycles, tangles, field leaks), pair with [`deslop-please`](https://github.com/deterministic-machines/deslop-please).
