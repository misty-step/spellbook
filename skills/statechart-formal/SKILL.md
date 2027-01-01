---
name: statechart-formal
description: "Check concurrent protocols before implementation with a statechart, TLA+ and bounded invariant checks. Find retry races in merge queues, leases, quota pools or turn coordination. Not for: pure functions, static UI or load testing."
tier: on-demand-specialist
category: verification
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Shift formal verification left

If two individually correct actions can produce a wrong result in the wrong order, model the order **before** writing the handlers. For a single synchronous path, use an ordinary assertion.

## Draw the boundary that can fail

Trace one real command from acceptance to durable effect. Draw each edge as `source — event [guard] / atomic write → target`. Use parallel regions for independent actors. Split at every crash, await or commit boundary; model the queue and clock as actors too. Include rejection, redelivery, restart and late success, not just happy arrows.

| Boundary | Safety law to challenge |
| --- | --- |
| Merge queue | Only the tested head on the tested base can land, once. |
| Cast race | A verified winner closes only its feature; a late loser cannot reopen it. |
| Quota pool | Free + reserved + spent = budget; all nonnegative, one settlement per reservation. |
| Turn / steer | An accepted steer attaches to exactly one turn; a canceled turn cannot publish. |

Ask separately what **must eventually happen** and under which delivery, recovery and fairness assumptions. Conservation alone would pass a pool that never grants a lease.

## Try to break one law

Lease chart: `Ready → Held(epoch) → Done`. Expiry takes Held back to Ready. A delayed completion may arrive during **any** later lease, even with the same worker ID. Reject a stale epoch without effects. Checking then writing in separate transactions is not this edge.

Translate states to variables, guards to predicates and each atomic edge to a next-state action. This tiny `Lease.tla` allows one expiry; every issued epoch can report again:

```tla
---- MODULE Lease ----
EXTENDS Naturals
VARIABLES phase, epoch, winner
vars == <<phase, epoch, winner>>
Init == phase = "Ready" /\ epoch = 0 /\ winner = 0
Claim == phase = "Ready" /\ phase' = "Held"
         /\ epoch' = epoch + 1 /\ UNCHANGED winner
Expire == phase = "Held" /\ epoch < 2 /\ phase' = "Ready"
          /\ UNCHANGED <<epoch, winner>>
Finish(e) == phase = "Held" /\ e = epoch
             /\ phase' = "Done" /\ winner' = e /\ UNCHANGED epoch
Next == Claim \/ Expire \/ (\E e \in 1..epoch : Finish(e))
        \/ (phase = "Done" /\ UNCHANGED vars)
Fresh == phase = "Done" => winner = epoch
====
```

Save beside it as `Lease.cfg`:

```text
INIT Init
NEXT Next
INVARIANT Fresh
```

Run `java -cp "$TLA_JAR" tlc2.TLC -workers 1 Lease` with a pinned tla2tools jar. First delete only `/\ e = epoch`: require **claim 1 → expire → claim 2 → finish 1** to violate Fresh. Restore it and exhaust the graph. Only Done intentionally stutters. This checks safety, not progress; never disable deadlocks globally or count a timeout as success.

## Close the gap to code

- Start with two contenders and one retry. Without TLC, breadth-first enumerate the same finite transitions in stable order, deduplicate full states, check every reachable state and retain predecessor edges. Confirm useful states are reachable. Report unmodeled behavior and bounds.
- Minimize a counterexample. Replay it through the real handler with a controlled clock/delivery order, not sleeps. Require red before the fix, green after; assert durable effects **and** that a current owner can still finish. Keep that one cheap regression.
- Bring the chart, invariant, command, bounds, explored count and trace to review. Point to the transaction or conditional write implementing each disputed edge. Review that correspondence rather than spending tokens rereading the whole diff. Rerun when a guard or atomic boundary moves.
