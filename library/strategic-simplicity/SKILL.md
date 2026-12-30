---
name: strategic-simplicity
description: "Design or refactor modules, interfaces and abstractions so complexity hides behind deep modules. Not for: visual design, performance tuning, or one-line fixes."
tier: on-demand-specialist
category: method
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Strategic simplicity

Complexity is whatever makes the next change need more knowledge or more edits. Working code that raises it is unfinished.

## Deep beats small

A module earns its place by hiding more than its interface costs to learn.

| Shallow | Deep |
| --- | --- |
| `openFile`, `setBuffer`, `readChunk`, `closeFile` | `readLines(path)` |
| `getUser` calls `userService.getUser` calls `userRepo.getUser` | One function that owns the query, cache and missing case |
| `save(doc, retry=true, validate=true, legacy=false)` | `save(doc)`, with those decisions made inside |
| `StepOne`, `StepTwo`, `StepThree` classes sharing a format | One module that owns the format |

Splitting by order of execution leaks the same knowledge into every piece. Split by what each part knows.

## Judgment

- **Define errors out of existence.** `delete(key)` on a missing key can succeed. Each exception you remove deletes a branch in every caller.
- **Pull complexity down.** One hard implementation beats forty callers each handling part of it. A config option is often a decision passed to someone who knows less.
- **Somewhat general.** An interface shaped by the current caller is brittle, and a framework for imagined ones is worse. Ask: what is the simplest interface that covers today’s needs?
- **Design it twice.** Sketch two really different interfaces before building. Compare the calling code, not the implementation.
- **Hard to name, hard to describe:** the boundary is wrong. Fix that before the wording.
- **Before guarding a rare case,** state the failure, its likelihood and its cost. If you can’t, leave the guard out.

## The test

Pick a likely next change. Count the files it touches and what someone must know to make it safely. If the refactor didn’t lower either, revert it.
