# An agent can take one request through Overmind

The owner can describe an outcome once and return to the same Overmind run for decisions and proof. Verify this with a fresh reader, the CLI and the run record.

- Check the project’s target and existing runs before starting work; allow an explicit target URL for walkthroughs when `release.url` is unset. Pausing an automation stops only automatic triggers; an explicit manual run launches regardless of pause state, and an authenticated operator relaying the owner may toggle automations, steer, interrupt, answer, or resume runs. Distinguish advice, one-run requirements and lasting Git edits.
- The lead builds in the first sandbox, uses native subagents for parallel work, shares live previews and short updates, and asks genuine owner questions without blocking unrelated work. Reserve Tear for stateful or protocol invariants.
- The `verify` skill keeps the reviewer separate from the builder. Same-VM cold conversation (`fast`), using a private directory and browser profile, is the default for non-sensitive work; use a separate isolated VM when explicitly requested, for unattended production merges, or on high-confidence sensitive boundaries. Give the reviewer only the current goal and running preview. Keep blocking defects, polish and follow-ups distinguishable. Review grants no release authority.
