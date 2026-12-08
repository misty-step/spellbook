---
name: harness-experiments
description: "Run ordinary dispatches as single-variable harness experiments: treat every rule, skill, prompt section and orchestration layer as a falsifiable hypothesis, tag real runs as ablation arms in a secret-free ledger (never ablating safety, secrets, isolation or independent verification), read phase-level wall-clock time against diff size on every run, keep slices small and deep-reasoning seats on decomposition, cap unattended repair passes, close every substantive owner taste or workflow critique as a tracked harness-exp-NNN record (trigger, one concrete skill, schema or gate mutation, a measurable next-run check, and a kept, reverted or pending outcome), and periodically graduate recurring friction into deterministic code while deleting scaffolding the ledger shows has stopped earning its place."
expires: 2027-01-20
review_on_model_gen: true
---

# Harness experiments

**A harness is a stack of untested hypotheses.** Every standing rule, skill, prompt section, retry loop and orchestration layer was added because someone believed it improved outcomes at the time. Capability moves and the belief stays: scaffolding that carried a weaker model becomes drag on a stronger one, and nobody can tell which line is which by reading it. That is the bitter lesson, and the only honest way to practice it is to measure. The work already being dispatched is the experiment, provided each run changes one thing and writes down what happened.

This skill is the controlled comparison the others lean on. The `trace-mining` skill finds recurring friction in raw traces and the `reflect` skill runs the maintenance cadence; this one supplies the evidence that a rule, a skill or a seat choice changed an outcome, instead of an impression that it did.

Six practices, each a section below:

- **Measure the harness, don't guess** — run one-variable arms on ordinary work, log every run, and never ablate the floor.
- **Read the clock** — phase-level wall-clock time against diff size, on every run, green or not.
- **Size slices and seats** — small slices; deep-reasoning seats decompose, fast seats build.
- **Bound the retries** — a repair cap set before the run, and a clean park at it.
- **Prune and graduate** — recurring friction becomes code; what the ledger cannot defend is deleted.
- **Close the critique loop** — every substantive critique becomes one tracked mutation with a check the next run reads.

## 1. Measure the harness, don't guess

State each piece of the harness as a claim that could be wrong — "this rule raises the first-pass rate", "this skill shortens design time", "a deeper seat on the build pays for itself" — then let ordinary runs test it. Every tagged run is one **arm**:

| Arm | The one change | What it answers |
| --- | --- | --- |
| `baseline` | Nothing; the standard harness | What this kind of work costs today |
| `omit-rule` | One standing rule removed | Whether the rule still changes behavior |
| `add-rule` | One candidate rule added | Whether it earns a place before it becomes permanent |
| `omit-skill` | One skill withheld | Whether the skill still pays for its context |
| `add-skill` | One candidate skill loaded | Whether it beats the model's own judgment |
| `seat` | One seat's model, effort or role swapped | Whether the allocation is worth its cost |

- **One variable per arm.** A run is the baseline or exactly one named change from it. Two changes in one run is an anecdote: whatever happens, nobody can say which change did it.
- **Ordinary work, not a benchmark.** Tag runs the queue was going to dispatch anyway. Real tasks carry the real distribution of difficulty; a synthetic suite measures the suite.
- **Declare before dispatch.** The experiment, the arm, the single variable and the expected effect are written down before the run starts. The run is told only what to change and to work exactly as it otherwise would; it is never told the hoped-for result and never grades itself.
- **Compare like with like.** Judge an arm against baseline runs of similar size and kind, with the same definition of done and the same independent verifier.
- **Small numbers are leads.** State how many runs sit behind every claim. A surprising result is repeated before it changes the harness.

**Never ablate the floor.** Four things are not arms, whatever the hypothesis, because an experiment that risks a leak to learn something has no acceptable result:

- **Safety boundaries** and the operator's stop conditions: spend, outside communication, irreversible deletion, production writes.
- **Secret handling** — where credentials live and what may be printed or logged.
- **Isolation** between domains, tenants and sandboxes.
- **Independent verification.** Removing the verifier removes the instrument every other arm is read with.

Log every run to the experiment ledger described below: append-only, kept beside the method and outside every agent's always-on context, and secret-free by construction — identifiers, counts, durations and verdicts, never prompts, tokens, credentials, environment dumps or customer data.

**Full 6-model × multi-effort science matrix.** For the full seat comparison, cross Claude Opus 5.5, Claude Fable 5.2, GPT-6.2 Sol, GPT-6.2 Astra, Gemini 4 Neon and Gemini 4 Carbon with `low`, `medium`, `high` and `xhigh`. Log each cell's actual model and effort. Mark unavailable cells explicitly. Compare models at fixed effort and efforts at fixed model.

## 2. Wall-clock time as a primary diagnostic signal

