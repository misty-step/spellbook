---
name: browser-live-feel
description: "Find why a deployed page feels slow or jumpy using a browser waterfall: serial requests, cache misses, click delay and layout shift. Not for: backend profiling, visual restyling, or localhost benchmarks."
tier: on-demand-specialist
category: verification
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Browser live feel

Measure the deployed HTTPS page from a cold browser. Localhost hides the network, the cache and the queue. Drive a browser only on a Boat box made for the job, never on the owner’s own computer.

## Read the shape

| In the trace | Usually | Try |
| --- | --- | --- |
| Staircase: each request starts when the last ends | Data discovered by rendering | Start requests together, or have the server send the first screen |
| Flat top, long wait before the first byte | Slow origin or a cold start | Cache at the edge; stream the shell |
| Many sent at once, replies evenly spaced | A queue behind one connection or worker | Batch, or remove the shared lock |
| Same file downloaded on every visit | Missing or wrong cache headers | Hash the name and mark it immutable; expect 304 for the rest |
| Content moves after paint | Late font, image or banner | Reserve the final size |
| Click, then nothing, then everything | UI waits on the server | Show the result now, reconcile, roll back on failure |

## What people feel

- **First useful content**, not the load event. A spinner at 200 ms is not content.
- **Next paint after a click.** Under 100 ms reads as direct. Over a second needs progress.
- **The second visit.** Run cold and warm; most real visits are warm.
- **Position.** Scroll, focus and selection survive an update. A full reload to change one row is a bug.

## Honest numbers

- Same place, same device and same throttling, runs interleaved between old and new. Report median, worst and count.
- Use a mid-range phone profile. Your machine is the best case.
- One change at a time. Keep the trace that shows the staircase gone, and revert the change if it isn’t.
- Optimistic UI needs its failure path tested: block the request and watch the rollback.

Weak: “Optimized loading, feels snappier.”
Strong: “Six serial calls became one. First row, cold: 1,840 → 610 ms (median of 9, interleaved). Warm unchanged.”
