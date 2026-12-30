---
name: state-machine-verification
description: "Model a workflow, protocol or concurrent feature as a state machine, then use TLA+ or property tests to find sequences that break its invariants. Not for: pure functions, visual states in a mockup, or load testing."
tier: on-demand-specialist
category: verification
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# State machine verification

Most state bugs live in an order nobody tried. List the states, state what must always hold, and let a machine try the orders.

## Reach for it when

Two actors touch one thing, a step can fail after half its effect, messages repeat or reorder, or the code has three booleans that can’t all be true. Skip it for a pure function or a form with one path.

## Say the law, not the path

| Example test | Invariant |
| --- | --- |
| Pay, then see a receipt | Charged at most once per order, whatever the retries |
| Worker finishes the job | A job held by a dead worker is claimable again |
| Cancel while sending | Never both canceled and sent |

Agree the invariants with whoever owns the behavior. If one fails, fix the design or the understanding; weakening it to pass is hiding the bug.

## Build the model

1. Name states as someone would see them: *Sending*, *Failed, can retry*. A verb is a transition.
2. Include what the environment does: timeout, crash between two writes, duplicate delivery, second tab, stale click.
3. Keep it tiny. Two workers and three jobs expose most races. More only costs time.
4. Check safety (nothing bad happens) and progress (something good eventually does). An empty system is perfectly safe.
5. Break the model on purpose once. A checker that has never failed has proved nothing.

TLA+ with TLC suits protocols and workflows. Kani suits Rust. A property test that runs random action sequences against the real code is the cheapest start and doesn’t drift from it.

## Report the shortest story

Weak: “Invariant `NoDoubleCharge` violated at depth 7.”
Strong: “Pay → timeout → Retry → the first charge lands late → charged twice.”

Then turn that sequence into a regression test on the real code: the action, the failure, the recovery and the state after each. A proof about a model says nothing about code that differs from it, so state the bounds you checked.