A green check says the work is correct. The clock says whether the system that produced it is healthy, and it is the cheapest instrument in the harness: it is already running. Read it on every run, even when every test passes — especially then.

- **Per phase, not only in total.** Record `boot`, `build`, `test`, `verify` and `total`. A total hides which phase ate the time, and the phase is where the cause lives.
- **Against the size of the diff.** Proportion is the test. A suite that passes after 25 minutes on a few hundred changed lines is a bug, not a pass. The case behind this rule was a harness that synced to disk on every write: every test green, the durations the only symptom.
- **Flag it in the same run.** Report the anomaly with its measurement and chase the cause, as the `foundations` skill requires of every builder and verifier. Waiting it out teaches every later run to wait too.
- **Separate working from waiting.** Queue time, cold boots, a blocked prompt and a hung process all look like effort in a total. Name which one it was.
- **Duration is an outcome.** In the ledger, time sits beside the verdict. An arm that passes as often and takes twice as long has lost.

## 3. Slice sizing and seat allocation

The largest effect in the ledger behind this skill was not a rule or a model; it was the size of the slice. Across 35 recorded runs in one harness, slices of about 600 changed lines or fewer passed verification roughly five times as often, and about three times faster, than monoliths near 4,000 lines. Those figures are a prior to re-measure in your own ledger, not a law: the direction is the claim, the ratios are local.

- **One concern per slice.** A slice does one thing, statable in a sentence and provable by one real-path flow — typically under about 600 changed lines. A larger one is a decomposition problem, not a patience problem.
- **Cut along seams.** Each slice leaves the system working and can be verified alone. A piece that only proves out once three others land is not a slice.
- **Deep-reasoning seats decompose; fast seats build.** Spend the most capable, slowest seats where judgment compounds: architecture, strategy, research, and cutting a large intent into slices. Inside a well-cut slice, a fast seat running a tight build–verify loop wins. A deep seat grinding through a monolith implementation is the expensive route to the low pass rate.
- **Name seats by role.** Record the role and tier in prose and rules; the model identifier is data in a ledger row. Names rot within months; the allocation principle does not.
- **Size is a recorded variable.** Changed lines and files go in every row, so the effect of slice size stays measured rather than believed.

## 4. Bounded retries and anti-ping-pong discipline

An unattended repair loop has no natural end. Every pass finds something, every fix adds surface for the next finding, and the value of a pass falls while its cost does not.

- **Set the cap before the run.** Two repair passes after the first verdict is a sound default. The cap is a number in the brief, not a judgment made at pass five by the agent inside the loop.
- **Park cleanly at the cap.** Stop, leave the branch and its evidence intact, and hand back an honest summary: what works on the real path, what still fails with its reproduction, what was tried, and the decision that is needed. A parked slice with a true summary is a result. Pass six on an edge case nobody will meet is waste dressed as diligence.
- **The same failure twice means change the approach.** When a repair pass meets the failure the last one met, the cause sits in the cut of the slice, the intent or the harness. Re-slice or ask; do not repeat.
- **Safety sits outside the cap.** A real security, secret, data or isolation leak blocks at any pass, as the `verify` skill describes. The cap bounds diminishing returns, never real danger.
- **Record the passes.** Passes used and whether the run parked go in the ledger. A harness whose runs routinely reach the cap has a slicing or briefing problem, not a stamina problem.

## 5. Prune and graduate

Evidence nobody reads changes nothing. On a cadence — a nightly maintenance pass, a weekly review, the loops of the `reflect` skill — a cold reader reads the experiment ledger beside the friction log and ends in one reviewable change.

- **Graduate recurring friction.** Friction seen twice or more becomes a deterministic primitive: a script, a library function, a check or a harness default. Code never forgets; a third reminder in prose will be forgotten too.
- **Delete what the ledger cannot defend.** A rule, skill paragraph or orchestration step whose `omit-` arm matches the baseline on pass rate, passes used and duration is deleted, together with whatever calls it. Keeping it costs context on every future run.
- **Promote what earned it.** An `add-` arm that beats the baseline across enough runs becomes standard, and the baseline moves with it.
- **Untested is not proven.** A piece of harness with no arm behind it goes on the list of next experiments, starting with whatever loads on every run.
- **Close the experiment.** Each one ends in a written verdict — keep, delete, promote or inconclusive — with the number of runs behind it, so the same question is not reopened from nothing.

## 6. Close the critique loop

An owner's critique is the highest-signal trace a harness gets, and the easiest to lose. It arrives in conversation, the surface in front of everyone gets fixed, and the next run repeats the mistake because nothing upstream changed. Every substantive taste or workflow critique — a direction the owner never wants again, a review step that wasted their time, a result that was correct but wrong — opens a tracked `harness-exp-NNN` record before the session that received it ends. The record names four things:

