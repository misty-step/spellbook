---
name: be-delusional
description: "On explicit request, challenge the current design from first principles for a deliberate redesign, performance sweep, or overnight deep pass without expanding scope or weakening proof."
prevents: "Polishing an accidental design instead of removing its bottleneck, or trading incrementalism for an unproved rewrite."
owner: Misty Step
sunset: "2027-02-28"
source: "Owner-approved X bookmark audit, 2026-11-29/30"
disable-model-invocation: true
---

# Ambition Crank

Invoke `/be-delusional` (or select this skill explicitly in your harness) when safe, local improvements keep circling the same structural limit. Be radical about means, conservative about obligations.

1. **Name the floor.** Pin one user outcome, the contracts and data that must survive, and a repeatable baseline on the real path. Choose a metric: steps for the same user job, comparable latency or throughput, or complexity measured at a named boundary.
2. **Break an assumption.** Ask “Can we remove 50% of the steps?”, “What would make this 10× simpler or 100× faster?”, or “How would we reconstruct this from first principles?” Treat the numbers as probes, not promises. Sketch the smallest design that does the same job without the assumed layer, round trip or handoff. Prefer deleting or composing focused tools over broadening one tool’s remit.
3. **Make the bet reversible.** Prototype the highest-leverage change in isolation. For an unattended pass, set the time and retry caps before leaving it to run. Preserve approval, secret, isolation and data gates; stop at the cap or an operator boundary, not after an automatic cutover.
4. **Prove it or park it.** Compare baseline and candidate on the same workload or user journey, exercise the unchanged contracts and use independent [verification](../verify/SKILL.md) before adoption. Report the measured gain, trade-offs and gaps. Keep the old path if the candidate does not earn the change.
