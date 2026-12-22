# Releases

## Version 0, honestly

Spellbook stays on `0.x` while its skills, names and commands can still change. Before 1.0:

- a breaking change raises the middle number (`0.7.4` → `0.8.0`)
- every other release raises the last one (`0.7.4` → `0.7.5`)

Moving to 1.0 is the owner’s call. Landmark reads the [Conventional Commit](https://www.conventionalcommits.org/) titles since the last tag, picks the number and writes `CHANGELOG.md`. Published tags and notes stay as they are.

## Notes people can read

Before each release, add what a reader can now do, and anything they need to change, to [What changed](whats-new.md). The site shows it at `/changelog/`. Open the GitHub release with the same words. Skill names and commands are fine. Commit hashes, private names and run details stay in the changelog and evidence below.

## Ship one

1. An independent review passes the candidate, and it lands on `master`.
2. Record one critical correctness and security assessment on GitHub.
3. Start the release from the landed commit:

```sh
gh workflow run landmark-release.yml --ref master \
  -f source=<landed-full-SHA> \
  -f critical-review=<GitHub-assessment-URL>
```

The workflow prepares the notes, runs the checks once, publishes the tag, advances `refs/heads/verified`, deploys the checked site and confirms the live revision. Releases run one at a time, and a newer one descends from what is live.

4. Copy the plain-language note to the top of the GitHub release, then walk the live site.

If a live journey fails, roll back to the last verified release. Restoring data or credentials is a separate decision.
