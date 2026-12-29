---
name: nano-banana-3
description: "Generate or edit original imagery with the nano-banana-3 CLI, spending cap and cost ledger. Not for: extracting visual references or making films."
tier: on-demand-specialist
category: design
metadata:
  bucket: tool-and-primitive-pointers
  tier: on-demand-specialist
---

# Nano Banana 3 studio

What image would make this work impossible to mistake for anyone else’s? Start with approved art. Compose for its actual setting. Inspect it there and refine what matters.

For art direction, [open relevant work in the configured reference library](../design/references/exemplars.md). Translate a specific observation into the brief. Keep private reference files out of external prompts and uploads.

[Standalone CLI](../../bin/nano-banana-3)

```sh
nano-banana-3 --arm <id> --cap <dollars> --balance --json
nano-banana-3 --arm <id> --cap <dollars> --prompt "<brief>" --out <file>
```

Use `--dry-run` to preview and `--edit <file>` to refine. Use a configured image key. Keep every attempt on the same arm and JSONL ledger, within the approved [spend limits](../../CONSTITUTION.md).

Serve the finished asset and check crop, contrast, alt text and loading at delivery size.

Drive a browser or a desktop only on a Boat box made for the job, never on the owner’s own computer. Anywhere else, stop unless the owner has expressly allowed it for this one task.

For moving crops use subpixel positioning to avoid jitter.
