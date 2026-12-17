---
name: verify
description: "Prove a change on the running artifact. Give an independent PASS or FAIL with evidence, review security or follow a release into production."
category: verification
---

# Verify

Act as the real user. Try to break what the goal promises. Show what actually happened.

## Blind review

Give an independent reviewer only the current goal and running candidate. A fresh conversation with the same model counts. Keep the builder’s account and workspace out of view. Use a private directory and browser profile for `fast` review. Isolate the VM for sensitive boundaries, amended requirements, unattended production, auto-merge or requested isolation.

## Proof

Exercise real inputs and inspect the outputs. Read every screen as a smart outsider seeing it cold: unexplained jargon, leaked implementation internals or unreadable copy is a `BLOCKING` defect, just like a broken flow or a visual glitch. For visual or UI work, capture screenshots and a browser walkthrough video in the conditions people use. Check changed trust boundaries. A green build alone proves none of this.

## Changed expectations

After the blind exercise, independently compare changed or removed checks with their predecessors and the user’s intent. What would now pass that used to fail? Trace any relaxed expectation to the user’s direction. If intent is unchanged, show that the original promise still holds. A lost promise is `BLOCKING` even when every check passes.

## Defect Badges

- `BLOCKING` means a broken or unproven promise, a regression introduced here, or a security, authorization, secret or data flaw. Show how to reproduce it.
- `NIT` covers harmless polish.
- `FOLLOW_UP` covers other observations.

Give `VERDICT: FAIL` for a blocker and `VERDICT: PASS` otherwise. Include observed evidence for each promise. Label each finding with `Defect Badge:` or state `Defect Badges: none`. The verdict applies only to this candidate. Release authority is separate.

[GitHub PR proof card](references/pr-proof.md) · [Release watch](references/release-watch.md) · [Security review](references/security-audit.md)
