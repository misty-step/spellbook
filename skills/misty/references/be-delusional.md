# First-principles redesign

## First-principles redesign

Invoke `/be-delusional` (or select this skill explicitly) when local tweaks keep circling the same structural bottleneck. Be radical about means, conservative about obligations, and honor Subtraction-First ([Foundations lens](foundations-lens.md)).

1. **Name the floor:** Pin one user outcome, the contracts and data that must survive, and a repeatable real-path baseline metric (steps, latency, throughput, or boundary complexity).
2. **Break an assumption:** Ask "Can we cut 50% of the steps?", "What makes this 10× simpler or 100× faster?", or "How would we build this from scratch today?" Sketch the smallest design without the assumed layer or handoff; prefer deleting or composing focused tools over bloating one tool.
3. **Make the bet reversible:** Prototype in isolation with explicit time and retry caps before unattended runs. Preserve approval, secret, isolation, and data gates; stop at the cap or an operator gate.
4. **Prove it or park it:** Benchmark baseline vs. candidate on the same workload, verify unchanged contracts via independent [verify](../../verify/SKILL.md), and keep the old path if the candidate does not earn the switch.
