---
name: council
description: "Use for consequential design decisions that benefit from three independent model families planning, one coordinator synthesizing, and the same sessions reviewing the implemented diff."
prevents: "Shared drafts anchoring every planner to the first answer, and fresh reviewers missing deviations from the agreed plan."
owner: Misty Step
source: "Owner-approved X bookmark audit, 2026-11-29/30"
expires: 2027-01-20
review_on_model_gen: true
---

# Council

Independent plans reveal different failure modes; synthesis is a decision, not a vote.

1. **Plan cold.** Give exactly three distinct model families the same brief: intent, constraints, unchanged behavior, source revision and a falsifiable acceptance check. Start isolated sessions with read-only access to the same source; no peer prompts, drafts, scratch space or feedback. Collect all three initial plans before sharing any of them. Three sessions of one family do not qualify; if a family is unavailable, report the gap rather than calling the result a Council.
2. **Merge deliberately.** The coordinator compares trade-offs, selects one coherent plan and records why alternatives lost, what remains uncertain, and how the work will be proved. Take unresolved questions back to one member at a time in its original session; fold each answer into the draft before asking the next. Bound the rounds up front. Freeze the merged plan before implementation; record any later changes to intent explicitly.
3. **Review in the same seats.** After implementation, resume those same three sessions with the merged plan, base revision and actual diff. Ask what diverged, what risk it introduces and what proof is missing. Reconcile findings against the plan, not against the members’ preferred drafts. Report any lost session; a fresh review is not same-session review.

Council review checks fidelity to the plan. It does not replace independent [real-path verification](../verify/SKILL.md).
