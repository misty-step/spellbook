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
- **MCPs default for every project.** Every project exposes a small, typed MCP alongside its CLI so agents inspect and act on live state directly instead of scraping prose or guessing schemas.
- **Real Manaburn foundation.** Import shared Manaburn tokens, themes, and runtime primitives directly. Reject parallel hand-rolled theme layers or copied token forks.
- **Tactile instrument craft.** Treat Cantrip particles and Teenage Engineering hardware restraint as first-class design idioms: communicate system state through physics, contrast, and crisp geometry, never decorative filler.
- **Direct to `master` via serialized queue.** Land small, independently verified slices directly onto `master` through a serialized merge queue. Avoid long-lived integration branches and ceremonial review queues.
- **Delete over add.** Subtract stale abstractions, flags, layers, and prompt rules before adding new ones. Keep live public contracts and safeguards intact.

## Hard invariants

- **Real intelligence only.** Never fake promised reasoning, classification, or vision with brittle regexes or silent hardcoded fallbacks; report missing engines honestly.
- **Fail closed.** Unknown inputs, broken gates, stale digests, and missing credentials stop execution loudly rather than degrading silently.
- **Zero committed secrets or PII.** Every commit stays safe to open-source at `HEAD` without rewriting history.
- **Independent end-user proof.** Verify shipped behavior cold on the real target surface as an end user—never by author self-review.
