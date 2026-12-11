# Contributing

Spellbook is a method for coding agents on any harness. Start with [AGENTS.md](AGENTS.md), and name
the [intent](intent/) file your change reconciles.
Fleet machinery belongs in the operator’s private runtime repository.

Keep the smallest useful change. A skill's frontmatter carries `name`, a `description`
that says when to load it, and `category`; its `SKILL.md` stays under 300 lines and
detail moves into flat `references/`. Retain source notices, and migrate every caller
when a fact moves. Upstream reading belongs in [docs/exemplars.md](docs/exemplars.md),
not an installed skill pack.

Run `./scripts/bootstrap` once for repository secret-scanning hooks. Prove the
affected running consumer with the commands in [AGENTS.md](AGENTS.md), using a snapshot-backed
Boat worker for portable checks. Keep generated proof outside the checkout and
link the checked revision, actions and observed results from the PR. Merge when
your proof passes, without CI or review. Fast CI and one critical assessment run
only at the pre-deploy release gate.

Use a Conventional Commit title and include the reconciled intent
(plus `Fixes` issue when an operational tracker item exists), the rigor tier and
reason, Merge Danger, and diff size in the PR. Keep CHANGELOG.md generated;
Landmark owns the release path described in [docs/release-convention.md](docs/release-convention.md).
