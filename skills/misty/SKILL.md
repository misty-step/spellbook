---
name: misty
description: "Build or rethink a product from first principles. Use the master prompt, run a codebase cleanup, simplify its architecture or check repo health with misty-check."
category: method
---

# Misty

If we started over today, how much of this project could disappear while the product got better?

Recover the [user’s intent](references/define-product.md) from their words and the working product. Challenge the decision that makes everything else complicated. Try the simplest design that could deliver the whole ambition. Hide changing decisions behind small interfaces. Give each fact one owner. [Prove it in use](../verify/SKILL.md).

[Master prompt](references/be-delusional.md) · [Codebase cleanup](references/cleanup.md) · [Simplification](references/simplify.md)

[Six Foundations](references/foundations-lens.md) · [Project health](references/foundations.md) · [Council](references/council.md)

Run [misty-check.mjs](scripts/misty-check.mjs) with [its companion](scripts/misty-check-observability.mjs) alongside it.

```sh
node misty-check.mjs [path] [--json] [--strict] [--strict-observability]
```
