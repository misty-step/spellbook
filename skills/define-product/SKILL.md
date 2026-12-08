---
name: define-product
description: "Author or reconcile present-tense PRODUCT.md intent: Six Foundations, headless-first agent parity, fold-in / resurrect / start-fresh scope verdicts, capability-only stories naming third-party owners, and zero implementation lock-in."
expires: 2027-01-22
---

# Define product

Apply [Six Foundations](../foundations-lens/SKILL.md). Before defining or materially changing product scope, run **Phase 0**: pair [Sci-Fi Capabilities Codex](../sci-fi-capabilities-codex/SKILL.md) (non-exhaustive seeds) with live web discovery and [Research depth](../research-depth/SKILL.md) on the single assumption that could flip the scope verdict. Carry the observable user outcome into `PRODUCT.md` and keep implementation mechanisms in the research note.

## Present-tense intent (`PRODUCT.md`)

Maintain one present-tense `PRODUCT.md` per repository or standalone tool (paired with `DESIGN.md` for UI). Git owns history, replacing stale ADR sprawl and ticket prose. Record only what is unique to this product — purpose, domain terms, observable user outcomes, business rules, and explicit opt-outs — never frameworks, languages, vendors, file paths, or universal/surface-class baselines that already live in Spellbook. Keep headings flexible to fit the project.

Bootstrap a missing `PRODUCT.md` from user goals and observed behavior before big changes. Push for depth: start from real source data, falsify assumptions against telemetry, and name an outside judge. Test every line for durability: if all code disappeared, would omitting it let a clean-room rebuild break user trust, and would keeping it block a simpler implementation? Update `PRODUCT.md` first when intent changes, reconcile code against it, and confirm with the user before dropping undocumented live behavior.

## Headless-first, scope discipline, and capability stories

- **Agents as first-class users (universal, non-opt-outable).** Define every outcome headless-first with **100% human-action parity** (CLI, MCP, or HTTP API with `--json` and deterministic exit codes; zero UI-only workflows) and secret-screened, domain-isolated searchable logs.
- **Fold in, resurrect, or start fresh.** Explicitly justify scope with a shown search (`pre-design-research`) before adding a new tool. Whenever a program's purpose stops fitting in one sentence, extract focused Unix-style tools composed through headless interfaces.
- **Capability-only stories.** Write who can do what and what is true afterward ("a returning person or agent signs in with email or Google and lands on their workspace; Clerk owns the sign-in widget") — never UI prose sentences or click paths. Naming an external auth or billing widget owner is the sole exception to keeping vendors out of stories, because it defines an ownership boundary; exact required copy belongs in `DESIGN.md` (`foundations`).
