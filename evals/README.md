# Does this guidance earn its place?

Two questions, answered on real past work.

**Rules.** An agent gets a real request and the repository as it stood just before the real fix, as a single commit with no remote. It works with the current rules, a minimal version or none. A check it never sees decides whether the promise was kept.

**Reviewers.** The same requests, each with four finished answers: the real fix, a correct fix that works differently, and two near misses that look right. A reviewer sees one answer and says pass or fail.

## Decided before the first run

- Longer guidance stays only if it solves at least 10 points more attempts than the shorter version, with gains on at least two tasks. Otherwise the shorter version ships.
- A review method stays only if it misses fewer near misses, or raises fewer false alarms, than a plain request to review. The shortest method within 5 points of the best on both ships.
- Lines that set a boundary, such as spending limits or honesty about AI, are the owner’s to remove. They are labelled as boundaries, never as proven gains.
- Every attempt counts. Attempts that reached the published repository, or that never finished because the service failed, are set aside and reported.

## Decided before the third review question

An outside reviewer objected that the plain question passes the same bug every time. So we tried one more wording, `arms/strict.txt`, written after seeing that miss. It replaces the plain question only if it misses fewer near misses and rejects at most 5 points more good work. We chose that before running it.

## What changed along the way

Nothing here is quietly dropped. Each set-aside round is still in `runs/`.

- **Rules pilot, 10 attempts, not counted.** Whole test suites swamped the machine, so every attempt is now told to run only the tests it needs. One hidden check refused a clear explanation for being long, so it now allows 700 characters instead of 420. Later the same check learned to accept “then” as well as “once” or “when”.
- **Rules, first round, 72 attempts, counted.** Nearly every attempt succeeded in every arm, so it couldn’t separate them. A second round uses less thinking effort and the sharper requests below.
- **Rules, second round, 72 attempts, counted.** Partway through, two hidden checks turned out to punish every arm for something the request left open: whether abandoned games count toward two totals in `match-counting`, and an unreadable score beside a low label in `osv-severity`. Both checks were loosened and 16 attempts were scored again from their saved patches (`rescored`). 13 went from fail to pass. The `preview-address` request was also unclear, so it was reworded and its earlier attempts moved to `runs/set-aside.jsonl`.
- **Reviewer pilot, 62 attempts, not counted.** Reviewers rejected most of the answers labelled right. Reading their reasons showed they had a point: several answers, including fixes that had really shipped, still had gaps. Private names like `nas.lan` were accepted, and skills with multi-line descriptions were refused. The requests now say exactly what counts, the answers were repaired and the hidden checks cover those gaps.

## What happened

- **Rules.** Long, short and none each solved 47 of 48. No guidance did as well as any, so we cut past the short version to two safeguards, 23 words. The replays never tempted an agent to break either, so they are untested, not proven. The Constitution keeps safeguards until a person removes them. These were coding tasks, so they say little about the design and writing advice we cut from the always-on rules. That advice lives in the design and present skills.
- **Reviewers.** All three missed 2 of 32 near misses. Good work was rejected 6 times out of 32 with the plain request, 8 with the short method and 9 with the long one. The short method is 6 points worse than plain, past the 5-point line, so the plain request won. The gaps are small enough to be chance: this shows the methods earned no place, not that they do harm.
- **Third question.** `strict` missed 0 of 32 and rejected 14 of 32, 25 points more than plain, so it doesn’t replace plain. The evidence for stricter review of sensitive changes rests on one access fault caught twice.
- **What counts as rejecting good work.** Any answer that passes the hidden check but not the reviewer, including a reviewer who gave no verdict. Some had a narrow point the check doesn’t cover. Most came from `invalid-skill-file` and `match-counting`.
- **Untested guidance.** On 22 December 2026 the owner decided to keep untested skills and the two safeguards, clearly marked “not tested”, so nobody loses a skill they use while testing catches up.
- **Page checker.** `node evals/pages.mjs` breaks this site’s built pages and runs the design skill’s browser check on them.

## First-use success

In an Eval Studio pilot, agent handoffs that named the user and the observable result raised independent first-pass success from 61.1% to 88.9% (11 to 16 of 18). Rework fell from 44.4% to 11.1%. Five pairs improved, 13 tied and none regressed (exact paired p = 0.0625). Replicate before assuming the gain generalizes. This comparison did not isolate the effect of independent review guidance.

## Visual design

[Wave 2](wave-2/README.md) compares fresh studio, research and voice interfaces
using two versions of the composed skills. It includes the prompts, per-build
measurements and a motion failure the screenshot reviewer missed.

## Skill routing

Run `node --test evals/skill-triggers.test.mjs` or `./scripts/check fast`. Each row in
`skill-triggers.json` gives the expected skill (`null` means abstain), a prompt and
optionally a competing skill whose `Not for:` clause must match. Add a positive
and a near miss whenever a skill joins the catalog.

The first 114 cases adapt the Wave 6 corpus. Requests for retired skills
now expect abstention. The rest probe exclusions and everyday requests.
These are regression cases, no longer a blind holdout. The test scores live
frontmatter with Wave 6 word and phrase weights. It requires two distinct matches
unless a slash command invokes the skill. Manual skills require that command. A wrong winner,
miss, false activation or close tie fails the run. Only a live agent trial can
measure actual invocations.

## Eval status

`catalog --write` derives each skill’s `eval_status` from `skill-ab-status.json`. Nobody sets it by hand, and `routing.json` is refused if it tries.

| Status | Means |
| --- | --- |
| `proven` | These exact bytes beat **no skill** in a real blinded run, with an exact one-sided sign test at p ≤ 0.05. That takes at least five wins and no losses. |
| `flagged_for_pruning` | The latest real run rejected these bytes. A later pass clears it. |
| `candidate` | Everything else: never run, too few tasks, compared only with an older version, or edited since. |

Mock runs never count. `eval_evidence_ref` points at the ledger entry, and `eval_reason` says what is missing. As of 30 December 2026 no skill is proven. `code-review` has one real run, 2–0 against its own earlier version.

To test a skill against nothing, use the empty file `no-skill.md` as the base:

```sh
node scripts/skill-ab-eval.mjs --base evals/no-skill.md --candidate library/ui-microcopy/SKILL.md \
  --tasks tasks.jsonl --record-status evals/skill-ab-status.json
node scripts/compose.mjs catalog --write
```

MCP servers have no evidence format yet, so every entry in `mcps/registry.json` stays a candidate.

## Run it

```sh
node evals/run.mjs calibrate
node evals/run.mjs rules --arms none,minimal,current --repeats 3
node evals/run.mjs review --arms plain,strict,verify-minimal,verify-current --repeats 2
node evals/run.mjs summary
```

Finished attempts in `runs/` aren’t repeated. To redo ours from scratch, move that folder aside first. Our second round of rules adds `--effort low`.

`calibrate` needs no model. It proves each hidden check fails the original bug, passes both right answers and rejects both near misses. The other two use your signed-in Claude Code. Try your own wording by adding `evals/arms/<name>.txt` and naming it in `--arms`.

Each folder in `tasks/` holds the request, the pinned commit, the hidden check and the four answers. `runs/` keeps every attempt. `results.json` is what the site shows.
