---
name: overmind
description: "Use when writing intents for, dispatching through, or judging runs of the Overmind software factory: one concern per intent, intent/*.md that passes the Recompile Test with 5-layer compression, DESIGN.md explored first and locked on promotion, the run and trace API (parent and child archived traces), blind Verdict judging, and Factory reconciliation of intent against the repository."
category: method
expires: 2027-03-11
review_on_model_gen: true
---

# Overmind

Overmind turns present-tense intent into shipped code: it reconciles each `intent/*.md` against a repository, dispatches a Builder, has a cold cross-family judge score the result, and keeps every run's traces. The factory is only as good as its intents, so most of the craft is in writing them.

## One concern per intent

An intent names **one** observable outcome and the boundaries around it. If the outcome needs "and" to state, split it. Two concerns in one intent make the verdict ambiguous (which half failed?) and the diff unreviewable. Shared groundwork becomes its own intent that the others build on. Each intent is small enough that one Builder can land it and one judge can falsify it.

## `intent/*.md` versus `DESIGN.md`

- **`intent/<slug>.md`** is the contract for a change: present tense, outcome-first, durable after the code lands. It never names files to edit or steps to take.
- **`DESIGN.md`** is the visual Folio. It starts **exploration-first**: directions are tried in [design-exploration](../design-exploration/SKILL.md) arenas and stay unlocked. When a direction wins a blind verdict and is **promoted**, its tokens, type, layout and exact copy are written into `DESIGN.md` and become locked; later runs refine it rather than re-explore.

## The Recompile Test and 5-layer compression

Read every line of an intent and ask: *if all code vanished, would a clean-room builder working only from the intent and the Folio rebuild something users and agents trust?* Delete lines that fail it (they are implementation), and add lines whose absence would let a recompile break a promise. Then compress the intent into five layers, each as short as it can be:

1. **Outcome** — who can do what, and what is true afterwards.
2. **Boundaries** — what must stay unchanged: public identifiers, data, contracts, trust gates.
3. **Shape** — the named surfaces, commands or skills the outcome lives in; never file-by-file steps.
4. **Proof** — the exact commands and real-path checks that decide done, with zero skips.
5. **Authority** — who may merge or deploy, and on which verdict.

## Runs, traces and verdicts

The service describes itself: read `GET /llms.txt` and `GET /openapi.json` on the Overmind origin for the live contract. Load [`references/api.md`](references/api.md) for the run, trace, score and alert routes and how to read a parent trace alongside its children.

- **Read traces before judging or retrying.** The parent trace shows the dispatch and decisions; child traces show what each Builder or verifier actually ran. Diagnose from tool calls and outputs, not from the run's own summary.
- **Blind Verdict.** Judges get the intent, the diff and the evidence, with builder identity, model and rationale sealed. They record `PASS`, `FAIL` or `ESCALATE` before anything is revealed. `PASS` is the only passing grade; `ESCALATE` goes to a frontier critic or a human, never silently to `PASS`. A late or unsealed verdict does not count.
- **Factory reconciliation.** When intent and repository disagree, the intent wins: the factory dispatches the smallest change that makes the repository true to it, or the intent is amended first by a human. Drift found during a run is logged as a new intent, never folded into the current diff.

## Builder etiquette

Work on one branch per run, tag commits with model, effort and run id, paste real command output as proof, and log harness friction in the run report so [reflect](../reflect/SKILL.md) can remove it.
