---
name: be-delusional
description: "On explicit request, challenge the current design from first principles for a deliberate redesign, performance sweep, or overnight deep pass without expanding scope or weakening proof."
prevents: "Polishing an accidental design instead of removing its bottleneck, or trading incrementalism for an unproved rewrite."
owner: Misty Step
source: "Owner-approved X bookmark audit, 2026-11-29/30"
disable-model-invocation: true
expires: 2027-01-20
---

# First-principles redesign

Invoke `/be-delusional` (or select this skill explicitly) when local tweaks keep circling the same structural bottleneck. Be radical about means, conservative about obligations, and honor Subtraction-First ([foundations-lens](../foundations-lens/SKILL.md)).

1. **Name the floor:** Pin one user outcome, the contracts and data that must survive, and a repeatable real-path baseline metric (steps, latency, throughput, or boundary complexity).
2. **Break an assumption:** Ask "Can we cut 50% of the steps?", "What makes this 10× simpler or 100× faster?", or "How would we build this from scratch today?" Sketch the smallest design without the assumed layer or handoff; prefer deleting or composing focused tools over bloating one tool.
3. **Make the bet reversible:** Prototype in isolation with explicit time and retry caps before unattended runs. Preserve approval, secret, isolation, and data gates; stop at the cap or an operator gate.
4. **Prove it or park it:** Benchmark baseline vs. candidate on the same workload, verify unchanged contracts via independent [verify](../verify/SKILL.md), and keep the old path if the candidate does not earn the switch.
