---
name: verify
description: "Independently test a running change, review interaction stability or security, and give a PASS or FAIL with evidence. Follow a release into production."
category: verification
---

# Verify

Act as the real user. Show what happened.

## Only on a Boat box

Run all QA, and anything that drives a browser or a desktop, on an isolated [Boat](https://docs.boat.dev) box made for the job. Never use the owner’s own computer, not even headless or in a private browser profile.

Check first: `boat info self` describes the box you’re on and fails anywhere else. If it fails, or that box wasn’t made for this job, **stop** and open nothing. Make one with `boat new`, work inside it through `boat ssh` or `boat prompt`, and delete it once the evidence is saved. If you can’t get a box, report what went unchecked.

The only exception is the owner’s express permission for this one task. A general go-ahead, or permission given for another task, doesn’t count.

## Review a change

Give a fresh agent only the request and the change, and ask: “Review this change. Pass or fail?” Our longer methods caught nothing extra, so we deleted them.

This question missed 2 of 32 planted faults (at worst 20%) and rejected 6 of 32 good changes (at worst 35%). Reproduce a rejection before you act on it: a different solution that keeps every promise passes. Ask what the reviewer noticed and waved through. A pass isn’t proof.

It passed the same sign-in hole twice. For sign-in, payments, secrets or private data, ask instead: “Review this change. Fail it if any input breaks what was asked, however unlikely or minor it looks.” That missed 0 of 32 (at worst 11%) but rejected 14 of 32 good changes (at worst 61%).

## Use the running product (not tested)

From here on, this is advice. We haven’t measured how often it misses a fault or rejects good work.

Give an independent reviewer only the goal and the running candidate, in a fresh conversation. A `fast` reviewer may share the builder’s Boat box, with a private directory and browser profile. Use a separate box for sensitive boundaries, amended requirements, unattended production, auto-merge or requested isolation.

Exercise real inputs and every trust boundary that moved. Capture UI on the devices people use. Mocked success, hard-coded answers and weakened checks count as failures. Compare against approved outputs, never a baseline the candidate made.

For films, product walkthroughs and simulated-user recordings, give `gpt-6.3-astra` the MP4 itself. Judge pacing, sound and hesitation from playback.

## Before release or cutover

**Not tested.** Check [what’s live](references/release-watch.md).

- **Lineage.** Read the live commit from `/api/health` or `X-Revision` and run `git merge-base --is-ancestor <live_sha> <candidate_sha>`. A non-ancestor is `BLOCKING` unless the current intent authorizes superseding it.
- **Visual baseline.** Screenshot live production first, then compare the preview side by side. An unrequested regression or lost surface is `BLOCKING`.

## Interaction stability

**Not tested.** Record yourself switching tabs, opening a modal and interrupting a transition. Aim for **zero layout shift**. With reduced motion, state and focus stay clear. [Show the first unstable frame](../design/references/motion-audit.md) and its trigger.

Never fabricate likenesses of living people or real business addresses; check photo sources.

## Claimed intelligence

**Not tested.** Probe promised judgment, coaching, classification or game play with unfamiliar cases. Paraphrase a request, then change its meaning. Trace an answer to a domain engine such as KataGo, a calibrated decision model or frontier reasoning. Code is right for math, legality and truth tables. Heuristics or canned answers standing in for promised judgment are fake intelligence. Report them as `BLOCKING`.

## Changed expectations

**Not tested.** What can pass now that used to fail? Trace relaxed or removed checks to the user’s intent. In a disposable copy, reintroduce the bug: the check must fail for that reason, then pass once restored. A lost promise is `BLOCKING`.

## Verdict

- `BLOCKING` means a broken or unproven required flow, a regression introduced here, promised intelligence faked with heuristics or canned text, or a security, authorization, secret or data flaw. Show how to reproduce it.
- `NIT` is polish on a working flow. Show the location, impact and fix. Ship, then dispatch it.
- `FOLLOW_UP` covers everything else, including older problems.

Give `VERDICT: FAIL` for a blocker and `VERDICT: PASS` otherwise, with observed evidence for each promise. Label each finding `Defect Badge:` or state `Defect Badges: none`. The verdict covers this candidate only; release authority is separate.

[GitHub PR proof card](references/pr-proof.md) · [Security review](references/security-audit.md)
