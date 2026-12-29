---
name: design-principles
description: "Make architectural and product tradeoffs using studio defaults and hard invariants: headless-first boundaries, MCP-by-default interfaces, serialized master merges, and subtraction over addition. Not for: visual CSS polish, multi-variant UI playgrounds, or runtime performance profiling."
tier: decide
category: design
metadata:
  bucket: positive-craft
  tier: decide
---

# Design principles

Code, types, and tests enforce mechanics. Skills hold only durable judgment.

## Studio defaults

- **Headless-first.** Build the core domain, state transitions, and checks as pure headless modules first. CLI, MCP, HTTP workers, and UI views are thin adapters over the same engine.
- **MCPs default for every project.** Expose a small, typed MCP alongside each CLI so agents inspect and act on live state instead of scraping prose.
- **Real Manaburn foundation.** Import Manaburn tokens, themes, and primitives directly; reject hand-rolled theme layers or copied forks.
- **Tactile instrument craft.** Treat Cantrip particles and Teenage Engineering restraint as first-class idioms: show state via physics, contrast, and crisp geometry, never filler.
- **Divergent exploration locks truth, not shell.** During multi-direction design exploration, lock the problem, data truth, and mechanical verifier — never pre-specify a single tab layout, split geometry, or aesthetic register across all contenders, or 6 agents will collapse onto one shell.
- **Direct to `master` via serialized queue.** Land small, verified slices onto `master` through a serialized queue; avoid long-lived branches and ceremonial review.
- **Delete over add.** Subtract stale abstractions, flags, and rules before adding new ones while keeping live contracts and safeguards intact.

## Hard invariants

- **Real intelligence only.** Never fake reasoning, classification, or vision with regexes or hardcoded fallbacks; report missing engines honestly.
- **Fail closed.** Stop loudly on unknown inputs, broken gates, stale digests, or missing credentials—never degrade silently.
- **Zero committed secrets or PII.** Every commit stays safe to open-source at `HEAD` without rewriting history.
- **Independent end-user proof.** Verify shipped behavior cold on the real target surface—never by self-review.
