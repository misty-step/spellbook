---
name: nano-banana-3
description: "Generate or edit original imagery with the nano-banana-3 CLI, a spending cap and a cost ledger."
category: design
---

# Nano Banana 3 studio

What image would make this work impossible to mistake for anyone else’s? Start with approved art. Compose for its actual setting. Inspect it there and refine what matters.

For art direction, [open relevant work in the configured reference library](../design/references/exemplars.md). Translate a specific observation into the brief. Keep private reference files out of external prompts and uploads.

[Standalone CLI](../../bin/nano-banana-3)

```sh
nano-banana-3 --arm <id> --cap <dollars> --balance --json
nano-banana-3 --arm <id> --cap <dollars> --prompt "<brief>" --out <file>
```

Use `--dry-run` to preview and `--edit <file>` to refine. Keep the same arm, cap and JSONL ledger across attempts. Use a configured image key. Never bypass the ledger or the [spend limits](../../CONSTITUTION.md).

Serve the finished asset locally. Check crop, contrast, alt text and loading at delivery size. For moving crops use subpixel positioning to avoid jitter.
