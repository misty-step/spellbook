---
name: harness-experiments
description: "Run ordinary dispatches as single-variable harness experiments: treat rules, skills, and orchestration layers as falsifiable hypotheses, measure phase wall-clock vs. diff size, keep slices small, cap repair passes, track operator critiques as harness-exp-NNN mutations, and prune scaffolding that stops earning its keep."
expires: 2027-01-20
review_on_model_gen: true
---

# Harness experiments

Apply the Subtraction-First / Bitter Lesson principle in [foundations-lens](../foundations-lens/SKILL.md). Every rule, skill, prompt section, and retry loop is a hypothesis: scaffolding that helped a weaker model becomes drag on a stronger one. Measure it on ordinary work by changing one variable per arm and recording what happened. (`trace-mining` finds recurring friction; `reflect` runs the pruning cadence; this skill supplies controlled evidence.)

## 1. Measure one variable on ordinary work

Tag routine dispatches as single-variable arms: `baseline`, `omit-rule`, `add-rule`, `omit-skill`, `add-skill`, or `seat` (swapping model/effort/role). Declare the experiment, single variable, and expected effect before dispatch; keep the run blind to the hoped-for result and compare against similar-size baseline runs under the same cold verifier.

**Never ablate the floor:** never test removing safety/approval boundaries, secret hygiene, domain/sandbox isolation, or independent verification. Log runs to an append-only, secret-free ledger outside always-on context (identifiers, counts, durations, verdicts — never prompts, tokens, credentials, or customer data). For multi-model × multi-effort comparisons, pin actual model and effort (`low`, `medium`, `high`, `xhigh`), mark unavailable cells explicitly, and compare models at fixed effort and efforts at fixed model.

## 2. Read phase wall-clock against diff size

Record `boot`, `build`, `test`, `verify`, and `total` seconds beside changed lines and files on every run, green or red. Separate active work from queue wait, cold boots, or hangs. A passing run whose duration is wildly out of proportion to scope is an engineering defect — report the measurement and investigate immediately.

## 3. Keep slices small and allocate seats deliberately

One concern per slice (provable by one real-path flow, typically `<= 600` changed lines along clean seams). Spend deep-reasoning seats on architecture, research, and decomposition; run fast seats inside well-cut build–verify loops. Name seats by role and tier in prose; record model IDs only as ledger data.

## 4. Bound retries and stop ping-ponging

Set the repair cap before dispatch (default: `2` repair passes after the first verdict). At the cap, park cleanly with an honest summary (what works, what fails with repro, what was tried, decision needed). If a repair pass hits the exact same failure twice, re-slice or ask rather than looping. Real security, secret, data, or isolation leaks sit outside the cap and always block.

## 5. Prune and graduate

On a regular cadence ([reflect](../reflect/SKILL.md)), a cold reader reviews the ledger and ships one change:

- **Graduate** friction seen twice or more into deterministic code (script, check, default) rather than more prose.
- **Delete** any rule, skill paragraph, or step whose `omit-` arm matches baseline on pass rate, passes used, and wall-clock time.
- **Promote** `add-` arms that beat baseline across enough independent runs; close every experiment with `KEEP | DELETE | PROMOTE | INCONCLUSIVE` and its run count.

## 6. Close the critique loop (`harness-exp-NNN`)

Turn every substantive operator taste or workflow critique into a sequential `harness-exp-NNN` record before the session ends:

- **Trigger:** one-line paraphrased critique and source reference (no raw transcripts, personal names, or private details).
- **Mutation:** one concrete repo-path change (skill edit, schema field, gate rule, or check — one record per change).
- **Check:** a measurable next-run test (prefer a deterministic gate over prose).
- **Outcome:** `pending` until read by the next relevant run, then `kept` or `reverted` based on evidence.

## Ledger formats

```
# Run row (declare top block before dispatch; fill bottom block after)
experiment: <id> · <question>
arm: baseline | omit-rule | add-rule | omit-skill | add-skill | seat
variable: <single change | none> · expected: <effect> · cap: <n>
run: <id> · <date> · <repo> · slice: <one-line intent>
seats: <role=model/effort> · diff: <lines> lines · <files> files
wall-clock: boot <s> · build <s> · test <s> · verify <s> · total <s>
passes: <used>/<cap> · parked: yes|no · verdict: PASS|PASS_WITH_MINOR_FINDINGS|FAIL (<verifier>)
anomaly: <phase + measurement | none> · note: <secret-free line>

# Critique record
id: harness-exp-<NNN>
trigger: <paraphrased critique> · source: <review|session|arena> <ref>
mutation: <repo path> · <one change> · <commit/PR>
check: <command/criterion> · pass when: <condition> · read by: <next run>
outcome: pending | kept | reverted · <date> · <evidence ref>

# Closure summary
EXPERIMENT: <id> · <question>
arm       runs  pass   median passes  median total
baseline  <n>   <k/n>  <p>            <t>
<arm>     <n>   <k/n>  <p>            <t>
Slice sizes: <range> · Anomalies: <list|none>
Verdict: KEEP | DELETE | PROMOTE | INCONCLUSIVE — <reason> · Change: <commit/PR>
```
