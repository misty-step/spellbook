---
name: overmind
description: "Write a product intent, then launch, steer, verify or recover the Overmind run that builds it. Follow one request from intent through live proof."
category: method
---

# Overmind

Overmind turns one written intent into one run: a lead agent builds it, a fresh reviewer tries it and the result goes live. Your words decide how good that can be.

## Write the intent

Save it as `intent/<slug>.md`. Tell the story of a person getting something they want. The builder chooses how.

```md
# Pick up where I left off

## Why
Dana reads on the train and loses the page whenever the signal drops.
Reading should feel like opening a paper book at the ribbon.

## What Dana can do
- Open any book on any device at the last line they read.
- Keep reading through a tunnel. The place is right when the signal returns.
- Go back to the earlier place after jumping ahead by accident.

## What must stay true
- Notes and highlights stay private to Dana.
- The page keeps its cream paper, its serif type and the word “ribbon”.

## How we’ll know
- A stranger closes a book on a phone, opens it on a laptop and lands on the same line.
- They do it again offline and lose nothing.

## Assumed until you say otherwise
- A place is kept for as long as the book is in the library.
```

- **Why** names one person, their moment and how it should feel.
- **What they can do** lists claims that person could check by using the product.
- **What must stay true** holds business rules, promises to existing users and exact brand choices: names, words, colors, type, art.
- **How we’ll know** describes what a stranger does and sees.

Then read each line as that person. Would they notice if it were false? Turn a technical request into the reason behind it:

| Asked for | Write |
| --- | --- |
| Cache search in Redis | Repeating a search feels instant |
| Add a retry queue | A message sent offline arrives once, after the signal returns |
| Use OAuth with roles | Only the people Dana invites can open the book |

Give a number when the person feels it: “ready within a second”, “free for the first three books”. A tool the owner merely mentions is a suggestion: keep its reason and leave out its name. Keep the name only when they say why it can’t change, like a contract already paid for, and give it one line under **What must stay true**. When a decision is missing, choose and list it as an assumption. In your reply, name any tools you left out and ask what only the owner can answer. Finish when someone could rebuild the experience on a different stack and Dana would feel at home.

Brand promises belong in the intent. Layout and other visual decisions go in `DESIGN.md`. Give each product its own identity.

## Run it

[Check the project and its existing runs](references/api.md) first. Follow a delivery already under way. For advice or status, report what you found.

Choose the automation: `intent-changed` builds, `reality-drift` repairs a gap between the product and its intent, `simulacra` sends a simulated user on a read-only walkthrough. Keep the receipt and link `/#runs/<id>`.

## Lead it

Build in the first sandbox. Use native subagents for parallel work. Share live previews, and keep moving while an owner decision is open.

- **Look outward and inward.** Reuse prior art and sibling packages before building a primitive. Keep internal packages on their latest default branch. Prefer Go for services and CLIs, TypeScript for web and edge.
- **Real intelligence, never fake AI.** Back judgment, coaching, classification and game play with a domain engine, calibrated [System 1 decision models](../system1-decisions/SKILL.md) or frontier reasoning. Report a missing engine. Reviewers treat fake intelligence as a blocker.
- **Open design choices** go to the owner as a live [Exploratory Playground](../design-exploration/SKILL.md).

## Prove it and ship

[Review each changed candidate](../verify/SKILL.md) independently.

Drive a browser or a desktop [only on a Boat box made for the job](../verify/SKILL.md#only-on-a-boat-box), never on the owner’s own computer. Anywhere else, stop unless the owner has expressly allowed it for this one task.

Deploy production from the default branch; feature branches get previews. Once release is authorized and no blocker remains, ship, then dispatch the small fixes. Tag a semantic version with plain-language notes. Show the live revision, the evidence and the gaps.
