---
name: pre-design-research
description: "Pre-design checkpoint before locking a new program, subsystem, command surface or visual direction: a fold-in / resurrect / start-fresh verdict backed by a shown search of existing and archived tools, two to four concrete reference implementations with the mechanism that makes each work, an agent-first headless contract sketched before any interface, and a one-page tradeoff and falsification brief with wall-clock and complexity budgets and a named real-path proof."
expires: 2027-01-20
---

# Pre-design research

**The cheapest program is the one you did not have to write, and the safest design is one somebody already proved.** A builder starting from a blank page rebuilds a tool that sits two directories away, ships the layout every generator emits, and discovers the agent surface after the screens exist. This checkpoint runs before a design is locked and ends in one page the human operator can accept or redirect in a minute.

Run it for a new program, subsystem, command surface or visual direction, sized to the door: minutes for a reversible choice, the full pass for a one-way one, nothing for a small change inside an existing design. It settles *whether and what* to build; the `research` skill owns *how to look*, and its source discipline applies to every survey below.

## Phase 0. Brainstorm with both skills

Load the [Sci-Fi Capabilities Codex](../sci-fi-capabilities-codex/SKILL.md) and [Research depth](../research-depth/SKILL.md) before the scope verdict. Sketch which composition could make the journey cheaper, faster or newly possible. Carry the single assumption that decides whether it fits into the reference survey and the falsification brief. Trace that assumption using Research depth.

## 1. Fold, resurrect or fresh

Answer this before proposing anything new, and show the search behind the answer.

- **Fold in** — an existing tool already owns this job or its data. A flag, subcommand or module costs far less to run and keep alive than a new program.
- **Resurrect or reimagine** — an archived repository, a retired skill or a deleted directory tried this before. Read why it stopped: a wrong idea stays dead; a right idea with the wrong shape or timing comes back smaller.
- **Start fresh** — no current tool should own the job. Build a small composable Unix-style tool: one purpose that fits in a sentence, structured input and output, joined to its neighbours through headless interfaces rather than shared internals.

Search in this order, using the nouns and verbs of the request:

1. **This repository** — commands, scripts, modules and the Active Folio.
2. **Its history** — what was deleted and why (`git log --diff-filter=D --name-only`).
3. **Sibling repositories** of the same owner, archived ones included.
4. **The wider toolbox** — the standard library, the platform, a maintained open-source tool.

Then run the **bloat check** on the fold-in target: if its purpose no longer fits in a sentence, extract a focused tool and compose the two, as the `define-product` skill describes, instead of adding to it.

Record the verdict, its reason and what was found, with paths or links. "Nothing similar exists" without the queries that ran is not a verdict.

## 2. Reference and prior-art survey

Gather **two to four concrete references** you can open, run or read the source of. A category ("a modern dashboard") is not a reference; neither is an adjective ("clean, minimal").

Pick the kind that matches the decision:

- **Systems** — reference implementations and the write-ups of how they failed.
- **CLI ergonomics** — tools people script against daily: how they name verbs, shape output and signal errors.
- **Visual and interaction** — shipped products and craft references, captured as screenshots at the target viewports rather than recalled.

For each one, record:

- **What it is** — name and link at a version or revision, and what you did with it: ran it, read the file that does the work, used the screen.
- **Why it works** — the specific mechanism, stated so it could be copied: "every subcommand prints the same fields with `--json` as in its table", "the list is the home screen, with no dashboard in front of it".
- **Borrow and leave** — the one move that fits this problem, and the part that serves their constraints rather than yours.
- **Where it fails** — one real weakness, from its issue tracker, a postmortem or your own use.

Include one reference deliberately smaller than what is proposed and one from outside the obvious category. Recall is a lead; open the thing. Visual directions continue from here as the `design-exploration` skill describes.

## 3. Agent-first contract sketch

Agents are first-class users, so the headless surface comes first and the interface is built on top of it. Before any screen is drawn, write the contract:

