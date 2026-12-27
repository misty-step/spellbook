---
name: optimistic-action
description: "Give HTML and Blood forms instant optimistic updates with rollback and zero reloads. Not for: form validation or database transactions."
metadata:
  category: method
  bucket: tool-and-primitive-pointers
---

# Optimistic action

Manaburn’s package export `./optimistic-action.mjs` maps to `src/primitives/optimistic-action.mjs`.
Call `mountOptimisticActions(region)` or embed `optimisticActionScript` for the whole document. Same-origin HTML or Blood POST forms update immediately and roll back failures without a reload or scroll jump.