- **Trigger** — the critique in one line and where it came from (review, session, arena verdict), by reference. Paraphrase it; never paste a transcript, a person's name, a client or tenant detail, or anything that could not be published.
- **Mutation** — the one concrete change it produced, by repository path: a skill paragraph, a schema field, a gate rule, a check. "Remember next time" is not a mutation, and neither is a fix to the single surface that drew the critique. If the critique cannot yet be written as a change to a file, it is not yet understood; ask.
- **Check** — a measurable test that the next relevant run passes or fails, named before that run: a deterministic gate that exits `1` on a seeded fixture, a ledger field against a threshold, a binary criterion graded blind. Prefer the gate; prose alone is checked only by luck.
- **Outcome** — `pending` until that run reads the check; `kept` when it passes and the mutation earned its context; `reverted` when it failed or cost more than it saved, with the revert linked. The check closes the record, never the agent's impression.

One critique, one record, one mutation: a critique that needs two changes is two records, for the same reason an arm changes one variable. Ids are sequential and never reused. The next run that exercises a mutation is tagged with the record's id, so the critique joins the ledger as an ordinary `add-rule` or `add-skill` arm. On the prune-and-graduate cadence, a record still `pending` after the run that should have read it is itself a finding. The `session-retro` skill finds critiques in a transcript after the fact; this record carries each accepted one to a verdict.

## The ledger

One row per run, in whatever format the harness already writes (JSON Lines, a table); the fields matter, the format does not. The first block is written before dispatch and never edited after; the second is filled in when the run ends.

```
# declared before dispatch
experiment: <id> · <the one question being asked>
arm: baseline | omit-rule | add-rule | omit-skill | add-skill | seat
variable: <the single thing changed; "none" for baseline>
expected: <the effect predicted>
cap: <repair passes allowed after the first verdict>

# recorded after the run
run: <run id> · <date> · <repository>
slice: <one-line intent>
seats: <role = tier or model identifier, per seat>
diff: <changed lines> lines · <files> files
wall-clock: boot <s> · build <s> · test <s> · verify <s> · total <s>
passes: <used> of <cap> · parked: yes | no
verdict: PASS | PASS_WITH_MINOR_FINDINGS | FAIL · by <verifier role>
anomaly: <phase out of proportion, with its measurement> | none
note: <one line; no prompts, tokens, credentials or customer data>
```

A row is complete when a cold reader can answer five questions from it alone: what changed, how big was the work, where did the time go, how many passes did it take, and who judged it?

Critique records live in the same ledger, under the same secret-free rules. The first four lines are written when the critique lands; only `outcome` changes afterwards:

```
id: harness-exp-<NNN>
trigger: <one-line critique, paraphrased> · source: <review | session | arena verdict> <reference>
mutation: <repository path> · <the one change> · <commit or pull request>
check: <command or criterion> · pass when: <condition> · read by: <the next run that exercises it>
outcome: pending | kept | reverted · <date> · <evidence reference>
```

An example experiment tests whether showing an exemplar improves evidence briefings.

```
id: harness-exp-001
trigger: readers had to scroll past release metadata to find the proof · source: owner design review
mutation: skills/present/SKILL.md · add an exemplar that leads with the verdict and the real capture
check: blind comparison with identical brief and data · pass when: the exemplar arm wins and both arms pass structural checks · read by: the next briefing arena
outcome: pending
```

An experiment closes with its comparison and a verdict, in the same shape every time:

```
EXPERIMENT: <id> · <question>
arm          runs   pass   median passes   median total
baseline     <n>    <k/n>  <p>             <t>
<arm>        <n>    <k/n>  <p>             <t>
Slice sizes: <range of changed lines, both arms>
Anomalies: <wall-clock findings raised along the way> | none
Verdict: KEEP | DELETE | PROMOTE | INCONCLUSIVE — <one line>
Change: <the commit or pull request that applied it>
```

## Anti-patterns

- **Folklore harness.** Rules kept because removing them feels risky, with no run that ever tested them.
- **Two-variable arms.** A new rule and a new model in the same run, and a result nobody can attribute.
- **Benchmark theater.** A synthetic suite standing in for the work the harness actually does.
- **Ablating the floor.** Dropping verification, isolation or secret handling "just to see".
- **Green means done.** A passing run whose durations nobody read.
- **Monolith slices.** Thousands of lines in one dispatch, then surprise at the pass rate.
- **Pass six.** Unbounded repair on diminishing-return edge cases instead of a clean park.
- **Permanent seat rules from one matrix.** Re-run comparisons when model generations change.
- **A leaky ledger.** Prompts, tokens or customer data in a file meant to be read widely.
- **A write-only ledger.** Rows appended forever, nothing ever graduated or deleted.
- **Critique without a record.** A taste correction fixed on one surface, acknowledged in chat, and repeated by the next run.
- **Self-closed records.** An outcome marked `kept` because the change looks right, with no check ever read.
