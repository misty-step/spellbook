---
name: optimistic-action
description: "Give HTML and Blood forms instant optimistic updates with rollback and zero reloads. Not for: form validation or database transactions."
metadata:
  category: method
  bucket: tool-and-primitive-pointers
---

# Optimistic action

Manaburn’s `src/primitives/optimistic-action.ts` (~1 KB) updates HTML or Blood forms on submit with 0 ms of network wait.
A background fetch commits the change or rolls it back in place, without a 303 reload or scroll jump.
