# complain · pre-exit blueprint

Install in the harness’s **once-per-session** pre-settle path for every coding agent, including failed runs. Not per turn, not a blocking Stop response that reopens the session. This blueprint does not install a global hook.

> Did anything about this project, its rules or tooling slow you down? If so, name the single most costly obstacle, its effect and the smallest plausible fix. Otherwise say nothing.

Use a run-local latch before asking. On no friction, cancellation without evidence, or unsafe content, return without writing. On yes, build one allowlisted Fodder record like this (illustrative):

```json
{"source":"agent-complain","ts":"2027-01-01T10:00:00Z","repo":"example","run":"r17","area":"bootstrap","signature":"missing-font","complaint":"The preview fell back to system type and cost two rerenders.","fix":"Check the font before encoding."}
```

- Stamp UTC, repo slug and opaque run ID from the harness. Use short stable area and signature slugs, one sentence per free-text field. Strip paths, identifiers of people, secrets, user content and raw commands/logs. Run the host secret guard; when uncertain drop the event.
- Append one JSON-serialized line via the approved private Fodder sink (local spool: a private friction.jsonl in the host data directory, mode 0600). Never read history in-session, write into the checkout or call a retired CLI. Bound latency; sink failure must not mask the original exit status or cause recursive retries.
- At ingestion deduplicate by repo and run. During mining, group by repo + area + signature. Two independent hits warrant a reproduction and owner, not two tickets. Rank by frequency × time lost; link the fix and compare the next window with the same denominator.
