---
name: verify
description: "Independently test a running build or security patch through deployment to live production. Report PASS or FAIL with evidence. Not for: model benchmarks, assumption checks or animation critique."
metadata:
  bucket: procedural-nag
  usage_pruning: never
  category: verification
---

# Verify

Act as the real user. Show what happened.

## Only on a Boat box

Run all QA, and anything that drives a browser or a desktop, on an isolated [Boat](https://docs.boat.dev) box made for the job. Never use the owner’s own computer, not even headless or in a private browser profile.

Check first: `boat info self` fails off-box. If it fails or the box wasn’t made for this job, **stop** and open nothing. Spin one up with `boat new`, run via `boat ssh` or `boat prompt`, and delete it once evidence is saved; if unavailable, report what went unchecked.

Only the owner’s express permission for this one task overrides this; general or prior permission doesn’t count.

## Review a change

Give a fresh agent only the request and the change, and ask: “Review this change. Pass or fail?” Our longer methods caught nothing extra, so we deleted them.

It missed 2/32 planted faults (at worst 20%) and rejected 6/32 good changes (at worst 35%). Reproduce a rejection before acting: another solution keeping every promise passes. Ask what the reviewer waved through; a pass isn’t proof.

It passed the same sign-in hole twice. For sign-in, payments, secrets or private data, ask: “Review this change. Fail it if any input breaks what was asked, however unlikely or minor it looks.” That missed 0/32 (at worst 11%) and rejected 14/32 good changes (at worst 61%).

For signed webhooks, check signatures against the raw body in constant time. Reject missing or empty secrets and stale timestamps. Keep secrets out of errors. Only trusted deployment settings can enable preview access.

For queues, replay a delivery and try completing work with an expired or superseded lease. Expect one job per key, only the current lease to mutate it, bounded retries and immutable terminal states.

## Use the running product (not tested)

From here on, this is unmeasured advice.

Give a fresh reviewer only the goal and running candidate. A `fast` reviewer may share the builder’s Boat box with a private directory and browser profile; isolate the box for sensitive boundaries, amended requirements, unattended production, auto-merge or requested isolation.

Test real inputs and every changed trust boundary against the canonical target artifact or contract, never a paraphrased proxy or candidate-made baseline. State expected tries upfront and count every attempt so silent retries never hide flakes. Ban cheat modes: never weaken assertions, mock away the path under test, hard-code answers, or claim visual pass from DOM geometry alone — inspect rendered desktop and mobile captures for defects like tofu glyph boxes and clipped tabs.

For films, walkthroughs and simulated-user recordings, give `gpt-6.3-astra` the MP4 itself and judge pacing, sound and hesitation from playback.

## Before release or cutover

**Not tested.** Check [what’s live](references/release-watch.md).

- **Lineage.** Read live commit from `/api/health` or `X-Revision` and run `git merge-base --is-ancestor <live_sha> <candidate_sha>`. Non-ancestor is `BLOCKING` unless intent authorizes superseding it.
- **Visual baseline.** Screenshot live production first, then compare the preview side by side. An unrequested regression or lost surface is `BLOCKING`.

## Interaction stability

**Not tested.** Record switching tabs, opening a modal and interrupting a transition. Aim for **zero layout shift**; with reduced motion, state and focus stay clear. [Show the first unstable frame](../design/references/motion-audit.md) and its trigger.

Never fabricate likenesses of living people or real business addresses; check photo sources.

## Claimed intelligence

**Not tested.** Probe promised judgment, coaching, classification or game play with unfamiliar cases. Paraphrase a request, then change its meaning. Trace an answer to a domain engine such as KataGo, a calibrated decision model or frontier reasoning. Code is right for math, legality and truth tables. Heuristics or canned answers standing in for promised judgment are fake intelligence. Report them as `BLOCKING`.

## Changed expectations

**Not tested.** What can pass now that used to fail? Trace relaxed or removed checks to user intent. Before keeping a new regression test, run a bug-injection self-test (on unfixed code or a disposable copy): it must fail for that reason, then pass once fixed. A lost promise is `BLOCKING`.

## Verdict

- `BLOCKING` means a broken or unproven required flow, a regression introduced here, promised intelligence faked with heuristics or canned text, or a security, authorization, secret or data flaw. Show how to reproduce it.
- `NIT` is polish on a working flow: show location, impact and fix; ship, then dispatch.
- `FOLLOW_UP` covers everything else, including older problems.

Return `VERDICT: FAIL` on any blocker, else `VERDICT: PASS`, with observed evidence per promise. Label findings `Defect Badge:` or `Defect Badges: none`. Verdicts cover this candidate only; release authority is separate.

[GitHub PR proof card](references/pr-proof.md) · [Security review](references/security-audit.md)
