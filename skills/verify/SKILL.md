---
name: verify
description: "Independently test a running change, review interaction stability or security, and give a PASS or FAIL with evidence. Follow a release into production."
category: verification
---

# Verify

Act as the real user. Try to break what the goal promises. Show what happened.

## Before handoff

For stateful, concurrent, auth, billing or protocol logic, draw the statechart and check its invariants with a model checker or property-based test alongside runtime proof. When work spans several steps, recheck every earlier promise and clear scratch files from the diff.

## Blind review

Give an independent reviewer only the goal and the running candidate. A fresh conversation with the same model counts. For `fast` review, use a private directory and browser profile. Use a separate VM for sensitive boundaries, amended requirements, unattended production, auto-merge or requested isolation.

Match the depth to what changed. Exercise real inputs, test APIs directly and probe any trust boundary that moved. For UI, capture screenshots and a walkthrough on the devices people use, and try the keyboard. What does a newcomer see first, and can they act on it?

Estimate how many tries each flow should take, count every attempt and investigate surprises. Mocked success, hard-coded answers, skipped checks and weakened assertions count as failures. Compare against approved text, files or outputs, never a baseline the candidate made.

For films, product walkthroughs and simulated-user recordings, give `gpt-6.3-astra` the MP4 itself. Judge pacing, sound and hesitation from playback.

## Before release or cutover

Check [what’s live](references/release-watch.md).

- **Lineage.** Read the live commit from `/api/health` or `X-Revision` and run `git merge-base --is-ancestor <live_sha> <candidate_sha>`. A non-ancestor is `BLOCKING` unless the current intent authorizes superseding it.
- **Visual baseline.** Screenshot live production first, then compare the preview side by side. An unrequested regression or lost surface is `BLOCKING`.

## Interaction stability

Follow a fixed edge through a recording as you switch tabs, open and close a modal and interrupt a transition. Aim for **zero layout shift**: container size, nearby controls and scroll position hold frame by frame. Hover feedback stays quiet over a steady hit target. With reduced motion, state and focus stay clear. [Show the first unstable frame](../design/references/motion-audit.md) and its trigger.

[Spacing carries meaning](../design/references/polish.md): a label sits closest to its value. Never fabricate likenesses of living people or real business addresses; check photo sources.

## Claimed intelligence

Probe promised judgment, coaching, classification or game play with unfamiliar cases. Paraphrase a request, then change its meaning. Trace an answer to a domain engine such as KataGo, a calibrated decision model or frontier reasoning. Code is right for math, legality and truth tables. Heuristics or canned answers standing in for promised judgment are fake intelligence. Report them as `BLOCKING`.

## Changed expectations

What can pass now that used to fail? Trace relaxed or removed checks to the user’s intent. In a disposable copy, reintroduce the bug: the check must fail for that reason, then pass once restored. A lost promise is `BLOCKING`.

## Verdict

- `BLOCKING` means a broken or unproven required flow, a regression introduced here, promised intelligence faked with heuristics or canned text, or a security, authorization, secret or data flaw. Show how to reproduce it.
- `NIT` is polish on a working flow. Show the location, impact and fix. Ship, then dispatch it.
- `FOLLOW_UP` covers everything else, including older problems.

Give `VERDICT: FAIL` for a blocker and `VERDICT: PASS` otherwise, with observed evidence for each promise. Label each finding `Defect Badge:` or state `Defect Badges: none`. The verdict covers this candidate only; release authority is separate.

[GitHub PR proof card](references/pr-proof.md) · [Security review](references/security-audit.md)
