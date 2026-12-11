# Overmind run and trace API

The live contract is `GET /llms.txt` and `GET /openapi.json` on the Overmind origin; this page explains how to use it. Protected routes need Cloudflare Access service-token headers or `Authorization: Bearer <telemetry token>`, as the operator configures. Never put either credential in a URL, a log or a commit.

| Route | Use |
| --- | --- |
| `GET /api/runs` | Recent runs and their stored scores. |
| `GET /api/runs/:id` | One run: scores and proof links. |
| `GET /api/runs/:id/events` | Timeline summaries. Start here. |
| `GET /api/runs/:id/traces` | `run_id`, `parent` (null when no parent sandbox was recorded) and `children`; each entry has `sandbox_id`, `available`, `content_type` and `url`. |
| `GET /api/runs/:id/traces/:sandboxId` | Full trace: the parent as JSON, each child as newline-delimited JSON. Always requires credentials. Unknown runs or sandboxes and missing payloads return `404`. |
| `POST /api/runs/:id/score` | Re-score a finished run (no body). `409` means unfinished; `422 unapproved_model` means the scorer's own model failed the allowlist before inference. |
| `GET /api/alerts?status=all` | Broken-Pipe alerts, including resolved ones. |
| `POST /api/alerts/:id` | `{"status":"resolved"}` resolves an alert; it re-opens if a re-score repeats the same grade. |

## Reading a run

1. Read `events` for the timeline, then `traces` for the sandbox list.
2. Open the parent trace to see the brief, the dispatch decisions and which children it started.
3. Open each child that matters and read its tool calls and outputs in order. The last assistant message is a claim; the tool results are the evidence.
4. Compare what ran with the intent's Proof layer. A missing command, a skipped test or a mocked check is a `FAIL` whatever the summary says.

Grades: `PASS` passes; `FAIL` is a failed predicate or model audit (an unapproved execution model records `FAIL` with `unapproved_model_detected`); `ESCALATE` means uncertain; `SCORE_ERROR` is operational and leaves the previous score visible until a successful re-score.
