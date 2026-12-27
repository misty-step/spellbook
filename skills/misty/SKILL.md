---
name: misty
description: "Rethink a product from first principles. Untangle adapter hierarchies and remove dead wrapper code to simplify a codebase while preserving behavior. Not for: trivial edits or session reviews."
category: method
metadata:
  bucket: procedural-nag
---

# Misty

If we started over today, what could disappear while the product got better?

Recover the [promise](references/define-product.md) from user words and working behavior. Find the decision complicating everything else, try removing it on the hardest real case, and give each fact one owner (derive a cart total from its lines and drop sync rules).

Once code works, run a subtract-and-inline pass in order: (1) inline single-use functions, (2) replace internal redundant defensive checks with plain assertions while keeping strict validation at external untrusted boundaries, (3) flatten nesting via inverted guards and early returns, (4) co-optimize multi-caller functions with callers, and (5) format last. Ban production test-only shims and banner-comment bloat.

[Replay the journey](../verify/SKILL.md) before and after, including recovery from mistakes; keep the simpler version when the whole promise holds. Drive any browser or desktop [only on a Boat box made for the job](../verify/SKILL.md#only-on-a-boat-box), never on the owner’s own computer. Anywhere else, stop unless the owner expressly allowed it for this one task.

When friction recurs across projects, ask whether reusable software or a standalone product belongs there instead of local glue.

[Master prompt](references/be-delusional.md) · [Codebase cleanup](references/cleanup.md) · [Simplification](references/simplify.md) · [Council](references/council.md)
