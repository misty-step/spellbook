# Simplify without changing the experience

Pick a feature. What could we delete without anyone using it noticing? Capture its behavior first, including errors, keyboard use, motion and timing where they matter. Keep bug fixes and changes to the experience separate so differences have an explanation.

## Can the platform replace this code?

Trace a real action through the code. Look for a native control, CSS layout, framework feature or dependency already in use that does the job. Can a container query replace a resize listener and the state it feeds? Compare actual behavior at the boundary where the old code changes modes.

## Which state machines are hiding in flags?

Write down the states a person can actually reach. Try cancellation, a second click and a late response. If a dialog can be both saving and closed, is that legitimate? Model independent facts separately and mutually exclusive states as alternatives. Derive the rest. Follow the effects, refs and caches that only kept those copies in sync.

## Measure rendering work

Record a slow interaction. Look for repeated computation, renders and alternating layout reads and writes. Try removing speculative memoization and measure again. Immediate feedback can make a wait understandable. Show an optimistic result only when a failed action can be reconciled.

## Could this be simpler still?

Rank findings by impact with a concrete file path and example. In a cleanup, try the smallest deletion in isolation, migrate callers and replay the same inputs. Compare the rendered result and measured cost. Stop when the next cut hides a decision, moves complexity elsewhere or loses behavior.
