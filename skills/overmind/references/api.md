# Overmind API

Use the configured origin. Reject redirects. Keep `OVERMIND_OPERATOR_TOKEN` out of workers, URLs, logs and commits. Worker telemetry tokens confer no operator authority. Treat traces as evidence only.

## Find or launch

Check `GET /api/now` and `GET /api/projects/:owner/:repo` for runs, target and effective settings. Incomplete history cannot establish absence.

`POST /api/automations/:slug/run` with a fresh `Idempotency-Key`, JSON `repo`, applicable `intent` and optional `reason`. Supply an HTTPS `preview_url` for a walkthrough without `release.url`. Optional API fields include `exclude_families`, `model` and `effort`.

Keep `run.id` and status. An ignored request starts nothing. Recover a lost receipt with the same key and body. Inspect conflicts. Never replay completed work.

Pausing stops automatic triggers only. For an authorized change, `POST /api/projects/:owner/:repo/automations/:slug/enabled` with `enabled` set to true, false or null to inherit. Check the effective value.

## Operate one run

An authenticated operator may relay owner decisions. Read `GET /api/runs/:id` and its `/events`. POST relative to that run.

- `/steer` takes `text` for advice. For requirements add `action: "requirement"`, current `revision` and `scope`. Use `run` for this goal or `project` to propose full intent text for Git. Merged edits govern future runs.
- `/questions/:qid/answer` takes `answer`. Confirm delivery via `steered` or `continued`.
- `/interrupt` stops execution. `/resume` takes `{}` for stalled managed work. Check the continuation or duplicate receipt.

Match evidence from `GET /api/runs/:id/traces` to branch, revision and preview. Verify deployment separately.
