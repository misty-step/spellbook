---
name: pre-design-research
description: "Pre-design checkpoint before locking a new program, subsystem, command surface or visual direction: fold-in / resurrect / start-fresh verdict with shown search, concrete reference implementations, agent-first headless contract, and a one-page tradeoff and falsification brief."
expires: 2027-01-20
---

# Pre-design research

**The cheapest program is the one you do not write.** Apply the [Foundations lens](../foundations-lens/SKILL.md) (Subtraction-First + Sci-Fi Seeds paired with live web discovery) before locking a new program, subsystem, command surface, or visual direction. Size it to the door (minutes for reversible choices, full pass for one-way doors, skip for minor edits inside an existing design). Use [research](../research/SKILL.md) for source discipline.

## Phase 0. Brainstorm with seeds + live web discovery

Load [Sci-Fi Capabilities Codex](../sci-fi-capabilities-codex/SKILL.md) alongside live web search and [Research depth](../research-depth/SKILL.md). Sketch what composition could make the journey cheaper or newly possible, and carry the single make-or-break assumption into the survey and falsification brief.

## 1. Fold, resurrect, or start fresh

Search in order — (1) this repository & Active Folio, (2) deleted history (`git log --diff-filter=D --name-only`), (3) sibling/archived repositories, (4) standard library & maintained OSS — then pick one verdict and show the queries/paths found:

- **Fold in:** an existing tool owns the job or data (run a bloat check: if its purpose no longer fits in one sentence, extract a focused tool instead).
- **Resurrect / reimagine:** prior attempt stopped for fixable shape or timing reasons; bring it back smaller.
- **Start fresh:** no existing tool should own it; build one focused composable tool with structured I/O.

## 2. Reference and prior-art survey

Gather **2–4 concrete references** you actually opened, ran, or read source for (include one smaller than proposed and one outside the obvious category; never rely on vague adjectives or memory). For each, record: **what it is** (name, version/revision, how you inspected it), **why it works** (copyable mechanism), **borrow & leave**, and **where it fails** (real issue, postmortem, or observed limit). Visual directions proceed to [design-exploration](../design-exploration/SKILL.md).

## 3. Agent-first headless contract

Define the headless surface before drawing any UI: **100% human-action parity** (every action mapped to CLI/API/MCP), structured `--json` output as the single data source, deterministic exit codes, non-interactive flags & idempotency, explicit secret/domain isolation (zero secrets in args/logs), and durable searchable logs. Build any UI last as a thin client of this contract.

## 4. Tradeoff and falsification brief

Compare **2–3 structurally distinct candidates** (always including fold-in or the smallest viable option) with explicit tradeoffs, wall-clock budgets (boot, build, test, verify), complexity budget (default: zero new stacks/dependencies), the riskiest assumption and its falsification spike, real-path human + agent proof flows ([verify](../verify/SKILL.md)), and kill criteria. Hand back one page beside the decision; move only settled intent into the Active Folio:

```
PRE-DESIGN BRIEF: <decision>
Verdict: FOLD INTO <tool> | RESURRECT <project> | FRESH
Reason: <one line>
Searched: <where, queries> · Found: <paths/links>

References
- <name@rev> — works because <mechanism>; borrow <move>, leave <part>, fails at <weakness>

Agent contract
- <human action> -> <command/route/tool> · output <fields> · exit <codes>
Secrets & logs: <credential boundary, durable log shape>

Candidates
- A <approach> — gives <strength> — costs <tradeoff>
- B <approach> — gives <strength> — costs <tradeoff>
Chosen: <A|B|C> · Strongest rejected: <which, why>

Budgets: wall-clock <first proof; boot/build/test/verify> · complexity <deps/processes/surfaces>
Riskiest assumption: <claim> · Falsified by: <experiment + result/date>
Real-path proof: <human flow> · <agent flow>
Kill criteria: <evidence that reopens step 1>
```