- **Action inventory** — every action a human can take, each mapped to a command, API route or MCP tool. Parity is 100%: an action without a headless row is a design defect, not a later ticket.
- **Structured output** — `--json` on every command with stable field names. Human-readable output is a rendering of the same data, never a second source.
- **Deterministic exit codes** — distinct, documented codes for success, usage error, not found, conflict and upstream failure, so a caller branches without parsing prose.
- **No blocking prompts** — every confirmation has a flag, and anything likely to be retried is idempotent.
- **Secret and domain isolation** — which credential each action needs, where it comes from, and which domain's data it may reach. Secrets never appear in arguments, output or logs.
- **Searchable durable logs** — what each action records (actor, inputs, outcome, duration), screened for secrets at the source, and how a past run is found again.

The reference UI comes last, as a thin client of this contract. If a screen needs something the contract lacks, extend the contract, never the screen alone.

## 4. Tradeoff and falsification brief

- **Two or three candidates** that differ in structure, not costume. One is always the fold-in or the smallest thing that could work. A one-way door takes the wider comparison of the `research` skill.
- **Explicit tradeoffs** — what each candidate gives up in simplicity, operational burden, failure modes and reversibility. A candidate with no stated cost has not been examined.
- **Wall-clock budget** — time to the first real-path proof, and expected boot, build, test and verify durations, as numbers stated before building so an overrun is a finding rather than a surprise.
- **Complexity budget** — new dependencies, processes, datastores and surfaces. The default is zero new stacks; each addition is earned by a line here.
- **Riskiest assumption** — the claim the design dies without, and the cheapest experiment that could falsify it, run before the design depends on it.
- **Real-path proof** — the exact flows a human and an agent will run against the real artifact: a headed browser for the interface, the real CLI or API for the headless surface, as the `verify` skill will reproduce them.
- **Kill criteria** — the evidence that would send the decision back to step 1.

## The brief

Hand back one page beside the decision it feeds — the pull request, the brief or the design review. Only the resulting intent moves into the Active Folio.

It is complete when a cold reader can answer four questions from it alone: what are we not building, whose proven idea are we borrowing, how does an agent do everything a human can, and what result would prove this design wrong?

```
PRE-DESIGN BRIEF: <the decision>
Verdict: FOLD INTO <tool> | RESURRECT <project> | FRESH
Reason: <one line>
Searched: <where, with queries>
Found: <paths or links>

References
- <name at version> — works because <mechanism>
  borrow <move> · leave <part> · fails at <weakness>

Agent contract
- <human action> -> <command, route or tool>
  output <fields> · exit <codes>
Secrets and domain: <credential, source, reach>
Logs: <what is recorded, how it is searched>

Candidates
- A <approach> — gives <strength> — costs <tradeoff>
- B <approach> — gives <strength> — costs <tradeoff>
Chosen: <A | B | C>
Strongest rejected: <which, and why>

Wall-clock: <first proof; boot, build, test, verify>
Complexity: <dependencies, processes, surfaces>
Riskiest assumption: <claim>
Falsified by: <experiment, and its result or date>
Real-path proof: <human flow> · <agent flow>
Kill criteria: <evidence that reopens the verdict>
```

## Anti-patterns

- **Straight to code.** The first plausible design becomes the anchor, and any later survey only rationalizes it.
- **Search theater.** "Nothing similar exists" with no queries shown, or a survey of what you already remembered.
- **Generic defaults.** The hero, three cards and gradient every generator produces, the architecture every tutorial uses, or "best-in-class" with no link and no mechanism. No named reference, no design.
- **A second stack.** A new language, framework, datastore or build system beside the one the repository already runs, with no budget line that earns it.
- **UI-only workflows.** An action reachable only through a screen, or a headless surface promised for later.
- **Folding into bloat.** One more feature in a program that has already lost its single purpose.
- **Budgetless design.** No wall-clock or complexity number, so nothing can ever be out of proportion.
- **Proof deferred.** A design with no stated real-path check is a hope.
- **Research as ritual.** A week of surveying for a reversible change. Stop when the decision is clear.
