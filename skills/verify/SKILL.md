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

Exercise real inputs, inspect outputs and check changed trust boundaries. For UI work, capture screenshots and a walkthrough video on the devices people use. Try keyboard access and read the flow cold. Can someone tell what to do without knowing the internals?

Review craft against the brief: alignment, hierarchy and authentic visual anchors. Flag crude placeholders and monotonous walls of text boxes. Apply the Swap Test: would another brand’s name and logo fit just as well?

Check for fake newspaper layouts, kitschy skeuomorphism, eyebrows or kickers above headings (including pills), and modals interrupting primary browsing, catalog exploration or workflow steps. Flag goofy professional styling and B2B tools dressed like their customers’ storefronts. Check photo sources: never accept AI-faked likenesses of living people or street views posing as real business locations.

A rendered audit can catch breakage and check requested outcomes, not judge layout, style or pace.

## Changed expectations

After the blind exercise, independently compare changed or removed checks with their predecessors and the user’s intent. What would now pass that used to fail? Trace any relaxed expectation to the user’s direction. If intent is unchanged, show that the original promise still holds. A lost promise is `BLOCKING` even when every check passes.

## Defect Badges · Ship-Then-Remediate

- `BLOCKING` means a broken or unproven required flow (including access), a regression introduced here, or a security, authorization, secret or data flaw. Show how to reproduce it.
- `NIT` covers non-blocking polish: alignment slips, stray chrome, weak hierarchy or unexplained labels. Show each in a screenshot with the exact location, impact and fix. Never hold working code for nits; automatically dispatch them for remediation immediately after release.
- `FOLLOW_UP` covers other observations.

Give `VERDICT: FAIL` for a blocker and `VERDICT: PASS` otherwise. Include observed evidence for each promise. Label each finding with `Defect Badge:` or state `Defect Badges: none`. The verdict applies only to this candidate. Release authority is separate.

[GitHub PR proof card](references/pr-proof.md) · [Release watch](references/release-watch.md) · [Security review](references/security-audit.md)
