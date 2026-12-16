# Would review have caught the bug?

Trace confirmed fixes, reverts or incidents to the PRs that introduced them. Record each distinct bug and what would count as spotting it. Pair with healthy PRs of similar size, area and age. Reserve unseen pairs for the final comparison.

Replay the original base and head in isolation. Hide later history, discussion, fixes and labels. Run each reviewer three times per PR in fresh sessions under the same conditions. Grade findings blind by root cause. Count a repeated warning only once per bug per run.

- **Recall** is the fraction of known bugs flagged as important in at least two of three runs. If one bug gets three votes and another gets one, recall is 1/2.
- **Noise** is the mean number of comments per healthy review, including silent reviews. Exclude independently confirmed real bugs. Report important noise separately. Counts of 0, 1 and 2 give one comment per review.

Tune one `REVIEW.md` rule or classifier on the development pairs. Keep it only if the held-out gain meets the agreed recall target and noise budget. Report raw counts and failed runs. A failed review provides no evidence of silence.

Claude Code’s [`/eval-builder`](https://code.claude.com/docs/en/eval-builder) can replay `/code-review` and compare `REVIEW.md` changes where available.
