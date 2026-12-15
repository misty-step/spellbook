# Find the run and its evidence

Use the configured Overmind origin only. Reject redirects. Keep credentials out of URLs, logs and commits. An authenticated operator relaying the owner uses dedicated operator credentials (`OVERMIND_OPERATOR_TOKEN`), never a worker telemetry token. Do not send operator credentials to workers.

## Find or launch

Check `GET /api/now` for active work and `GET /api/projects/:owner/:repo` for history, target and effective automation settings. An incomplete inventory cannot establish absence.

For a new manual request, `POST /api/automations/:slug/run` with a fresh `Idempotency-Key` header and JSON. Include `repo`, the applicable `intent` path and optional `reason`. For example, to walk a target without a configured release, post to `/api/automations/simulacra/run`:

```json
{"repo":"example/gallery","preview_url":"https://gallery.example.org/","reason":"Check Back after uploads"}
```

Optional body fields: `exclude_families` lists provider families to avoid; `model` pins an allowed lead model and `effort` selects reasoning effort. These are API fields, not assumed local CLI flags.

Keep `run.id` and status. An ignored request starts nothing. Recover a lost launch receipt with the identical key and body; inspect history on conflict. Never replay completed work.

Manual starts work while paused. To change **automatic** triggers, an operator can `POST /api/projects/:owner/:repo/automations/:slug/enabled` with `{"enabled":false}` to pause, `true` to enable or `null` to inherit. Read back the effective setting.

## Operate one run

Read `GET /api/runs/:id` and its `/events`. Operator POSTs relative to that run:

- `/steer` with `{"text":"…"}` gives advice. For a requirement, add `action: "requirement"`, the current `revision` (requirement count) and `scope`: `run` changes the goal here; `project` proposes the full intent text for Git.
- `/questions/:qid/answer` takes `{"answer":"…"}`. Check delivery: `steered` or `continued` confirms it. Inspect the thread rather than repeating an unconfirmed answer.
- `/interrupt` stops current execution. For a stalled managed run, `/resume` takes `{}`; check the continuation or duplicate receipt instead of relaunching.

Match verification to branch, commit and preview. Verify deployment separately. Diagnose with `GET /api/runs/:id/traces` and its authenticated evidence links. Missing capture means unknown.
