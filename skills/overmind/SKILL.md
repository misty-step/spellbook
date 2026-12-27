---
name: overmind
description: "Write a product intent, then launch, steer or recover its Overmind job through live proof. Not for: design concepts or standalone verification."
category: method
metadata:
  bucket: tool-and-primitive-pointers
---

# Overmind

Overmind turns one written intent into one run: a lead agent builds it, a fresh reviewer tries it and the result goes live. Your words decide how good that can be.

## Write the intent

Save `intent/<slug>.md` as a person getting what they want. The builder chooses how.

```md
# Pick up where I left off

## Why
Dana reads on the train and loses the page whenever the signal drops.
Dana wants to resume mid-sentence without hunting for the spot.

## What Dana can do
- Open any book on any device at the last line they read.
- Keep reading through a tunnel; the place is right when signal returns.
- Return to the earlier place after jumping ahead by accident.

## What must stay true
- Notes and highlights stay private to Dana.
- Changing text size keeps Dana on the same sentence.

## How we’ll know
- Dana closes a book on a phone. Once it syncs, opening it on a laptop shows the same sentence.

## Assumed until you say otherwise
- A place is kept while the book stays in the library.
```

Read every line as Dana — would they notice if it were false? **Why** names person, moment and feel; **What they can do** lists user-checkable claims; **What must stay true** holds business rules, existing promises and brand choices; **How we’ll know** describes what a stranger does and sees. Turn technical requests into human outcomes:

| Asked for | Write |
| --- | --- |
| Cache search in Redis | Repeating a search feels instant |
| Add a retry queue | An offline message arrives once when signal returns |
| Use OAuth with roles | Only people Dana invites can open the book |

Give felt numbers (“ready within a second”, “free for three books”). Treat a mentioned tool as a suggestion — keep its reason, drop its name unless locked by contract (one line under **What must stay true**). List missing decisions as assumptions, name omitted tools in your reply, and ask only what the owner must answer. Finish when someone could rebuild on another stack and Dana feels at home. Keep the aesthetic contract in `intent/design/`. Declare shared packs in `automations/packs.toml`, one trigger, action, fence and proof per `automations/<id>.toml`, and scheduled walks in `automations/simulacra/*.md` with `verifies` pointing to promise IDs like `reading/1`.

## Run it

[Check existing runs](references/api.md) first; follow active work or report status. Launch `intent-changed` (build), `reality-drift` (repair intent gap) or `simulacra` (read-only walkthrough), keeping the receipt and `/#runs/<id>`.

## Lead it

Build in the first sandbox, share live previews and keep moving while owner choices are open.

- **Agent handoffs.** For parallel work, give each native subagent only **Goal**, **Finish Line** and **Unique Context**. Leave the method open. Give constraints a scope, reason and exception. Drop stale cautions.
  - Define **First-Use Success** in the Finish Line. Who can do what on their first try, unaided?
  - Name the observable result. “Dana reopens the book offline and sees the exact sentence they were reading.”
- **Look outward and inward.** Reuse prior art and sibling packages on their latest default branch before building primitives. Prefer Go for services and CLIs, TypeScript for web and edge.
- **Real intelligence, never fake AI.** Back judgment, coaching, classification and game play with a domain engine, calibrated [System 1 decision models](../system1-decisions/SKILL.md) or frontier reasoning. Report missing engines; reviewers treat fake intelligence as a blocker.
- **Open design choices** go to the owner as a live [Exploratory Playground](../design-exploration/SKILL.md).

## Prove it and ship

[Review each changed candidate](../verify/SKILL.md) independently. Drive any browser or desktop [only on a Boat box made for the job](../verify/SKILL.md#only-on-a-boat-box), never on the owner’s own computer. Anywhere else, stop unless the owner expressly allowed it for this one task.

Deploy production from the default branch; feature branches get previews. Once authorized with no blockers, ship, then dispatch small fixes. Tag a semantic version with plain-language notes and show live revision, evidence and gaps.
