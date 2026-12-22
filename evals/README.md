# Does this guidance earn its place?

Two questions, answered on real past work.

**Rules.** An agent gets a real request and the repository as it stood just before the real fix, as a single commit with no remote. It works with the current rules, a minimal version or none. A check it never sees decides whether the promise was kept.

**Reviewers.** The same requests, each with four finished answers: the real fix, a correct fix that works differently, and two near misses that look right. A reviewer sees one answer and says pass or fail.

## Decided before the first run

- Longer guidance stays only if it solves at least 10 points more attempts than the shorter version, with gains on at least two tasks. Otherwise the shorter version ships.
- A review method stays only if it misses fewer near misses, or raises fewer false alarms, than a plain request to review. The shortest method within 5 points of the best on both ships.
- Lines that set a boundary, such as spending limits or honesty about AI, are the owner’s to remove. They are labelled as boundaries, never as proven gains.
- Every attempt counts. Attempts that reached the published repository, or that never finished because the service failed, are set aside and reported.

## Run it

```sh
node evals/run.mjs calibrate
node evals/run.mjs rules --arms none,minimal,current --repeats 3
node evals/run.mjs review --arms plain,verify-minimal,verify-current --repeats 2
node evals/run.mjs summary
```

`calibrate` needs no model. It proves each hidden check fails the original bug, passes both right answers and rejects both near misses. The other two use your signed-in Claude Code. Try your own wording by adding `evals/arms/<name>.txt` and naming it in `--arms`.

Each folder in `tasks/` holds the request, the pinned commit, the hidden check and the four answers. `runs/` keeps every attempt. `results.json` is what the site shows.
