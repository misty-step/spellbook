---
name: harness-experiments
description: "Run ordinary dispatches as single-variable harness experiments: ablate skills/rules in a secret-free ledger (never ablating safety or verification), track phase wall-clock time against diff size, keep slices small, cap retries, track owner critiques as harness-exp-NNN mutations, and delete scaffolding that fails to earn its keep."
expires: 2027-01-22
review_on_model_gen: true
---

# Harness experiments

**A harness is a stack of untested hypotheses.** Guided by [Six Foundations](../foundations-lens/SKILL.md) (**Subtraction-First / Bitter Lesson**), treat every rule, skill, prompt section, and orchestration layer as falsifiable. Scaffolding that helped a weaker model becomes drag on a stronger one — measure it on ordinary work instead of guessing. (`trace-mining` surfaces friction; `reflect` runs the pruning cadence; this skill proves what actually moved outcomes.)

## 1. One-variable arms on ordinary work

Tag real queued dispatches as one of six single-variable arms declared before launch (never told the hoped-for result, never self-graded):

| Arm | Single change | Question answered |
| --- | --- | --- |
| `baseline` | Standard harness | Current cost, speed, and pass rate |
| `omit-rule` / `omit-skill` | One rule or skill removed | Whether it still changes real outcomes |
| `add-rule` / `add-skill` | One candidate added | Whether it beats model judgment before adoption |
| `seat` | One seat's model, effort, or role swapped | Whether the allocation earns its cost |

**Never ablate the floor:** safety boundaries and human spend/comms/deletion/prod gates, secret handling, domain/sandbox isolation, and independent cross-family verification.

For full multi-model seat matrices, cross candidate frontier models across `low`, `medium`, `high`, and `xhigh` effort, logging actual model and effective effort per cell (marking unavailable cells explicitly) to compare models at fixed effort and efforts at fixed model.

## 2. Wall-clock time, slice size, and bounded retries

- **Read the clock per phase.** Record `boot`, `build`, `test`, `verify`, and `total` against changed lines on every run — separating working time from queue/cold-boot waiting. A 25-minute green suite on a tiny diff is an engineering bug to diagnose immediately.
- **Keep slices small and cut along seams.** One concern per slice (~`<= 600` changed lines, independently verifiable on a real path) beats monoliths dramatically in pass rate and speed. Spend deep-reasoning seats on decomposition, architecture, and research; let fast seats execute tight build–verify loops inside well-cut slices. Name seats by role in prose; log concrete model IDs only as ledger data.
- **Bound unattended retries.** Set a repair cap before dispatch (default: `2` repair passes after the first verdict). If the same failure repeats twice, stop repeating and change the approach or re-slice. At the cap, park cleanly with branch, evidence, reproduction, and open decision intact. Safety, secret, data, and isolation leaks always sit outside the cap.

## 3. Prune, graduate, and close the critique loop

On a regular cadence, a cold reader reviews the ledger beside friction logs and ships one concrete change:

- **Graduate** friction seen twice or more into a deterministic script, check, or default.
- **Delete** any rule, skill paragraph, or step whose `omit-` arm matches baseline on pass rate, passes used, and duration.
- **Promote** an `add-` arm that beats baseline across enough runs (stating sample size; never deciding on one anecdote).
- **Close every substantive operator critique** as a sequential `harness-exp-NNN` record before the session ends: one paraphrased **Trigger** (secret-free), one file-level **Mutation** (never "remember next time"), one measurable **Check** (deterministic gate or blind binary criterion), and an **Outcome** (`pending` → `kept` or `reverted` only after the next run reads the check).

## Secret-free ledger format

Keep append-only outside agent always-on context — identifiers, counts, durations, and verdicts only (never prompts, credentials, or private data):

```
# before dispatch
experiment: <id> · <question>
arm: baseline | omit-rule | add-rule | omit-skill | add-skill | seat
variable: <single change or "none"> · expected: <prediction> · cap: <n>

# after run
run: <id> · <date> · <repo> · slice: <one-line intent>
seats: <role = model/effort> · diff: <lines> lines · <files> files
wall-clock: boot <s> · build <s> · test <s> · verify <s> · total <s>
passes: <used>/<cap> · parked: yes|no · verdict: PASS|PASS_WITH_MINOR_FINDINGS|FAIL (<verifier>)
anomaly: <phase + measurement> | none · note: <one secret-free line>
```

Critique record and closing summary:

```
id: harness-exp-<NNN>
trigger: <paraphrased critique> · source: <review|session|arena> <ref>
mutation: <repo path> · <single change> · <commit/PR>
check: <command or binary criterion> · pass when: <condition> · read by: <next run>
outcome: pending | kept | reverted · <date> · <evidence ref>

EXPERIMENT: <id> · <question> · runs: baseline <k/n> vs <arm> <k/n> · diff range: <lines>
Verdict: KEEP | DELETE | PROMOTE | INCONCLUSIVE — <one line> · Change: <commit/PR>
```
