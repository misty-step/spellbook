# Runtime entry points

## Supercortex probe

`supercortex/scripts/live-feel-probe.mjs` compares cold and warm loads. A staircase of media requests reveals serialization. An unchanged asset with a matching ETag should return 304.

## Manaburn canvas

```js
import { mountCanvasViz } from '@misty-step/manaburn/canvas-viz.mjs';

mountCanvasViz(host, { label, webgl2, fallback });
```
