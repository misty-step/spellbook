---
name: overmind
description: "Use when writing an Overmind intent, building as Direct Lead, judging a blind Verdict or diagnosing a run from archived traces."
category: method
expires: 2027-03-11
review_on_model_gen: true
---

# Overmind

## Direct-Lead execution

Build directly in the first sandbox. Use native in-process subagents freely for independent modules, parallel explorations and inline checks (`0.0s` spawn, inheriting the approved model). Integrate their work yourself. Inline checks never substitute for independent blind review.

- Publish a live preview as soon as it works. Post a short commentary update roughly every 2 minutes: what changed, what the owner can try and what’s next.
- When a genuine ambiguity changes the outcome, ask the owner asynchronously instead of guessing. Keep moving on unblocked work.
- Use Tear simulation only for genuine stateful or protocol invariants, such as whether a retry can double-charge. Never model a static visual tweak.

Keep one branch per run. Tag commits with model, effort and run ID. Report actual command output and any harness friction for [reflect](../reflect/SKILL.md).

## One concern per intent

Each `intent/<slug>.md` states one observable outcome in the present tense, not an edit plan. Split independently testable outcomes so a judge can say exactly what failed. Give shared groundwork its own intent.

`DESIGN.md` is the visual Folio. Explore directions in [design-exploration](../design-exploration/SKILL.md) arenas first. Only promotion after a blind win locks the tokens, type, layout and exact copy into the Folio. Later runs refine that direction.

## The Recompile Test and 5-layer compression

If all code vanished, could a clean-room builder recover every promise from the intent and Folio alone? Drop implementation details and compress what must survive into five layers:

1. **Outcome** — who can do what, and what is true afterwards.
2. **Boundaries** — what must stay unchanged: public identifiers, data, contracts, trust gates.
3. **Shape** — the named surfaces, commands or skills the outcome lives in; never file-by-file steps.
4. **Proof** — the exact commands and real-path checks that decide done, with zero skips.
5. **Authority** — who may merge or deploy, and on which verdict.

## Factory reconciliation and blind Verdict

Make the smallest change that satisfies the intent. If the intent is wrong, a human amends it first. Record unrelated drift as a separate intent.

An independent cross-family judge starts with only the original goal and live preview URL (see [verify](../verify/SKILL.md)). Keep builder identity, model and rationale sealed. Accept only a timely, blind `PASS`. `FAIL` identifies blockers; `ESCALATE` goes to a frontier critic or human. A verdict grants no additional authority.

For diagnosis before a retry, compare the parent trace’s decisions and any child traces’ tool outputs with the promised proof, not the run summary. Keep traces out of blind review. See [the run and trace API](references/api.md) for routes and archived traces; the live contract is at `GET /llms.txt` and `GET /openapi.json` on the Overmind origin.
