---
name: pre-design-research
description: "Pre-design checkpoint grounded in Six Foundations: non-exhaustive sci-fi capability seeds plus live web discovery, fold-in / resurrect / start-fresh scope verdict, concrete reference survey, headless agent-first contract, and tradeoff/falsification brief."
expires: 2027-01-22
---

# Pre-design research

**The cheapest program is the one you did not write, and the safest design is one already proved.** Apply [Six Foundations](../foundations-lens/SKILL.md) before locking a new program, subsystem, CLI surface, or visual direction — sized to reversibility (minutes for two-way doors, full pass for one-way doors, skip for small local edits). This skill settles *whether and what* to build; the `research` skill owns *how to survey*.

## Phase 0. Non-exhaustive seeds + live discovery

Load the [Sci-Fi Capabilities Codex](../sci-fi-capabilities-codex/SKILL.md) as non-exhaustive brainstorming seeds alongside live open-web discovery (Exa, web search, primary docs) and [Research depth](../research-depth/SKILL.md). Sketch one capability composition beside the simplest baseline, and carry its riskiest assumption into the falsification brief below.

## 1. Fold in, resurrect, or start fresh

Show the search behind the verdict before proposing new code:

1. Search **this repository** (commands, scripts, `PRODUCT.md`), **git deletion history** (`git log --diff-filter=D --name-only`), **sibling/archived repositories**, and **standard library / maintained OSS**.
2. Choose one verdict with paths/links shown: **Fold in** (flag/module in an existing tool whose purpose still fits in one sentence), **Resurrect** (revisit a stopped project smaller if timing changed), or **Start fresh** (small composable Unix tool when no existing tool should own the job).

## 2. Reference and prior-art survey

Inspect **2–4 concrete references** you can open, run, or read (never vague categories like "a clean dashboard"), including one deliberately smaller reference and one from outside the obvious domain. For each, record: **what it is** (version/revision you inspected), **the concrete mechanism that makes it work**, **what to borrow vs. leave**, and **one real failure mode** from issues, postmortems, or direct use. Visual directions continue into `design-exploration`.

## 3. Agent-first headless contract

Design the headless surface before any UI:

- **100% action parity:** every human action maps to a CLI command, API route, or MCP tool.
- **Structured output & exit codes:** `--json` with stable fields (human output renders the same data) and distinct deterministic exit codes (`0` ok, `1` failure, `2` usage, etc.).
- **Non-interactive & safe:** flags for all confirmations, idempotent retries, least-privilege credentials (never printed/logged), and secret-screened searchable run logs.

Build any human UI last as a thin client over this contract.

## 4. Tradeoff and falsification brief

Compare 2–3 structurally distinct candidates (always including fold-in or the smallest viable option) on tradeoffs, **wall-clock budget** (time to first proof plus expected `boot`/`build`/`test`/`verify`), **complexity budget** (default zero new stacks), **riskiest assumption** (and cheapest falsification test run first), **Real Human-Eyes Proof** flows (headed browser + real CLI/API), and **kill criteria**.

Hand back one scannable page beside the PR or review (only resulting product intent moves into `PRODUCT.md`):

```
PRE-DESIGN BRIEF: <decision>
Verdict: FOLD INTO <tool> | RESURRECT <project> | FRESH — <one-line reason>
Searched: <locations and queries> · Found: <paths or links>

References
- <name@rev> — mechanism: <why it works> · borrow <x> · leave <y> · fails at <z>

Agent contract
- <human action> -> <command/route/tool> · json: <fields> · exits: <codes>
Secrets & logs: <credential boundary, what is logged and how it is searched>

Candidates
- A <approach> — gains <strength> — costs <tradeoff>
- B <approach> — gains <strength> — costs <tradeoff>
Chosen: <A|B|C> · Strongest rejected: <which and why>

Budgets: wall-clock <first proof; boot/build/test/verify> · complexity <deps/processes>
Riskiest assumption: <claim> · Falsified by: <test and result>
Real-path proof: <human flow> · <agent flow> · Kill criteria: <reopen trigger>
```
