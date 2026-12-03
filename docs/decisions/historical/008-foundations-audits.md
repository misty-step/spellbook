# ADR-008: Ten foundations, three audits, one auditor per repository

Status: Audit automation retired 2026-10-05 by the operator's native
configuration/install/skills-only scope decision. Foundation validators remain.
On 2026-10-02 the owner approved a recurring review where auditors with distinct perspectives examined each repository. A production viewer lockout prompted the work.

## Decision

The constitution states ten foundations every project keeps, five critical and
five table stakes, plus five principles for every change: round 2's four rules
and "every change traces from ticket to packet". Named exceptions skip the
website, portfolio and production-alerting foundations.

Three audits apply them: Foundations, Principles and Simplicity. The deletion
pass folds into Simplicity. They run weekly on every active `misty-step` and
`r90group` repository. Plain code (`omp-audit`, under systemd user timers)
launches one visible OMP auditor per repository and audit, in that repository's
fresh checkout. Each auditor uses the fixed template, our subscriptions and the
OMP config.

Auditors are read-only. Tool scope and a tool guard enforce this, not prose.
Their one write is recording findings; the launcher files them outside the
auditor's sandbox and keeps one ticket per gap through a trusted marker. There
is no ticket cap; ranking and weekly priority climb replace it. A finding that
cannot be filed is kept and fails the run loudly, to be refiled without another
audit. Auditors never fix gaps, steer engineers or message anyone; only the desk
dispatches. Work stays in the corresponding organization’s tracker. The owner decides changes to the doctrine.

## Consequences

The coordinator's nightly deletion-audit cron and skill retire once Simplicity is
installed. The foundation-check catalog, `foundation.json` and the foundation
workflows remain until their own retirement, which the audits will file.
Gaps found on the first run arrive as tickets in the product trackers.
Fixing them is ordinary engineering work.
