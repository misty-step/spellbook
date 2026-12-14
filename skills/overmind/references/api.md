# Find the run and its evidence

If the keyed CLI is unavailable, use the API. Send authenticated requests only to the configured Overmind origin, including when opening evidence. Reject redirects. Keep credentials out of URLs, logs and commits.

1. **Find existing work.** `GET /api/now` lists recent and active runs, questions, decks and alerts. `GET /api/projects` lists registered repositories. Check effective settings at `GET /api/projects/:owner/:repo`. An incomplete inventory cannot establish that an intent is missing.
2. **Start manually.** `POST /api/automations/:slug/run` with an `Idempotency-Key` header and JSON fields `repo`, `intent` and optional `reason`. Check for `run.id` and status. An ignored request starts nothing. On `design_run_active`, inspect the returned `run_id`. On `idempotency_key_conflict`, recover the original arguments.
3. **Check progress.** `GET /api/runs/:id` includes the run, questions and requirement changes. Read `GET /api/runs/:id/events` for the timeline. Check the branch, commit, preview and isolated verification together. A score or a settled run alone cannot establish deployment.
4. **Diagnose.** `POST /api/traces/search` with `{"q":"fragment"}`. Pass each `next_cursor` back as `cursor` until null. Read `GET /api/runs/:id/traces` and follow its authenticated links for prompts, decisions, parent and child activity. Compare actual tool results against the promised proof. Missing or incomplete capture means unknown. Keep raw inputs private.
