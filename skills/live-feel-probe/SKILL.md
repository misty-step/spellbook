---
name: live-feel-probe
description: "Measure deployed HTTPS performance in Chrome, from TTFB and cache headers to click feedback and scroll jumps. Not for: localhost benchmarks, screenshot reviews or deployment checks."
metadata:
  category: verification
  bucket: tool-and-primitive-pointers
---

# Live feel probe

[`scripts/live-feel-probe.mjs`](references/probe.md) traces deployed HTTPS in real Chrome on Boat. The waterfall shows TTFB, parallel requests and immutable cache headers.
A live click reveals what localhost stills miss — feedback under 100 ms, zero reloads and stable scroll.
