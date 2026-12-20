---
name: verify
description: "Independently test a running change, review interaction stability or security, and give a PASS or FAIL with evidence. Follow a release into production."
category: verification
---

# Verify

Act as the real user. Try to break what the goal promises. Show what happened.

## Blind review

Give an independent reviewer only the current goal and running candidate. A fresh conversation with the same model counts. Keep the builder’s account and workspace out of view. Use a private directory and browser profile for `fast` review. Isolate the VM for sensitive boundaries, amended requirements, unattended production, auto-merge or requested isolation.

Exercise real inputs, inspect outputs and probe changed trust boundaries. Test APIs directly. For UI work, capture screenshots and a walkthrough on the devices people use. Try the keyboard. What does a newcomer see first, and can they act on it?

For launch videos, product walkthroughs and Simulacra recordings, give `gpt-6.3-astra` the MP4 itself so it watches and hears the whole run at once. Judge pacing, sound, motion continuity and where a real user hesitates from playback, not from isolated screenshots.

## Interaction stability

Follow a fixed edge through the recording. Switch tabs and chapters between short and long content. Open, change and close a modal. Interrupt a transition. Aim for **zero layout shift** throughout: compare container width and height, nearby controls and scroll position frame by frame. A one-frame jump counts even when the final screenshots match.

Hover repeatedly. Look for quiet feedback with a steady hit target and immediate response to the next input. Replay with reduced motion enabled: essential state and focus stay clear as travel disappears. [Show the first unstable frame](../design/references/motion-audit.md), its trigger and the effect on the user.

Read spacing as meaning: a label sits closer to its value than to the next group. Check [the gaps](../design/references/polish.md) against the rendered page. Swap the logo: what in the work itself still identifies the product? Verify photo sources. Never fabricate likenesses of living people, real business addresses or photos of those locations.

## Claimed intelligence

Probe judgment, coaching, classification or game play with unfamiliar cases. Paraphrase a request, then change its meaning. Trace an answer through code, logs or network to a domain engine such as KataGo, a calibrated decision model or frontier reasoning.

Use deterministic code for math, legality and truth tables. Heuristics or canned answers standing in for promised judgment are fake intelligence. Report them as `BLOCKING`.

## Changed expectations

After the blind exercise, compare changed or removed checks with their predecessors and the user’s intent. What would now pass that used to fail? Trace relaxed expectations to the user’s direction. Prove each unchanged promise still holds. A lost promise is `BLOCKING`.

## Defect Badges · Ship-Then-Remediate

- `BLOCKING` means a broken or unproven required flow (including access), a regression introduced here, promised intelligence faked with heuristics or canned text, or a security, authorization, secret or data flaw. Show how to reproduce it.
- `NIT` covers working flows with polish issues, like a small wobble. Show the location, impact and fix with a screenshot or clip. Ship and automatically dispatch these fixes immediately after release.
- `FOLLOW_UP` covers other observations.

Give `VERDICT: FAIL` for a blocker and `VERDICT: PASS` otherwise. Include observed evidence for each promise. Label each finding with `Defect Badge:` or state `Defect Badges: none`. The verdict applies only to this candidate. Release authority is separate.

[GitHub PR proof card](references/pr-proof.md) · [Release watch](references/release-watch.md) · [Security review](references/security-audit.md)
