---
name: ai-budget-guard
description: "Apply hard spend limits, emergency shutdown, cache-first generation, and realtime limits when building or reviewing paid AI features."
metadata:
  category: verification
expires: 2027-01-21
---

# AI Budget Guard

Apply this pattern to every product-funded LLM, voice, and TTS path, including
background jobs, streams, retries, and realtime session creation. Route every
provider dispatch through one guard.

## Reserve both monthly budgets before dispatch

- Use D1/SQLite. Key user usage by `(tenant_id, user_id, month)` and maintain an
  aggregate ledger keyed by `(tenant_id, month)`. Derive IDs server-side and use
  a single UTC billing month. Track estimated input tokens, output tokens,
  billable call seconds, and cost as integer USD microcents.
- Estimate a conservative upper bound using current prices and enforceable
  output and duration limits. Count settled usage and outstanding reservations
  against both caps. Atomically check and reserve both ledgers or roll both
  back. Concurrent calls must compete for the same remaining budget.
- At **80% or above** of either monthly cap, step down from frontier to the
  cheap, fast tier. Use projected utilization to downgrade a frontier request
  that would cross the threshold. Log the downgrade internally and keep the
  response contract stable. Price the cheaper request before reserving it.
- At **100% or above** of either cap, refuse paid calls. Also refuse any call
  whose reservation would exceed either cap, including after a downgrade.
  Return a relevant cached result or deterministic alternative with a useful
  next step. Use the same fallback when the ledger or pricing is unavailable.
- Use a unique attempt ID and an atomic dispatch claim to prevent duplicate
  sends. Reconcile confirmed usage against its original reservation and month.
  Keep uncertain charges reserved until resolved. A fresh billable retry must
  reserve fresh capacity.

## Halt metered spend in under one second

- Maintain a global daily spend ceiling and a latched D1 runtime flag. Trip the
  flag automatically at the ceiling and support an operator-set emergency
  stop. Account for outstanding reservations in the daily ceiling.
- Stop whenever **either** `AI_KILL_SWITCH=1` or the D1 flag is active. Consult
  the authoritative flag at admission and dispatch. Fail closed on read
  failure or timeout and keep cached and deterministic paths available.
- Fan out runtime stops to active workers and cancel in-flight calls and
  realtime streams. Bound propagation and cancellation end to end to **<1s**.
  Measure the stop across workers, including active sessions. Require bounded
  provider-side metering termination before offering a metered streaming path.
- Treat the environment switch as an independent stop for workers with that
  binding. Use the D1 flag for live fleet-wide stops, including workers that have
  yet to receive an environment change.

## Amortize generation across users

- Look up shared explanations, visuals, and resources by content hash before
  calling a provider. Include generation inputs and version in the hash. Keep
  metadata in D1 and use D1 or R2 for artifacts. Coalesce concurrent misses so
  one caller pays to populate the cache.
- Keep private inputs and artifacts scoped to their authorized audience.
  Personalize a shared result with deterministic transforms or a tiny cheap
  delta governed by the same spend guard.
- Budget unit economics before bundling AI. For a `$5/mo` plan, target
  `< $1/user/mo` in COGS. Never bundle expensive realtime voice in low-ARPU
  subscriptions. Offer an agent-friendly API or MCP surface for bring-your-own
  keys (BYOK) or external voice.

## Bound voice and realtime sessions

- Before minting ephemeral credentials, atomically acquire leased per-IP and
  global concurrency slots and reserve worst-case spend. Require a per-call
  duration cap and a turn limit. Use a trusted client IP and short-lived,
  scoped credentials.
- Enforce duration, turns, and shutdown from the server or provider for the
  whole session. Release slots and reconcile spend when it ends. Recover
  abandoned slots only after the session can no longer incur charges.

## Verify the guard

Exercise parallel admission near both caps, exact 80% and 100% boundaries,
next-call overshoot, retry and timeout accounting, cache hits, both stop
controls, and exhausted realtime limits. Verify blocked paths make zero paid
dispatches and a runtime stop ends active metering within the deadline.
