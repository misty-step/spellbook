# Real Manaburn foundation & Marmalade MCP

Use the real Manaburn package and deterministic audit tooling instead of prose checklists or copied token sheets.

## Direct `@misty-step/manaburn` imports

Import tokens, themes, and runtime primitives directly from `@misty-step/manaburn`:

```js
import '@misty-step/manaburn/tokens.css';
import { mountOptimisticActions } from '@misty-step/manaburn/optimistic-action.mjs';
import { mountCanvasViz } from '@misty-step/manaburn/canvas-viz.mjs';
```

- Set the Manaburn project register (`instrument` by default; reserve `editorial-ink` strictly for explicitly requested literary work).
- Run `manaburn-audit` against the built output to enforce token lock, contrast, spacing scale, concentric radii, and border/shadow discipline mechanically.

## Marmalade MCP + stochastic seeding

Never spoon-feed a single static reference plate as an aesthetic template.

1. Query **Marmalade MCP** (`marmalade_sample`, then `marmalade_get` with `include_images: true`) with stochastic seeds across distinct materials, lighting, and typographic grammars.
2. Inspect the returned images directly and extract one concrete visual or interaction principle you can justify for the current user task.
3. Combine seeds with product identity and System/Light/Dark parity; discard any seed that only works as a surface reskin.
