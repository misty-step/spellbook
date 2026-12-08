---
name: research-depth
description: "Push one high-leverage technical question to the frontier through primary sources, reference code, failure modes, benchmarks and edge cases. Use for deep investigations and architectural decisions."
category: research
expires: "2027-01-22"
---

# Research depth

Commit to one technical vector that could change the decision. State the question in one sentence, name the strongest known result and where it stops, and write down the single finding that would advance or falsify it. Park side questions. Spend each search on the next missing link in this evidence chain.

1. **Primary sources.** Open the current spec, source, release notes or original paper. State the strongest verified baseline and its conditions. Record exact URLs, release IDs or commit SHAs, current prices with units and date, and limits with the tier, version and workload they apply to.
2. **Reference implementation.** Read the code path that implements the mechanism. Trace a representative input through it and capture what the implementation actually does at that revision.
3. **Failure modes.** Follow the same path into issues, postmortems and code handling retries, degradation or recovery. Identify the assumption most likely to break on the intended workload.
4. **Quantitative benchmarks.** Try to disprove that assumption with a minimal reproducible spike, derivation or counterexample. Compare with the baseline under the same conditions. Record input, environment, sample size, error rate, latency or throughput, and cost as relevant, alongside the exact command and result.
5. **Edge cases.** Probe boundary values and the failures most likely to flip the result, such as a timeout during a retry or the first input beyond a documented limit. Let each result choose the next probe. Change vectors only after recording what resolved or falsified the original one.

Label evidence as **verified primary fact**, **measured here**, or **secondary or unverified lead**. A provider claim verifies what the provider publishes. Carry the actual operating guarantee only as far as the reference code or measurement supports it.

Lead with the architectural decision, the new evidence that changed it, and the condition that would reopen it. If the frontier remains out of reach, give the strongest supported conditional decision and name the first unresolved layer and its smallest decisive test. Attach only evidence that bears on the decision.
