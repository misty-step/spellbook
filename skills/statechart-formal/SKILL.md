---
name: statechart-formal
description: "Shift formal verification left: model concurrent merge queues, Cast retries, leases, quota pools and turn/steer coordination with statecharts, TLA+ and invariant checks before implementation. Not for: pure functions, UI mockups or load testing."
tier: on-demand-specialist
category: verification
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Statechart first, diff second

In the pstack tradition: When two actors can both believe they own a transition, spend the first review budget on finding an impossible outcome. Do this **before** committing to storage boundaries, and again when a guard, retry or transaction changes.

## Draw the smallest hostile world

Name the resource, durable state, actors and event identities. Draw each edge as event [guard] / atomic write. Split read → external effect → acknowledgement wherever a crash or competing actor can intervene. Include redelivery, expiry, cancellation and late success. Treat clocks as explicit events, not sleeps.

```text
Ready ── claim / increment epoch, issue ticket ──▶ Held
Held  ── expire / revoke ownership ─────────────▶ Ready
Held  ── finish(ticket) [current] / commit ─────▶ Done
Held  ── finish(stale ticket) / ignore ─────────▶ Held
Done  ── duplicate / no effect ─────────────────▶ Done
```

Agree the laws with the owner. Quantify over all reachable states, not one happy run:

- Merge queue: only the verified head on the still-current base can advance it. Race a rebase against completion.
- Cast: at most one accepted winner per race; replayed proof cannot reopen a satisfied feature.
- Quota: available + reserved + spent = budget, all nonnegative. Release twice after timeout.
- Turn/steer: only the active turn generation may publish. Race late tokens against a steer.

## Check the chart

Example: one job, two sequential grants, both tickets potentially in flight. Save as `Lease.tla`. The unique ticket stands for (job, epoch); `accepted` records the actual write, not the desired answer.

```tla
---- MODULE Lease ----
EXTENDS Naturals
VARIABLES phase, epoch, accepted
Init == phase = "Ready" /\ epoch = 0 /\ accepted = 0
Claim == /\ phase = "Ready" /\ epoch < 2
         /\ phase' = "Held" /\ epoch' = epoch + 1 /\ UNCHANGED accepted
Expire == /\ phase = "Held" /\ phase' = "Ready"
          /\ UNCHANGED <<epoch, accepted>>
Finish(t) == /\ phase = "Held" /\ t = epoch
             /\ phase' = "Done" /\ accepted' = t /\ UNCHANGED epoch
Rest == /\ (phase = "Done" \/ (phase = "Ready" /\ epoch = 2))
        /\ UNCHANGED <<phase, epoch, accepted>>
Next == Claim \/ Expire \/ (\E t \in 1..epoch : Finish(t)) \/ Rest
Fenced == phase = "Done" => accepted = epoch
====
```

Put these lines in `Lease.cfg` and run `java -cp "$TLA_JAR" tlc2.TLC -workers 1 Lease` with a pinned tla2tools.jar in a scratch directory.

```text
INIT Init
NEXT Next
INVARIANT Fenced
```

1. **Make it fail.** Remove only the ticket equality from Finish. Expect claim 1 → expire → claim 2 → finish 1. Restore it and exhaust the bounded graph with no violation or unexpected deadlock. Check that Done is reachable. If TLC is unavailable, enumerate the same finite transitions breadth-first with a visited set and predecessor links; report what actually ran.
2. **Separate progress from safety.** Ignored events are implicit here. Rest permits terminal and exhausted states, so this check does **not** prove completion. For progress, model recovery beyond the bound, state fairness assumptions (e.g. delivery eventually runs while continuously enabled), and check a temporal property such as every queued job eventually completes or explicitly fails. Inspect cycles; never assume away starvation.
3. **Close the implementation gap.** Map each edge to its actual transaction. Compare the ticket in the conditional commit, not a prior read. Fence external writes too. Replay the shortest counterexample against the real handler with a fake clock and controlled deliveries; require stale write rejected, current write accepted. Keep that one cheap regression, not a test per permutation.

Return the chart, invariants, checker command, bounds, explored states, counterexample and replay result with the change. Block on a violated law, vacuous check or unmodeled critical window. A bounded pass is not proof of the deployed system.
